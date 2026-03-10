import "../styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "SoccerTag Match Report",
  description: "Informe post-partido generado desde JSON de SoccerTag"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-bg text-white">{children}</body>
    </html>
  );
}
