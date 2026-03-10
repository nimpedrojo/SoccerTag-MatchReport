"use client";
import { useCallback } from "react";

export function UploadDropzone({ onText }: { onText: (text: string) => void }) {
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) file.text().then(onText);
  }, [onText]);
  return (
    <div
      className="border border-dashed border-white/20 rounded-lg p-4 text-sm text-muted-foreground"
      onDragOver={e => e.preventDefault()}
      onDrop={handleDrop}
    >
      Arrastra y suelta el JSON aquí o usa el selector de archivo.
    </div>
  );
}
