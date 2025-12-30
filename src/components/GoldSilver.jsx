"use client";

import React, { useEffect, useState, useRef } from "react";
import Gold from "../assets/gold.png";
import Silver from "../assets/silver.png";

function formatNumber(n) {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function randBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function GoldSilver() {
  const BASE_GOLD = 1234.0;
  const BASE_SILVER = 24.56;

  const VOLATILITY = { gold: 2.5, silver: 0.15 };

  const [gold, setGold] = useState({
    bid: BASE_GOLD - 0.5,
    ask: BASE_GOLD + 0.5,
    high: BASE_GOLD + 5,
    low: BASE_GOLD - 5,
  });

  const [silver, setSilver] = useState({
    bid: BASE_SILVER - 0.02,
    ask: BASE_SILVER + 0.02,
    high: BASE_SILVER + 0.3,
    low: BASE_SILVER - 0.3,
  });

  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    const interval = setInterval(() => {
      setGold((prev) => {
        const midMove = randBetween(-VOLATILITY.gold, VOLATILITY.gold);
        const newBid = Math.max(0.01, prev.bid + midMove);
        const newAsk = Math.max(newBid + 0.01, newBid + randBetween(0.2, 1.5));
        const newHigh = Math.max(prev.high, newBid, newAsk);
        const newLow = Math.min(prev.low, newBid, newAsk);
        return {
          bid: parseFloat(newBid.toFixed(2)),
          ask: parseFloat(newAsk.toFixed(2)),
          high: parseFloat(newHigh.toFixed(2)),
          low: parseFloat(newLow.toFixed(2)),
        };
      });

      setSilver((prev) => {
        const midMove = randBetween(-VOLATILITY.silver, VOLATILITY.silver);
        const newBid = Math.max(0.001, prev.bid + midMove);
        const newAsk = Math.max(newBid + 0.001, newBid + randBetween(0.01, 0.3));
        const newHigh = Math.max(prev.high, newBid, newAsk);
        const newLow = Math.min(prev.low, newBid, newAsk);
        return {
          bid: parseFloat(newBid.toFixed(2)),
          ask: parseFloat(newAsk.toFixed(2)),
          high: parseFloat(newHigh.toFixed(2)),
          low: parseFloat(newLow.toFixed(2)),
        };
      });
    }, 1000);

    return () => {
      mounted.current = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div  >
      {/* LEFT GOLD/SILVER BLOCK */}
        <div className="flex ">
          {/* LEFT PANEL */}
          <div className="border rounded-2xl border-[#DED8B9] bg-[#1F1F1F]/25  px-5 flex flex-col justify-around translate-x-3.5 ">
            {/* GOLD */}            <div className="flex flex-col items-center">
              <img src={Gold} alt="Gold" />
              <p className="text-[36px] tracking-[0.18em] font-semibold bg-gradient-to-r from-[#FFEECC] to-[#AD9515] text-transparent bg-clip-text">
                GOLD
                <span className="ml-1 text-[16px] font-medium text-[#AD9515]">oz</span>
              </p>
            </div>

            {/* SILVER */}
            <div className="flex flex-col items-center ">
              <img src={Silver} className="w-16" alt="Silver" />
              <p className="text-[36px] tracking-[0.18em] font-semibold bg-gradient-to-r from-[#D0D0D0] to-[#8A8A8A] text-transparent bg-clip-text">
                SILVER
                <span className="ml-1 text-[16px] text-[#8A8A8A] font-medium">oz</span>
              </p>
            </div>
          </div>

          {/* RIGHT PANEL PRICES */}
          <div className="flex-1 flex flex-col justify-between gap-8 ">
            {/* GOLD ROW */}
            <div className="border border-l-0 p-4 border-b-0 border-t-[#DED8B9]/45  border-r-[#DED8B9]/45  pl-7 rounded-r-2xl bg-[#1F1F1F]/10 ">
              <div className="flex gap-4">
                {/* BID */}
                <div className="flex-1 border border-[#16803E] rounded-2xl p-1 font-medium flex flex-col items-center">
                  <p className="text-[20px] tracking-widest text-center">BID</p>
                  {/* IMPORTANT: font-mono + tabular-nums + fixed/min width prevents layout jump */}
                  <p
                    className="mt-2 text-3xl font-bold text-[#16803E] text-center w-36 min-w-[140px] truncate"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {formatNumber(gold.bid)}
                  </p>
                </div>

                {/* ASK */}
                <div className="flex-1 border border-[#B91C1C] rounded-2xl p-1 flex flex-col items-center">
                  <p className="text-[20px] tracking-widest text-white text-center font-medium">ASK</p>
                  <p
                    className="mt-2 text-3xl font-bold text-[#B91C1C]  text-center w-36 min-w-[140px] truncate"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {formatNumber(gold.ask)}
                  </p>
                </div>
              </div>

              <div className="mt-2 flex justify-around text-xs text-gray-300">
                {/* HIGH */}
                <div className="text-center">
                  <p className="tracking-[0.15em] text-lg ">High</p>
                  <p className=" text-2xl  font-bold text-white" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatNumber(gold.high)}
                  </p>
                </div>

                {/* LOW */}
                <div className="text-center">
                  <p className="tracking-[0.15em] text-lg">Low</p>
                  <p className=" text-2xl  font-bold text-white" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatNumber(gold.low)}
                  </p>
                </div>
              </div>
            </div>

            {/* SILVER ROW */}
            <div className="border border-l-0 border-t-0 p-4 border-b-[#A3A3A3]/45 border-r-[#A3A3A3]/45 shadow-lg bg-[#1F1F1F]/10  pl-7 rounded-r-2xl bg-from  ">
              <div className="flex gap-4">
                {/* BID */}
                <div className="flex-1 border rounded-2xl p-1 border-[#16803E] font-medium flex flex-col items-center">
                  <p className="text-[20px] tracking-widest text-center">BID</p>
                  <p
                    className="mt-2 text-3xl font-bold text-[#16803E]  text-center w-36 min-w-[140px] truncate"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {formatNumber(silver.bid)}
                  </p>
                </div>

                {/* ASK */}
                <div className="flex-1 border border-[#B91C1C] rounded-2xl p-1 flex flex-col items-center">
                  <p className="text-[20px] tracking-widest text-center font-medium">ASK</p>
                  <p
                    className="mt-2 text-3xl font-bold text-[#B91C1C]  text-center w-36 min-w-[140px] truncate"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {formatNumber(silver.ask)}
                  </p>
                </div>
              </div>

              <div className="mt-2 flex justify-around text-xs text-gray-300">
                {/* HIGH */}
                <div className="text-center">
                  <p className="tracking-[0.15em] text-lg">High</p>
                  <p className=" text-2xl  font-bold text-white" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatNumber(silver.high)}
                  </p>
                </div>

                {/* LOW */}
                <div className="text-center">
                  <p className="tracking-[0.15em] text-lg ">Low</p>
                  <p className="text-2xl font-bold text-white" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {formatNumber(silver.low)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
     
    </div>
  );
}



