'use client';
import Image from 'next/image';

export default function Timeline() {
  const meses = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <section className="py-10 px-4">
      <h2 className="text-3xl font-bold text-savana-brown text-center mb-8">A Jornada do Pequeno Rei</h2>
      <div className="flex overflow-x-auto gap-6 pb-6 snap-x scrollbar-hide">
        {meses.map((mes) => (
          <div key={mes} className="snap-center shrink-0 w-64 bg-white p-4 rounded-2xl shadow-xl border-4 border-savana-orange">
            <div className="relative h-64 w-full mb-4 bg-gray-100 rounded-lg overflow-hidden">
               {/* Quando tiveres as fotos, elas ficam em public/meses/1.jpg, etc */}
               <div className="flex items-center justify-center h-full text-gray-400 text-xs">Foto {mes}º Mês</div>
            </div>
            <p className="text-center font-bold text-savana-orange">{mes}º Mês</p>
          </div>
        ))}
      </div>
    </section>
  );
}