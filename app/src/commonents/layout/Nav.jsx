'use client'
import Link from "next/link"
import   {dammyData} from "../../../damydata/dammyData"
import { usePathname } from 'next/navigation'

import { FileText } from "lucide-react"
import Heading from "@/app/component/Heading"




export const Nav = () => {
    const pathname = usePathname()
    console.log(pathname)
  return (
    <div className="bg-[#0F172A] w-full h-screen p-4">
   <div className=" my-8 flex items-center gap-3">
<FileText className="text-white text-8xl w-15.5 bg-[#2563EB] rounded-3xl p-4 h-15.5" />
<div className="">
<Heading className={"text-[#FFFFFF] text-base font-bold"} text={'DocIntel AI'} as={"h4"}/>
<p className="text-[#94A3B8] ">Enterprise</p>
</div>
   </div>



      <ul>
     {
     dammyData.map((text)=>(
        
          <li className={`text-xl font-normal py-5 ${text.url===pathname ?"text-[#2563EB] bg-[#93C5FD] border border-[#93C5FD] pl-2 rounded py-2 ":"text-[#FFFFFF] "}`  } key={text.id}><Link  href={text.url}>{text.label}</Link></li>
        
      ))
     }
     </ul>
    </div>
  )
}
