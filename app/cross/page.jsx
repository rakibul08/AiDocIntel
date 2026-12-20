"use client"
import Heading from '../component/Heading'
import Count from '../component/Count'
import CountUpModule from 'react-countup'
import Button from '../component/Button'
import {sourceFields} from'../damydata/source'
import {ledgerRows} from'../damydata/row'




const page = () => {
  const CountUp = CountUpModule?.default || CountUpModule;
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F8FAFC] p-4 sm:p-6 space-y-6">
      <div className="space-y-3">
        <Heading
          className="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight"
          text="Cross-Verification & Reconciliation"
          as="h1"
        />
        <div className="flex flex-wrap gap-3 sm:gap-5 items-center">
          <p className="py-1.5 px-4 border text-sm sm:text-base font-bold border-[#93C5FD] text-[#2563EB] bg-[#DBEAFE] rounded-2xl">
            PDF vs. Excel / ERP Ledger
          </p>
          <p className="text-[#6B7280] text-sm font-medium hover:text-[#111827] transition-colors cursor-pointer">
            PDF vs. PDF
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Count active="Total Matched" count={<CountUp end={142} />} />
        <Count active="Discrepancies" counts={<CountUp end={8} />} />
        <Count active="Unmatched" counts={<CountUp end={3} />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-6 items-center">
        <div className="w-full min-w-0 border border-[#E5E7EB] rounded-xl bg-[#FFFFFF] shadow-sm overflow-hidden transition-shadow duration-200 hover:shadow-md">
          <p className="py-3.5 px-4 sm:px-6 text-[#111827] text-sm sm:text-base font-bold border-b border-[#F3F4F6] break-words">
            Source Document: INV-2026-0842
          </p>
          <div className="divide-y divide-[#F3F4F6]">
            {sourceFields.map((field) => (
              <div
                key={field.label}
                className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2.5 transition-colors hover:bg-gray-50/70"
              >
                <span className="text-[#6B7280] font-normal text-sm">
                  {field.label}
                </span>
                <span
                  className={`text-sm font-medium ${
                    field.danger ? "text-[#DC2626]" : "text-[#111827]"
                  }`}
                >
                  {field.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center py-2 lg:px-2">
          <p className="border-2 bg-[#FFFFFF] px-5 rounded-full border-[#E5E7EB] py-2 text-center text-sm font-bold text-[#111827] shadow-sm">
            VS
          </p>
          <p className="text-xs text-[#DC2626] font-medium text-center mt-2">
            Value Mismatch
          </p>
          <p className="text-xs text-[#DC2626] font-semibold text-center tabular-nums">
            $500.00
          </p>
        </div>

        <div className="w-full min-w-0 border border-[#E5E7EB] rounded-xl bg-[#FFFFFF] shadow-sm overflow-hidden transition-shadow duration-200 hover:shadow-md">
          <Heading
            as="h2"
            className="text-[#111827] text-sm sm:text-base font-bold py-3.5 px-4 sm:px-5 border-b border-[#F3F4F6] break-words"
            text="Target Ledger: Q4_vendor_receipts.xlsx"
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[360px] text-left border-collapse">
              <thead className="bg-[#F9FAFB] border-b border-[#F3F4F6]">
                <tr>
                  <th className="px-3 sm:px-4 py-2.5 text-xs font-semibold text-[#6B7280] uppercase">
                    #
                  </th>
                  <th className="px-3 sm:px-4 py-2.5 text-xs font-semibold text-[#6B7280] uppercase">
                    File Name
                  </th>
                  <th className="px-3 sm:px-4 py-2.5 text-xs font-semibold text-[#6B7280] uppercase">
                    Quantity
                  </th>
                  <th className="px-3 sm:px-4 py-2.5 text-xs font-semibold text-[#6B7280] uppercase text-right">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {ledgerRows.map((row) => (
                  <tr
                    key={row.id}
                    className={`transition-colors ${
                      row.mismatch
                        ? "bg-[#FEE2E2] text-[#DC2626] hover:bg-red-200/70"
                        : "text-[#111827] hover:bg-gray-50/70"
                    }`}
                  >
                    <td className="px-3 sm:px-4 py-3 text-sm">{row.id}</td>
                    <td className="px-3 sm:px-4 py-3 text-sm font-medium whitespace-nowrap">
                      {row.file}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-sm">{row.qty}</td>
                    <td className="px-3 sm:px-4 py-3 text-sm font-medium text-right whitespace-nowrap tabular-nums">
                      {row.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 flex flex-col sm:flex-row flex-wrap sm:justify-end gap-3 rounded-xl border border-[#E5E7EB] bg-[#FFFFFF] shadow-sm">
        <Button
          className="w-full sm:w-auto py-2.5 px-5 text-sm sm:text-base font-medium text-[#FFFFFF] rounded-lg bg-[#2563EB] hover:bg-blue-700 shadow-sm hover:shadow"
          text="Accept Ledger"
        />
        <Button
          className="w-full sm:w-auto py-2.5 px-5 text-sm sm:text-base font-medium text-[#FFFFFF] rounded-lg bg-[#2563EB] hover:bg-blue-700 shadow-sm hover:shadow"
          text="Accept PDF"
        />
        <Button
          className="w-full sm:w-auto py-2.5 px-5 text-sm sm:text-base font-medium text-[#374151] rounded-lg border-[#D1D5DB] border hover:bg-gray-50"
          text="Flag for Audit"
        />
        <Button
          className="w-full sm:w-auto py-2.5 px-5 text-sm sm:text-base font-medium text-[#FFFFFF] rounded-lg bg-[#2563EB] hover:bg-blue-700 shadow-sm hover:shadow"
          text="Reconcile"
        />
      </div>
    </div>
  )
}

export default page
