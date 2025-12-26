import os
import sys
from datetime import datetime

from flask import Blueprint, request, jsonify

# ================= PATH FIX =================
backend_root = os.path.dirname(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
)
if backend_root not in sys.path:
    sys.path.insert(0, backend_root)

from extensions import db
from ..models.anaemia import AnaemiaCheck
from .auth import token_required   # relative import to auth in same package


anemiabp = Blueprint("anemia", __name__)  # matches import in run.py


class AnaemiaAnalyzer:
    def __init__(self, data):
        self.hb = float(data.get("hemoglobin", 0))
        self.bmi = float(data.get("bmi", 0))
        self.age = int(data.get("age", 0))
        self.menstruation = data.get("heavy_periods", False) or data.get(
            "heavyperiods", False
        )
        self.diet = data.get("poor_diet", False) or data.get("poordiet", False)
        self.symptoms = data.get("symptoms", {})
        self.height = float(data.get("height", 0))
        self.weight = float(data.get("weight", 0))

        # New fields
        self.medical_history = data.get("medicalhistory", {})
        self.academic_info = data.get("academicinfo", {})

        self.score = 0
        self.risk_factors = []
        self.ai_insights = []

    def calculate_hemoglobin_score(self):
        if self.hb < 7:
            self.score += 40
            self.risk_factors.append("Critical: Severe anaemia detected (Hb < 7)")
        elif self.hb < 10:
            self.score += 30
            self.risk_factors.append("High: Moderate anaemia present (Hb 7-10)")
        elif self.hb < 11.9:
            self.score += 20
            self.risk_factors.append("Elevated: Mild anaemia detected (Hb 10-11.9)")
        elif self.hb < 12.5:
            self.score += 8
            self.risk_factors.append(
                "Borderline: Below normal range (Hb 11.9-12.5)"
            )
        return self

    def calculate_bmi_impact(self):
        if self.bmi < 16:
            self.score += 15
            self.risk_factors.append("Severe malnutrition (BMI < 16)")
            self.ai_insights.append(
                "Critical nutritional deficiency detected - immediate dietary intervention recommended"
            )
        elif self.bmi < 18.5:
            self.score += 10
            self.risk_factors.append("Underweight status linked to deficiency")
            self.ai_insights.append(
                "Low BMI correlates with increased anaemia risk in 73% of cases"
            )
        elif self.bmi > 28:
            self.score += 5
            self.risk_factors.append("Overweight may indicate dietary imbalance")
        return self

    def calculate_age_specific_risk(self):
        if 13 <= self.age <= 25:
            self.score += 5
        elif 26 <= self.age <= 50 and self.menstruation:
            self.score += 8
        elif self.age > 50:
            self.score -= 3
        return self

    def calculate_lifestyle_risk(self):
        if self.menstruation:
            self.score += 10
            self.risk_factors.append("Heavy menstrual bleeding (iron loss)")

        if self.diet:
            self.score += 8
            self.risk_factors.append("Poor dietary intake of iron and B12")

        if self.bmi < 18.5 and self.diet:
            self.score += 5
            self.risk_factors.append("Combined nutritional deficiency risk")

        return self

    def calculate_symptom_score(self):
        """Handle symptoms as dict with severity values or as list"""
        symptom_weights = {
            "tiredness": 5,
            "weakness": 5,
            "paleskin": 5,
            "pale_skin": 5,
            "dizziness": 7,
            "hairfall": 6,
            "hair_fall": 6,
            "pica": 8,
            "breathlessness": 10,
            "chestpain": 15,
            "chest_pain": 15,
        }

        if isinstance(self.symptoms, dict):
            for symptom_id, severity in self.symptoms.items():
                if severity and severity > 0:
                    weight = symptom_weights.get(symptom_id, 0)
                    if weight > 0:
                        weighted_score = (weight * severity) / 100
                        self.score += weighted_score
                        if severity >= 70 and weight >= 10:
                            self.risk_factors.append(
                                f"Severe symptom: {symptom_id.replace('_', ' ')}"
                            )
        elif isinstance(self.symptoms, list):
            for symptom in self.symptoms:
                weight = symptom_weights.get(symptom, 0)
                if weight > 0:
                    self.score += weight
                    if weight >= 10:
                        self.risk_factors.append(
                            f"Severe symptom: {symptom.replace('_', ' ')}"
                        )

        return self

    def calculate_medical_history_impact(self):
        if self.medical_history.get("frequentheadaches") or self.medical_history.get(
            "frequent_headaches"
        ):
            self.score += 5
            self.ai_insights.append(
                "Frequent headaches may indicate chronic oxygen deficiency"
            )

        if self.medical_history.get("frequentcold") or self.medical_history.get(
            "frequent_cold"
        ):
            self.score += 4
            self.ai_insights.append(
                "Recurring infections suggest weakened immunity due to low iron"
            )

        if self.medical_history.get("faintingepisodes") or self.medical_history.get(
            "fainting_episodes"
        ):
            self.score += 12
            self.risk_factors.append("Fainting episodes - severe concern")
            self.ai_insights.append(
                "Syncope episodes require immediate medical evaluation"
            )

        if self.medical_history.get("frequentinfections") or self.medical_history.get(
            "frequent_infections"
        ):
            self.score += 6
            self.ai_insights.append(
                "Compromised immune function correlates with nutritional deficiency"
            )

        return self

    def calculate_academic_impact(self):
        cgpa = (
            float(self.academic_info.get("cgpa", 0))
            if self.academic_info.get("cgpa")
            else 0
        )
        attendance = (
            float(self.academic_info.get("attendance", 0))
            if self.academic_info.get("attendance")
            else 0
        )

        if cgpa > 0 and cgpa < 6.0:
            self.ai_insights.append(
                "Low academic performance may be linked to cognitive effects of anaemia"
            )
            self.score += 3

        if attendance > 0 and attendance < 75:
            self.ai_insights.append(
                "Poor attendance pattern correlates with chronic fatigue symptoms"
            )
            self.score += 4

        return self

    def calculate_total_score(self):
        self.calculate_hemoglobin_score()
        self.calculate_bmi_impact()
        self.calculate_age_specific_risk()
        self.calculate_lifestyle_risk()
        self.calculate_symptom_score()
        self.calculate_medical_history_impact()
        self.calculate_academic_impact()

        self.score = min(self.score, 100)
        return self

    def get_risk_classification(self):
        if self.score < 15:
            return "Low"
        elif self.score < 40:
            return "Moderate"
        else:
            return "High"

    def generate_recommendations(self):
        risk_level = self.get_risk_classification()
        recommendations = []

        if risk_level == "Low":
            recommendations = [
                "Maintain iron-rich diet: green leafy vegetables, jaggery, dates, fortified cereals",
                "Consume vitamin C sources to enhance iron absorption",
                "Aim for 3 meals daily with protein at each meal",
                "Get annual hemoglobin screening",
                "Maintain regular physical activity (30 mins/day)",
            ]
        elif risk_level == "Moderate":
            recommendations = [
                "Increase iron intake: meat/poultry or legumes plus vitamin C",
                "Include folic acid rich foods: spinach, beetroot, chickpeas, peanuts",
                "Avoid tea/coffee immediately after meals (reduces iron absorption)",
                "Consult healthcare provider for blood test confirmation",
                "Consider iron supplementation if recommended by doctor",
                "Recheck hemoglobin levels in 3 months",
            ]
        else:
            recommendations = [
                "URGENT: Schedule immediate medical consultation",
                "Get comprehensive blood work: Hemoglobin, Hematocrit, Ferritin, B12, Folate",
                "Do not self-medicate; iron supplements need medical supervision",
                "Track menstrual bleeding patterns if applicable",
                "Maintain food diary to identify dietary gaps",
                "Follow-up testing within 2-4 weeks after treatment start",
            ]

        if self.menstruation and risk_level != "Low":
            recommendations.append(
                "Discuss menstrual management options with gynecologist"
            )

        if self.diet and risk_level != "Low":
            recommendations.append("Consult nutritionist for meal planning")

        attendance = (
            float(self.academic_info.get("attendance", 0))
            if self.academic_info.get("attendance")
            else 0
        )
        if attendance > 0 and attendance < 80 and risk_level != "Low":
            recommendations.append(
                "Address fatigue-related absenteeism with health support"
            )

        return recommendations

    def get_hemoglobin_reference(self):
        if self.hb < 7:
            return "Severe Anaemia"
        elif self.hb < 10:
            return "Moderate Anaemia"
        elif self.hb < 12:
            return "Mild Anaemia"
        elif self.hb < 12.5:
            return "Borderline Low"
        else:
            return "Normal"


