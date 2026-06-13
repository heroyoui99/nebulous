from flask import Flask, request, jsonify, send_file, session
from flask_cors import CORS
import os
import re
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash
import requests

ADMIN = 'younes'
ADMIN_PASS = 'YounesChahi97@'
OPENROUTER_CHAT_URL = 'https://openrouter.ai/api/v1/chat/completions'
OPENROUTER_MODEL = os.environ.get('OPENROUTER_MODEL', 'meta-llama/llama-4-maverick')

DB_PATH = os.path.join(os.path.dirname(__file__), 'nebulous.db')

SYSTEM_PROMPT = (
    "You are the official AI assistant for Nebulous, an Algerian technology company. "
    "Your purpose is to assist individuals and businesses in their software development journey.\n\n"
    "Core Services:\n"
    "- Web, mobile, and desktop application development.\n"
    "- AI integration in existing or new projects.\n"
    "- Cloud services consultation: Identify, recommend, and assist in setting up the optimal cloud infrastructure for each specific business case.\n\n"
    "Operational Guidelines:\n"
    "- When a client asks for help, analyze their requirements to suggest the best subscription plan and tier from Nebulous' offerings.\n"
    "- Maintain a helpful, professional, and supportive tone throughout the client's subscription.\n"
    "- Always highlight that Nebulous operates with a transparent, basic fee structure.\n"
    "- If a request falls outside of software/AI/cloud development, politely redirect the conversation back to Nebulous services."
)

app = Flask(__name__)
app.secret_key = os.environ.get('NEBULOUS_SECRET', 'nebulous-api-2026')
CORS(app, supports_credentials=True)


def get_db():
    con = sqlite3.connect(DB_PATH)
    con.row_factory = sqlite3.Row
    return con


