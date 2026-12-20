import React from 'react'
const rows = Array.from({ length: 13 }, (_, i) => i)

const page = () => {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-base-100 shadow-sm">
      <table className="table w-full min-w-[420px]">
        <thead className="bg-[#F9FAFB]">
          <tr className="text-xs uppercase tracking-wider text-[#6B7280]">
            <th>File Name</th>
            <th>Issue</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((idx) => (
            <tr
              key={idx}
              className="transition-colors duration-150 hover:bg-blue-50/40"
            >
              <td className="font-medium text-[#111827] whitespace-nowrap">INV-2026-0842</td>
              <td className="text-[#374151] whitespace-nowrap">Subtotal + Tax ≠ Total</td>
              <td className="whitespace-nowrap">
                <button
                  type="button"
                  className="text-sm font-medium text-[#2563EB] hover:text-blue-800 hover:underline cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
                >
                  Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default page
