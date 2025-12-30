import React from "react";

export default function RightTable() {
  const commodities = [
    "Ten Tola Bar 1 TTB",
    "Kilo Bar 9999 1 KG",
    "Kilo Bar 995 1 KG",
    "Gold 9999 1 GM",
    "Gold 9999 92 GM",
    "Gold 22 K",
    "Kilo Bar 9999 1 KG",
    "Kilo Bar 9999 1 KG",
    "Kilo Bar 9999 1 KG",
    "Kilo Bar 9999 1 KG",
  ];
  return (
    <div>
      {" "}
      {/* RIGHT: Table */}
      <div className="flex justify-center mb-6">
       <p className="text-2xl font-medium text-white">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>
      <div className="rounded-2xl border border-b-0  border-[#F4DBAE]">
       
        <div className="flex justify-center px-5 py-1 text-xs">
          <span className="flex-1 font-semibold text-[20px]">Commodity</span>
          <span className="w-28 text-right font-semibold text-[15px] text-gray-300 ">
            BID (Dollar)
          </span>
          <span className="w-28 text-end font-semibold text-[15px] text-gray-300">
            ASK (Dollar)
          </span>
        </div>

        <div className="rounded-2xl">
          {commodities.map((name, i) => (
            <div
              key={i}
              className={`flex justify-center px-5 py-0.5  border border-[#565353]/25 bg-[#1F1F1F]/25 my-2  ${
                i === commodities.length - 1 ? "rounded-b-2xl mb-0" : ""
              }`} 
            >
              <span className="flex-1 font-medium text-[20px] py-2">
                {name}
              </span>
              <span className="w-28 text-center text-[20px] font-medium py-2">
                54671
              </span>
              <span className="w-28 text-center text-[20px] font-medium py-2">
                54671
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
