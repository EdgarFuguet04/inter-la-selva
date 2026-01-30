export default function Gallery() {
  const images = [
    "/gallery/partit1.jpg",
    "/gallery/partit2.jpg",
    "/gallery/entrenament1.jpg",
    "/gallery/entrenament2.jpg",
    "/gallery/equip1.jpg",
    "/gallery/equip2.jpg",
  ];

  return (
    <section className="py-20 bg-neutral-950 text-white text-center">
      <h2 className="text-4xl font-bold text-orange-500">Galeria</h2>
      <p className="mt-4 text-neutral-300">Moments del nostre club</p>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {images.map((src, idx) => (
          <div key={idx} className="overflow-hidden rounded-xl">
            <img
              src={src}
              alt={`Galeria ${idx + 1}`}
              className="w-full h-64 object-cover transform hover:scale-105 transition duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
