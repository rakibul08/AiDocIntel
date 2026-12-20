'use client'
import { Bell, CircleQuestionMark, Menu } from 'lucide-react'
import React from 'react'

const Header = ({ onMenuClick }) => {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between lg:justify-end bg-[#FFFFFF]/80 backdrop-blur-md border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 h-16 transition-shadow">
      <div className="flex items-center gap-3 lg:hidden">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="inline-flex items-center justify-center p-2 -ml-2 rounded-lg text-[#0F172A] hover:bg-gray-100 active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <Menu className="w-6 h-6" />
        </button>
        <span className="font-bold text-base text-[#0F172A] tracking-tight">
          DocIntel AI
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex items-center justify-center p-2 rounded-full text-gray-700 hover:bg-gray-100 hover:text-[#2563EB] active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
        </button>
        <button
          type="button"
          aria-label="Help"
          className="inline-flex items-center justify-center p-2 rounded-full text-gray-700 hover:bg-gray-100 hover:text-[#2563EB] active:scale-95 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <CircleQuestionMark className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>
    </header>
  )
}

export default Header
