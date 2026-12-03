import type { ReactNode } from "react";
import Sidebar from "../../components/Sidebar";
import AuthGuard from "@/components/auth/AuthGuard";

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col bg-slate-50">
        <Sidebar />

        <main
          id="contenido-principal"
          className="min-w-0 flex-1 overflow-x-hidden"
        >
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}