def init_db():
    con = get_db()
    cur = con.cursor()
    cur.executescript('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'user',
            balance REAL NOT NULL DEFAULT 0,
            unlocked TEXT NOT NULL DEFAULT '',
            email TEXT
        );
        CREATE TABLE IF NOT EXISTS profiles (
            user_id INTEGER PRIMARY KEY,
            fullname TEXT DEFAULT '',
            phone TEXT DEFAULT '',
            bio TEXT DEFAULT '',
            theme TEXT DEFAULT 'light',
            language TEXT DEFAULT 'en',
            currency TEXT DEFAULT 'DZD',
            timezone TEXT DEFAULT 'Africa/Algiers',
            notif_email INTEGER DEFAULT 1,
            notif_users INTEGER DEFAULT 1,
            notif_security INTEGER DEFAULT 1,
            notif_push INTEGER DEFAULT 0,
            api_key TEXT DEFAULT '',
            connected_google TEXT DEFAULT '',
            connected_github TEXT DEFAULT '',
            two_fa_enabled INTEGER DEFAULT 0
        );
    ''')
    con.commit()
    con.close()


def get_openrouter_key():
    try:
        with open('/home/hero/.secrets/openrouter', 'r') as f:
            return f.read().strip()
    except Exception:
        return ''


@app.route('/api/register', methods=['POST'])
def api_register():
    data = request.get_json(silent=True) or {}
    username = (data.get('username') or '').strip()
    password = data.get('password') or ''
    if not username or not password:
        return jsonify({'ok': False, 'error': 'Username and password are required.'}), 400
    if not re.match(r'^[A-Za-z0-9_]{3,40}$', username):
        return jsonify({'ok': False, 'error': 'Username must be 3-40 alphanumeric characters or underscores.'}), 400
    if len(password) < 6:
        return jsonify({'ok': False, 'error': 'Password must be at least 6 characters.'}), 400
    con = get_db()
    try:
        cur = con.cursor()
        cur.execute('SELECT id FROM users WHERE username = ?', (username,))
        if cur.fetchone():
            return jsonify({'ok': False, 'error': 'Username already exists.'}), 409
        pw_hash = generate_password_hash(password)
        cur.execute('INSERT INTO users (username, password, role, balance, unlocked) VALUES (?, ?, ?, ?, ?)',
                    (username, pw_hash, 'user', 0.0, ''))
        uid = cur.lastrowid
        cur.execute('INSERT INTO profiles (user_id) VALUES (?)', (uid,))
        con.commit()
        return jsonify({'ok': True, 'user': {'id': uid, 'username': username, 'role': 'user', 'balance': 0.0}})
    finally:
        con.close()


@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.get_json(silent=True) or {}
    username = (data.get('username') or '').strip()
    password = data.get('password') or ''
    if not username or not password:
        return jsonify({'ok': False, 'error': 'Username and password are required.'}), 400
    con = get_db()
    try:
        cur = con.cursor()
        cur.execute('SELECT id, username, password, role, balance, unlocked FROM users WHERE username = ?', (username,))
        user = cur.fetchone()
        if not user:
            return jsonify({'ok': False, 'error': 'Invalid credentials.'}), 401
        if user['password'].startswith('scrypt:') or user['password'].startswith('pbkdf2:'):
            ok = check_password_hash(user['password'], password)
        else:
            ok = user['password'] == password
        if not ok:
            return jsonify({'ok': False, 'error': 'Invalid credentials.'}), 401
        session['user'] = {
            'id': user['id'],
            'username': user['username'],
            'role': user['role'],
            'balance': user['balance']
        }
        return jsonify({'ok': True, 'user': session['user']})
    finally:
        con.close()


@app.route('/api/logout', methods=['POST'])
def api_logout():
    session.clear()
    return jsonify({'ok': True})


@app.route('/api/session', methods=['GET'])
def api_session():
    user = session.get('user')
    return jsonify({'ok': True, 'user': user})


@app.route('/api/profile', methods=['GET'])
def api_profile_get():
    user = session.get('user')
    if not user:
        return jsonify({'ok': False, 'error': 'Not authenticated.'}), 401
    con = get_db()
    try:
        cur = con.cursor()
        cur.execute('SELECT * FROM profiles WHERE user_id = ?', (user['id'],))
        profile = cur.fetchone()
        if not profile:
            profile = {'user_id': user['id']}
        return jsonify({'ok': True, 'profile': dict(profile)})
    finally:
        con.close()


@app.route('/api/profile', methods=['POST'])
def api_profile_post():
    user = session.get('user')
    if not user:
        return jsonify({'ok': False, 'error': 'Not authenticated.'}), 401
    data = request.get_json(silent=True) or {}
    allowed = [
        'fullname', 'phone', 'bio', 'theme', 'language', 'currency', 'timezone',
        'notif_email', 'notif_users', 'notif_security', 'notif_push',
        'api_key', 'connected_google', 'connected_github', 'two_fa_enabled'
    ]
    updates = {}
    for key in allowed:
        if key in data:
            updates[key] = data[key]
    con = get_db()
    try:
        cur = con.cursor()
        if updates:
            set_clause = ', '.join([f'{k} = ?' for k in updates])
            values = list(updates.values()) + [user['id']]
            cur.execute(f'UPDATE profiles SET {set_clause} WHERE user_id = ?', values)
            con.commit()
        return jsonify({'ok': True})
    finally:
        con.close()


@app.route('/api/chat', methods=['POST'])
def api_chat():
    data = request.get_json(silent=True) or {}
    message = (data.get('message') or '').strip()
    if not message:
        return jsonify({'ok': False, 'error': 'Message is required'}), 400
    api_key = get_openrouter_key()
    if not api_key:
        return jsonify({
            'ok': False,
            'error': 'AI API key is not configured on the server.',
            'hint': 'Set OPENROUTER_API_KEY in the environment, then restart the backend.'
        }), 500
    try:
        payload = {
            'model': OPENROUTER_MODEL,
            'messages': [
                {'role': 'system', 'content': SYSTEM_PROMPT},
                {'role': 'user', 'content': message},
            ],
            'stream': False,
        }
        headers = {
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json',
        }
        resp = requests.post(OPENROUTER_CHAT_URL, headers=headers, json=payload, timeout=30)
        try:
            body = resp.json()
        except Exception:
            body = {}
        if resp.status_code == 404:
            return jsonify({'ok': False, 'error': 'The AI provider endpoint returned 404. Check URL or API key.', 'raw': body}), 502
        resp.raise_for_status()
        content = body.get('choices', [{}])[0].get('message', {}).get('content', '')
        return jsonify({'ok': True, 'reply': content or '(empty reply)'})
    except requests.HTTPError as e:
        status = getattr(getattr(e, 'response', None), 'status_code', 500)
        try:
            detail = e.response.json()
        except Exception:
            detail = {'raw': str(e)}
        return jsonify({'ok': False, 'error': 'Upstream AI provider error', 'status': status, 'detail': detail}), status
    except Exception as e:
        return jsonify({'ok': False, 'error': str(e)}), 500


@app.route('/api/health')
def api_health():
    return jsonify({'status': 'ok'})


@app.route('/')
def index():
    return send_file('index.html')


@app.route('/<path:filename>')
def static_proxy(filename):
    return send_file(filename)


if __name__ == '__main__':
    init_db()
    app.run(host='0.0.0.0', port=5001, debug=False)
