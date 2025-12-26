import os
import sys

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
from sqlalchemy import text

# ================= PATH SETUP =================
backend_dir = os.path.dirname(os.path.abspath(__file__))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

print(f"📁 Backend directory: {backend_dir}")

# ================= LOAD ENV =================
load_dotenv()

# ================= APP =================
app = Flask(__name__)

# ================= CORS =================
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": ["http://localhost:5173", "http://127.0.0.1:5173"],
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
            "supports_credentials": True,
        }
    },
    supports_credentials=True,
)
print("✅ CORS enabled")

# ================= POSTGRES CONFIG =================
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_NAME = os.getenv("DB_NAME")

if not all([DB_USER, DB_PASSWORD, DB_NAME]):
    raise RuntimeError("❌ Database environment variables are missing!")

DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret")

print("✅ PostgreSQL configured")

# ================= EXTENSIONS =================
from extensions import db

db.init_app(app)
print("✅ SQLAlchemy initialized")

# ================= STATIC FILES =================
@app.route("/static/<path:filename>")
def serve_static(filename):
    static_dir = os.path.join(backend_dir, "static")
    return send_from_directory(static_dir, filename)


print("✅ Static file serving enabled")

# ================= HANDLE OPTIONS REQUESTS =================
@app.before_request
def handle_preflight():
    if request.method == "OPTIONS":
        response = jsonify({"status": "ok"})
        origin = request.headers.get("Origin", "*")
        response.headers.add("Access-Control-Allow-Origin", origin)
        response.headers.add(
            "Access-Control-Allow-Headers", "Content-Type, Authorization"
        )
        response.headers.add(
            "Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"
        )
        response.headers.add("Access-Control-Allow-Credentials", "true")
        return response, 200

# ================= REQUEST LOGGER =================
@app.before_request
def log_request():
    print(f"📨 {request.method} {request.path}")
    if request.is_json:
        try:
            print("   Data:", request.get_json())
        except Exception:
            pass

# ================= BASIC ROUTES =================
@app.route("/", methods=["GET"])
def home():
    return jsonify(
        {
            "status": "Backend running 🔥",
            "db": "PostgreSQL",
            "url": "http://127.0.0.1:5000",
        }
    )


@app.route("/api/health/db-check", methods=["GET"])
def db_check():
    try:
        db.session.execute(text("SELECT 1"))
        return (
            jsonify(
                {
                    "db": "connected",
                    "engine": str(db.engine.url),
                }
            ),
            200,
        )
    except Exception as e:
        return (
            jsonify(
                {
                    "db": "not connected",
                    "error": str(e),
                }
            ),
            500,
        )

# ================= LOAD BLUEPRINTS =================
print("📦 Loading blueprints...")

from ml.routes.auth import auth_bp
from ml.routes.anemia import anemiabp
from ml.routes.pcod import pcod_bp
from ml.routes.combined import combinedbp
from ml.routes.admin import admin_bp
from ml.routes.notification import notification_bp
from ml.routes.profile import profile_bp

# ================= REGISTER BLUEPRINTS =================
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(anemiabp, url_prefix="/api/anemia")
app.register_blueprint(pcod_bp, url_prefix="/api/pcod")
app.register_blueprint(combinedbp, url_prefix="/api/combined")
app.register_blueprint(admin_bp, url_prefix="/api/admin")
app.register_blueprint(notification_bp, url_prefix="/api/notification")
app.register_blueprint(profile_bp, url_prefix="/api/profile")

print("✅ All blueprints registered")

# ================= SHOW ROUTES =================
print("\n📍 Registered Routes:")
print("-" * 60)
for rule in sorted(app.url_map.iter_rules(), key=lambda x: str(x)):
    if not rule.rule.startswith("/static"):
        methods = ",".join(rule.methods - {"OPTIONS", "HEAD"})
        print(f"{rule.rule:<40} [{methods}]")
print("-" * 60)

# ================= START SERVER =================
if __name__ == "__main__":
    print("\n🔧 Initializing database...")
    with app.app_context():
        try:
            db.create_all()
            print("✅ Database tables created")

            static_dir = os.path.join(backend_dir, "static")
            if not os.path.exists(static_dir):
                os.makedirs(static_dir)
                print(f"✅ Created static directory at: {static_dir}")
            else:
                print(f"✅ Static directory exists at: {static_dir}")

        except Exception as e:
            print("❌ DB init failed:", e)

    print("\n🚀 Server running at http://127.0.0.1:5000\n")
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True,
        use_reloader=False,
    )
