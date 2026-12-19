 "use client" 
import Heading from '../component/Heading'
import Count from '../component/Count'
import CountUpModule from 'react-countup'
import Button from '../component/Button';
import ThroughputChart from '../component/ThroughputChart';
import AccuracyChart from '../component/AccuracyChart';
import Table from '../component/Table';
function page() {
  const CountUp = CountUpModule?.default || CountUpModule;
  return (
    <div>
       <div className="p-4">

       <div className=" flex justify-between items-center">
         <Heading as={"h2"} className={"text-3xl text-[#111827] font-bold"} text={"System Metrics & Evaluation Report"}/>
         <div className=" border-2 flex gap-3 px-2 py-2 rounded-3xl bg-[#F1F5F9] border-[#E5E7EB]">
          <Button className={"py-1 px-3 text-base font-bold bg-[#FFFFFF] rounded-3xl"} text={"Last 24 Hours"} />
          <Button className={"py-1 px- 3 text-base font-bold text-[#6B7280]"} text={"Last 24 Hours"}/>
         </div>
       </div>

        <div className="mt-4 flex justify-between items-center">
           <Count active={"Spend Accuracy"}  count={"94%"}/>
           <Count active={"Avg Processing Time"}  count={"1.9s/page"}/>
           <Count active={"Extraction Success Rate"}  count={"89.1%"}/>
           <Count active={"Failure Rate"}  count={"0.9%"}/>
        </div>

        <div className="flex mt-5 gap-4 ">
          <div className="w-1/2 ">
          <ThroughputChart/>
          </div>
          <div className="w-1/2 ">
          <AccuracyChart/>
          </div>
        </div>
        <div className="mt-4">
          <Table/>
        </div>
       </div>

    </div>
  )
}

export default page