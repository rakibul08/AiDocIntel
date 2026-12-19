
import Heading from '../component/Heading'
import { ArrowRight, Ellipse } from 'lucide-react'
import { search } from '../damydata/search'

const page = () => {

  return (
    <div className="h-[93vh] bg-[#F8FAFC] p-4">
 <div className="">
  <Heading as={"h2"} className={"text-[#111827] text-3xl font-bold py-2"} text={"Semantic Search & Knowledge Graph"}/>
  <div className="border-2 border-[#2563EB] py-4 rounded-3xl flex  items-center justify-between px-4">
    <p className='text-base text-[#6B7280] font-normal flex gap-2'><Ellipse /><span className='font-bold'>Ask AI:</span>  Show all Vertex Logistics freight invoices over $10,000 in Q4</p>
    <ArrowRight className='p-2 rounded-3xl w-10 h-10 bg-[#2563EB] text-white' />
  </div>
 </div>

 <div className="py-3  mt-4 flex  gap-4 justify-between">
  {
 search.map((item)=>(
<select key={item.id} defaultValue="Server location" className="select select-neutral">
  <option >{item.label}</option>
</select>
 ))
    
  }

 </div>

 <div className="border-2 bg-white mb-4 border-[#2563EB] p-4 rounded-3xl">
  <div className="">
<div className="flex justify-between">
  <Heading className={"text-2xl text[#111827] font-bold"}  text={"INV-2026-0842.pdf"} as={"h2"}/>
  <p className="text-sm py-2 px-2 rounded-3xl text-[#15803D] bg-[#DCFCE7]">98% Match</p>
</div>
<Heading className={"text-lg text-[#6B7280] "}  text={"Freight invoice — Vertex Logistics, Q4 shipment charges"} as={"h3"}/>
<Heading className={"text-lg text-[#6B7280] "}  text={"Amount $13,000.00 · Ledger entry matched"} as={"h3"}/>

<div className="mt-2 flex gap-6 ">
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">Vertex Logistics</p>
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">Q4 2026</p>
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">$13,500</p>

</div>
  </div>
 </div>
 <div className="border-2 bg-white mb-4  p-4 rounded-3xl">
  <div className="">
<div className="flex justify-between">
  <Heading className={"text-2xl text[#111827] font-bold"}  text={"Q4-2026_vendor_receipts.xlsx"} as={"h2"}/>
  <p className="text-sm py-2 px-2 rounded-3xl text-[#15803D] bg-[#DCFCE7]">94% Match</p>
</div>
<Heading className={"text-lg text-[#6B7280] "}  text={"Row 14: Vertex Logistics freight, Q4 reconciliation"} as={"h3"}/>
<Heading className={"text-lg text-[#6B7280] "}  text={"Amount $13,000.00 · Ledger entry matched"} as={"h3"}/>

<div className="mt-2 flex gap-6 ">
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">Vertex Logistics</p>
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">Q4 2026</p>
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">$13,500</p>

</div>
  </div>
 </div>
 <div className="border-2 mb-4 bg-white  p-4 rounded-3xl">
  <div className="">
<div className="flex justify-between">
  <Heading className={"text-2xl text[#111827] font-bold"}  text={"INV-2026-0829.pdf"} as={"h2"}/>
  <p className="text-sm py-2 px-2 rounded-3xl text-[#B45309] bg-[#FEF3C7]">81% Match</p>
</div>
<Heading className={"text-lg text-[#6B7280] "}  text={"Vertex Logistics — Dec shipment, handling fee"} as={"h3"}/>
<Heading className={"text-lg text-[#6B7280] "}  text={"Total due $10,250.00, net 30 days"} as={"h3"}/>

<div className="mt-2 flex gap-6 ">
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">Vertex Logistics</p>
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">Q4 2026</p>
  <p className="py-2 px-2 rounded-2xl bg-[#F3F4F6] text-[#6B7280]">$13,500</p>

</div>
  </div>
 </div>
    </div>
  )
}

export default page