import { doc } from "../damydata/documnet"
import Link from "next/link"
import Heading from "../component/Heading"

const DocNav = () => {
  return (
            <div className="p-4">
        <Heading as={"h1"} className={"text-[#111827] text-3xl font-bold"
        } text={"Document Review Queue"}/>
        <div className=" py-4">
          <ul className="flex gap-20">
            {
              doc.map((docs)=>(
                <Link key={docs.id} className="border-2 rounded p-2 border-[#767676] bg-[#DBEAFE] text-[#000000]" href={`/document/${docs.url}`}>{docs.Name}</Link>
              ))
            }
          </ul>
        </div>
         </div>
  )
}

export default DocNav