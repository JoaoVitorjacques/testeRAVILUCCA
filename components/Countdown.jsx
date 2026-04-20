'use client';
import { useEffect, useState } from 'react';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ dias: 0, horas: 0, min: 0, seg: 0 });

  useEffect(() => {
    const dataFesta = new Date('2026-05-20T18:00:00').getTime(); // AJUSTE A DATA AQUI
    const timer = setInterval(() => {
      const agora = new Date().getTime();
      const diff = dataFesta - agora;
      setTimeLeft({
        dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
        horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
        min: Math.floor((diff / 1000 / 60) % 60),
        seg: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 text-savana-brown font-bold text-center justify-center my-8">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="bg-savana-yellow p-3 rounded-lg shadow-md min-w-[70px]">
          <div className="text-2xl">{value}</div>
          <div className="text-xs uppercase">{label}</div>
        </div>
      ))}
    </div>
  );
}