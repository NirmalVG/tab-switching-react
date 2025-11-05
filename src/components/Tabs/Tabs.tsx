import { content } from "../../data/content"
import { useState } from "react"

const Tabs = () => {
  const [selectedContent, setSelectedContent] = useState(content[0].content)
  const [activeId, setActiveId] = useState(content[0].id)

  const handleClick = (id: number) => {
    const newSelectedContent = content.find((section) => section.id === id)
    setSelectedContent(newSelectedContent?.content ?? content[0].content)
    setActiveId(id)
  }

  return (
    <div className="mt-5">
      {content.map((section) => (
        <>
          <button
            key={section.id}
            className={`${
              activeId === section.id
                ? "bg-[#48D9F3] text-black"
                : "bg-[#282F33] text-white"
            } p-4 mr-1 rounded-md cursor-pointer`}
            onClick={() => handleClick(section.id)}
          >
            {section.title}
          </button>
        </>
      ))}
      <div className=" bg-[#2D3942] p-10 rounded-md text-[#AFD1D4] w-[480px]">
        <ul className="list-disc list-inside">
          {selectedContent.map((item, index) => (
            <li key={index} className="mb-1">
              {item.point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Tabs