@anemiabp.route("/check", methods=["POST", "OPTIONS"])
@token_required
def check_anemia(current_user):
    """Anaemia detection endpoint with database storage"""
    if request.method == "OPTIONS":
        return jsonify({"message": "OK"}), 200

    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "No data provided"}), 400

        required_fields = ["hemoglobin", "bmi", "age", "height", "weight"]
        missing_fields = [field for field in required_fields if field not in data]

        if missing_fields:
            return (
                jsonify(
                    {
                        "success": False,
                        "error": "Missing required fields",
                        "missing": missing_fields,
                        "required": required_fields,
                    }
                ),
                400,
            )

        analyzer = AnaemiaAnalyzer(data)
        analyzer.calculate_total_score()

        risk_level = analyzer.get_risk_classification()
        recommendations = analyzer.generate_recommendations()

        try:
            anemia_check = AnaemiaCheck(
                user_id=current_user.id,
                age=analyzer.age,
                gender=data.get("gender", "female"),
                hemoglobin=analyzer.hb,
                mch=data.get("mch"),
                mchc=data.get("mchc"),
                mcv=data.get("mcv"),
                result=analyzer.get_hemoglobin_reference(),
                confidence=round(analyzer.score, 2),
                risk_level=risk_level,
            )
            db.session.add(anemia_check)
            db.session.commit()
        except Exception:
            db.session.rollback()

        response = {
            "success": True,
            "risk_score": round(analyzer.score, 1),
            "risk_level": risk_level,
            "hemoglobin_status": analyzer.get_hemoglobin_reference(),
            "hemoglobin_value": f"{analyzer.hb} g/dL",
            "bmi_value": f"{analyzer.bmi}",
            "recommendations": recommendations,
            "risk_factors": analyzer.risk_factors[:5],
            "ai_insights": analyzer.ai_insights,
            "medical_note": (
                "AI predictions are assistive only and NOT a medical diagnosis. "
                "Please consult a healthcare professional for accurate diagnosis and treatment."
            ),
            "timestamp": datetime.now().isoformat(),
            "user_profile": {
                "age": analyzer.age,
                "bmi": analyzer.bmi,
                "height": analyzer.height,
                "weight": analyzer.weight,
                "status": "Female (reproductive age)"
                if 13 <= analyzer.age <= 50
                else "Other",
            },
        }

        return jsonify(response), 200

    except ValueError as e:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "Invalid data format",
                    "message": str(e),
                }
            ),
            400,
        )
    except Exception as e:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "An error occurred during analysis",
                    "message": str(e),
                }
            ),
            500,
        )


