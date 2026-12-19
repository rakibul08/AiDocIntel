"use client";

const accuracyData = [
  { label: "Receipts", percentage: 98 },
  { label: "Invoices", percentage: 95 },
  { label: "Forms", percentage: 85 },
  { label: "Scans", percentage: 71 },
];

export default function AccuracyChart() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm w-full h-[38vh]">
      <h2 className="text-lg font-bold text-gray-900 mb-6">
        Accuracy by Document Format
      </h2>

      <div className="relative">
        <div className="ml-28 relative">
          <div className="absolute inset-0 flex pointer-events-none">
            <div className="w-1/2 border-l border-gray-100 h-full"></div>
            <div className="w-1/2 border-l border-gray-100 h-full"></div>
          </div>

          <div className="space-y-6 relative z-10 py-1">
            {accuracyData.map((item) => (
              <div key={item.label} className="flex items-center">
                <span className="-ml-28 w-28 text-base text-gray-600 font-normal">
                  {item.label}
                </span>

                <div className="flex-1">
                  <div
                    className="h-5 bg-[#1D5CE5] rounded-md transition-all duration-500"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex text-sm text-gray-400 mt-4 pt-1">
            <span className="w-1/2 -ml-2">0%</span>
            <span className="w-1/2 -ml-3">50%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
