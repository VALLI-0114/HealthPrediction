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
from ..models.combined import CombinedCheck      # relative import to models
from .anemia import AnaemiaAnalyzer              # relative imports within routes pkg
from .pcod import PCODAnalyzer
from .auth import token_required


combinedbp = Blueprint("combined", __name__)  # matches run.py import


@combinedbp.route("/check", methods=["POST"])
@token_required
def combined_check(current_user):
    """Combined Anaemia + PCOD check with database storage"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "No data provided"}), 400

        anemia_data = data.copy()
        pcod_data = data.copy()

        anemia_data["symptoms"] = data.get("anaemia_symptoms", {})
        pcod_data["symptoms"] = data.get("pcod_symptoms", {})

        anemia = AnaemiaAnalyzer(anemia_data)
        anemia.calculate_total_score()

        pcod = PCODAnalyzer(pcod_data)
        pcod.analyze()

        anemia_risk = anemia.get_risk_classification()
        pcod_risk = pcod.risk_level()

        if anemia_risk == "High" and pcod_risk == "High":
            final_status = "High Risk: Anaemia + PCOD"
            overall_risk = "High"
        elif anemia_risk == "High":
            final_status = "High Risk: Anaemia"
            overall_risk = "High"
        elif pcod_risk == "High":
            final_status = "High Risk: PCOD"
            overall_risk = "High"
        elif anemia_risk == "Moderate" or pcod_risk == "Moderate":
            final_status = "Moderate Risk"
            overall_risk = "Moderate"
        else:
            final_status = "Normal / Low Risk"
            overall_risk = "Low"

        if overall_risk == "High":
            combined_recommendations = [
                "URGENT: Comprehensive medical evaluation required",
                "Consult both gynecologist and hematologist",
                "Complete blood work + hormonal panel + pelvic ultrasound",
                "Nutritionist consultation for integrated meal plan",
                "Address lifestyle factors immediately",
            ]
        elif overall_risk == "Moderate":
            combined_recommendations = [
                "Schedule medical checkup within 2 weeks",
                "Blood tests for both anemia and hormones",
                "Adopt balanced diet rich in iron and low-GI foods",
                "Regular exercise (30 mins/day)",
                "Track symptoms and menstrual patterns",
            ]
        else:
            combined_recommendations = [
                "Continue healthy lifestyle habits",
                "Regular health monitoring",
                "Balanced nutrition",
                "Annual health checkups",
            ]

        # Save to DB
        try:
            combined_check_obj = CombinedCheck(
                user_id=current_user.id,
                age=anemia.age,
                gender=data.get("gender", "female"),
                hemoglobin=anemia.hb,
                bmi=pcod.bmi,
                overall_risk=overall_risk,
                anemia_risk_level=anemia_risk,
                pcod_risk_level=pcod_risk,
                recommendations="\n".join(combined_recommendations),
            )
            db.session.add(combined_check_obj)
            db.session.commit()
        except Exception:
            db.session.rollback()

        return (
            jsonify(
                {
                    "success": True,
                    "final_status": final_status,
                    "overall_risk": overall_risk,
                    "anaemia": {
                        "risk_score": round(anemia.score, 1),
                        "risk_level": anemia_risk,
                        "hemoglobin_status": anemia.get_hemoglobin_reference(),
                        "hemoglobin_value": f"{anemia.hb} g/dL",
                        "risk_factors": anemia.risk_factors[:5],
                        "recommendations": anemia.generate_recommendations(),
                        "ai_insights": anemia.ai_insights,
                    },
                    "pcod": {
                        "risk_score": pcod.score,
                        "risk_level": pcod_risk,
                        "risk_factors": pcod.risk_factors[:6],
                        "recommendations": pcod.recommendations(),
                    },
                    "combined_recommendations": combined_recommendations,
                    "medical_note": (
                        "AI screening is NOT a medical diagnosis. "
                        "Please consult certified doctors for proper evaluation and treatment."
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
                    "success": False,
                    "error": "Combined analysis failed",
                    "message": str(e),
                }
            ),
            500,
        )


@combinedbp.route("/history", methods=["GET"])
@token_required
def get_combined_history(current_user):
    try:
        checks = (
            CombinedCheck.query.filter_by(user_id=current_user.id)
            .order_by(CombinedCheck.created_at.desc())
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


@combinedbp.route("/statistics", methods=["GET"])
@token_required
def get_combined_statistics(current_user):
    try:
        checks = (
            CombinedCheck.query.filter_by(user_id=current_user.id)
            .order_by(CombinedCheck.created_at.asc())
            .all()
        )

        if not checks:
            return (
                jsonify(
                    {
                        "success": True,
                        "message": "No data available yet",
                        "statistics": None,
                    }
                ),
                200,
            )

        total_checks = len(checks)
        latest_check = checks[-1]

        risk_distribution = {
            "Low": sum(1 for c in checks if c.overall_risk == "Low"),
            "Moderate": sum(1 for c in checks if c.overall_risk == "Moderate"),
            "High": sum(1 for c in checks if c.overall_risk == "High"),
        }

        anemia_trend = [
            {
                "date": c.created_at.isoformat(),
                "risk_level": c.anemia_risk_level,
                "hemoglobin": c.hemoglobin,
            }
            for c in checks
        ]

        pcod_trend = [
            {
                "date": c.created_at.isoformat(),
                "risk_level": c.pcod_risk_level,
                "bmi": c.bmi,
            }
            for c in checks
        ]

        return (
            jsonify(
                {
                    "success": True,
                    "statistics": {
                        "total_checks": total_checks,
                        "latest_overall_risk": latest_check.overall_risk,
                        "risk_distribution": risk_distribution,
                        "anemia_trend": anemia_trend,
                        "pcod_trend": pcod_trend,
                        "latest_check": latest_check.to_dict(),
                    },
                }
            ),
            200,
        )

    except Exception as e:
        return (
            jsonify(
                {
                    "success": False,
                    "error": "Failed to fetch statistics",
                    "message": str(e),
                }
            ),
            500,
        )


@combinedbp.route("/test", methods=["GET"])
def test_route():
    return (
        jsonify(
            {
                "success": True,
                "message": "Combined check blueprint is working!",
                "available_endpoints": [
                    "POST /api/combined/check (requires auth)",
                    "GET /api/combined/history (requires auth)",
                    "GET /api/combined/statistics (requires auth)",
                    "GET /api/combined/test",
                ],
            }
        ),
        200,
    )
