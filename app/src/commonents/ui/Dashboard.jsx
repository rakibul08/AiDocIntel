import { Bell, CircleQuestionMark, SquareArrowUpExit, StickyNote } from "lucide-react";
import Upload from "@/app/component/Upload"
import Heading from "@/app/component/Heading";
import Live  from "@/app/component/Live"
import Button from "@/app/component/Button"

const Dashboard = () => {
  return (
    <div className="bg-[#F8FAFC] h-[93vh]">
      <div className=" w-full grid grid-cols-12 gap-10 ">
        <div className="col-span-8 p-6">
          <Heading
            className={" text-3xl text-[#111827] font-bold py-3"}
            text={"Workspace / Dashboard"}
            as={"h1"}
          />
          <Upload/>

         
           <Live/>
          
        </div>
        <div className="col-span-4 p-6 ">
                <div className="border-3 bg-[#FFFFFF] border-[#E5E7EB] w-full  h-[85vh]">
                    <h2 className="flex p-4 items-center gap-2 text-[#111827] text-base font-bold"><StickyNote /> Document Inspector</h2>

                    <div className="mt-4">
                        <ul className="flex  border-[#E5E7EB] px-4 py-7 justify-between  border-b border-t ">
                            <li className="text-[#6B7280] text-base font-normal">File Name</li>
                            <li className="text-[#111827] text-base font-normal">INV-2026-0842.pdf</li>
                        </ul>
                        <ul className="flex border-[#E5E7EB]   px-4 py-7 justify-between border-b ">
                            <li className="text-[#6B7280] text-base font-normal">Extracted Name</li>
                            <li className="text-[#111827] text-base font-normal">Vertex Logistics</li>
                        </ul>
                        <ul className="flex border-[#E5E7EB]  px-4 py-7 justify-between border-b  ">
                            <li className="text-[#6B7280] text-base font-normal">Price</li>
                            <li className="text-[#111827] text-base font-normal">$13,500.00</li>
                        </ul>
                        <ul className="flex border-[#E5E7EB]  px-4 py-7 justify-between border-b  ">
                            <li className="text-[#6B7280] text-base font-normal">Subtotal + Tax</li>
                            <li className="text-[#111827] text-base font-normal">$12,000.00</li>
                        </ul>
                        <ul className="flex border-[#E5E7EB]  px-4 py-7 justify-between border-b  ">
                            <li className="text-[#6B7280] text-base font-normal">Total</li>
                            <li className="text-[#111827] text-base font-normal">$13,500.00</li>
                        </ul>
                        <ul className="flex border-[#E5E7EB]  px-4 py-7 justify-between border-b  ">
                            <li className="text-[#6B7280] text-base font-normal">Due Date</li>
                            <li className="text-[#111827] text-base font-normal">Dec 30, 2026</li>

                        </ul>
                        {/* <button className="btn-full ">memoy</button> */}
                        <div className="px-4 ">
                            <Button className={"mt-40 py-4 bg-blue-600 text-white text-3xl rounded  border w-full"} text={"Cush Details"}/>
                        </div>
                    </div>
                </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
