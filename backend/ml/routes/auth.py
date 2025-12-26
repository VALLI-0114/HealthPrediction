import os
import sys
import jwt
from datetime import datetime, timedelta
from functools import wraps

from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy.exc import IntegrityError

# ================= PATH FIX =================
backend_root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if backend_root not in sys.path:
    sys.path.insert(0, backend_root)

from extensions import db
from ml.models.users import User

auth_bp = Blueprint("auth", __name__)

# ================= KEYS =================
JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-jwt-secret")

# ================= TOKEN DECORATOR =================
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")

        if not token:
            return jsonify({"success": False, "error": "Token missing"}), 401

        try:
            if token.startswith("Bearer "):
                token = token[7:]

            data = jwt.decode(token, JWT_SECRET_KEY, algorithms=["HS256"])
            current_user = User.query.get(data["user_id"])

            if not current_user:
                return jsonify({"success": False, "error": "User not found"}), 401

        except jwt.ExpiredSignatureError:
            return jsonify({"success": False, "error": "Token expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"success": False, "error": "Invalid token"}), 401
        except Exception as e:
            return jsonify({"success": False, "error": str(e)}), 401

        return f(current_user, *args, **kwargs)

    return decorated

# ================= ROLE DECORATOR =================
def role_required(required_role):
    def decorator(f):
        @wraps(f)
        def decorated_function(current_user, *args, **kwargs):
            if current_user.role != required_role:
                return (
                    jsonify(
                        {
                            "success": False,
                            "error": f"Access denied. {required_role.capitalize()} role required",
                        }
                    ),
                    403,
                )
            return f(current_user, *args, **kwargs)

        return decorated_function

    return decorator

# ================= ADMIN DECORATOR =================
def admin_required(f):
    @wraps(f)
    def decorated_function(current_user, *args, **kwargs):
        if current_user.role != "admin":
            return (
                jsonify(
                    {
                        "success": False,
                        "error": "Access denied. Admin privileges required",
                    }
                ),
                403,
            )
        return f(current_user, *args, **kwargs)

    return decorated_function

# ================= SIGNUP =================
@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.get_json() or {}

    full_name = data.get("full_name")
    roll_no = data.get("roll_no")
    age = data.get("age")
    password = data.get("password")
    role = data.get("role", "user")

    if not all([full_name, roll_no, age, password]):
        return jsonify({"success": False, "error": "Missing required fields"}), 400

    if role not in ["user", "admin"]:
        return jsonify({"success": False, "error": "Invalid role"}), 400

    try:
        user = User(
            full_name=full_name,
            roll_no=roll_no,
            age=int(age),
            password_hash=generate_password_hash(password),
            role=role,
        )
        db.session.add(user)
        db.session.commit()

        token = jwt.encode(
            {
                "user_id": user.id,
                "role": user.role,
                "exp": datetime.utcnow() + timedelta(days=7),
            },
            JWT_SECRET_KEY,
            algorithm="HS256",
        )

        return (
            jsonify(
                {
                    "success": True,
                    "message": "Signup successful",
                    "token": token,
                    "user": {
                        "id": user.id,
                        "full_name": user.full_name,
                        "roll_no": user.roll_no,
                        "age": user.age,
                        "role": user.role,
                    },
                }
            ),
            201,
        )

    except IntegrityError:
        db.session.rollback()
        return (
            jsonify({"success": False, "error": "Roll number already exists"}),
            409,
        )
    except ValueError:
        return jsonify({"success": False, "error": "Invalid age format"}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500

# ================= LOGIN =================
@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json() or {}

    identifier = data.get("identifier")
    password = data.get("password")

    if not identifier or not password:
        return jsonify({"success": False, "error": "Missing credentials"}), 400

    user = User.query.filter(
        (User.roll_no == identifier) | (User.full_name == identifier)
    ).first()

    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"success": False, "error": "Invalid credentials"}), 401

    token = jwt.encode(
        {
            "user_id": user.id,
            "role": user.role,
            "exp": datetime.utcnow() + timedelta(days=7),
        },
        JWT_SECRET_KEY,
        algorithm="HS256",
    )

    return jsonify(
        {
            "success": True,
            "message": "Login successful",
            "token": token,
            "user": {
                "id": user.id,
                "full_name": user.full_name,
                "roll_no": user.roll_no,
                "age": user.age,
                "role": user.role,
            },
        }
    )

# ================= PROFILE =================
@auth_bp.route("/profile", methods=["GET"])
@token_required
def profile(current_user):
    return jsonify(
        {
            "success": True,
            "user": {
                "id": current_user.id,
                "full_name": current_user.full_name,
                "roll_no": current_user.roll_no,
                "age": current_user.age,
                "role": current_user.role,
            },
        }
    )

# ================= UPDATE PROFILE =================
@auth_bp.route("/profile", methods=["PUT"])
@token_required
def update_profile(current_user):
    data = request.get_json() or {}

    full_name = data.get("full_name")
    age = data.get("age")
    password = data.get("password")

    try:
        if full_name:
            current_user.full_name = full_name
        if age:
            current_user.age = int(age)
        if password:
            current_user.password_hash = generate_password_hash(password)

        db.session.commit()

        return jsonify(
            {
                "success": True,
                "message": "Profile updated successfully",
                "user": {
                    "id": current_user.id,
                    "full_name": current_user.full_name,
                    "roll_no": current_user.roll_no,
                    "age": current_user.age,
                    "role": current_user.role,
                },
            }
        )

    except ValueError:
        return jsonify({"success": False, "error": "Invalid age format"}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500

# ================= VERIFY TOKEN =================
@auth_bp.route("/verify", methods=["GET"])
@token_required
def verify_token(current_user):
    return jsonify(
        {
            "success": True,
            "valid": True,
            "user": {
                "id": current_user.id,
                "full_name": current_user.full_name,
                "roll_no": current_user.roll_no,
                "age": current_user.age,
                "role": current_user.role,
            },
        }
    )

# ================= ADMIN ROUTES =================
@auth_bp.route("/admin/users", methods=["GET"])
@token_required
@admin_required
def get_all_users(current_user):
    try:
        users = User.query.all()
        users_list = [
            {
                "id": user.id,
                "full_name": user.full_name,
                "roll_no": user.roll_no,
                "age": user.age,
                "role": user.role,
                "created_at": user.created_at.isoformat()
                if hasattr(user, "created_at")
                else None,
            }
            for user in users
        ]

        return jsonify(
            {
                "success": True,
                "users": users_list,
                "total": len(users_list),
            }
        )
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

# ================= LOGOUT =================
@auth_bp.route("/logout", methods=["POST"])
@token_required
def logout(current_user):
    return jsonify(
        {
            "success": True,
            "message": "Logout successful",
        }
    )
