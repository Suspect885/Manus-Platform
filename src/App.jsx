import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Sparkles, FileText, Languages, Zap, Users, Shield, Play, CheckCircle } from 'lucide-react'
import { TrialModal } from './components/TrialModal.jsx'
import { DashboardModal } from './components/DashboardModal.jsx'
import { SettingsDropdown } from './components/SettingsDropdown.jsx'
import './App.css'

function App() {
  const [language, setLanguage] = useState('ar')
  const [darkMode, setDarkMode] = useState(false)
  const [showTrialModal, setShowTrialModal] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  // تطبيق الوضع الليلي على الصفحة
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const content = {
    ar: {
      title: 'Manus',
      subtitle: 'منصة التعديل والملخصات بالذكاء الاصطناعي',
      description: 'موقع ويب سايد مختصر لتقديم تعديلات ممتازة للمنصات الاخرى وتقديم ملخصات ومختصرات ويقوم بالتصميم بالذكاء الاصطناعي بطريقة veo3 بجميع اللغات',
      features: {
        title: 'الميزات الرئيسية',
        items: [
          {
            icon: Sparkles,
            title: 'تقنية VEO3',
            description: 'استخدام أحدث تقنيات الذكاء الاصطناعي من Google لتوليد المحتوى',
            image: '/static/manus-illustrations/ai-content-editing.png'
          },
          {
            icon: FileText,
            title: 'تعديل وملخصات',
            description: 'تعديل المحتوى وإنشاء ملخصات احترافية للمنصات المختلفة',
            image: '/static/manus-illustrations/dashboard-interface-fixed.png'
          },
          {
            icon: Languages,
            title: 'دعم جميع اللغات',
            description: 'واجهة مستخدم تعليمية تدعم العربية والإنجليزية وجميع اللغات',
            image: '/static/manus-illustrations/multilingual-support.png'
          },
          {
            icon: Zap,
            title: 'سرعة فائقة',
            description: 'معالجة سريعة وفعالة للمحتوى باستخدام الذكاء الاصطناعي',
            image: '/static/manus-illustrations/hero-banner.png'
          }
        ]
      },
      trial: {
        title: 'ميزة تجريبية لمدة 3 أيام',
        description: 'جرب جميع الميزات مجاناً لمدة 3 أيام، وبعد انتهاء المدة يتم استقطاع المبالغ مباشرة',
        button: 'ابدأ التجربة المجانية'
      },
      pricing: {
        title: 'باقات الاشتراك',
        plans: [
          {
            name: 'الباقة الأساسية',
            price: '29',
            currency: 'ريال/شهر',
            features: ['تعديل 50 مقال شهرياً', 'ملخصات أساسية', 'دعم فني']
          },
          {
            name: 'الباقة المتقدمة',
            price: '59',
            currency: 'ريال/شهر',
            features: ['تعديل غير محدود', 'ملخصات متقدمة', 'تقنية VEO3', 'دعم أولوية']
          },
          {
            name: 'الباقة الاحترافية',
            price: '99',
            currency: 'ريال/شهر',
            features: ['جميع الميزات', 'API مخصص', 'تدريب شخصي', 'دعم 24/7']
          }
        ],
        image: '/static/manus-illustrations/subscription-plans.png'
      },
      cta: {
        title: 'ابدأ رحلتك مع Manus اليوم',
        description: 'انضم إلى آلاف المستخدمين الذين يثقون في Manus لتحسين محتواهم',
        button: 'ابدأ الآن'
      },
      buttons: {
        login: 'تسجيل الدخول',
        dashboard: 'لوحة التحكم',
        demo: 'شاهد العرض التوضيحي'
      }
    },
    en: {
      title: 'Manus',
      subtitle: 'AI-Powered Content Editing & Summarization Platform',
      description: 'A specialized website for providing excellent edits for other platforms and delivering summaries and abstracts using VEO3 AI technology in all languages',
      features: {
        title: 'Key Features',
        items: [
          {
            icon: Sparkles,
            title: 'VEO3 Technology',
            description: 'Using the latest Google AI technologies for content generation',
            image: '/static/manus-illustrations/ai-content-editing.png'
          },
          {
            icon: FileText,
            title: 'Editing & Summaries',
            description: 'Professional content editing and summary creation for different platforms',
            image: '/static/manus-illustrations/dashboard-interface-fixed.png'
          },
          {
            icon: Languages,
            title: 'All Languages Support',
            description: 'Educational user interface supporting Arabic, English, and all languages',
            image: '/static/manus-illustrations/multilingual-support.png'
          },
          {
            icon: Zap,
            title: 'Lightning Fast',
            description: 'Fast and efficient content processing using artificial intelligence',
            image: '/static/manus-illustrations/hero-banner.png'
          }
        ]
      },
      trial: {
        title: '3-Day Free Trial',
        description: 'Try all features free for 3 days, after which charges apply automatically',
        button: 'Start Free Trial'
      },
      pricing: {
        title: 'Subscription Plans',
        plans: [
          {
            name: 'Basic Plan',
            price: '29',
            currency: 'SAR/month',
            features: ['50 articles/month', 'Basic summaries', 'Technical support']
          },
          {
            name: 'Advanced Plan',
            price: '59',
            currency: 'SAR/month',
            features: ['Unlimited editing', 'Advanced summaries', 'VEO3 technology', 'Priority support']
          },
          {
            name: 'Professional Plan',
            price: '99',
            currency: 'SAR/month',
            features: ['All features', 'Custom API', 'Personal training', '24/7 support']
          }
        ],
        image: '/static/manus-illustrations/subscription-plans.png'
      },
      cta: {
        title: 'Start Your Journey with Manus Today',
        description: 'Join thousands of users who trust Manus to improve their content',
        button: 'Get Started'
      },
      buttons: {
        login: 'Login',
        dashboard: 'Dashboard',
        demo: 'Watch Demo'
      }
    }
  }

  const currentContent = content[language]

  const handleTrialStart = () => {
    setShowTrialModal(true)
  }

  const handleDashboardOpen = () => {
    setShowDashboard(true)
  }

  const handleDemo = () => {
    alert(language === 'ar' ? 'سيتم إضافة الفيديو التوضيحي قريباً' : 'Demo video coming soon')
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      {/* Header */}
      <header className={`backdrop-blur-md border-b sticky top-0 z-50 transition-colors duration-300 ${
        darkMode 
          ? 'bg-gray-900/80 border-gray-700' 
          : 'bg-white/80 border-gray-200'
      }`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img src="/static/manus-logo.png" alt="Manus Logo" className="w-8 h-8" />
            <span className={`text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}>
              {currentContent.title}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <SettingsDropdown 
              language={language} 
              setLanguage={setLanguage}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />
            <Button 
              variant="outline"
              onClick={handleDashboardOpen}
              className={darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-800' : ''}
            >
              {currentContent.buttons.dashboard}
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              {currentContent.buttons.login}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <Badge className={`mb-6 border-blue-200 transition-colors duration-300 ${
            darkMode 
              ? 'bg-gradient-to-r from-blue-900 to-purple-900 text-blue-200 border-blue-700' 
              : 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800'
          }`}>
            <Play className="w-4 h-4 mr-2" />
            {currentContent.trial.title}
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            {currentContent.subtitle}
          </h1>
          <p className={`text-xl mb-8 max-w-3xl mx-auto leading-relaxed transition-colors duration-300 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {currentContent.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-3"
              onClick={handleTrialStart}
            >
              {currentContent.trial.button}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className={`text-lg px-8 py-3 transition-colors duration-300 ${
                darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-800' : ''
              }`}
              onClick={handleDemo}
            >
              {currentContent.buttons.demo}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 transition-colors duration-300 ${
        darkMode ? 'bg-gray-800/50' : 'bg-white/50'
      }`}>
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {currentContent.features.title}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {currentContent.features.items.map((feature, index) => (
              <Card key={index} className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 backdrop-blur-sm ${
                darkMode ? 'bg-gray-800/80' : 'bg-white/80'
              }`}>
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    {feature.image ? (
                      <img src={feature.image} alt={feature.title} className="w-full h-full object-cover rounded-full" />
                    ) : (
                      <feature.icon className="w-8 h-8 text-blue-600" />
                    )}
                  </div>
                  <CardTitle className={`text-xl transition-colors duration-300 ${
                    darkMode ? 'text-gray-100' : 'text-gray-900'
                  }`}>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className={`text-center leading-relaxed transition-colors duration-300 ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {currentContent.pricing.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {currentContent.pricing.plans.map((plan, index) => (
              <Card key={index} className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 backdrop-blur-sm ${
                index === 1 
                  ? 'ring-2 ring-blue-500' + (darkMode ? ' bg-gradient-to-b from-blue-900 to-purple-900' : ' bg-gradient-to-b from-blue-50 to-purple-50')
                  : darkMode ? ' bg-gray-800/80' : ' bg-white/80'
              }`}>
                <CardHeader className="text-center">
                  {index === 1 && (
                    <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      {language === 'ar' ? 'الأكثر شعبية' : 'Most Popular'}
                    </Badge>
                  )}
                  <CardTitle className={`text-2xl transition-colors duration-300 ${
                    darkMode ? 'text-gray-100' : 'text-gray-900'
                  }`}>{plan.name}</CardTitle>
                  <div className="text-4xl font-bold text-blue-600 mt-4">
                    {plan.price}
                    <span className={`text-lg font-normal transition-colors duration-300 ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}> {plan.currency}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className={`transition-colors duration-300 ${
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full mt-6 ${
                      index === 1 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700' 
                        : darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-800 hover:bg-gray-900'
                    }`}
                    onClick={handleTrialStart}
                  >
                    {language === 'ar' ? 'اختر هذه الباقة' : 'Choose Plan'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <img src="/static/manus-illustrations/subscription-plans.png" alt="Subscription Plans" className="mx-auto rounded-lg shadow-xl max-w-full h-auto" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            {currentContent.cta.title}
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            {currentContent.cta.description}
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3"
            onClick={handleTrialStart}
          >
            {currentContent.cta.button}
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 transition-colors duration-300 ${
        darkMode ? 'bg-gray-900 text-white' : 'bg-gray-900 text-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src="/static/manus-logo.png" alt="Manus Logo" className="w-8 h-8" />
                <span className="text-xl font-bold">{currentContent.title}</span>
              </div>
              <p className="text-gray-400">
                {language === 'ar' ? 'منصة الذكاء الاصطناعي الرائدة للتعديل والملخصات' : 'Leading AI platform for editing and summarization'}
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{language === 'ar' ? 'الخدمات' : 'Services'}</h3>
              <ul className="space-y-2 text-gray-400">
                <li>{language === 'ar' ? 'تعديل المحتوى' : 'Content Editing'}</li>
                <li>{language === 'ar' ? 'الملخصات' : 'Summaries'}</li>
                <li>{language === 'ar' ? 'تقنية VEO3' : 'VEO3 Technology'}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{language === 'ar' ? 'الدعم' : 'Support'}</h3>
              <ul className="space-y-2 text-gray-400">
                <li>{language === 'ar' ? 'مركز المساعدة' : 'Help Center'}</li>
                <li>{language === 'ar' ? 'اتصل بنا' : 'Contact Us'}</li>
                <li>{language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{language === 'ar' ? 'الشركة' : 'Company'}</h3>
              <ul className="space-y-2 text-gray-400">
                <li>{language === 'ar' ? 'من نحن' : 'About Us'}</li>
                <li>{language === 'ar' ? 'الخصوصية' : 'Privacy'}</li>
                <li>{language === 'ar' ? 'الشروط' : 'Terms'}</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Manus. {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <TrialModal 
        isOpen={showTrialModal} 
        onClose={() => setShowTrialModal(false)} 
        language={language} 
      />
      <DashboardModal 
        isOpen={showDashboard} 
        onClose={() => setShowDashboard(false)} 
        language={language} 
      />
    </div>
  )
}

export default App

