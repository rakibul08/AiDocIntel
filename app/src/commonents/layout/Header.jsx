import { Bell, CircleQuestionMark } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
     <div className="  flex justify-end bg-[#FFFFFF] gap-5 py-2 border-b-gray-400  border-b-2  pr-8 items-center">
        <Bell className="w-10 h-10" />
        <CircleQuestionMark className="w-10 h-10" />
      </div>
  )
}

export default Header