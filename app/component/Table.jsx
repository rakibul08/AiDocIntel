"use client";

const workersData = [
  {
    id: 1,
    worker: "OCR Workers",
    status: "Active",
    lastCompletion: "11 hours ago",
    health: "Healthy",
  },
  {
    id: 2,
    worker: "Vision LLM",
    status: "Active",
    lastCompletion: "3 days ago",
    health: "Healthy",
  },
  {
    id: 3,
    worker: "Vector DB Index",
    status: "Active",
    lastCompletion: "3 days ago",
    health: "Healthy",
  },
  {
    id: 4,
    worker: "Redis Queue",
    status: "Degraded",
    lastCompletion: "2 days ago",
    health: "Backlog",
  },
];

export default function Table() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm w-full transition-shadow duration-200 hover:shadow-md">
      <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3">
        Pipeline Worker & Queue Health
      </h2>

      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <table className="w-full min-w-[520px] text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-xs font-medium text-gray-400 uppercase tracking-wider">
              <th className="py-2.5 pr-4 font-medium whitespace-nowrap">Worker</th>
              <th className="py-2.5 px-4 font-medium whitespace-nowrap">Status</th>
              <th className="py-2.5 px-4 font-medium whitespace-nowrap">Last Completion</th>
              <th className="py-2.5 pl-4 font-medium whitespace-nowrap">Health</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {workersData.map((item) => {
              const isActive = item.status === "Active";
              const isHealthy = item.health === "Healthy";

              return (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50/80 transition-colors duration-150"
                >
                  <td className="py-3 pr-4 text-gray-800 font-medium whitespace-nowrap">
                    {item.worker}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-block px-3 py-0.5 rounded-full text-xs font-medium ${
                        isActive
                          ? "bg-[#DCFCE7] text-[#15803D]"
                          : "bg-[#FEE2E2] text-[#DC2626]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-700 whitespace-nowrap">
                    {item.lastCompletion}
                  </td>
                  <td
                    className={`py-3 pl-4 font-medium whitespace-nowrap ${
                      isHealthy ? "text-[#16A34A]" : "text-[#EF4444]"
                    }`}
                  >
                    {item.health}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
