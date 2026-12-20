"use client";
import { useState } from "react";

export default function QuickFixForm() {
  const [fileName, setFileName] = useState("INV-2026-0842");
  const [net, setNet] = useState("13,500.00");
  const [tax, setTax] = useState("25.00");
  const [subtotal, setSubtotal] = useState("13,000.00");
  const [validatedTotal, setValidatedTotal] = useState("13,500.00");
  const [lineItems, setLineItems] = useState([
    { id: 1, name: "", qty: 1, price: "8,000.00" },
  ]);

  const addLineItem = () => {
    setLineItems([
      ...lineItems,
      { id: Date.now(), name: "", qty: 1, price: "0.00" },
    ]);
  };

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl shadow-sm p-4 sm:p-6 space-y-5 transition-shadow duration-200 hover:shadow-md">
      <h2 className="text-base font-semibold text-gray-900 break-words">
        Quick Fix — {fileName}
      </h2>

      <div className="flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-2.5 rounded-lg">
        <span className="w-4 h-4 rounded-full border-2 border-red-500 inline-block shrink-0" />
        <span>Subtotal + Tax ≠ Total</span>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          File Name
        </label>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Net
          </label>
          <input
            type="text"
            value={`$${net}`}
            onChange={(e) => setNet(e.target.value.replace("$", ""))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Tax
          </label>
          <input
            type="text"
            value={`$${tax}`}
            onChange={(e) => setTax(e.target.value.replace("$", ""))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Subtotal
          </label>
          <input
            type="text"
            value={`$${subtotal}`}
            onChange={(e) => setSubtotal(e.target.value.replace("$", ""))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Validated Total
          </label>
          <input
            type="text"
            value={`$${validatedTotal}`}
            onChange={(e) => setValidatedTotal(e.target.value.replace("$", ""))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <div className="space-y-2.5">
        <label className="block text-xs font-medium text-gray-500">
          Line Items
        </label>
        {lineItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap sm:flex-nowrap items-center gap-2"
          >
            <span className="text-gray-400 cursor-grab select-none shrink-0 hidden sm:inline">
              ⋮⋮
            </span>
            <input
              type="text"
              placeholder="Add daily line item"
              className="flex-1 min-w-[140px] border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            <input
              type="number"
              defaultValue={item.qty}
              className="w-16 shrink-0 border border-gray-300 rounded-lg px-2.5 py-2 text-sm text-center text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            <input
              type="text"
              defaultValue={`$${item.price}`}
              className="w-28 shrink-0 border border-gray-300 rounded-lg px-3 py-2 text-sm text-right text-gray-800 transition focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={addLineItem}
          className="w-full sm:w-auto px-4 border border-dashed border-blue-300 text-blue-600 text-sm font-medium py-2 rounded-lg hover:bg-blue-50 hover:border-blue-400 active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
        >
          + Add Line Item
        </button>
      </div>

      <div className="pt-4 border-t border-gray-200 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
        <button
          type="button"
          className="w-full sm:w-auto px-6 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400/50"
        >
          Reject
        </button>
        <button
          type="button"
          className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 shadow-sm hover:shadow active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2"
        >
          Fix & Approve
        </button>
      </div>
    </div>
  );
}
