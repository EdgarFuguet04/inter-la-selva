export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-orange-500 bg-black">


      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-orange-500">
          Inter La Selva
        </h1>

        <nav className="space-x-6 text-sm">
          <a className="hover:text-orange-500" href="#">Inici</a>
          <a className="hover:text-orange-500" href="#">Futbol Sala</a>
          <a className="hover:text-orange-500" href="#contacte">Contacte</a>
        </nav>
      </div>
    </header>
  );
}
