import { StickyNote } from "lucide-react";
import Upload from "@/app/component/Upload";
import Heading from "@/app/component/Heading";
import Live from "@/app/component/Live";
import Button from "@/app/component/Button";
import {inspectorFields}  from"@/app/damydata/filed"



const Dashboard = () => {
  return (
    <div className="bg-[#F8FAFC] min-h-[calc(100vh-4rem)] p-4 sm:p-6">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 items-start">
        <div className="lg:col-span-8 min-w-0 space-y-6">
          <Heading
            className="text-2xl sm:text-3xl text-[#111827] font-bold tracking-tight"
            text="Workspace / Dashboard"
            as="h1"
          />
          <Upload />
          <Live />
        </div>

        <div className="lg:col-span-4 min-w-0 h-full">
          <div className="border bg-[#FFFFFF] border-[#E5E7EB] rounded-xl shadow-sm w-full flex flex-col overflow-hidden transition-shadow duration-200 hover:shadow-md">
            <h2 className="flex px-4 sm:px-5 py-4 items-center gap-2 text-[#111827] text-base font-bold border-b border-[#E5E7EB]">
              <StickyNote className="w-5 h-5 text-[#2563EB] shrink-0" />
              <span>Document Inspector</span>
            </h2>

            <div className="divide-y divide-[#E5E7EB]">
              {inspectorFields.map((field) => (
                <ul
                  key={field.label}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-4 sm:py-5 transition-colors duration-150 hover:bg-gray-50/70"
                >
                  <li className="text-[#6B7280] text-sm sm:text-base font-normal">
                    {field.label}
                  </li>
                  <li className="text-[#111827] text-sm sm:text-base font-medium break-all sm:break-normal text-right">
                    {field.value}
                  </li>
                </ul>
              ))}
            </div>

            <div className="p-4 sm:p-5 mt-auto border-t border-[#E5E7EB] bg-gray-50/40">
              <Button
                className="py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white text-base sm:text-lg font-semibold rounded-lg shadow-sm hover:shadow w-full"
                text="Cush Details"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
