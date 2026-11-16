import type { Metadata } from "next";
import { Suspense } from "react";
import { isAdminAuthenticated } from "@/lib/session";
import { weddingData } from "@/lib/weddingData";
import { AdminDashboard } from "./AdminDashboard";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
    title: `Admin · ${weddingData.site.title}`,
    robots: { index: false, follow: false },
};

async function AdminGate() {
    const authenticated = await isAdminAuthenticated();
    return authenticated ? <AdminDashboard /> : <LoginForm />;
}

export default function AdminPage() {
    return (
        <main className="min-h-svh bg-background px-4 py-10">
            <Suspense fallback={<p className="text-center text-sm text-muted">Memuat...</p>}>
                <AdminGate />
            </Suspense>
        </main>
    );
}
