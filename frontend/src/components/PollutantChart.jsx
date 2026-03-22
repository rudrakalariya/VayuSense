import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

const getBarColor = (value) => {
  if (value <= 50) return '#00B050';
  if (value <= 100) return '#92D050';
  if (value <= 200) return '#FFFF00';
  if (value <= 300) return '#FF9900';
  if (value <= 400) return '#FF0000';
  return '#C00000';
};

const PollutantChart = ({ subIndices }) => {
  if (!subIndices) return null;

  const data = Object.entries(subIndices)
    .filter(([_, value]) => value !== null)
    .map(([key, value]) => ({
      name: key.toUpperCase().replace('_', '.'),
      value: value,
      color: getBarColor(value)
    }));

  if (data.length === 0) return null;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const val = payload[0].value;
      let cat = "Good";
      if (val > 50) cat = "Satisfactory";
      if (val > 100) cat = "Moderate";
      if (val > 200) cat = "Poor";
      if (val > 300) cat = "Very Poor";
      if (val > 400) cat = "Severe";
      
      return (
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700">
          <p className="font-bold text-slate-900 dark:text-white mb-1 uppercase tracking-wider">{label}</p>
          <div className="flex gap-4 items-center">
            <p className="text-xl font-bold" style={{ color: payload[0].payload.color }}>{val}</p>
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">{cat}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-slate-800/50 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 dark:border-slate-700/50">
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-6">Pollutant Sub-Indices</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#CBD5E1" opacity={0.3} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748B', fontSize: 12, fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94A3B8', fontSize: 12 }} 
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(148, 163, 184, 0.1)' }} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} animationDuration={1500}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold justify-center text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#00B050]"></div> Good (0-50)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#92D050]"></div> Satisfactory (51-100)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#FFFF00]"></div> Moderate (101-200)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#FF9900]"></div> Poor (201-300)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#FF0000]"></div> Very Poor (301-400)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#C00000]"></div> Severe (401+)</div>
      </div>
    </div>
  );
};

export default PollutantChart;
