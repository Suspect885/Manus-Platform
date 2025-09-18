import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { X, CheckCircle, AlertCircle } from 'lucide-react'

export function TrialModal({ isOpen, onClose, language }) {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const content = {
    ar: {
      title: 'ابدأ التجربة المجانية',
      subtitle: 'جرب جميع ميزات Manus مجاناً لمدة 3 أيام',
      nameLabel: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني',
      startButton: 'بدء التجربة',
      cancelButton: 'إلغاء',
      successTitle: 'تم بدء التجربة بنجاح!',
      successMessage: 'ستتلقى رسالة تأكيد على بريدك الإلكتروني قريباً',
      features: [
        'تعديل غير محدود للمحتوى',
        'ملخصات متقدمة',
        'تقنية VEO3',
        'دعم جميع اللغات'
      ]
    },
    en: {
      title: 'Start Free Trial',
      subtitle: 'Try all Manus features free for 3 days',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      startButton: 'Start Trial',
      cancelButton: 'Cancel',
      successTitle: 'Trial Started Successfully!',
      successMessage: 'You will receive a confirmation email shortly',
      features: [
        'Unlimited content editing',
        'Advanced summaries',
        'VEO3 technology',
        'All languages support'
      ]
    }
  }

  const currentContent = content[language]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/subscription/start-trial', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (data.success) {
        setSuccess(true)
      } else {
        setError(data.error || 'حدث خطأ غير متوقع')
      }
    } catch (err) {
      setError('فشل في الاتصال بالخادم')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader className="relative">
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-2 top-2"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </Button>
          <CardTitle className="text-center text-xl">
            {currentContent.title}
          </CardTitle>
          <CardDescription className="text-center">
            {currentContent.subtitle}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {success ? (
            <div className="text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h3 className="text-lg font-semibold text-green-700">
                {currentContent.successTitle}
              </h3>
              <p className="text-gray-600">
                {currentContent.successMessage}
              </p>
              <Button onClick={onClose} className="w-full">
                {language === 'ar' ? 'إغلاق' : 'Close'}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">{currentContent.nameLabel}</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{currentContent.emailLabel}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">
                  {language === 'ar' ? 'ما ستحصل عليه:' : 'What you get:'}
                </h4>
                <ul className="space-y-1">
                  {currentContent.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-blue-700">
                      <CheckCircle className="w-4 h-4 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {error && (
                <div className="flex items-center text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  {error}
                </div>
              )}

              <div className="flex space-x-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1"
                >
                  {currentContent.cancelButton}
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  {isLoading ? (language === 'ar' ? 'جاري التحميل...' : 'Loading...') : currentContent.startButton}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

