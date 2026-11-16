import type { Metadata } from "next";
import { connection } from "next/server";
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
    await connection();
    const authenticated = await isAdminAuthenticated();
    return authenticated ? <AdminDashboard /> : <LoginForm />;
}

export default function AdminPage() {
    return (
        <main className="min-h-svh bg-sand px-4 py-10 sm:py-14">
            <Suspense fallback={<p className="text-center text-sm text-muted">Memuat...</p>}>
                <AdminGate />
            </Suspense>
        </main>
    );
}
