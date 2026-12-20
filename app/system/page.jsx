"use client"
import Heading from '../component/Heading'
import Count from '../component/Count'
import Button from '../component/Button';
import ThroughputChart from '../component/ThroughputChart';
import AccuracyChart from '../component/AccuracyChart';
import Table from '../component/Table';

function page() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F8FAFC] p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <Heading
          as="h2"
          className="text-2xl sm:text-3xl text-[#111827] font-bold tracking-tight"
          text="System Metrics & Evaluation Report"
        />
        <div className="border border-[#E5E7EB] flex w-full sm:w-auto gap-1.5 p-1 rounded-full bg-[#F1F5F9] self-start sm:self-auto">
          <Button
            className="flex-1 sm:flex-none py-1.5 px-3.5 text-sm font-bold bg-[#FFFFFF] text-[#111827] rounded-full shadow-sm"
            text="Last 24 Hours"
          />
          <Button
            className="flex-1 sm:flex-none py-1.5 px-3.5 text-sm font-bold text-[#6B7280] hover:text-[#111827] rounded-full hover:bg-white/60"
            text="Last 24 Hours"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Count active="Spend Accuracy" count="94%" />
        <Count active="Avg Processing Time" count="1.9s/page" />
        <Count active="Extraction Success Rate" count="89.1%" />
        <Count active="Failure Rate" count="0.9%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-stretch">
        <div className="min-w-0">
          <ThroughputChart />
        </div>
        <div className="min-w-0">
          <AccuracyChart />
        </div>
      </div>

      <div className="min-w-0">
        <Table />
      </div>
    </div>
  )
}

export default page
