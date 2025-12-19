@auth_bp.route("/signup", methods=["POST"])
def signup():
    data = request.json

    user = User(
        name=data["name"],
        roll=data["roll"],
        age=data["age"],
        password=hash_password(data["password"])
    )

    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "User created"}), 201
