'use client';
import React, { useState } from 'react';

type Props = {
  name?: string;
  gotra?: string;
  vansh?: string;
  peedhi2?: string;
  peedhi3?: string;
  peedhi4?: string;
  peedhi5?: string;
  peedhi6?: string;
  peedhi7?: string;
  location?: string;
};

const lineFields = [
  { label: 'पीढ़ी 2', key: 'peedhi2' },
  { label: 'पीढ़ी 3', key: 'peedhi3' },
  { label: 'पीढ़ी 4', key: 'peedhi4' },
  { label: 'पीढ़ी 5', key: 'peedhi5' },
  { label: 'पीढ़ी 6', key: 'peedhi6' },
  { label: 'पीढ़ी 7', key: 'peedhi7' },
] as const;

export default function AdharShilaCard({
  name = 'Rajveer Sharma',
  gotra = 'Bharadwaj',
  vansh = 'Vansh',
  peedhi2 = 'Mahesh Sharma',
  peedhi3 = 'Ramesh Sharma',
  peedhi4 = 'Suresh Sharma',
  peedhi5 = 'Naresh Sharma',
  peedhi6 = 'Yogesh Sharma',
  peedhi7 = 'Rajesh Sharma',
  location = 'Varanasi',
}: Props) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="p-2 sm:p-4 flex justify-center">
      <div
        className="relative w-[380px] h-[240px] rounded-[2rem] bg-gradient-to-br from-[#FFF0E6] via-[#FFF5F0] to-[#FFE8D4] border border-orange-200 shadow-[0_30px_80px_rgba(232,97,0,0.12)] overflow-hidden transition-transform duration-500"
        style={{ transform: `perspective(1200px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent opacity-90 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.6),_transparent_40%),linear-gradient(180deg,_rgba(255,255,255,0.18),_transparent_70%)] pointer-events-none" />
        <div className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#B65100]">PREMIUM</div>
        <div className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-[0.35em] text-[#B65100] opacity-40">SAMPLE</div>
        <div className="absolute top-16 left-5 w-16 h-16 rounded-full bg-gradient-to-br from-[#FCD6A9] to-[#E86A00] shadow-[0_15px_30px_rgba(232,97,0,0.35)] flex items-center justify-center text-white font-display text-2xl">
          ॐ
        </div>
        <div className="absolute top-20 right-5 w-20 h-12 rounded-3xl bg-[#FFF9E9] border border-orange-200 flex items-center justify-center text-[10px] font-semibold tracking-[0.2em] text-[#B65100]">
          GOLD CHIP
        </div>

        <div className="absolute bottom-6 left-5 right-5 h-[2px] bg-gradient-to-r from-orange-400 via-transparent to-orange-400 opacity-30" />
        <div className="absolute bottom-6 right-5 w-20 h-2 bg-gradient-to-r from-[#E86100] to-[#FFD19C] opacity-90 blur-sm" />

        <div className="relative z-10 h-full px-6 py-6 flex flex-col justify-between text-[#1A1A1A]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.35em] text-[#B65100]">प्राचीन आधार शिला कार्ड</p>
                <h2 className="mt-2 text-xl font-display font-bold tracking-tight">परिवार पहचान</h2>
              </div>
              <div className="text-right text-[10px] uppercase tracking-[0.35em] text-[#B65100]">LIVE PREVIEW</div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#9E5922]">नाम</p>
                <p className="font-display font-semibold text-sm leading-tight">{name}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#9E5922]">गोत्र</p>
                <p className="font-display font-semibold text-sm leading-tight">{gotra}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-[11px] text-[#6B4A2E]">
            <div>
              <p className="uppercase tracking-[0.2em]">वंश</p>
              <p className="font-display font-bold">{vansh}</p>
            </div>
            <div>
              <p className="uppercase tracking-[0.2em]">स्थान</p>
              <p className="font-display font-bold">{location}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C4B10]">
            {lineFields.map((field) => {
              const value = ( { peedhi2, peedhi3, peedhi4, peedhi5, peedhi6, peedhi7 } as any)[field.key];
              return (
                <div key={field.key} className="bg-white/70 rounded-xl p-2 shadow-sm border border-orange-100">
                  <p className="text-[8px] leading-none">{field.label}</p>
                  <p className="mt-1 text-[11px] font-display font-bold leading-tight">{value || '—'}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex items-end justify-between">
            <div className="space-y-1 text-[10px] text-[#8C4B10]">
              <p className="uppercase tracking-[0.28em]">ID</p>
              <p className="font-display font-bold text-xs">AB-03-24</p>
            </div>
            <div className="space-y-0.5 text-right">
              <div className="h-7 bg-[#1A1A1A] rounded-sm"></div>
              <div className="h-1 bg-[#1A1A1A] rounded-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

