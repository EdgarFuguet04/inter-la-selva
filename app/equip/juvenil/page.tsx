export default function Juvenil() {
  const players = [
    "Jugador 1",
    "Jugador 2",
    "Jugador 3",
  ];

  return (
    <main className="py-20 text-center">
      <h1 className="text-4xl font-bold text-orange-500">Equip Juvenil</h1>

      <ul className="mt-10 space-y-3">
        {players.map(p => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </main>
  );
}
