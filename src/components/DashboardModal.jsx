import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { X, FileText, Hash, Sparkles, Copy, Download } from 'lucide-react'

export function DashboardModal({ isOpen, onClose, language }) {
  const [activeTab, setActiveTab] = useState('edit')
  const [content, setContent] = useState('')
  const [platform, setPlatform] = useState('general')
  const [summaryType, setSummaryType] = useState('brief')
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [hashtags, setHashtags] = useState([])

  const contentText = {
    ar: {
      title: 'لوحة التحكم - Manus',
      editTab: 'تعديل المحتوى',
      summaryTab: 'الملخصات',
      hashtagsTab: 'الهاشتاغات',
      veo3Tab: 'تقنية VEO3',
      contentLabel: 'المحتوى',
      contentPlaceholder: 'أدخل المحتوى الذي تريد تعديله أو تلخيصه...',
      platformLabel: 'المنصة المستهدفة',
      summaryTypeLabel: 'نوع الملخص',
      processButton: 'معالجة',
      copyButton: 'نسخ',
      downloadButton: 'تحميل',
      resultLabel: 'النتيجة',
      platforms: {
        general: 'عام',
        instagram: 'إنستغرام',
        tiktok: 'تيك توك',
        youtube: 'يوتيوب',
        twitter: 'تويتر/X'
      },
      summaryTypes: {
        brief: 'موجز',
        detailed: 'مفصل',
        bullet_points: 'نقاط رئيسية'
      },
      enhancementTypes: {
        creativity: 'الإبداع',
        engagement: 'التفاعل',
        clarity: 'الوضوح'
      }
    },
    en: {
      title: 'Dashboard - Manus',
      editTab: 'Edit Content',
      summaryTab: 'Summaries',
      hashtagsTab: 'Hashtags',
      veo3Tab: 'VEO3 Tech',
      contentLabel: 'Content',
      contentPlaceholder: 'Enter the content you want to edit or summarize...',
      platformLabel: 'Target Platform',
      summaryTypeLabel: 'Summary Type',
      processButton: 'Process',
      copyButton: 'Copy',
      downloadButton: 'Download',
      resultLabel: 'Result',
      platforms: {
        general: 'General',
        instagram: 'Instagram',
        tiktok: 'TikTok',
        youtube: 'YouTube',
        twitter: 'Twitter/X'
      },
      summaryTypes: {
        brief: 'Brief',
        detailed: 'Detailed',
        bullet_points: 'Bullet Points'
      },
      enhancementTypes: {
        creativity: 'Creativity',
        engagement: 'Engagement',
        clarity: 'Clarity'
      }
    }
  }

  const currentContent = contentText[language]

  const handleProcess = async () => {
    if (!content.trim()) return

    setIsLoading(true)
    setResult('')
    setHashtags([])

    try {
      let endpoint = ''
      let body = {
        content,
        language,
        platform
      }

      switch (activeTab) {
        case 'edit':
          endpoint = '/api/ai/edit-content'
          break
        case 'summary':
          endpoint = '/api/ai/summarize'
          body.type = summaryType
          break
        case 'hashtags':
          endpoint = '/api/ai/generate-hashtags'
          body.count = 15
          break
        case 'veo3':
          endpoint = '/api/ai/veo3-enhance'
          body.type = 'creativity'
          break
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (data.success) {
        if (activeTab === 'hashtags') {
          setHashtags(data.hashtags)
        } else {
          setResult(data.edited_content || data.summary || data.enhanced_content)
        }
      } else {
        setResult(`خطأ: ${data.error}`)
      }
    } catch (err) {
      setResult('فشل في الاتصال بالخادم')
    } finally {
      setIsLoading(false)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  const downloadResult = () => {
    const element = document.createElement('a')
    const file = new Blob([result], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = `manus-result-${Date.now()}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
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
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="edit" className="flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                {currentContent.editTab}
              </TabsTrigger>
              <TabsTrigger value="summary" className="flex items-center">
                <FileText className="w-4 h-4 mr-2" />
                {currentContent.summaryTab}
              </TabsTrigger>
              <TabsTrigger value="hashtags" className="flex items-center">
                <Hash className="w-4 h-4 mr-2" />
                {currentContent.hashtagsTab}
              </TabsTrigger>
              <TabsTrigger value="veo3" className="flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                {currentContent.veo3Tab}
              </TabsTrigger>
            </TabsList>

            <div className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="content">{currentContent.contentLabel}</Label>
                <Textarea
                  id="content"
                  placeholder={currentContent.contentPlaceholder}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{currentContent.platformLabel}</Label>
                  <Select value={platform} onValueChange={setPlatform}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(currentContent.platforms).map(([key, value]) => (
                        <SelectItem key={key} value={key}>{value}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {activeTab === 'summary' && (
                  <div className="space-y-2">
                    <Label>{currentContent.summaryTypeLabel}</Label>
                    <Select value={summaryType} onValueChange={setSummaryType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(currentContent.summaryTypes).map(([key, value]) => (
                          <SelectItem key={key} value={key}>{value}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <Button
                onClick={handleProcess}
                disabled={isLoading || !content.trim()}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
              >
                {isLoading ? (language === 'ar' ? 'جاري المعالجة...' : 'Processing...') : currentContent.processButton}
              </Button>

              {activeTab === 'hashtags' && hashtags.length > 0 && (
                <div className="space-y-2">
                  <Label>{currentContent.resultLabel}</Label>
                  <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
                    {hashtags.map((tag, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="cursor-pointer hover:bg-blue-100"
                        onClick={() => copyToClipboard(tag)}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(hashtags.join(' '))}
                    className="w-full"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {currentContent.copyButton}
                  </Button>
                </div>
              )}

              {result && activeTab !== 'hashtags' && (
                <div className="space-y-2">
                  <Label>{currentContent.resultLabel}</Label>
                  <Textarea
                    value={result}
                    readOnly
                    rows={6}
                    className="bg-gray-50"
                  />
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(result)}
                      className="flex-1"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      {currentContent.copyButton}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={downloadResult}
                      className="flex-1"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {currentContent.downloadButton}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

