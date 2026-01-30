import Link from "next/link";

export default function Team() {
  const teams = [
    {
      name: "Senior",
      slug: "senior",
      img: "/teams/senior.jpg",
    },
    {
      name: "Juvenil",
      slug: "juvenil",
      img: "/teams/juvenil.jpg",
    },
    {
      name: "Femení",
      slug: "femeni",
      img: "/teams/femeni.jpg",
    },
  ];

  return (
    <section className="py-20 bg-neutral-900 text-center text-white">
      <h2 className="text-4xl font-bold text-orange-500">Els Nostres Equips</h2>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {teams.map((team) => (
          <Link
            key={team.slug}
            href={`/equip/${team.slug}`}
            className="bg-neutral-800 rounded-xl overflow-hidden hover:scale-105 transition"
          >
            <img
              src={team.img}
              className="w-full h-56 object-cover"
            />

            <div className="p-4">
              <h3 className="text-xl font-semibold">{team.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
