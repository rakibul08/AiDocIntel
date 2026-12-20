"use client"
import Upload from "../component/Upload"
import Heading from '../component/Heading'
import Button from "../component/Button"
import Count from '../component/Count'
import CountUpModule from 'react-countup';
import { liveData } from "../damydata/liveData"
import { queueRows } from "../damydata/queue"
import { SquarePen, Trash } from "lucide-react"


const page = () => {
  const CountUp = CountUpModule?.default || CountUpModule;
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#d9e4ee] p-4 sm:p-6 space-y-6">
      <Heading
        className="text-[#111827] text-2xl sm:text-3xl font-bold tracking-tight"
        text="Upload & Batch Processing Queue"
        as="h1"
      />

      <Upload />

      <div className="flex flex-wrap justify-center gap-3">
        <Button
          className="border border-[#D1D5DB] bg-[#FFFFFF] text-[#374151] rounded-lg font-medium py-2 px-5 text-sm sm:text-base shadow-sm hover:bg-gray-50 hover:border-blue-300"
          text="OCR Engine"
        />
        <Button
          className="border border-[#D1D5DB] bg-[#FFFFFF] text-[#374151] rounded-lg font-medium py-2 px-5 text-sm sm:text-base shadow-sm hover:bg-gray-50 hover:border-blue-300"
          text="Auto-Classify/Verify"
        />
        <Button
          className="border border-[#D1D5DB] bg-[#FFFFFF] text-[#374151] rounded-lg font-medium py-2 px-5 text-sm sm:text-base shadow-sm hover:bg-gray-50 hover:border-blue-300"
          text="Priority"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Count active="Active Job" count={<CountUp end={14} />} />
        <Count active="Pages in Queue" count={<CountUp end={1642} />} />
        <Count active="Completed Today" count={<CountUp end={342} />} />
        <Count active="Failed" counts={<CountUp end={5} />} />
      </div>

      <div className="border border-[#E5E7EB] rounded-xl bg-[#FFFFFF] shadow-sm overflow-hidden transition-shadow duration-200 hover:shadow-md">
        <div className="px-4 sm:px-5 py-4 border-b border-[#F3F4F6]">
          <Heading
            className="text-[#111827] text-base sm:text-lg font-bold"
            text="Live Batch Processing Queue"
            as="h2"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left border-collapse">
            <thead className="bg-[#F9FAFB] border-b border-[#F3F4F6]">
              <tr>
                {liveData.map((datas) => (
                  <th
                    key={datas.id}
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#6B7280] whitespace-nowrap"
                  >
                    {datas.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {queueRows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors duration-150 hover:bg-gray-50/80"
                >
                  <td className="px-4 py-3.5 text-sm font-medium text-[#111827] whitespace-nowrap">
                    {row.file}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[#111827] whitespace-nowrap">
                    {row.pages}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[#111827] whitespace-nowrap">
                    {row.stage}
                  </td>
                  <td className="px-4 py-3.5 w-36">
                    <progress
                      className="progress progress-info w-28"
                      value={row.progress}
                      max="100"
                    />
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[#111827] whitespace-nowrap tabular-nums">
                    {row.elapsed}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${row.badgeClass}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Edit ${row.file}`}
                        className="p-1.5 rounded-lg text-gray-600 hover:text-[#2563EB] hover:bg-blue-50 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
                      >
                        <SquarePen className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${row.file}`}
                        className="p-1.5 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/40"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default page
