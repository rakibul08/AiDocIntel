'use client'
import { doc } from "../damydata/documnet"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Heading from "../component/Heading"

const DocNav = () => {
  const pathname = usePathname()

  return (
    <div>
      <Heading
        as="h1"
        className="text-[#111827] text-2xl sm:text-3xl font-bold tracking-tight"
        text="Document Review Queue"
      />
      <div className="pt-4">
        <ul className="flex flex-wrap gap-2.5 sm:gap-3">
          {doc.map((docs) => {
            const href = `/document${docs.url}`
            const isActive = pathname === href

            return (
              <li key={docs.id}>
                <Link
                  href={href}
                  className={`inline-flex items-center border rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 ${
                    isActive
                      ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm"
                      : "border-[#767676]/40 bg-[#DBEAFE] text-[#000000] hover:bg-blue-200/80 hover:border-[#2563EB]"
                  }`}
                >
                  {docs.Name}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default DocNav
