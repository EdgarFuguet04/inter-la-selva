// /components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative text-center py-28 overflow-hidden bg-orange-50 min-h-screen flex flex-col justify-center">
      {/* Escudo gigante de fondo */}
      <img
        src="/escudo.png" // Pon tu escudo en /public
        alt="Escudo Inter La Selva"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] md:w-[1000px] md:h-[1000px]
 opacity-30 pointer-events-none select-none blur-xl"
      />

      {/* Contenido principal */}
      <h2 className="relative text-5xl font-extrabold text-orange-500 z-10">
        Inter La Selva
      </h2>

      <p className="relative mt-6 text-lg text-orange-500 z-10">
        Club de Futbol Sala
      </p>

      <button className="relative mt-10 bg-orange-500 px-8 py-3 rounded-xl font-semibold text-black hover:bg-orange-400 transition z-10 mx-auto">
        Uneix-te a l’equip
      </button>
    </section>
  );
}
