import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu.jsx'
import { Settings, Moon, Sun, Languages, Globe } from 'lucide-react'

export function SettingsDropdown({ language, setLanguage, darkMode, setDarkMode }) {
  const content = {
    ar: {
      settings: 'الإعدادات',
      darkMode: 'الوضع الليلي',
      lightMode: 'الوضع النهاري',
      language: 'اللغة',
      arabic: 'العربية',
      english: 'English'
    },
    en: {
      settings: 'Settings',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      language: 'Language',
      arabic: 'العربية',
      english: 'English'
    }
  }

  const currentContent = content[language]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center space-x-2">
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">{currentContent.settings}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => setDarkMode(!darkMode)} className="flex items-center justify-between">
          <span className="flex items-center">
            {darkMode ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
            {darkMode ? currentContent.lightMode : currentContent.darkMode}
          </span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        
        <DropdownMenuItem className="flex items-center">
          <Languages className="w-4 h-4 mr-2" />
          <span>{currentContent.language}</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => setLanguage('ar')} 
          className={`ml-4 ${language === 'ar' ? 'bg-blue-50 text-blue-700' : ''}`}
        >
          <Globe className="w-4 h-4 mr-2" />
          {currentContent.arabic}
        </DropdownMenuItem>
        
        <DropdownMenuItem 
          onClick={() => setLanguage('en')} 
          className={`ml-4 ${language === 'en' ? 'bg-blue-50 text-blue-700' : ''}`}
        >
          <Globe className="w-4 h-4 mr-2" />
          {currentContent.english}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

