import os
from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

# ================= LOAD ENV =================
load_dotenv()

DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST")
DB_PORT = os.getenv("DB_PORT")
DB_NAME = os.getenv("DB_NAME")

# ================= APP INIT =================
app = Flask(__name__)
CORS(app)

# ================= DB CONFIG =================
app.config["SQLALCHEMY_DATABASE_URI"] = (
    f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# ================= MODEL =================
class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    roll = db.Column(db.String(50), unique=True, nullable=False)
    age = db.Column(db.Integer, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), default="user")

# ================= ROUTES =================
@app.route("/", methods=["GET"])
def home():
    return jsonify({"status": "Backend running 🔥"}), 200

# ================= SIGNUP =================
@app.route("/signup", methods=["POST"])
def signup():
    data = request.json

    name = data.get("name")
    roll = data.get("roll")
    age = data.get("age")
    password = data.get("password")

    if not all([name, roll, age, password]):
        return jsonify({"error": "Missing fields"}), 400

    if User.query.filter_by(roll=roll).first():
        return jsonify({"error": "User already exists"}), 409

    hashed_password = generate_password_hash(password)

    user = User(
        name=name,
        roll=roll,
        age=age,
        password=hashed_password
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "Signup successful"}), 201

# ================= LOGIN =================
@app.route("/login", methods=["POST"])
def login():
    data = request.json
    name_or_roll = data.get("name")
    password = data.get("password")

    if not name_or_roll or not password:
        return jsonify({"error": "Missing credentials"}), 400

    user = User.query.filter(
        (User.roll == name_or_roll) | (User.name == name_or_roll)
    ).first()

    if user and check_password_hash(user.password, password):
        return jsonify({
            "name": user.name,
            "roll": user.roll,
            "age": user.age,
            "role": user.role
        }), 200

    return jsonify({"error": "Invalid credentials"}), 401

# ================= START SERVER =================
if __name__ == "__main__":
    with app.app_context():
        db.create_all()
        print("✅ Database tables created successfully")

    app.run(host="127.0.0.1", port=5000, debug=True)
