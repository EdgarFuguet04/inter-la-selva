export default function Senior() {
  const players = [
    {
      name: "Orlando R.",
      position: "Porter",
      img: "/players/orlando.jpg",
    },
    {
      name: "Aleix Piri",
      position: "Ala",
      img: "/players/piri.jpg",
    },
    {
      name: "Adri Gavilan",
      position: "Ala",
      img: "/players/adri.jpg",
    },
        {
      name: "Andreu Sinillu",
      position: "Pivot",
      img: "/players/andreu.jpg",
    },
  ];

  return (
    <main className="py-28 text-center bg-neutral-950 text-white min-h-screen">
      <h1 className="text-4xl font-bold text-orange-500">Equip Senior</h1>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {players.map((player) => (
          <div
            key={player.name}
            className="bg-neutral-900 rounded-xl overflow-hidden shadow"
          >
            <img
              src={player.img}
              alt={player.name}
              className="w-full h-90 object-cover object-center"
            />

            <div className="p-4">
              <h3 className="text-xl font-semibold">{player.name}</h3>
              <p className="text-neutral-400">{player.position}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
