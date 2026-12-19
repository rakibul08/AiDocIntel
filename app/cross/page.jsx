 "use client" 
import Heading from '../component/Heading'
import Count from '../component/Count'
import CountUpModule from 'react-countup'
import Button from '../component/Button'

const page = () => {
  const CountUp = CountUpModule?.default || CountUpModule;
  return (
    <div className="p-4">
      <div className="">
                <Heading className={"text-3xl font-bold py-2 text-[#111827]"} text={"Cross-Verification & Reconciliation"} as={"h1"}/>
              <ul className="flex gap-5 items-center">
                <p className="py-1 px-5 border text-xl font-bold border-[#93C5FD] text-[#2563EB] bg-[#DBEAFE] rounded-2xl">PDF vs. Excel / ERP Ledger</p>
                <p className="text-[#6B7280] text-sm">PDF vs. PDF</p>
              </ul>


              <div className="mt-4 flex gap-10 items-center">
               <Count active={"Total Matched"}  count={<CountUp end={142} />}/>
               <Count active={"Discrepancies"}  counts={<CountUp end={8} />}/>
               <Count active={"Unmatched"}  counts={<CountUp end={3} />}/>
              
              </div>

              <div className="flex justify-between items-center mt-15">
                <div className="w-[40%] border-2 rounded-xl border-[#E5E7EB] bg-[#FFFFFF]">
                  <p className={"py-2 p-6 text-[#111827] font-bold"}>Source Document: INV-2026-0842</p>
                    <ul className='border-b border-t border-[#F3F4F6]  '>
                   <ul className='flex px-7 py-1 justify-between'>
                     <p className={"text-[#6B7280]  font-normal text-sm"}>File Name</p>
                    <p className="text-[#111827] text-sm font-normal">INV-2026-0842</p>
                   </ul>
                  </ul>
                    <ul className='border-b  border-[#F3F4F6] '>
                   <ul className='flex px-7 py-2 justify-between'>
                     <p className={"text-[#6B7280]  font-normal text-sm"}>Extracted Name</p>
                    <p className="text-[#111827] text-sm font-normal">Vertex Logistics</p>
                   </ul>
                  </ul>
                    <ul className='border-b  border-[#F3F4F6]  '>
                   <ul className='flex px-7 py-1 justify-between'>
                     <p className={"text-[#6B7280]  font-normal text-sm"}>Price</p>
                    <p className="text-[#111827] text-sm font-normal">$12,000.00</p>
                   </ul>
                  </ul>
                    <ul className='border-b  border-[#F3F4F6]  '>
                   <ul className='flex px-7 py-2 justify-between'>
                     <p className={"text-[#6B7280]  font-normal text-sm"}>Subtotal + Tax</p>
                    <p className="text-[#111827] text-sm font-normal">$13,000.00</p>
                   </ul>
                  </ul>
                    <ul className='border-b  border-[#F3F4F6]  '>
                   <ul className='flex px-7 py-2 justify-between'>
                     <p className={"text-[#6B7280]  font-normal text-sm"}>Total</p>
                    <p className="text-[#DC2626] text-sm font-normal">$13,500.00</p>
                   </ul>
                  </ul>
                    <ul className='border-b  border-[#F3F4F6]  '>
                   <ul className='flex px-7 py-2 justify-between'>
                     <p className={"text-[#6B7280]  font-normal text-sm"}>Line Items</p>
                    <p className="text-[#111827] text-sm font-normal">Freight</p>
                   </ul>
                  </ul>
                    <ul className='border-b  border-[#F3F4F6]  '>
                   <ul className='flex px-7 py-2 justify-between'>
                     <p className={"text-[#6B7280]  font-normal text-sm"}>Due Date</p>
                    <p className="text-[#111827] text-sm font-normal">Oct 30, 2026</p>
                   </ul>
                  </ul>
                  
                </div>
                <div className=" ">
                <p className="border-2 bg-[#FFFFFF] px-5 rounded-4xl border-[#E5E7EB] py-2 text-center">VS</p>
                <p className="text-xs text-[#DC2626] font-normal text-center mt-2">Value Mismatch</p>
                <p className="text-xs text-[#DC2626] font-normal text-center">$500.00</p>
               
                </div>
                <div className="w-[40%]  border-2 rounded-xl  border-[#E5E7EB] h-[30vh] bg-[#FFFFFF]">
                               <div className="">
                                          <Heading as={"h2"} className={"text-[#111827] text-base font-bold py-2 px-3 "} text={"Target Ledger: Q4_vendor_receipts.xlsx"}/>
                                          <div className="p-2 bg-[#F9FAFB] flex justify-between">
                                            <p className='text-[#6B7280] font-normal'>#</p>
                                            <p className='text-[#6B7280] font-normal'>File Name</p>
                                            <p className='text-[#6B7280] font-normal'>Quantity</p>
                                            <p className='text-[#6B7280] font-normal'>Amount</p>
                                            
                                          </div>
                                          <div className="border-b">
                                            <ul className='flex justify-between p-2'>
                                              <li className="text-[#111827] text-sm font-normal">1</li>
                                              <li className="text-[#111827] text-sm font-normal">INV-2026-0842</li>
                                              <li className="text-[#111827] text-sm font-normal">1</li>
                                              <li className="text-[#111827] text-sm font-normal">$13,000</li>
                                            </ul>
                                          </div>
                                          <div className="border-b">
                                            <ul className='flex justify-between p-2'>
                                              <li className="text-[#111827] text-sm font-normal">2</li>
                                              <li className="text-[#111827] text-sm font-normal">INV-2026-0843</li>
                                              <li className="text-[#111827] text-sm font-normal">1</li>
                                              <li className="text-[#111827] text-sm font-normal">$10,000</li>
                                            </ul>
                                          </div>
                                          <div className="mt-1 bg-[#FEE2E2]">
                                            <ul className='flex justify-between p-2'>
                                              <li className=" text-sm font-normal text-[#DC2626]">3</li>
                                              <li className=" text-sm font-normal text-[#DC2626]">INV-2026-0844</li>
                                              <li className=" text-sm font-normal text-[#DC2626]">1</li>
                                              <li className=" text-sm font-normal text-[#DC2626]">$10,000</li>
                                            </ul>
                                          </div>
                               </div>

                </div>
              </div>


                  <div className="py-8 flex justify-end rounded-xl pr-8 gap-4   border-2 mt-20 border-[#E5E7EB] bg-[#FFFFFF]" >
                    <Button className={"py-2 px-5 text-base text-[#FFFFFF] rounded bg-[#2563EB]"} text={"Accept Ledger"}/>
                    <Button className={"py-2 px-5 text-base text-[#FFFFFF] rounded bg-[#2563EB]"} text={"Accept PDF"}/>
                    <Button className={"py-2 px-5 text-base text-[#374151] rounded border-[#D1D5DB] border"} text={"Flag for Audit"}/>
                     <Button className={"py-2 px-5 text-base text-[#FFFFFF] rounded bg-[#2563EB]"} text={"Reconcile"}/>
                  </div>


            </div>

    </div>
  )
}

export default page