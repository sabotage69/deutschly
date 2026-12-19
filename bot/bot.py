#!/usr/bin/env python3
"""Deutschly Telegram bot — launches the German-learning Mini App.

Zero dependencies (Python 3.9+ stdlib only).

Setup:
  1. Create a bot with @BotFather -> /newbot -> copy the token.
  2. Host the app folder (index.html + css/ + js/) on any HTTPS static host.
  3. Copy config.example.json to config.json and fill in BOT_TOKEN + WEBAPP_URL.
  4. Run:  python bot.py

Commands:
  /start, /help, /menu  ->  opens the Mini App button
Optional: daily streak nudge via REMINDER_HOUR in config.json.
"""
import json
import os
import sys
import time
import threading
import urllib.request
import urllib.error
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CONFIG_PATH = os.path.join(BASE_DIR, "config.json")
USERS_PATH = os.path.join(BASE_DIR, "users.json")

WELCOME = (
    "🦜 <b>Deutschly</b> — Deutsch lernen!\n\n"
    "6 Einheiten, 24 Lektionen, Wortschatz mit Aussprache, "
    "XP, Serien und wöchentliche Liga — ohne Limits.\n\n"
    "<b>Keine Ads. Keine Popups. Kein Konto.</b>\n\n"
    "Tippe auf die Taste unten, um zu starten 👇"
)
HELP = (
    "🦜 Deutschly\n\n"
    "Öffne die App mit der Taste unten oder mit /start.\n\n"
    "Täglich üben = 🔥 Serie erhöhen. Alle Einheiten sind sofort offen."
)


def load_config():
    cfg = {}
    if os.path.exists(CONFIG_PATH):
        with open(CONFIG_PATH, encoding="utf-8") as f:
            cfg = json.load(f)
    token = os.environ.get("BOT_TOKEN") or cfg.get("BOT_TOKEN") or ""
    url = os.environ.get("WEBAPP_URL") or cfg.get("WEBAPP_URL") or ""
    if not token or "PASTE" in token or not url or url.startswith("https://your"):
        sys.exit(
            "Config unvollständig: BOT_TOKEN und WEBAPP_URL in bot/config.json setzen "
            "(Vorlage: bot/config.example.json). Token gibt's bei @BotFather."
        )
    return {
        "token": token,
        "url": url,
        "reminder_hour": cfg.get("REMINDER_HOUR"),  # null = aus
        "reminders": cfg.get("REMINDER_MESSAGES") or [
            "🔥 Dein Deutschly ist dich noch nicht gesehen! Eine Lektion hält die Serie am Leben.",
            "🦜 Kurze Pause? 5 Minuten Deutsch und der Tag ist gerettet. ß ist einfacher als du denkst.",
            "⏰ Herzchen regeneration? Labels? Nein — einfach eine Lektion spielen. Los!"
        ],
    }


def api(token, method, **params):
    """Call the Telegram Bot API with retries + 429 handling."""
    data = json.dumps(params).encode("utf-8")
    req = urllib.request.Request(
        "https://api.telegram.org/bot{t}/{m}".format(t=token, m=method),
        data=data,
        headers={"Content-Type": "application/json"},
    )
    last_err = None
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")
            if e.code == 429:
                try:
                    wait = json.loads(body)["parameters"]["retry_after"]
                except Exception:
                    wait = 5
                time.sleep(wait + 1)
                continue
            last_err = "HTTP {c}: {b}".format(c=e.code, b=body[:300])
        except Exception as e:  # network errors
            last_err = str(e)
        time.sleep(min(2 ** attempt, 15))
    raise RuntimeError("Telegram API call failed: " + str(last_err))


def load_users():
    try:
        with open(USERS_PATH, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {}


def save_users(users):
    try:
        with open(USERS_PATH, "w", encoding="utf-8") as f:
            json.dump(users, f, ensure_ascii=False, indent=1)
    except Exception as e:
        print("warn: could not save users:", e)


def app_keyboard(url):
    return {"inline_keyboard": [[{"text": "🦜 Deutsch lernen", "web_app": {"url": url}}]]}


def send(token, chat_id, text, keyboard=None, parse_mode="HTML"):
    params = {"chat_id": chat_id, "text": text}
    if parse_mode:
        params["parse_mode"] = parse_mode
    if keyboard:
        params["reply_markup"] = json.dumps(keyboard)
    try:
        api(token, "sendMessage", **params)
    except Exception as e:
        print("send failed:", e)


def handle_update(cfg, users_lock, upd):
    token, url = cfg["token"], cfg["url"]
    msg = upd.get("message") or upd.get("edited_message")
    if not msg:
        return
    chat = msg.get("chat") or {}
    chat_id = chat.get("id")
    if chat_id is None:
        return
    user = msg.get("from") or {}
    uid = str(user.get("id", chat_id))
    with users_lock:
        users = load_users()
        users.setdefault(uid, {"name": user.get("first_name", ""), "nudged": None})
        save_users(users)

    text = (msg.get("text") or "").strip().lower()
    if text.startswith("/start") or text.startswith("/help") or text.startswith("/menu") or not text:
        body = WELCOME if text.startswith("/start") or not text else HELP
        send(token, chat_id, body, app_keyboard(url))


def reminder_loop(cfg):
    """Optional daily nudge at REMINDER_HOUR (local time), once per user per day."""
    hour = cfg["reminder_hour"]
    if hour is None:
        return
    nudged_day = None
    while True:
        try:
            now = datetime.now()
            today = now.strftime("%Y-%m-%d")
            if now.hour >= hour and nudged_day != today:
                with open(USERS_PATH, encoding="utf-8") as f:
                    users = json.load(f)
                sent = 0
                for uid, u in users.items():
                    if u.get("nudged") == today:
                        continue
                    try:
                        cid = int(uid)
                    except ValueError:
                        continue
                    import random
                    send(cfg["token"], cid, random.choice(cfg["reminders"]), app_keyboard(cfg["url"]))
                    u["nudged"] = today
                    sent += 1
                    time.sleep(0.1)  # be gentle with rate limits
                if sent:
                    print("nudged", sent, "users")
                nudged_day = today
                with open(USERS_PATH, "w", encoding="utf-8") as f:
                    json.dump(users, f, ensure_ascii=False, indent=1)
        except Exception as e:
            print("reminder loop error:", e)
        time.sleep(60)


def main():
    cfg = load_config()
    print("Deutschly bot running. App URL:", cfg["url"])
    if cfg["reminder_hour"] is not None:
        t = threading.Thread(target=reminder_loop, args=(cfg,), daemon=True)
        t.start()
        print("Daily nudges enabled at", cfg["reminder_hour"], ":00")

    users_lock = threading.Lock()
    offset = None
    # clear any webhook so polling works
    try:
        api(cfg["token"], "deleteWebhook", drop_pending_updates=False)
    except Exception as e:
        print("deleteWebhook:", e)

    while True:
        try:
            params = {"timeout": 30, "allowed_updates": ["message"]}
            if offset is not None:
                params["offset"] = offset
            resp = api(cfg["token"], "getUpdates", **params)
            for upd in resp.get("result", []):
                offset = upd["update_id"] + 1
                try:
                    handle_update(cfg, users_lock, upd)
                except Exception as e:
                    print("update error:", e)
        except KeyboardInterrupt:
            print("bye")
            return
        except Exception as e:
            print("poll error:", e)
            time.sleep(5)


if __name__ == "__main__":
    main()