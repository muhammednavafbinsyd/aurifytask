import { useEffect, useState } from "react";
import RightTable from "./RightTable";
import GoldSilver from "./GoldSilver";
import Aurifylogo from "../assets/aurify logo 1.png";

import UAE from "../assets/UAE.png";
import IND from "../assets/IND.png";
import UK from "../assets/UK.png";

// Helper to get hour, minute, AM/PM for a timezone
function getTimeParts(timeZone, date) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone,
  });

  const parts = formatter.formatToParts(date);
  const hour = parts.find((p) => p.type === "hour")?.value ?? "";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "";
  const dayPeriod = (
    parts.find((p) => p.type === "dayPeriod")?.value ?? ""
  ).toUpperCase();

  return { hour, minute, period: dayPeriod };
}

export default function Dashboard() {
  // this will trigger re-render every minute
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date());
    }, 60 * 1000); // update every 60 seconds

    return () => clearInterval(id);
  }, []);

  const timeZones = [
    { img: UAE, country: "UAE", timeZone: "Asia/Dubai" },
    { img: IND, country: "India", timeZone: "Asia/Kolkata" },
    { img: UK, country: "London", timeZone: "Europe/London" },
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white flex items-center justify-center ">
      {/* Soft Background Glow */}
      <main >
        {/* GOLD + SILVER + TABLE */}
        <section className="grid gap-20 grid-cols-2  ">
          <div className="mt-12"  >
            {/* Logo */}
            <header className="flex justify-center w-[600px] ">
              <img src={Aurifylogo} alt="Aurify Logo" />
            </header>

            <div className="flex gap-15 justify-center w-[600px] ">
              {timeZones.map((zone) => {
                const { hour, minute, period } = getTimeParts(
                  zone.timeZone,
                  now
                );
                return (
                  <div key={zone.country} className="relative mt-12">
                    {/* FLAG */}
                    <div className="absolute -top-5 -left-3">
                      <img
                        src={zone.img}
                        alt={zone.country}
                        className="rounded-sm shadow-md"
                      />
                    </div>
                    {/* CARD */}
                    <div className="px-5 py-2 bg-[#1E1E1E] rounded-[10px] shadow-md flex flex-col items-center ">
                      {/* COUNTRY */}
                      <p className="text-[16px] font-medium pb-0.5">
                        {zone.country}
                      </p>

                      {/* TIME */}
                      <div className="flex items-center gap-1">
                        {/* HOUR */}
                        <div className="px-2.5 py-1 bg-black/60 rounded-sm text-lg font-semibold tracking-wide">
                          {hour}
                        </div>

                        {/* COLON */}
                        <span className="text-lg font-semibold">:</span>

                        {/* MINUTE */}
                        <div className="px-2.5 py-1 bg-black/60 rounded-sm text-lg font-semibold tracking-wide">
                          {minute}
                        </div>

                        {/* AM / PM */}
                        <div className="flex flex-col ml-1 text-[12px] leading-3 font-medium">
                          <span>{period[0]}</span>
                          <span>{period[1]}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8">
            <GoldSilver />
            </div>
          </div>
          <RightTable />
        </section>
      </main>
    </div>
  );
}