@anemiabp.route("/history", methods=["GET"])
@token_required
def get_anemia_history(current_user):
    try:
        checks = (
            AnaemiaCheck.query.filter_by(user_id=current_user.id)
            .order_by(AnaemiaCheck.created_at.desc())
            .all()
        )
        return (
            jsonify(
                {
                    "success": True,
                    "count": len(checks),
                    "history": [check.to_dict() for check in checks],
                }
            ),
            200,
        )
    except Exception as e:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "Failed to fetch history",
                    "message": str(e),
                }
            ),
            500,
        )


@anemiabp.route("/education", methods=["GET", "OPTIONS"])
def get_education():
    if request.method == "OPTIONS":
        return jsonify({"message": "OK"}), 200

    content = {
        "success": True,
        "definition": "Anaemia is a condition with insufficient red blood cells or hemoglobin to carry adequate oxygen to tissues.",
        "common_causes": [
            "Iron deficiency (most common)",
            "Vitamin B12 deficiency",
            "Folic acid deficiency",
            "Blood loss (menstruation, injury)",
            "Chronic diseases",
            "Inherited conditions",
        ],
        "symptoms": [
            "Fatigue and weakness",
            "Pale skin and mucous membranes",
            "Shortness of breath",
            "Dizziness or lightheadedness",
            "Cold hands and feet",
            "Brittle nails and hair loss",
            "Rapid or irregular heartbeat",
        ],
        "prevention": [
            "Balanced diet with iron, B12, and folate",
            "Regular health checkups",
            "Manage menstrual health",
            "Adequate nutrition during pregnancy",
            "Avoid excessive blood donation",
        ],
    }
    return jsonify(content), 200


@anemiabp.route("/test", methods=["GET"])
def test_route():
    return (
        jsonify(
            {
                "success": True,
                "message": "Anaemia blueprint is working!",
                "available_endpoints": [
                    "POST /api/anemia/check (requires auth)",
                    "GET /api/anemia/history (requires auth)",
                    "GET /api/anemia/education",
                    "GET /api/anemia/test",
                ],
            }
        ),
        200,
    )
