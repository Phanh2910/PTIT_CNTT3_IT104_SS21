import React from 'react'

export default function Ex05() {
  return (
    <div className="relative w-[300px] h-[300px] border-amber-500 border-2">
      relative
      <div className="absolute bottom-0 left-0 text-center text-white bg-[#0ea5e9] rounded px-5 py-3 w-[80px] h-[50px] hover:bg-[#0369a1]">
        absolute child
      </div>
    </div>
  )
}
