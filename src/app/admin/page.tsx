import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { PageFrame } from "@/components/layout/PageFrame";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { isAdminAuthenticated } from "@/lib/session";
import { weddingData } from "@/lib/weddingData";
import { AdminDashboard } from "./AdminDashboard";
import { LoginForm } from "./LoginForm";
import { adminFontStyle } from "./ui";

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
        <>
            <LoadingScreen variant="light" />
            <main className="relative min-h-svh bg-[#f5efe8] px-5 py-10 text-[#2b1a17] sm:px-8 sm:py-14" style={adminFontStyle}>
                <PageFrame />
                <Suspense fallback={<p className="text-center text-sm text-[#6b5a55]">Memuat...</p>}>
                    <AdminGate />
                </Suspense>
            </main>
        </>
    );
}
