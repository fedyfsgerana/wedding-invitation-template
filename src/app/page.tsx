import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { InvitationShell } from "@/components/InvitationShell";
import type { InvitedGuest } from "@/components/sections/RsvpForm";
import { InvitationUnavailable } from "@/components/ui/InvitationUnavailable";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { findGuestBySlug } from "@/lib/sheets";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

type GuestLookup =
  | { status: "found"; guest: InvitedGuest }
  | { status: "missing" }
  | { status: "unavailable" };

async function lookupGuest(slug: string): Promise<GuestLookup> {
  try {
    const guest = await findGuestBySlug(slug);
    if (!guest) return { status: "missing" };
    return {
      status: "found",
      guest: { slug: guest.slug, name: guest.name, quota: guest.quota },
    };
  } catch {
    return { status: "unavailable" };
  }
}

async function Invitation({ searchParams }: { searchParams: SearchParams }) {
  await connection();
  const { to } = await searchParams;
  const slug = typeof to === "string" ? to.trim() : "";
  if (!slug) notFound();

  const lookup = await lookupGuest(slug);
  if (lookup.status === "missing") notFound();
  if (lookup.status === "unavailable")
    return <InvitationUnavailable slug={slug} />;

  return <InvitationShell guest={lookup.guest} />;
}

export default function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <>
      <LoadingScreen />
      <Suspense
        fallback={
          <div className="min-h-svh bg-background" aria-hidden="true" />
        }
      >
        <Invitation searchParams={searchParams} />
      </Suspense>
    </>
  );
}
