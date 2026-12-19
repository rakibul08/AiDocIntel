 "use client" 
import Upload from "../component/Upload"
import Heading from '../component/Heading'
import Button from "../component/Button"
import Count from '../component/Count'
import CountUpModule from 'react-countup';
import { liveData } from "../damydata/liveData"
import { SquarePen, Trash } from "lucide-react"


const page = () => {
  const CountUp = CountUpModule?.default || CountUpModule;
  return (
    <div className={"p-4  bg-[#d9e4ee] h-[93vh]"}>
    <Heading className={"text-[#111827] text-3xl py-5 font-bold"} text={"Upload & Batch Processing Queue"} as={"h1"}/>
      <Upload/>
<div className=" mt-4 flex justify-center">
  <Button className={"border border-[#D1D5DB] ml-4 bg-[#FFFFFF] text-[#374151] rounded  font-normal  py-2 px-5 text-base"} text={"OCR Engine"}/>
  <Button className={"border border-[#D1D5DB] ml-4 bg-[#FFFFFF] text-[#374151] rounded  font-normal  py-2 px-5 text-base"} text={"Auto-Classify/Verify"}/>
  <Button className={"border border-[#D1D5DB] ml-4 bg-[#FFFFFF] text-[#374151] rounded  font-normal  py-2 px-5 text-base"} text={"Priority"}/>
</div>

<div className=" flex justify-between mt-4 items-center ">
  <Count active={"Active Job"}  count={<CountUp end={14} />}/>
  <Count active={"Pages in Queue"}  count={<CountUp end={1642} />}/>
  <Count active={"Completed Today"}  count={<CountUp end={342} />}/>
  <Count active={"Failed"} counts={<CountUp end={5} />}/>
 
</div>
<div className="border-2 border-[#E5E7EB] py-2 mt-4 rounded bg-[#FFFFFF]">
<Heading className={"text-[#111827] text-lg pl-2 py-3 font-bold "} text={"Live Batch Processing Queue"} as={"h1"}/>

<div className="bg-[#F9FAFB] py-2">
  <div className="flex gap-14 p-1">
    {
      liveData.map((datas)=>(
        <ul key={datas.id}>
          <li className="text-3xl">{datas.label}</li>
        </ul>
      ))
    }
  </div>


</div>

<div className="">

 <div className="border-b-2 border-b-[#F3F4F6] ">
                
                <div className=" flex gap-35.5 items-center px-2 py-2 ">
                    <p className="text-sm text-[#111827]">INV-2026-0842.pdf</p>
                    <p className="text-sm text-[#111827]">77 Pages</p>
                  <progress className="progress progress-info w-26" value="70" max="100"></progress>
                   
                    <p className="text-sm text-[#111827]">Completing</p>
                    <p className="text-sm text-[#111827]">00:42s</p>
                     <p className="bg-[#DCFCE7] p-1 rounded text-xs text-[#15803D]"> Complate</p>
                     <ul className="flex items-center pr-7 gap-8">
                      <SquarePen />
                      <Trash />
                     </ul>
                </div>
        
            </div>
 <div className="border-b-2 border-b-[#F3F4F6] ">
                
                <div className=" flex gap-35.5 items-center px-2 py-2 ">
                    <p className="text-sm text-[#111827]">INV-2026-0843.pdf</p>
                    <p className="text-sm text-[#111827]">13 Pages</p>
                  <progress className="progress progress-info w-26" value="40" max="100"></progress>
                   
                    <p className="text-sm text-[#111827]">Processing</p>
                    <p className="text-sm text-[#111827]">
                      
                      
                      
                      
                      1:15s</p>
                     <p className="bg-[#DBEAFE] p-1 rounded text-xs text-[#2563EB]"> Processing</p>
                     <ul className="flex items-center pr-7 gap-8">
                      <SquarePen />
                      <Trash />
                     </ul>
                </div>
        
            </div>
 <div className="border-b-2 border-b-[#F3F4F6] ">
                
                <div className=" flex gap-35.5 items-center px-2 py-2 ">
                    <p className="text-sm text-[#111827]">INV-2026-0844.pdf</p>
                    <p className="text-sm text-[#111827]">10 Pages</p>
                  <progress className="progress progress-info w-26" value="70" max="100"></progress>
                   
                    <p className="text-sm text-[#111827]">Completing</p>
                    <p className="text-sm text-[#111827]">00:42s</p>
                     <p className="bg-[#DCFCE7] p-1 rounded text-xs text-[#15803D]"> Complate</p>
                     <ul className="flex items-center pr-7 gap-8">
                      <SquarePen />
                      <Trash />
                     </ul>
                </div>
        
            </div>
 <div className="border-b-2 border-b-[#F3F4F6] ">
                
                <div className=" flex gap-35.5 items-center px-2 py-2 ">
                    <p className="text-sm text-[#111827]">INV-2026-0842.pdf</p>
                    <p className="text-sm text-[#111827]">7 Pages</p>
                  <progress className="progress progress-info w-26" value="70" max="100"></progress>
                   
                    <p className="text-sm text-[#111827]">Completing</p>
                    <p className="text-sm text-[#111827]">00:42s</p>
                     <p className="bg-[#DCFCE7] p-1 rounded text-xs text-[#15803D]"> Complate</p>
                     <ul className="flex items-center pr-7 gap-8">
                      <SquarePen />
                      <Trash />
                     </ul>
                </div>
        
            </div>
 <div className="border-b-2 border-b-[#F3F4F6] ">
                
                <div className=" flex gap-35.5 items-center px-2 py-2 ">
                    <p className="text-sm text-[#111827]">INV-2026-0842.pdf</p>
                    <p className="text-sm text-[#111827]">17 Pages</p>
                  <progress className="progress progress-info w-26" value="70" max="100"></progress>
                   
                    <p className="text-sm text-[#111827]">Completing</p>
                    <p className="text-sm text-[#111827]">00:42s</p>
                     <p className="bg-[#DCFCE7] p-1 rounded text-xs text-[#15803D]"> Complate</p>
                     <ul className="flex items-center pr-7 gap-8">
                      <SquarePen />
                      <Trash />
                     </ul>
                </div>
        
            </div>
 <div className="">
                
                <div className=" flex gap-35.5 items-center px-2 py-2 ">
                    <p className="text-sm text-[#111827]">INV-2026-0843.pdf</p>
                    <p className="text-sm text-[#111827]">13 Pages</p>
                  <progress className="progress progress-info w-26" value="10" max="100"></progress>
                   
                    <p className="text-sm text-[#111827]">Completing</p>
                    <p className="text-sm text-[#111827]">00:42s</p>
                     <p className="bg-red-400 p-1 rounded text-xs text-[#FFFFFF]"> Fail</p>
                     <ul className="flex items-center pr-7 gap-8">
                      <SquarePen />
                      <Trash />
                     </ul>
                </div>
        
            </div>

</div>
</div>
    </div>
  )
}

export default page