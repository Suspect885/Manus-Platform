from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from datetime import datetime, timedelta
import uuid

subscription_bp = Blueprint('subscription', __name__)

# محاكاة قاعدة بيانات للاشتراكات
subscriptions_db = {}
trial_users = {}

@subscription_bp.route('/plans', methods=['GET'])
@cross_origin()
def get_plans():
    """الحصول على باقات الاشتراك المتاحة"""
    plans = {
        'ar': [
            {
                'id': 'basic',
                'name': 'الباقة الأساسية',
                'price': 29,
                'currency': 'ريال/شهر',
                'features': [
                    'تعديل 50 مقال شهرياً',
                    'ملخصات أساسية',
                    'دعم فني',
                    'دعم جميع اللغات'
                ],
                'limits': {
                    'monthly_edits': 50,
                    'summary_length': 'basic',
                    'veo3_access': False
                }
            },
            {
                'id': 'advanced',
                'name': 'الباقة المتقدمة',
                'price': 59,
                'currency': 'ريال/شهر',
                'features': [
                    'تعديل غير محدود',
                    'ملخصات متقدمة',
                    'تقنية VEO3',
                    'دعم أولوية',
                    'هاشتاغات ذكية'
                ],
                'limits': {
                    'monthly_edits': -1,  # غير محدود
                    'summary_length': 'advanced',
                    'veo3_access': True
                },
                'popular': True
            },
            {
                'id': 'professional',
                'name': 'الباقة الاحترافية',
                'price': 99,
                'currency': 'ريال/شهر',
                'features': [
                    'جميع الميزات',
                    'API مخصص',
                    'تدريب شخصي',
                    'دعم 24/7',
                    'تحليلات متقدمة'
                ],
                'limits': {
                    'monthly_edits': -1,
                    'summary_length': 'professional',
                    'veo3_access': True,
                    'api_access': True
                }
            }
        ],
        'en': [
            {
                'id': 'basic',
                'name': 'Basic Plan',
                'price': 29,
                'currency': 'SAR/month',
                'features': [
                    '50 articles/month',
                    'Basic summaries',
                    'Technical support',
                    'All languages support'
                ],
                'limits': {
                    'monthly_edits': 50,
                    'summary_length': 'basic',
                    'veo3_access': False
                }
            },
            {
                'id': 'advanced',
                'name': 'Advanced Plan',
                'price': 59,
                'currency': 'SAR/month',
                'features': [
                    'Unlimited editing',
                    'Advanced summaries',
                    'VEO3 technology',
                    'Priority support',
                    'Smart hashtags'
                ],
                'limits': {
                    'monthly_edits': -1,
                    'summary_length': 'advanced',
                    'veo3_access': True
                },
                'popular': True
            },
            {
                'id': 'professional',
                'name': 'Professional Plan',
                'price': 99,
                'currency': 'SAR/month',
                'features': [
                    'All features',
                    'Custom API',
                    'Personal training',
                    '24/7 support',
                    'Advanced analytics'
                ],
                'limits': {
                    'monthly_edits': -1,
                    'summary_length': 'professional',
                    'veo3_access': True,
                    'api_access': True
                }
            }
        ]
    }
    
    language = request.args.get('lang', 'ar')
    return jsonify({
        'success': True,
        'plans': plans.get(language, plans['ar'])
    })

