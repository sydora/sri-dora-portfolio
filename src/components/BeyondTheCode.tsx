'use client';

import { motion } from 'framer-motion';
import { MapPin, Navigation, Compass, Heart, Map, Mountain } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import { IndiaMapSVG } from './IndiaMapSVG';

const travelData = [
  {
    state: "Rajasthan",
    color: "#E83E8C", // Pink
    destinations: [
      { id: 1, name: "Jaipur - The Pink City", cx: 120, cy: 260 },
      { id: 2, name: "Udaipur - City of Lakes", cx: 140, cy: 220 },
      { id: 3, name: "Jodhpur - The Blue City", cx: 100, cy: 270 },
      { id: 4, name: "Jaisalmer - The Golden City", cx: 150, cy: 270 }
    ]
  },
  {
    state: "Uttarakhand",
    color: "#6F42C1", // Purple
    destinations: [
      { id: 5, name: "Rishikesh", cx: 230, cy: 160 },
      { id: 6, name: "Haridwar", cx: 240, cy: 150 },
      { id: 7, name: "Mussoorie", cx: 250, cy: 170 },
      { id: 8, name: "Chopta - Gateway to Tungnath Temple", cx: 260, cy: 180 }
    ]
  },
  {
    state: "Uttar Pradesh",
    color: "#FD7E14", // Orange
    destinations: [
      { id: 9, name: "Varanasi", cx: 270, cy: 260 },
      { id: 10, name: "Ayodhya", cx: 310, cy: 280 }
    ]
  },
  {
    state: "West Bengal",
    color: "#0D6EFD", // Blue
    destinations: [
      { id: 11, name: "Kolkata", cx: 430, cy: 380 }
    ]
  }
];

export default function BeyondTheCode() {
  return (
    <section id="travel" className="py-24 px-4 relative overflow-hidden">
      
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[300px_1fr_350px] gap-8 relative z-10 items-start">
        
        {/* LEFT COLUMN: TITLE & STATS */}
        <div className="flex flex-col gap-6">
          <div className="mb-8">
            <h4 className="text-[#E83E8C] text-sm font-bold tracking-[0.2em] mb-2 uppercase">Travel Map</h4>
            <h2 className="text-5xl font-black text-white mb-3 tracking-tight">INDIA</h2>
            <p className="text-gray-400 text-sm tracking-widest leading-relaxed uppercase">
              Exploring Places,<br/>Collecting Memories
            </p>
          </div>

          <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.05)" className="p-6 rounded-2xl glass border border-white/5 flex items-center gap-5">
            <MapPin className="w-8 h-8 text-[#E83E8C]" />
            <div>
              <h3 className="text-2xl font-bold text-white">11+</h3>
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Destinations Explored</p>
            </div>
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.05)" className="p-6 rounded-2xl glass border border-white/5 flex items-center gap-5">
            <Map className="w-8 h-8 text-[#E83E8C]" />
            <div>
              <h3 className="text-2xl font-bold text-white">4</h3>
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">States Visited</p>
            </div>
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.05)" className="p-6 rounded-2xl glass border border-white/5 flex items-center gap-5">
            <Mountain className="w-8 h-8 text-[#E83E8C]" />
            <div>
              <p className="text-[10px] text-gray-300 font-bold tracking-[0.15em] leading-loose uppercase">
                Mountains<br/>
                Lakes • Deserts<br/>
                Spiritual Cities
              </p>
            </div>
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.05)" className="p-6 rounded-2xl glass border border-white/5 flex items-center gap-5">
            <Heart className="w-8 h-8 text-[#E83E8C]" />
            <div>
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-1">Favorite Destination</p>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Chopta,<br/>Uttarakhand</h3>
            </div>
          </SpotlightCard>

        </div>

        {/* CENTER COLUMN: MAP */}
        <div className="relative w-full h-[600px] lg:h-[800px] flex items-center justify-center">
          
          <IndiaMapSVG className="w-full h-full max-h-full drop-shadow-2xl">
            {/* Dashed connecting lines within states */}
            <path d="M 120 260 L 140 220 L 100 270 L 150 270 Z" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" opacity="0.5" />
            <path d="M 230 160 L 240 150 L 250 170 L 260 180 Z" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" opacity="0.5" />
            <path d="M 270 260 L 310 280" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" opacity="0.5" />

            {/* Flight path between states */}
            <path d="M 140 220 Q 200 150 240 150 T 270 260 T 430 380" fill="none" stroke="#E83E8C" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.7" />

            {/* Render Pins */}
            {travelData.map((state) => (
              <g key={state.state}>
                {state.destinations.map((dest) => (
                  <g key={dest.id} transform={`translate(${dest.cx}, ${dest.cy})`}>
                    <circle cx="0" cy="0" r="12" fill={state.color} stroke="#fff" strokeWidth="2" className="shadow-lg drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                    <text x="0" y="4" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
                      {dest.id}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </IndiaMapSVG>
          
          {/* Decorative Plane & Compass */}
          <div className="absolute bottom-10 left-10 text-[#E83E8C] flex items-end gap-2 opacity-80">
             {/* Dotted trail */}
             <svg width="100" height="40" className="absolute -left-12 bottom-4 -z-10">
                <path d="M 0 30 Q 50 40 90 10" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
             </svg>
             <Navigation className="w-8 h-8 rotate-45" />
          </div>

        </div>

        {/* RIGHT COLUMN: LEGEND */}
        <div className="flex flex-col gap-6">
          <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.05)" className="p-8 rounded-3xl glass border border-white/5 backdrop-blur-md">
            <div className="flex flex-col gap-8">
              {travelData.map((data) => (
                <div key={data.state}>
                  <div className="flex items-center gap-3 mb-4">
                    {data.state === 'Rajasthan' && <MapPin className="w-5 h-5" style={{ color: data.color }} />}
                    {data.state === 'Uttarakhand' && <Mountain className="w-5 h-5" style={{ color: data.color }} />}
                    {data.state === 'Uttar Pradesh' && <Map className="w-5 h-5" style={{ color: data.color }} />}
                    {data.state === 'West Bengal' && <Navigation className="w-5 h-5" style={{ color: data.color }} />}
                    <h3 className="font-bold tracking-[0.15em] uppercase text-sm" style={{ color: data.color }}>
                      {data.state}
                    </h3>
                  </div>
                  <div className="flex flex-col gap-3 pl-2">
                    {data.destinations.map((dest) => (
                      <div key={dest.id} className="flex items-start gap-4">
                        <div 
                          className="w-5 h-5 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-md"
                          style={{ backgroundColor: data.color }}
                        >
                          {dest.id}
                        </div>
                        <p className="text-gray-300 text-sm">{dest.name}</p>
                      </div>
                    ))}
                  </div>
                  {data.state !== 'West Bengal' && <div className="h-px w-full bg-white/5 mt-6" />}
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Compass Logo in bottom right */}
          <div className="flex justify-center mt-8">
            <Compass className="w-24 h-24 text-[#E83E8C]/30 stroke-[0.5]" />
          </div>
        </div>

      </div>
    </section>
  );
}
