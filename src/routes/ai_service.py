from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
import openai
import os

ai_bp = Blueprint('ai', __name__)

# تكوين OpenAI
openai.api_key = os.getenv('OPENAI_API_KEY')
openai.api_base = os.getenv('OPENAI_API_BASE', 'https://api.openai.com/v1')

@ai_bp.route('/edit-content', methods=['POST'])
@cross_origin()
def edit_content():
    """تعديل المحتوى للمنصات المختلفة"""
    try:
        data = request.get_json()
        content = data.get('content', '')
        platform = data.get('platform', 'general')
        language = data.get('language', 'ar')
        
        if not content:
            return jsonify({'error': 'المحتوى مطلوب'}), 400
        
        # تحديد التوجيهات حسب المنصة
        platform_prompts = {
            'instagram': 'قم بتحرير هذا المحتوى ليكون مناسباً لمنصة Instagram مع استخدام الهاشتاغات المناسبة',
            'tiktok': 'قم بتحرير هذا المحتوى ليكون مناسباً لمنصة TikTok مع التركيز على المحتوى الجذاب والقصير',
            'youtube': 'قم بتحرير هذا المحتوى ليكون مناسباً لمنصة YouTube مع عنوان جذاب ووصف مفصل',
            'twitter': 'قم بتحرير هذا المحتوى ليكون مناسباً لمنصة Twitter/X مع الحفاظ على حد الأحرف',
            'general': 'قم بتحسين وتحرير هذا المحتوى ليكون أكثر وضوحاً وجاذبية'
        }
        
        prompt = platform_prompts.get(platform, platform_prompts['general'])
        
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": f"أنت محرر محتوى محترف. {prompt}. اكتب باللغة {language}."},
                {"role": "user", "content": content}
            ],
            max_tokens=1000,
            temperature=0.7
        )
        
        edited_content = response.choices[0].message.content
        
        return jsonify({
            'success': True,
            'edited_content': edited_content,
            'platform': platform,
            'language': language
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

@ai_bp.route('/summarize', methods=['POST'])
@cross_origin()
def summarize_content():
    """إنشاء ملخص للمحتوى"""
    try:
        data = request.get_json()
        content = data.get('content', '')
        summary_type = data.get('type', 'brief')  # brief, detailed, bullet_points
        language = data.get('language', 'ar')
        
        if not content:
            return jsonify({'error': 'المحتوى مطلوب'}), 400
        
        # تحديد نوع الملخص
        summary_prompts = {
            'brief': 'اكتب ملخصاً موجزاً في فقرة واحدة',
            'detailed': 'اكتب ملخصاً مفصلاً يغطي النقاط الرئيسية',
            'bullet_points': 'اكتب ملخصاً على شكل نقاط رئيسية'
        }
        
        prompt = summary_prompts.get(summary_type, summary_prompts['brief'])
        
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": f"أنت خبير في تلخيص المحتوى. {prompt}. اكتب باللغة {language}."},
                {"role": "user", "content": f"لخص هذا المحتوى: {content}"}
            ],
            max_tokens=800,
            temperature=0.5
        )
        
        summary = response.choices[0].message.content
        
        return jsonify({
            'success': True,
            'summary': summary,
            'type': summary_type,
            'language': language
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

@ai_bp.route('/generate-hashtags', methods=['POST'])
@cross_origin()
def generate_hashtags():
    """توليد هاشتاغات للمحتوى"""
    try:
        data = request.get_json()
        content = data.get('content', '')
        platform = data.get('platform', 'instagram')
        language = data.get('language', 'ar')
        count = data.get('count', 10)
        
        if not content:
            return jsonify({'error': 'المحتوى مطلوب'}), 400
        
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": f"أنت خبير في وسائل التواصل الاجتماعي. قم بإنشاء {count} هاشتاغ مناسب لمنصة {platform} باللغة {language}. اكتب الهاشتاغات فقط مفصولة بمسافات."},
                {"role": "user", "content": f"أنشئ هاشتاغات لهذا المحتوى: {content}"}
            ],
            max_tokens=300,
            temperature=0.8
        )
        
        hashtags_text = response.choices[0].message.content
        hashtags = [tag.strip() for tag in hashtags_text.split() if tag.startswith('#')]
        
        return jsonify({
            'success': True,
            'hashtags': hashtags,
            'platform': platform,
            'language': language
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

@ai_bp.route('/veo3-enhance', methods=['POST'])
@cross_origin()
def veo3_enhance():
    """تحسين المحتوى باستخدام تقنية VEO3 المحاكاة"""
    try:
        data = request.get_json()
        content = data.get('content', '')
        enhancement_type = data.get('type', 'creativity')  # creativity, engagement, clarity
        language = data.get('language', 'ar')
        
        if not content:
            return jsonify({'error': 'المحتوى مطلوب'}), 400
        
        # محاكاة تقنية VEO3 باستخدام تحسينات متقدمة
        enhancement_prompts = {
            'creativity': 'استخدم تقنيات إبداعية متقدمة لجعل هذا المحتوى أكثر إبداعاً وتميزاً',
            'engagement': 'حسن هذا المحتوى ليكون أكثر جاذبية وتفاعلاً مع الجمهور',
            'clarity': 'اجعل هذا المحتوى أكثر وضوحاً ومفهومية للقراء'
        }
        
        prompt = enhancement_prompts.get(enhancement_type, enhancement_prompts['creativity'])
        
        response = openai.ChatCompletion.create(
            model="gpt-4",  # استخدام GPT-4 لمحاكاة VEO3
            messages=[
                {"role": "system", "content": f"أنت نظام ذكاء اصطناعي متقدم يحاكي تقنية VEO3. {prompt}. اكتب باللغة {language} مع التركيز على الجودة العالية والابتكار."},
                {"role": "user", "content": content}
            ],
            max_tokens=1200,
            temperature=0.9
        )
        
        enhanced_content = response.choices[0].message.content
        
        return jsonify({
            'success': True,
            'enhanced_content': enhanced_content,
            'enhancement_type': enhancement_type,
            'language': language,
            'technology': 'VEO3 Simulation'
        })
        
    except Exception as e:
        return jsonify({'error': f'حدث خطأ: {str(e)}'}), 500

