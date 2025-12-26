import os
import sys
from flask import Blueprint, request, jsonify
from datetime import datetime, timedelta
from sqlalchemy import func, and_, or_
import traceback

# Path setup
backend_root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if backend_root not in sys.path:
    sys.path.insert(0, backend_root)

from extensions import db
from ml.routes.auth import token_required, admin_required
from ..models.anaemia import AnaemiaCheck
from ..models.pcod import PCODCheck
from ..models.combined import CombinedCheck
from ..models.users import User


admin_bp = Blueprint("admin", __name__)

# ================= HELPER FUNCTIONS =================
def get_date_filter(period):
    """Get datetime filter based on period"""
    now = datetime.utcnow()
    if period == 'today':
        return now.replace(hour=0, minute=0, second=0, microsecond=0)
    elif period == 'week':
        return now - timedelta(days=7)
    elif period == 'month':
        return now - timedelta(days=30)
    else:  # 'all'
        return datetime.min

# ================= DASHBOARD =================
@admin_bp.route("/dashboard", methods=["GET"])
@token_required
@admin_required
def get_dashboard(current_user):
    """Get admin dashboard statistics"""
    try:
        print(f"\n📊 Admin Dashboard requested by user {current_user.id}")
        
        period = request.args.get('period', 'week')
        date_filter = get_date_filter(period)
        
        # Total users
        total_users = User.query.count()
        
        # Count checks by type
        anemia_checks = AnemiaCheck.query.filter(
            AnemiaCheck.created_at >= date_filter
        ).count()
        
        pcod_checks = PCODCheck.query.filter(
            PCODCheck.created_at >= date_filter
        ).count()
        
        combined_checks = CombinedCheck.query.filter(
            CombinedCheck.created_at >= date_filter
        ).count()
        
        # Blockchain records (all verified records)
        blockchain_records = (
            AnemiaCheck.query.filter(AnemiaCheck.blockchain_verified == True).count() +
            PCODCheck.query.filter(PCODCheck.blockchain_verified == True).count() +
            CombinedCheck.query.filter(CombinedCheck.blockchain_verified == True).count()
        )
        
        # Get recent activity
        recent_anemia = AnemiaCheck.query.order_by(
            AnemiaCheck.created_at.desc()
        ).limit(5).all()
        
        recent_pcod = PCODCheck.query.order_by(
            PCODCheck.created_at.desc()
        ).limit(5).all()
        
        recent_combined = CombinedCheck.query.order_by(
            CombinedCheck.created_at.desc()
        ).limit(5).all()
        
        # Combine and sort recent activity
        recent_activity = []
        
        for check in recent_anemia:
            user = User.query.get(check.user_id)
            recent_activity.append({
                'id': check.id,
                'type': 'anemia',
                'userId': check.user_id,
                'userName': user.name if user else 'Unknown',
                'result': check.result,
                'timestamp': check.created_at.isoformat(),
                'verified': check.blockchain_verified or False
            })
        
        for check in recent_pcod:
            user = User.query.get(check.user_id)
            recent_activity.append({
                'id': check.id,
                'type': 'pcod',
                'userId': check.user_id,
                'userName': user.name if user else 'Unknown',
                'result': check.result,
                'timestamp': check.created_at.isoformat(),
                'verified': check.blockchain_verified or False
            })
        
        for check in recent_combined:
            user = User.query.get(check.user_id)
            recent_activity.append({
                'id': check.id,
                'type': 'combined',
                'userId': check.user_id,
                'userName': user.name if user else 'Unknown',
                'result': check.combined_result,
                'timestamp': check.created_at.isoformat(),
                'verified': check.blockchain_verified or False
            })
        
        # Sort by timestamp
        recent_activity.sort(key=lambda x: x['timestamp'], reverse=True)
        recent_activity = recent_activity[:10]  # Top 10
        
        # Cluster statistics (based on risk levels)
        cluster_stats = {
            'anemiaHighRisk': AnemiaCheck.query.filter(
                AnemiaCheck.result == 'High Risk',
                AnemiaCheck.created_at >= date_filter
            ).count(),
            'anemiaMediumRisk': AnemiaCheck.query.filter(
                AnemiaCheck.result == 'Medium Risk',
                AnemiaCheck.created_at >= date_filter
            ).count(),
            'anemiaLowRisk': AnemiaCheck.query.filter(
                AnemiaCheck.result == 'Low Risk',
                AnemiaCheck.created_at >= date_filter
            ).count(),
            'pcodHighRisk': PCODCheck.query.filter(
                PCODCheck.result == 'High Risk',
                PCODCheck.created_at >= date_filter
            ).count(),
            'pcodMediumRisk': PCODCheck.query.filter(
                PCODCheck.result == 'Medium Risk',
                PCODCheck.created_at >= date_filter
            ).count(),
            'pcodLowRisk': PCODCheck.query.filter(
                PCODCheck.result == 'Low Risk',
                PCODCheck.created_at >= date_filter
            ).count()
        }
        
        print(f"✅ Dashboard data compiled successfully")
        
        return jsonify({
            'success': True,
            'totalUsers': total_users,
            'anemiaChecks': anemia_checks,
            'pcodChecks': pcod_checks,
            'combinedChecks': combined_checks,
            'blockchainRecords': blockchain_records,
            'recentActivity': recent_activity,
            'clusterStats': cluster_stats
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in get_dashboard: {str(e)}")
        print(f"📋 Traceback: {traceback.format_exc()}")
        return jsonify({
            'success': False,
            'message': f'Error loading dashboard: {str(e)}'
        }), 500


# ================= CLUSTERING DATA =================
@admin_bp.route("/clustering/anemia", methods=["GET"])
@token_required
@admin_required
def get_anemia_clusters(current_user):
    """Get anemia clustering data"""
    try:
        print(f"\n🔬 Anemia clustering data requested")
        
        period = request.args.get('period', 'all')
        date_filter = get_date_filter(period)
        
        # Get all anemia checks with clustering info
        checks = AnemiaCheck.query.filter(
            AnemiaCheck.created_at >= date_filter
        ).all()
        
        clusters = []
        for check in checks:
            user = User.query.get(check.user_id)
            clusters.append({
                'id': check.id,
                'userId': check.user_id,
                'userName': user.name if user else 'Unknown',
                'hemoglobin': check.hemoglobin,
                'result': check.result,
                'cluster': check.cluster_label if hasattr(check, 'cluster_label') else None,
                'timestamp': check.created_at.isoformat(),
                'verified': check.blockchain_verified or False
            })
        
        return jsonify({
            'success': True,
            'clusters': clusters,
            'total': len(clusters)
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in get_anemia_clusters: {str(e)}")
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500


@admin_bp.route("/clustering/pcod", methods=["GET"])
@token_required
@admin_required
def get_pcod_clusters(current_user):
    """Get PCOD clustering data"""
    try:
        print(f"\n🔬 PCOD clustering data requested")
        
        period = request.args.get('period', 'all')
        date_filter = get_date_filter(period)
        
        checks = PCODCheck.query.filter(
            PCODCheck.created_at >= date_filter
        ).all()
        
        clusters = []
        for check in checks:
            user = User.query.get(check.user_id)
            clusters.append({
                'id': check.id,
                'userId': check.user_id,
                'userName': user.name if user else 'Unknown',
                'result': check.result,
                'cluster': check.cluster_label if hasattr(check, 'cluster_label') else None,
                'timestamp': check.created_at.isoformat(),
                'verified': check.blockchain_verified or False
            })
        
        return jsonify({
            'success': True,
            'clusters': clusters,
            'total': len(clusters)
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in get_pcod_clusters: {str(e)}")
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500


@admin_bp.route("/clustering/combined", methods=["GET"])
@token_required
@admin_required
def get_combined_clusters(current_user):
    """Get combined clustering data"""
    try:
        print(f"\n🔬 Combined clustering data requested")
        
        period = request.args.get('period', 'all')
        date_filter = get_date_filter(period)
        
        checks = CombinedCheck.query.filter(
            CombinedCheck.created_at >= date_filter
        ).all()
        
        clusters = []
        for check in checks:
            user = User.query.get(check.user_id)
            clusters.append({
                'id': check.id,
                'userId': check.user_id,
                'userName': user.name if user else 'Unknown',
                'anemiaResult': check.anemia_result,
                'pcodResult': check.pcod_result,
                'combinedResult': check.combined_result,
                'cluster': check.cluster_label if hasattr(check, 'cluster_label') else None,
                'timestamp': check.created_at.isoformat(),
                'verified': check.blockchain_verified or False
            })
        
        return jsonify({
            'success': True,
            'clusters': clusters,
            'total': len(clusters)
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in get_combined_clusters: {str(e)}")
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500


# ================= BLOCKCHAIN RECORDS =================
@admin_bp.route("/blockchain/records", methods=["GET"])
@token_required
@admin_required
def get_blockchain_records(current_user):
    """Get all blockchain records"""
    try:
        print(f"\n⛓️  Blockchain records requested")
        
        record_type = request.args.get('type', 'all')
        
        records = []
        
        if record_type in ['all', 'anemia']:
            anemia_records = AnemiaCheck.query.filter(
                AnemiaCheck.blockchain_hash != None
            ).all()
            
            for check in anemia_records:
                user = User.query.get(check.user_id)
                records.append({
                    'id': check.id,
                    'type': 'anemia',
                    'userId': check.user_id,
                    'userName': user.name if user else 'Unknown',
                    'hash': check.blockchain_hash,
                    'verified': check.blockchain_verified or False,
                    'timestamp': check.created_at.isoformat()
                })
        
        if record_type in ['all', 'pcod']:
            pcod_records = PCODCheck.query.filter(
                PCODCheck.blockchain_hash != None
            ).all()
            
            for check in pcod_records:
                user = User.query.get(check.user_id)
                records.append({
                    'id': check.id,
                    'type': 'pcod',
                    'userId': check.user_id,
                    'userName': user.name if user else 'Unknown',
                    'hash': check.blockchain_hash,
                    'verified': check.blockchain_verified or False,
                    'timestamp': check.created_at.isoformat()
                })
        
        if record_type in ['all', 'combined']:
            combined_records = CombinedCheck.query.filter(
                CombinedCheck.blockchain_hash != None
            ).all()
            
            for check in combined_records:
                user = User.query.get(check.user_id)
                records.append({
                    'id': check.id,
                    'type': 'combined',
                    'userId': check.user_id,
                    'userName': user.name if user else 'Unknown',
                    'hash': check.blockchain_hash,
                    'verified': check.blockchain_verified or False,
                    'timestamp': check.created_at.isoformat()
                })
        
        # Sort by timestamp
        records.sort(key=lambda x: x['timestamp'], reverse=True)
        
        return jsonify({
            'success': True,
            'records': records,
            'total': len(records)
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in get_blockchain_records: {str(e)}")
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500


# ================= ANALYTICS =================
@admin_bp.route("/analytics/overview", methods=["GET"])
@token_required
@admin_required
def get_analytics_overview(current_user):
    """Get analytics overview with trends"""
    try:
        print(f"\n📈 Analytics overview requested")
        
        period = request.args.get('period', 'month')
        days = 30 if period == 'month' else 7 if period == 'week' else 1
        
        # Daily trends
        trends = []
        for i in range(days):
            date = datetime.utcnow() - timedelta(days=i)
            start_of_day = date.replace(hour=0, minute=0, second=0, microsecond=0)
            end_of_day = start_of_day + timedelta(days=1)
            
            anemia_count = AnemiaCheck.query.filter(
                and_(
                    AnemiaCheck.created_at >= start_of_day,
                    AnemiaCheck.created_at < end_of_day
                )
            ).count()
            
            pcod_count = PCODCheck.query.filter(
                and_(
                    PCODCheck.created_at >= start_of_day,
                    PCODCheck.created_at < end_of_day
                )
            ).count()
            
            trends.append({
                'date': start_of_day.strftime('%Y-%m-%d'),
                'anemiaChecks': anemia_count,
                'pcodChecks': pcod_count,
                'total': anemia_count + pcod_count
            })
        
        trends.reverse()  # Oldest to newest
        
        # Risk distribution
        risk_distribution = {
            'anemia': {
                'high': AnemiaCheck.query.filter(AnemiaCheck.result == 'High Risk').count(),
                'medium': AnemiaCheck.query.filter(AnemiaCheck.result == 'Medium Risk').count(),
                'low': AnemiaCheck.query.filter(AnemiaCheck.result == 'Low Risk').count()
            },
            'pcod': {
                'high': PCODCheck.query.filter(PCODCheck.result == 'High Risk').count(),
                'medium': PCODCheck.query.filter(PCODCheck.result == 'Medium Risk').count(),
                'low': PCODCheck.query.filter(PCODCheck.result == 'Low Risk').count()
            }
        }
        
        return jsonify({
            'success': True,
            'trends': trends,
            'riskDistribution': risk_distribution
        }), 200
        
    except Exception as e:
        print(f"❌ ERROR in get_analytics_overview: {str(e)}")
        return jsonify({
            'success': False,
            'message': str(e)
        }), 500


# ================= TEST ENDPOINT =================
@admin_bp.route("/test", methods=["GET"])
def test_admin():
    """Test endpoint"""
    return jsonify({
        "status": "Admin routes working!",
        "timestamp": datetime.utcnow().isoformat()
    }), 200