import { ReactNode } from "react";

export function PrintableReportLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-white text-slate-900 p-6 print:p-0">
      {children}
    </div>
  );
}
