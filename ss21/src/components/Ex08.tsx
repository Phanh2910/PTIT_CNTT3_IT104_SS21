import React from "react";

export default function Class() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-start gap-2 border p-2">
        <div className="bg-blue-500 text-white px-4 py-2 rounded">01</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">02</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">03</div>
      </div>

      <div className="flex justify-end gap-2 border p-2">
        <div className="bg-blue-500 text-white px-4 py-2 rounded">01</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">02</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">03</div>
      </div>

      <div className="flex justify-center gap-2 border p-2">
        <div className="bg-blue-500 text-white px-4 py-2 rounded">01</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">02</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">03</div>
      </div>

      <div className="flex justify-between border p-2">
        <div className="bg-blue-500 text-white px-4 py-2 rounded">01</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">02</div>
        <div className="bg-blue-500 text-white px-4 py-2 rounded">03</div>
      </div>
    </div>
  );
}