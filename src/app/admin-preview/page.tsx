import type { Metadata } from "next";
import { weddingData } from "@/lib/weddingData";
import { AdminApiProvider } from "../admin/adminApi";
import { AdminDashboard } from "../admin/AdminDashboard";

export const metadata: Metadata = {
    title: `Pratinjau Admin · ${weddingData.site.title}`,
    robots: { index: false, follow: false },
};

export default function AdminPreviewPage() {
    return (
        <main className="min-h-svh bg-sand px-4 py-10 sm:py-14">
            <AdminApiProvider mode="preview">
                <AdminDashboard />
            </AdminApiProvider>
        </main>
    );
}
