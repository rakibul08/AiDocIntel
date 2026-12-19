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
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm w-full">
      <h2 className="text-base font-bold text-gray-900 mb-2">
        Pipeline Worker & Queue Health
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-100 text-xs font-medium text-gray-400">
              <th className="pb-2 font-medium">Worker</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Last Completion</th>
              <th className="pb-2 font-medium">Health</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {workersData.map((item) => {
              const isActive = item.status === "Active";
              const isHealthy = item.health === "Healthy";

              return (
                <tr key={item.id} className="hover:bg-gray-50/50 transition">
                  <td className="py-2 text-gray-800 font-normal">
                    {item.worker}
                  </td>
                  <td className="py-2">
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
                  <td className="py-2 text-gray-700">
                    {item.lastCompletion}
                  </td>
                  <td
                    className={`py-2 font-medium ${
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
