import Countdown from '../components/Countdown';
import Timeline from '../components/Timeline';

export default function Home() {
  return (
    <main className="min-h-screen bg-savana-bg">
      {/* Cabeçalho */}
      <div className="bg-savana-orange py-20 px-6 text-center text-white relative overflow-hidden">
        <h1 className="text-5xl font-black mb-4 drop-shadow-lg">O 1º REINADO DO RAVI LUCCA</h1>
        <p className="text-xl font-medium">Prepare-se para o rugido mais fofo da savana!</p>
        <Countdown />
      </div>

      <Timeline />

      {/* RSVP */}
      <section className="bg-savana-brown text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4 italic text-savana-yellow">Hakuna Matata!</h2>
        <p className="mb-8 max-w-md mx-auto">Os seus problemas você deve esquecer... mas não se esqueça de confirmar presença!</p>
        <a 
          href="https://wa.me/5500000000000?text=Olá! Confirmo minha presença no aniversário do Ravi!" 
          target="_blank"
          className="inline-block bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-full font-bold text-xl shadow-2xl transition-transform hover:scale-105"
        >
          Confirmar no WhatsApp
        </a>
      </section>

      {/* Localização */}
      <section className="py-16 px-6 text-center text-savana-brown">
        <h3 className="text-2xl font-bold mb-4">Local da Celebração</h3>
        <p className="text-lg">Salão Pedra do Rei - Rua das Flores, 123</p>
        <p className="mb-8 opacity-75 italic text-sm">Clique abaixo para ver o mapa</p>
        <a 
          href="https://maps.google.com" 
          target="_blank"
          className="inline-block border-2 border-savana-brown px-6 py-2 rounded-lg font-bold hover:bg-savana-brown hover:text-white transition-colors"
        >
          Abrir GPS
        </a>
      </section>
    </main>
  );
}