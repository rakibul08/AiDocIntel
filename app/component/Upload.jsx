import { SquareArrowUpExit } from 'lucide-react'
import Heading from "../component/Heading"

const Upload = () => {
  return (
   <div className=" w-full border-dashed border-3 bg-[#FFFFFF] rounded border-[#9CA3AF] py-4 text-center">
            <SquareArrowUpExit className="mx-auto w-9 h-9" />
            <Heading text={"Multi-file Upload Dropzone "} as={"h2"} className={"text-[#111827] text-lg font-bold py-2"}/>
            <p className="text-[#6B7280] text-base font-normal py-1">Drag & drop PDF, JPG, PNG, Excel</p>
          </div>
  )
}

export default Upload