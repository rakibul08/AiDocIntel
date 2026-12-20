import { name } from "@/app/damydata/damy"
import Heading from "@/app/component/Heading"

const rows = [
  {
    id: 1,
    file: "INV-2026-0842.pdf",
    pages: "77 Pages",
    progress: 100,
    progressClass: "progress-info",
    status: "Complate",
    badgeClass: "bg-[#DCFCE7] text-[#15803D]",
  },
  {
    id: 2,
    file: "INV-2026-0843.pdf",
    pages: "13 Pages",
    progress: 100,
    progressClass: "progress-info",
    status: "Complate",
    badgeClass: "bg-[#DCFCE7] text-[#15803D]",
  },
  {
    id: 3,
    file: "INV-2026-0844.pdf",
    pages: "10 Pages",
    progress: 70,
    progressClass: "progress-info",
    status: "Processing",
    badgeClass: "bg-[#DBEAFE] text-[#2563EB]",
  },
  {
    id: 4,
    file: "INV-2026-0845.pdf",
    pages: "13 Pages",
    progress: 40,
    progressClass: "progress-warning",
    status: "Needs Review",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
  },
]

function Live() {
  return (
    <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-sm overflow-hidden transition-shadow duration-200 hover:shadow-md">
      <div className="px-4 sm:px-5 py-4 border-b border-[#F3F4F6]">
        <Heading
          text="Live Processing Queue"
          as="h3"
          className="text-base font-bold text-[#111827]"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[580px] text-left border-collapse">
          <thead className="bg-[#F9FAFB] border-b border-[#F3F4F6]">
            <tr>
              {name.map((text) => (
                <th
                  key={text.id}
                  className="px-4 sm:px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#6B7280] whitespace-nowrap"
                >
                  {text.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F3F4F6]">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors duration-150 hover:bg-gray-50/80"
              >
                <td className="px-4 sm:px-5 py-4 text-sm font-medium text-[#111827] whitespace-nowrap">
                  {row.file}
                </td>
                <td className="px-4 sm:px-5 py-4 text-sm text-[#111827] whitespace-nowrap">
                  {row.pages}
                </td>
                <td className="px-4 sm:px-5 py-4 w-44 sm:w-56">
                  <progress
                    className={`progress ${row.progressClass} w-full max-w-[200px]`}
                    value={row.progress}
                    max="100"
                  />
                </td>
                <td className="px-4 sm:px-5 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${row.badgeClass}`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Live
