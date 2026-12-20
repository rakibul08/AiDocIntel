import Heading from '../component/Heading'
import { ArrowRight, Ellipse } from 'lucide-react'
import { search } from '../damydata/search'
import {results} from "../damydata/result"


const page = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F8FAFC] p-4 sm:p-6 space-y-5">
      <div className="space-y-4">
        <Heading
          as="h2"
          className="text-[#111827] text-2xl sm:text-3xl font-bold tracking-tight"
          text="Semantic Search & Knowledge Graph"
        />
        <div className="border-2 border-[#2563EB] bg-white py-3 px-4 rounded-3xl flex items-center justify-between gap-3 shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-blue-500/30 hover:shadow-md">
          <p className="text-sm sm:text-base text-[#6B7280] font-normal flex items-start sm:items-center gap-2 min-w-0">
            <Ellipse className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0 text-[#2563EB]" />
            <span className="break-words">
              <span className="font-bold text-[#111827]">Ask AI:</span> Show all Vertex Logistics freight invoices over $10,000 in Q4
            </span>
          </p>
          <button
            type="button"
            aria-label="Run semantic search"
            className="shrink-0 p-2 rounded-full bg-[#2563EB] text-white hover:bg-blue-700 active:scale-95 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {search.map((item) => (
          <select
            key={item.id}
            defaultValue={item.label}
            className="select select-neutral w-full bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-[#2563EB]"
          >
            <option value={item.label}>{item.label}</option>
          </select>
        ))}
      </div>

      <div className="space-y-4">
        {results.map((item) => (
          <div
            key={item.id}
            tabIndex={0}
            className={`border-2 bg-white p-4 sm:p-5 rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 ${item.cardBorder}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
              <Heading
                className="text-lg sm:text-2xl text-[#111827] font-bold break-all sm:break-normal"
                text={item.file}
                as="h2"
              />
              <span
                className={`self-start sm:self-auto text-xs sm:text-sm font-medium py-1 px-3 rounded-full whitespace-nowrap ${item.badgeClass}`}
              >
                {item.match}
              </span>
            </div>

            <Heading
              className="text-sm sm:text-lg text-[#6B7280]"
              text={item.line1}
              as="h3"
            />
            <Heading
              className="text-sm sm:text-lg text-[#6B7280]"
              text={item.line2}
              as="h3"
            />

            <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="py-1 px-3 text-xs sm:text-sm font-medium rounded-full bg-[#F3F4F6] text-[#6B7280]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default page
