import { name} from "@/app/damydata/damy"
import Heading from "@/app/component/Heading"
function Live() {
  return (
     <div className="py-5 bg-[#FFFFFF] border-2 h-[60vh] border-gray-400 rounded mt-6 ">
            <Heading text={"Live Processing Queue"} as={"h3"} className={"text-base p-2 text-[#111827]"}/>
     <div className="">
                <div className="flex gap-48 items-center bg-[#F9FAFB]">
                    {
                        name.map((text)=>(
                    <p key={text.id} className="p-2 text-sm text-[#6B7280] font-normal">{text.label}</p>
                    ))
}
                  {/* 1   */}
                </div>
                <div className="border-b-2 border-b-[#F3F4F6] ">
                
                <div className=" flex gap-33 items-center px-2 py-5 ">
                    <p className="text-sm text-[#111827]">INV-2026-0842.pdf</p>
                    <p className="text-sm text-[#111827]">77 Pages</p>
                   <progress className="progress progress-info w-56" value="100" max="100"></progress>
                    <p className="bg-[#DCFCE7] p-1 rounded text-xs text-[#15803D]"> Complate</p>
                </div>
        
            </div>
            {/* 2  */}
                <div className="border-b-2 border-b-[#F3F4F6] ">
                 <div className=" flex gap-33 items-center px-2 py-5 ">
                    <p className="text-sm text-[#111827]">INV-2026-0843.pdf</p>
                    <p className="text-sm text-[#111827]">13 Pages</p>
                   <progress className="progress progress-info w-56" value="100" max="100"></progress>
                    <p className="bg-[#DCFCE7] p-1 rounded text-xs text-[#15803D]"> Complate</p>
                </div>
            </div>
            {/* 3  */}
                <div className="border-b-2 border-b-[#F3F4F6] ">
                 <div className=" flex gap-33 items-center px-2 py-5 ">
                    <p className="text-sm text-[#111827]">INV-2026-0844.pdf</p>
                    <p className="text-sm text-[#111827]">10 Pages</p>
                   <progress className="progress progress-info w-56" value="70" max="100"></progress>
                    <p className="bg-[#DBEAFE] p-1 rounded text-xs text-[#2563EB]"> Processing</p>
                </div>
            </div>
            {/* 4  */}
                <div className="border-b-2 border-b-[#F3F4F6] ">
                 <div className=" flex gap-33 items-center px-2 py-5 ">
                    <p className="text-sm text-[#111827]">INV-2026-0845.pdf</p>
                    <p className="text-sm text-[#111827]">13 Pages</p>
                  <progress className="progress progress-warning w-56" value="40" max="100"></progress>
                    <p className="bg-[#FEF3C7] p-1 rounded text-xs text-[#B45309]"> Needs Review</p>
                </div>
            </div>
         
               </div>
            </div>
  )
}

export default Live