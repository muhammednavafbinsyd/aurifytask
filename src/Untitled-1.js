import { useEffect, useState } from "react";
import Aurifylogo from "../assets/aurify logo 1.png";
import Gold from "../assets/gold.png";
import Silver from "../assets/silver.png";

import UAE from "../assets/UAE.png";
import IND from "../assets/IND.png";
import UK from "../assets/UK.png";

export default function Dashboard() {
  const [now, setNow] = useState(new Date());

  // Update time every second
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const timeZones = [
    { img: UAE, country: "UAE", timeZone: "Asia/Dubai" },
    { img: IND, country: "India", timeZone: "Asia/Kolkata" },
    { img: UK, country: "London", timeZone: "Europe/London" },
  ];

  const getTimeForZone = (timeZone) => {
    const timeString = now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone,
    });
    

    // Example: "4:35 PM"
    const [time, period] = timeString.split(" ");
    return { time, period };
  };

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
    <div className="min-h-screen bg-[#111111] text-white flex justify-center relative">
      {/* Soft Background Glow */}
      <div className="pointer-events-none fixed -left-40 -bottom-40 w-[520px] h-[520px] rounded-full bg-[#C2996E] opacity-40 blur-[260px]" />

      <main className="w-full max-w-7xl px-6 py-10 space-y-8 relative z-10">
        {/* Logo + Date */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <img src={Aurifylogo} className="h-10 md:h-12" alt="Aurify Logo" />
          <p className="text-sm md:text-base text-gray-300">
            {now.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "2-digit",
              year: "numeric",
            })}
          </p>
        </header>

        {/* Time Zone Cards */}
        <section className="flex flex-wrap gap-4">
          {timeZones.map((zone) => {
            const { time, period } = getTimeForZone(zone.timeZone);

            return (
              <div
                key={zone.country}
                className="flex items-center gap-3 bg-black/80 rounded-2xl px-5 py-3 shadow-md"
              >
                {/* FLAG */}
                <img
                  src={zone.img}
                  alt={zone.country}
                  className="w-8 h-5 rounded-sm object-cover"
                />

                {/* LABELS */}
                <div className="text-left">
                  <p className="text-xs uppercase text-gray-400">
                    {zone.country}
                  </p>
                  <div className="flex items-end gap-1">
                    <span className="text-lg font-semibold">{time}</span>
                    <span className="text-[10px] text-gray-400 mb-[2px]">
                      {period}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* GOLD + SILVER + TABLE */}
        <section className="grid gap-6 md:[grid-template-columns:2fr_3fr]">
          {/* LEFT GOLD/SILVER BLOCK */}
          <div className="rounded-[32px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#101010] via-[#050505] to-[#271c12] shadow-[0_25px_70px_rgba(0,0,0,0.7)]">
            <div className="flex">
              {/* LEFT PANEL */}
              <div className="w-[230px] border-r border-white/10 px-10 py-10 flex flex-col justify-between from-white/10 via-transparent to-black/80">
                {/* GOLD */}
                <div className="flex flex-col items-center gap-3">
                  <img src={Gold} className="w-16" alt="Gold" />
                  <p className="text-lg tracking-[0.18em] font-semibold text-[#C2996E]">
                    GOLD<span className="ml-1 text-xs text-gray-300">oz</span>
                  </p>
                </div>

                {/* SILVER */}
                <div className="flex flex-col items-center gap-3">
                  <img src={Silver} className="w-16" alt="Silver" />
                  <p className="text-lg tracking-[0.18em] font-semibold text-gray-200">
                    SILVER
                    <span className="ml-1 text-xs text-gray-400">oz</span>
                  </p>
                </div>
              </div>

              {/* RIGHT PANEL PRICES */}
              <div className="flex-1 px-8 py-8 flex flex-col justify-between gap-10">
                {/* GOLD ROW */}
                <div className="flex flex-col gap-4">
                  <div className="flex gap-4">
                    {/* BID */}
                    <div className="flex-1 bg-black/80 border border-emerald-500/70 rounded-2xl px-6 py-4 shadow-[0_0_25px_rgba(16,185,129,0.4)]">
                      <p className="text-xs tracking-widest text-emerald-400">
                        BID
                      </p>
                      <p className="mt-2 text-3xl font-semibold text-emerald-400">
                        1,234.00
                      </p>
                    </div>

                    {/* ASK */}
                    <div className="flex-1 bg-black/80 border border-red-500/70 rounded-2xl px-6 py-4 shadow-[0_0_25px_rgba(248,113,113,0.4)]">
                      <p className="text-xs tracking-widest text-red-400">
                        ASK
                      </p>
                      <p className="mt-2 text-3xl font-semibold text-red-400">
                        1,234.00
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between text-xs text-gray-300">
                    <p>
                      High{" "}
                      <span className="font-semibold ml-2">1,234.00</span>
                    </p>
                    <p>
                      Low <span className="font-semibold ml-2">1,234.00</span>
                    </p>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                {/* SILVER ROW */}
                <div className="flex flex-col gap-4">
                  <div className="flex gap-4">
                    {/* BID */}
                    <div className="flex-1 bg-black/80 border border-emerald-500/70 rounded-2xl px-6 py-4 shadow-[0_0_25px_rgba(16,185,129,0.4)]">
                      <p className="text-xs tracking-widest text-emerald-400">
                        BID
                      </p>
                      <p className="mt-2 text-3xl font-semibold text-emerald-400">
                        1,234.00
                      </p>
                    </div>

                    {/* ASK */}
                    <div className="flex-1 bg-black/80 border border-red-500/70 rounded-2xl px-6 py-4 shadow-[0_0_25px_rgba(248,113,113,0.4)]">
                      <p className="text-xs tracking-widest text-red-400">
                        ASK
                      </p>
                      <p className="mt-2 text-3xl font-semibold text-red-400">
                        1,234.00
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-between text-xs text-gray-300">
                    <p>
                      High{" "}
                      <span className="font-semibold ml-2">1,234.00</span>
                    </p>
                    <p>
                      Low <span className="font-semibold ml-2">1,234.00</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Table */}
          <div className="rounded-3xl bg-black/85 border border-[#C2996E]/40 overflow-hidden shadow-xl">
            <div className="flex justify-between px-5 py-3 border-b border-[#C2996E]/40 text-xs md:text-sm">
              <span className="flex-1">Commodity</span>
              <span className="w-28 text-right text-gray-300">BID (Dollar)</span>
              <span className="w-28 text-right text-gray-300">ASK (Dollar)</span>
            </div>

            <div className="max-h-[360px] overflow-y-auto">
              {commodities.map((name, i) => (
                <div
                  key={i}
                  className="flex justify-between px-5 py-3 text-xs md:text-sm border-b border-white/5 last:border-0"
                >
                  <span className="flex-1 truncate">{name}</span>
                  <span className="w-28 text-right">54671</span>
                  <span className="w-28 text-right">54671</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
