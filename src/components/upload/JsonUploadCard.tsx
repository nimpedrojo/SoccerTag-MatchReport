"use client";
import { useRef } from "react";

export function JsonUploadCard({ onFile, error }: { onFile: (file: File) => void; error?: string }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  return (
    <div className="card space-y-2">
      <div className="flex justify-between items-center">
        <h2 className="font-semibold">Subir JSON</h2>
        <button className="border border-white/10 px-3 py-1 rounded-lg" onClick={() => inputRef.current?.click()}>
          Seleccionar
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={e => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
          }}
        />
      </div>
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  );
}
