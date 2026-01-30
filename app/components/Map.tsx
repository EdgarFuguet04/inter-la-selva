export default function Map() {
  return (
    <section className="py-20 bg-neutral-900 text-white text-center">
      <h2 className="text-4xl font-bold text-orange-500">On Som</h2>
      <p className="mt-4 text-neutral-300">Vine a veure’ns!</p>

      <div className="mt-10 max-w-6xl mx-auto">
        <iframe
          className="w-full h-96 rounded-xl border-0"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6002.789479190079!2d1.1403766748016624!3d41.213167506785574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a1540d08a9f07f%3A0x7ea2a573dc27084a!2sPavell%C3%B3%20Municipal%20d&#39;Esports%20de%20la%20Selva%20del%20Camp!5e0!3m2!1ses!2ses!4v1769700348688!5m2!1ses!2ses"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}
