from datetime import datetime

from flask import Blueprint, request, jsonify

from ml.routes.auth import token_required

pcod_bp = Blueprint("pcod", __name__)  # no url_prefix here; run.py sets it


class PCODAnalyzer:
    def __init__(self, data):
        # BASIC
        self.age = int(data.get("age", 0))
        self.height = float(data.get("height", 0))
        self.weight = float(data.get("weight", 0))
        self.bmi = float(data.get("bmi", 0))

        # MENSTRUAL
        self.cycle_regularity = data.get("cycle_regularity", "regular")
        self.cycle_length = int(data.get("cycle_length", 28))
        self.bleeding_days = int(data.get("bleeding_days", 5))

        # SYMPTOMS (0–100 sliders)
        self.symptoms = data.get("symptoms", {})

        # LIFESTYLE
        self.weight_gain = data.get("weight_gain", False)
        self.difficulty_losing_weight = data.get("difficulty_losing_weight", False)
        self.fertility_issues = data.get("fertility_issues", False)
        self.pcos_family_history = data.get("pcos_family_history", False)
        self.stress_level = data.get("stress_level", "moderate")
        self.sleep_hours = float(data.get("sleep_hours", 0))
        self.exercise_frequency = data.get("exercise_frequency", "2-3")

        self.score = 0
        self.risk_factors = []

    def bmi_score(self):
        if self.bmi >= 30:
            self.score += 20
            self.risk_factors.append(f"Obesity (BMI {self.bmi})")
        elif self.bmi >= 25:
            self.score += 12
            self.risk_factors.append(f"Overweight (BMI {self.bmi})")

    def menstrual_score(self):
        if self.cycle_regularity == "very_irregular":
            self.score += 25
            self.risk_factors.append("Very irregular menstrual cycles")
        elif self.cycle_regularity == "slightly_irregular":
            self.score += 15
            self.risk_factors.append("Slightly irregular menstrual cycles")
        elif self.cycle_regularity == "absent":
            self.score += 30
            self.risk_factors.append("Absent periods (amenorrhea)")

        if self.cycle_length > 35 or self.cycle_length < 21:
            self.score += 10
            self.risk_factors.append(
                f"Abnormal cycle length ({self.cycle_length} days)"
            )

    def symptom_severity_score(self):
        weights = {
            "irregular_periods": 12,
            "excessive_hair": 10,
            "acne": 8,
            "hair_loss": 10,
            "dark_skin_patches": 8,
            "mood_swings": 6,
            "fatigue": 6,
            "pelvic_pain": 6,
        }

        for symptom, severity in self.symptoms.items():
            if severity > 0:
                impact = (weights.get(symptom, 0) * severity) / 100
                self.score += impact
                if severity >= 70:
                    self.risk_factors.append(
                        f"Severe {symptom.replace('_', ' ')}"
                    )

    def lifestyle_score(self):
        if self.weight_gain:
            self.score += 6
            self.risk_factors.append("Unexplained weight gain")

        if self.difficulty_losing_weight:
            self.score += 6
            self.risk_factors.append("Difficulty losing weight")

        if self.fertility_issues:
            self.score += 12
            self.risk_factors.append("Fertility issues")

        if self.pcos_family_history:
            self.score += 12
            self.risk_factors.append("Family history of PCOD")

        if self.stress_level == "high":
            self.score += 6
            self.risk_factors.append("High stress levels")

        if self.sleep_hours and self.sleep_hours < 6:
            self.score += 6
            self.risk_factors.append("Poor sleep (<6 hours)")

        if self.exercise_frequency == "sedentary":
            self.score += 8
            self.risk_factors.append("Sedentary lifestyle")

    def age_adjustment(self):
        if self.age < 20:
            self.score -= 5
        elif self.age > 35:
            self.score += 5

    def analyze(self):
        self.bmi_score()
        self.menstrual_score()
        self.symptom_severity_score()
        self.lifestyle_score()
        self.age_adjustment()
        self.score = max(0, min(round(self.score, 1), 100))

    def risk_level(self):
        if self.score < 20:
            return "Low"
        elif self.score < 50:
            return "Moderate"
        return "High"

    def recommendations(self):
        level = self.risk_level()
        if level == "Low":
            return [
                "Maintain a healthy diet and regular exercise",
                "Track menstrual cycles monthly",
                "Annual gynecological check-up",
            ]
        elif level == "Moderate":
            return [
                "Consult a gynecologist",
                "Hormonal blood tests (LH, FSH, Testosterone)",
                "Adopt low glycemic index diet",
                "Increase physical activity",
                "Stress management & proper sleep",
            ]
        else:
            return [
                "URGENT gynecologist consultation",
                "Pelvic ultrasound",
                "Full hormonal panel",
                "Insulin resistance screening",
                "Nutritionist-guided weight management",
                "Fertility assessment if planning pregnancy",
            ]


@pcod_bp.route("/check", methods=["POST"])
@token_required
def check_pcod(current_user):
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400

        analyzer = PCODAnalyzer(data)
        analyzer.analyze()

        return (
            jsonify(
                {
                    "risk_score": analyzer.score,
                    "risk_level": analyzer.risk_level(),
                    "risk_factors": analyzer.risk_factors[:8],
                    "recommendations": analyzer.recommendations(),
                    "medical_note": (
                        "This AI screening is NOT a medical diagnosis. "
                        "Please consult a certified gynecologist for confirmation."
                    ),
                    "timestamp": datetime.utcnow().isoformat(),
                }
            ),
            200,
        )

    except Exception as e:
        return (
            jsonify(
                {
                    "error": "PCOD analysis failed",
                    "message": str(e),
                }
            ),
            500,
        )
