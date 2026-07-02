"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Farm } from "@/lib/types";

export function HealthChart({ farms }: { farms: Farm[] }) {
  const data = farms.map((farm) => ({
    name: farm.crop,
    health: farm.latestHealthScore,
    ndvi: Math.round(farm.latestNdvi * 100),
  }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ left: 0, right: 8, top: 12, bottom: 0 }}>
        <defs>
          <linearGradient id="health" x1="0" x2="0" y1="0" y2="1">
            <stop offset="5%" stopColor="#53d58b" stopOpacity={0.7} />
            <stop offset="95%" stopColor="#53d58b" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.12)" />
        <XAxis dataKey="name" tick={{ fill: "#b8c7bd", fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#b8c7bd", fontSize: 12 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background: "#172620", border: "1px solid #365146", borderRadius: 8 }} />
        <Area type="monotone" dataKey="health" stroke="#53d58b" fill="url(#health)" strokeWidth={2} />
        <Area type="monotone" dataKey="ndvi" stroke="#f0b44c" fill="transparent" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
