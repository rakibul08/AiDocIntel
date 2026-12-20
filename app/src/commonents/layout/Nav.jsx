'use client'
import Link from "next/link"
import { dammyData } from "../../../damydata/dammyData"
import { usePathname } from "next/navigation"
import { FileText, X } from "lucide-react"
import Heading from "@/app/component/Heading"

export const Nav = ({ onClose }) => {
  const pathname = usePathname()

  return (
    <nav
      aria-label="Sidebar navigation"
      className="bg-[#0F172A] w-full h-full flex flex-col p-4 sm:p-5 overflow-y-auto"
    >
      <div className="my-4 lg:my-6 flex items-center justify-between gap-3">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center gap-3 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] rounded-xl"
        >
          <span className="flex items-center justify-center w-12 h-12 shrink-0 bg-[#2563EB] rounded-2xl transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <FileText className="text-white w-6 h-6" />
          </span>
          <div className="min-w-0">
            <Heading
              className="text-[#FFFFFF] text-base font-bold truncate"
              text="DocIntel AI"
              as="h4"
            />
            <p className="text-[#94A3B8] text-xs sm:text-sm truncate">Enterprise</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <ul className="mt-4 space-y-1.5 flex-1">
        {dammyData.map((text) => {
          const isActive =
            text.url === "/"
              ? pathname === "/"
              : pathname === text.url || pathname?.startsWith(`${text.url}/`)

          return (
            <li key={text.id}>
              <Link
                href={text.url}
                onClick={onClose}
                className={`flex items-center w-full text-base sm:text-lg font-medium px-3.5 py-3 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93C5FD] ${
                  isActive
                    ? "text-[#2563EB] bg-[#93C5FD] border border-[#93C5FD] shadow-sm font-semibold"
                    : "text-[#FFFFFF] border border-transparent hover:bg-white/10 hover:translate-x-1"
                }`}
              >
                {text.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
