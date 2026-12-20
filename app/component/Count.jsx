import React from 'react'

const Count = ({ count, className = '', active, counts }) => {
  return (
    <div className="w-full min-w-0 border border-[#E5E7EB] bg-[#FFFFFF] rounded-xl px-4 py-5 sm:py-6 text-center shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-blue-200">
      <p className="text-[#6B7280] text-sm sm:text-base font-medium mb-2 truncate">{active}</p>
      {count !== undefined && count !== null && (
        <h1 className={`text-2xl sm:text-3xl font-bold text-[#111827] ${className}`}>{count}</h1>
      )}
      {counts !== undefined && counts !== null && (
        <h1 className={`text-2xl sm:text-3xl font-bold text-red-500 ${className}`}>{counts}</h1>
      )}
    </div>
  )
}

export default Count
