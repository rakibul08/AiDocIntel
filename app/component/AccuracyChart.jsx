"use client";

const accuracyData = [
  { label: "Receipts", percentage: 98 },
  { label: "Invoices", percentage: 95 },
  { label: "Forms", percentage: 85 },
  { label: "Scans", percentage: 71 },
];

export default function AccuracyChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm w-full h-full flex flex-col justify-between transition-shadow duration-200 hover:shadow-md">
      <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-5 sm:mb-6">
        Accuracy by Document Format
      </h2>

      <div className="flex-1 flex flex-col justify-center">
        <div className="relative">
          <div className="grid grid-cols-[4.5rem_1fr] sm:grid-cols-[6rem_1fr] gap-3">
            <div aria-hidden="true" />
            <div className="relative">
              <div className="absolute inset-0 flex pointer-events-none">
                <div className="w-1/2 border-l border-gray-100 h-full" />
                <div className="w-1/2 border-l border-gray-100 h-full" />
              </div>

              <div className="space-y-5 sm:space-y-6 relative z-10 py-1">
                {accuracyData.map((item) => (
                  <div key={item.label} className="group flex items-center gap-2">
                    <div className="flex-1 h-5 bg-gray-100/80 rounded-md overflow-hidden">
                      <div
                        className="h-full bg-[#1D5CE5] rounded-md transition-all duration-500 ease-out group-hover:bg-blue-700"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-500 w-9 text-right tabular-nums opacity-80 group-hover:opacity-100 group-hover:text-[#1D5CE5] transition-colors">
                      {item.percentage}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex text-xs sm:text-sm text-gray-400 mt-4 pt-1 pr-11">
                <span className="w-1/2">0%</span>
                <span className="w-1/2">50%</span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute top-0 left-0 grid grid-cols-1 gap-5 sm:gap-6 py-1 w-[4.5rem] sm:w-[6rem]">
            {accuracyData.map((item) => (
              <span
                key={item.label}
                className="h-5 flex items-center text-xs sm:text-base text-gray-600 font-normal truncate"
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
