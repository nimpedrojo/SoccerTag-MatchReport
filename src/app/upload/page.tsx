"use client";

import { useState } from "react";
import { validateRawMatch } from "../../analysis/validation/validateInput";
import { RawMatchExport } from "../../domain/types";
import { analyzeMatch } from "../../analysis/derived/analyzeMatch";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function UploadPage() {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleFile = async (file: File) => {
    const content = await file.text();
    setText(content);
    handleAnalyze(content);
  };

  const handleAnalyze = (raw: string) => {
    setError(null);
    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch (e) {
      setError("JSON inválido: " + (e as Error).message);
      return;
    }
    const val = validateRawMatch(json);
    if (!val.ok) {
      setError(val.message);
      return;
    }
    const analysis = analyzeMatch(val.value as RawMatchExport);
    sessionStorage.setItem("analysis", JSON.stringify(analysis));
    router.push("/report");
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Subir archivo JSON</h1>
        <Link href="/" className="text-sm text-accent underline-offset-4 hover:underline">
          ← Volver a inicio
        </Link>
      </div>
      <div className="card space-y-3">
        <input
          type="file"
          accept="application/json"
          onChange={e => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
          className="block w-full text-sm"
        />
        <textarea
          className="w-full h-40 bg-card2 border border-white/10 rounded-lg p-2 font-mono text-sm"
          placeholder="O pega aquí el JSON"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="flex gap-2">
          <button className="bg-accent text-slate-900 px-4 py-2 rounded-lg font-semibold" onClick={() => handleAnalyze(text)}>
            Analizar
          </button>
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
      </div>
    </main>
  );
}
