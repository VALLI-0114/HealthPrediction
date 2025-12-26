import os
import sys
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from datetime import datetime
import time
import traceback

# ================= PATH FIX =================
backend_root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if backend_root not in sys.path:
    sys.path.insert(0, backend_root)

from extensions import db
from ml.models.user_profile import UserProfile
from ml.routes.auth import token_required

profile_bp = Blueprint("profile", __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# ================= GET PROFILE =================
@profile_bp.route("/", methods=["GET"])
@token_required
def get_profile(current_user):
    """Get user profile by user_id"""
    try:
        print(f"\n📍 GET /profile endpoint called")
        print(f"👤 Current user ID: {current_user.id if hasattr(current_user, 'id') else 'NO ID'}")
        
        if not hasattr(current_user, 'id'):
            return jsonify({
                "success": False,
                "message": "User object is invalid"
            }), 401
        
        user_id = current_user.id
        print(f"🔍 Querying profile for user_id={user_id}")
        
        # Query profile by user_id (primary key)
        profile = UserProfile.query.get(user_id)
        print(f"📦 Query result: {profile}")

        if not profile:
            print(f"⚠️  No profile found for user_id={user_id}, returning empty profile")
            return jsonify({
                "success": True,
                "user_id": user_id,
                "name": "",
                "age": None,
                "height": "",
                "weight": "",
                "college": "",
                "district": "",
                "phone": "",
                "profile_photo": None
            }), 200

        profile_dict = profile.to_dict()
        print(f"✅ Returning profile: {profile_dict}")
        
        return jsonify({
            "success": True,
            **profile_dict
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in get_profile: {str(e)}")
        print(f"📋 Traceback: {traceback.format_exc()}")
        return jsonify({
            "success": False,
            "message": f"Error getting profile: {str(e)}"
        }), 500


# ================= CREATE / UPDATE PROFILE =================
@profile_bp.route("/", methods=["POST", "PUT"])
@token_required
def upsert_profile(current_user):
    """Create or update user profile"""
    try:
        print(f"\n📍 POST/PUT /profile endpoint called")
        print(f"👤 Current user ID: {current_user.id if hasattr(current_user, 'id') else 'NO ID'}")
        
        if not hasattr(current_user, 'id'):
            return jsonify({
                "success": False,
                "message": "User object is invalid"
            }), 401
        
        user_id = current_user.id
        print(f"🔍 Querying existing profile for user_id={user_id}")
        
        # Get JSON data
        data = request.get_json()
        print(f"📥 Request data received: {data}")
        print(f"📥 Data type: {type(data)}")
        
        if not data:
            return jsonify({
                "success": False,
                "message": "No data provided"
            }), 400
        
        # Query by user_id (primary key)
        profile = UserProfile.query.get(user_id)

        if not profile:
            print(f"✨ Creating NEW profile for user_id={user_id}")
            profile = UserProfile(user_id=user_id)
            db.session.add(profile)
        else:
            print(f"✏️  Updating EXISTING profile for user_id={user_id}")

        # Update name
        if 'name' in data:
            name_value = data['name']
            print(f"🔍 Name field found: '{name_value}' (type: {type(name_value)})")
            if name_value and str(name_value).strip():
                profile.name = str(name_value).strip()
                print(f"✅ Name set to: '{profile.name}'")
            else:
                profile.name = None
                print(f"⚠️  Name is empty, set to None")
        
        # Update age
        if 'age' in data:
            age_value = data['age']
            print(f"🔍 Age field found: '{age_value}' (type: {type(age_value)})")
            if age_value:
                try:
                    # Handle both string and int
                    age_int = int(age_value)
                    profile.age = age_int
                    print(f"✅ Age set to: {profile.age}")
                except (ValueError, TypeError) as e:
                    profile.age = None
                    print(f"⚠️  Could not convert age '{age_value}' to int: {e}")
            else:
                profile.age = None
                print(f"⚠️  Age is empty, set to None")
        
        # Update height
        if 'height' in data:
            height_value = data['height']
            if height_value and str(height_value).strip():
                profile.height = str(height_value).strip()
                print(f"✅ Height set to: '{profile.height}'")
            else:
                profile.height = None
        
        # Update weight
        if 'weight' in data:
            weight_value = data['weight']
            if weight_value and str(weight_value).strip():
                profile.weight = str(weight_value).strip()
                print(f"✅ Weight set to: '{profile.weight}'")
            else:
                profile.weight = None
        
        # Update college
        if 'college' in data:
            college_value = data['college']
            if college_value and str(college_value).strip():
                profile.college = str(college_value).strip()
                print(f"✅ College set to: '{profile.college}'")
            else:
                profile.college = None
        
        # Update district
        if 'district' in data:
            district_value = data['district']
            if district_value and str(district_value).strip():
                profile.district = str(district_value).strip()
                print(f"✅ District set to: '{profile.district}'")
            else:
                profile.district = None
        
        # Update phone
        if 'phone' in data:
            phone_value = data['phone']
            if phone_value and str(phone_value).strip():
                profile.phone = str(phone_value).strip()
                print(f"✅ Phone set to: '{profile.phone}'")
            else:
                profile.phone = None

        # ================= SAVE TO DATABASE =================
        profile.updated_at = datetime.utcnow()
        
        print(f"\n💾 About to commit profile:")
        print(f"   - name: {profile.name}")
        print(f"   - age: {profile.age}")
        print(f"   - height: {profile.height}")
        print(f"   - weight: {profile.weight}")
        print(f"   - college: {profile.college}")
        print(f"   - district: {profile.district}")
        print(f"   - phone: {profile.phone}")
        
        try:
            db.session.commit()
            print(f"✅ Database commit successful!")
        except Exception as commit_error:
            print(f"❌ Commit error: {str(commit_error)}")
            print(f"📋 Commit traceback: {traceback.format_exc()}")
            db.session.rollback()
            raise commit_error
        
        # Refresh to get the latest data from database
        db.session.refresh(profile)
        
        print(f"\n📊 After commit, values in database:")
        print(f"   - name: {profile.name}")
        print(f"   - age: {profile.age}")
        
        profile_dict = profile.to_dict()
        print(f"✅ Final profile dict: {profile_dict}")

        return jsonify({
            "success": True,
            "message": "Profile updated successfully",
            **profile_dict
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in upsert_profile: {str(e)}")
        print(f"📋 Traceback: {traceback.format_exc()}")
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": f"Error updating profile: {str(e)}"
        }), 500


# ================= FILE UPLOAD (For profile photo) =================
@profile_bp.route("/upload-photo", methods=["POST"])
@token_required
def upload_profile_photo(current_user):
    """Upload profile photo"""
    try:
        print(f"\n📍 POST /upload-photo endpoint called")
        print(f"👤 Current user ID: {current_user.id if hasattr(current_user, 'id') else 'NO ID'}")
        
        if not hasattr(current_user, 'id'):
            return jsonify({
                "success": False,
                "message": "User object is invalid"
            }), 401
        
        user_id = current_user.id
        
        if 'profile_photo' not in request.files:
            return jsonify({
                "success": False,
                "message": "No file provided"
            }), 400
        
        file = request.files['profile_photo']
        
        if file.filename == '':
            return jsonify({
                "success": False,
                "message": "No file selected"
            }), 400
        
        if not allowed_file(file.filename):
            return jsonify({
                "success": False,
                "message": f"File type not allowed. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
            }), 400
        
        # Get or create profile
        profile = UserProfile.query.get(user_id)
        if not profile:
            profile = UserProfile(user_id=user_id)
            db.session.add(profile)
        
        # Save file
        original_filename = secure_filename(file.filename)
        filename = f"{int(time.time())}_{user_id}_{original_filename}"
        
        static_dir = os.path.join(backend_root, 'static')
        if not os.path.exists(static_dir):
            os.makedirs(static_dir, exist_ok=True)
        
        filepath = os.path.join(static_dir, filename)
        file.save(filepath)
        
        print(f"✅ File saved: {filepath}")
        
        # Delete old photo if exists
        if profile.profile_photo:
            old_filepath = os.path.join(static_dir, profile.profile_photo)
            if os.path.exists(old_filepath):
                os.remove(old_filepath)
                print(f"🗑️  Deleted old photo: {old_filepath}")
        
        # Update profile
        profile.profile_photo = filename
        profile.updated_at = datetime.utcnow()
        db.session.commit()
        
        print(f"✅ Profile photo updated in database")
        
        return jsonify({
            "success": True,
            "message": "Profile photo uploaded successfully",
            "profile_photo": filename
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in upload_profile_photo: {str(e)}")
        print(f"📋 Traceback: {traceback.format_exc()}")
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": f"Error uploading photo: {str(e)}"
        }), 500


# ================= DELETE PROFILE PHOTO =================
@profile_bp.route("/photo", methods=["DELETE"])
@token_required
def delete_profile_photo(current_user):
    """Delete user's profile photo"""
    try:
        print(f"\n📍 DELETE /photo endpoint called")
        
        if not hasattr(current_user, 'id'):
            return jsonify({
                "success": False,
                "message": "User object is invalid"
            }), 401
        
        profile = UserProfile.query.get(current_user.id)
        
        if not profile or not profile.profile_photo:
            return jsonify({
                "success": False,
                "message": "No profile photo to delete"
            }), 404
        
        # Delete file from disk
        static_dir = os.path.join(backend_root, 'static')
        filepath = os.path.join(static_dir, profile.profile_photo)
        
        if os.path.exists(filepath):
            os.remove(filepath)
            print(f"🗑️  Deleted file: {filepath}")
        
        # Update database
        profile.profile_photo = None
        profile.updated_at = datetime.utcnow()
        db.session.commit()
        
        print(f"✅ Profile photo deleted from database")
        
        return jsonify({
            "success": True,
            "message": "Profile photo deleted successfully"
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in delete_profile_photo: {str(e)}")
        print(f"📋 Traceback: {traceback.format_exc()}")
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": f"Error deleting profile photo: {str(e)}"
        }), 500