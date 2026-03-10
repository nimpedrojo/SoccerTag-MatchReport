import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      <section className="card space-y-3">
        <h1 className="text-3xl font-bold">SoccerTag Match Report</h1>
        <p className="text-muted-foreground text-sm">
          Carga un archivo JSON exportado desde SoccerTag, valida el contrato y genera un informe post-partido profesional con
          marcador, minutos jugados, campograma y calidad de datos.
        </p>
        <div className="flex gap-3">
          <Link href="/upload" className="bg-accent text-slate-900 font-semibold px-4 py-2 rounded-lg">
            Empezar: subir archivo
          </Link>
          <Link href="/report" className="border border-white/10 px-4 py-2 rounded-lg">
            Ver informe demo
          </Link>
        </div>
      </section>
      <section className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">Formato de entrada</h2>
          <p className="text-sm text-muted-foreground">meta · lineup · matchConfig · events</p>
        </div>
        <div className="card">
          <h2 className="font-semibold text-lg mb-2">Pipeline</h2>
          <p className="text-sm text-muted-foreground">Validación Zod → Normalización → Análisis → Render → Exportación.</p>
        </div>
      </section>
    </main>
  );
}
