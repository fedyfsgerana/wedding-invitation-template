import { connection } from "next/server";
import { Suspense } from "react";
import { InvitationShell } from "@/components/InvitationShell";
import type { InvitedGuest } from "@/components/sections/RsvpForm";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { findGuestBySlug } from "@/lib/sheets";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function resolveGuest(slug: string): Promise<InvitedGuest | null> {
  try {
    const guest = await findGuestBySlug(slug);
    if (!guest) return null;
    return { slug: guest.slug, name: guest.name, quota: guest.quota };
  } catch {
    return null;
  }
}

async function Invitation({ searchParams }: { searchParams: SearchParams }) {
  await connection();
  const { to } = await searchParams;
  const slug = typeof to === "string" ? to.trim() : "";
  const guest = slug ? await resolveGuest(slug) : null;
  return <InvitationShell guest={guest} />;
}

export default function HomePage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Invitation searchParams={searchParams} />
    </Suspense>
  );
}
