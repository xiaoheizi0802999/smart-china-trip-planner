"use client";

import { useState } from "react";
import { TrainFront } from "lucide-react";
import { getMetroCities, planMetroRoute } from "@/lib/metro";

export function MetroSelector() {
  const metroCities = getMetroCities();
  const [city, setCity] = useState(metroCities[0].cityNameZh);
  const currentCity = metroCities.find((item) => item.cityNameZh === city) || metroCities[0];
  const stationNames = Array.from(
    new Set(currentCity.lines.flatMap((line) => line.stations.map((station) => station.zh)))
  );
  const [start, setStart] = useState(stationNames[0]);
  const [end, setEnd] = useState(stationNames[stationNames.length - 1]);
  const route = planMetroRoute(city, start, end);

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="soft-border rounded-lg bg-rice p-6 shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-wine">Metro Guide</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-ink">中国城市地铁路线辅助</h1>
        <div className="mt-7 space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-soot">城市</span>
            <select
              value={city}
              onChange={(event) => {
                const next = event.target.value;
                const nextCity = metroCities.find((item) => item.cityNameZh === next) || metroCities[0];
                const nextStations = nextCity.lines.flatMap((line) => line.stations.map((station) => station.zh));
                setCity(next);
                setStart(nextStations[0]);
                setEnd(nextStations[nextStations.length - 1]);
              }}
              className="focus-ring w-full rounded-lg border border-soot/12 bg-white px-4 py-3 text-sm"
            >
              {metroCities.map((item) => (
                <option key={item.cityNameZh} value={item.cityNameZh}>
                  {item.cityNameZh} / {item.cityNameEn}
                </option>
              ))}
            </select>
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label>
              <span className="mb-2 block text-sm font-medium text-soot">起点站</span>
              <input
                list="metro-start"
                value={start}
                onChange={(event) => setStart(event.target.value)}
                className="focus-ring w-full rounded-lg border border-soot/12 bg-white px-4 py-3 text-sm"
              />
              <datalist id="metro-start">
                {stationNames.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>
            <label>
              <span className="mb-2 block text-sm font-medium text-soot">终点站</span>
              <input
                list="metro-end"
                value={end}
                onChange={(event) => setEnd(event.target.value)}
                className="focus-ring w-full rounded-lg border border-soot/12 bg-white px-4 py-3 text-sm"
              />
              <datalist id="metro-end">
                {stationNames.map((name) => (
                  <option key={name} value={name} />
                ))}
              </datalist>
            </label>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="soft-border rounded-lg bg-white/72 p-6 shadow-soft">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bamboo/10 text-bamboo">
              <TrainFront className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-soot/58">模拟乘车建议</p>
              <h2 className="font-serif text-2xl font-semibold text-ink">{route.summary}</h2>
            </div>
          </div>
          <ol className="mt-6 space-y-3">
            {route.steps.map((step) => (
              <li key={step} className="rounded-lg bg-porcelain px-4 py-3 text-sm leading-7 text-soot/70">
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-7 text-soot/62">{route.fareTip}</p>
        </div>
        <div className="grid gap-4">
          {currentCity.lines.map((line) => (
            <div key={line.lineNameZh} className="soft-border rounded-lg bg-rice p-5">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-3 w-10 rounded-full" style={{ backgroundColor: line.color }} />
                <p className="font-semibold text-ink">
                  {line.lineNameZh} / {line.lineNameEn}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {line.stations.map((station) => (
                  <span key={station.zh} className="rounded-full bg-white px-3 py-1 text-xs text-soot/70">
                    {station.zh} · {station.en}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