@subscription_bp.route('/start-trial', methods=['POST'])
@cross_origin()
def start_trial():
    """بدء التجربة المجانية لمدة 3 أيام"""
    try:
        data = request.get_json()
        email = data.get('email', '')
        name = data.get('name', '')
        
        if not email:
            return jsonify({'error': 'البريد الإلكتروني مطلوب'}), 400
        
        # التحقق من وجود تجربة سابقة
        if email in trial_users:
            return jsonify({'error': 'لقد استخدمت التجربة المجانية من قبل'}), 400
        
        # إنشاء تجربة جديدة
        trial_id = str(uuid.uuid4())
        trial_start = datetime.now()
        trial_end = trial_start + timedelta(days=3)
        
        trial_users[email] = {
            'trial_id': trial_id,
            'name': name,
            'email': email,
            'start_date': trial_start.isoformat(),
            'end_date': trial_end.isoformat(),
            'status': 'active',
            'usage': {
                'edits_count': 0,
                'summaries_count': 0,
                'veo3_usage': 0
            }
        }
        
        return jsonify({
            'success': True,
            'trial_id': trial_id,
            'message': 'تم بدء التجربة المجانية بنجاح',
            'trial_end': trial_end.isoformat(),
            'days_remaining': 3
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

@subscription_bp.route('/trial-status/<email>', methods=['GET'])
@cross_origin()
def get_trial_status(email):
    """الحصول على حالة التجربة المجانية"""
    try:
        if email not in trial_users:
            return jsonify({
                'success': True,
                'has_trial': False,
                'eligible_for_trial': True
            })
        
        trial = trial_users[email]
        trial_end = datetime.fromisoformat(trial['end_date'])
        now = datetime.now()
        
        if now > trial_end:
            trial['status'] = 'expired'
            days_remaining = 0
            is_active = False
        else:
            days_remaining = (trial_end - now).days
            is_active = True
        
        return jsonify({
            'success': True,
            'has_trial': True,
            'is_active': is_active,
            'days_remaining': days_remaining,
            'trial_end': trial['end_date'],
            'usage': trial['usage'],
            'eligible_for_trial': False
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

@subscription_bp.route('/subscribe', methods=['POST'])
@cross_origin()
def subscribe():
    """الاشتراك في باقة مدفوعة"""
    try:
        data = request.get_json()
        email = data.get('email', '')
        plan_id = data.get('plan_id', '')
        payment_method = data.get('payment_method', 'card')
        
        if not email or not plan_id:
            return jsonify({'error': 'البريد الإلكتروني ومعرف الباقة مطلوبان'}), 400
        
        # محاكاة معالجة الدفع
        subscription_id = str(uuid.uuid4())
        start_date = datetime.now()
        end_date = start_date + timedelta(days=30)  # اشتراك شهري
        
        subscriptions_db[email] = {
            'subscription_id': subscription_id,
            'email': email,
            'plan_id': plan_id,
            'start_date': start_date.isoformat(),
            'end_date': end_date.isoformat(),
            'status': 'active',
            'payment_method': payment_method,
            'auto_renew': True
        }
        
        # إنهاء التجربة المجانية إذا كانت موجودة
        if email in trial_users:
            trial_users[email]['status'] = 'converted'
        
        return jsonify({
            'success': True,
            'subscription_id': subscription_id,
            'message': 'تم الاشتراك بنجاح',
            'plan_id': plan_id,
            'next_billing_date': end_date.isoformat()
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

@subscription_bp.route('/subscription-status/<email>', methods=['GET'])
@cross_origin()
def get_subscription_status(email):
    """الحصول على حالة الاشتراك"""
    try:
        if email not in subscriptions_db:
            return jsonify({
                'success': True,
                'has_subscription': False,
                'is_active': False
            })
        
        subscription = subscriptions_db[email]
        end_date = datetime.fromisoformat(subscription['end_date'])
        now = datetime.now()
        
        if now > end_date:
            subscription['status'] = 'expired'
            is_active = False
        else:
            is_active = True
        
        return jsonify({
            'success': True,
            'has_subscription': True,
            'is_active': is_active,
            'subscription': subscription
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

@subscription_bp.route('/usage/<email>', methods=['POST'])
@cross_origin()
def track_usage(email):
    """تتبع استخدام الخدمات"""
    try:
        data = request.get_json()
        service_type = data.get('type', '')  # edit, summary, veo3
        
        # تحديث استخدام التجربة المجانية
        if email in trial_users:
            usage = trial_users[email]['usage']
            if service_type == 'edit':
                usage['edits_count'] += 1
            elif service_type == 'summary':
                usage['summaries_count'] += 1
            elif service_type == 'veo3':
                usage['veo3_usage'] += 1
        
        return jsonify({
            'success': True,
            'message': 'تم تسجيل الاستخدام'
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

