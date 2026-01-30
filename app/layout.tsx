import "./globals.css";
export const metadata = {
  title: "Inter La Selva",
  description: "Club de Futbol Sala",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ca">
      <body className="bg-neutral-950 text-white">
        {children}
      </body>
    </html>
  );
}

