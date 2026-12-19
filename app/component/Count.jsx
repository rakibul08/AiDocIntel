import React from 'react'

const Count = ({count,className,active,counts}) => {

  return (
    <div className={"border w-72 text-center py-7 rounded border-[#E5E7EB]  bg-[#FFFFFF]"}>
               <p className={"text-[#6B7280] text-base py-3 "}>{active} </p>
               <h1 className={`text-2xl font-bold "text-[#111827]" ${className}`}>{count}</h1>
               <h1 className={`text-2xl font-bold text-red-500 ${className}`}>{counts}</h1>
    </div>
  )
}

export default Count