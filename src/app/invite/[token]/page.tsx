import { PrismaClient } from "@prisma/client";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import AcceptInviteForm from "./AcceptInviteForm";

const prisma = new PrismaClient();

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const session = await getSession();
  
  if (!session) {
    redirect(`/login?callbackUrl=/invite/${token}`);
  }

  if (session.user.role !== "BUYER") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-background p-4">
        <div className="bg-surface p-8 max-w-md w-full rounded-2xl shadow-xl text-center border border-outline-variant/10">
           <span className="material-symbols-outlined text-error text-6xl mb-4">gpp_maybe</span>
           <h1 className="text-xl font-black font-headline text-primary">Invalid Role</h1>
           <p className="text-sm font-body text-on-surface-variant mt-2 mb-6">Only Buyer accounts can claim flats. Please sign in as a Buyer.</p>
           <Link href="/dashboard" className="px-6 py-2.5 bg-primary text-white rounded-lg font-bold">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  const invite = await prisma.buyerInvite.findUnique({
    where: { token: token },
    include: { project: true }
  });

  if (!invite) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-background p-4">
        <div className="bg-surface p-8 max-w-md w-full rounded-2xl shadow-xl text-center border border-outline-variant/10">
           <span className="material-symbols-outlined text-outline-variant text-6xl mb-4">link_off</span>
           <h1 className="text-xl font-black font-headline text-primary">Invalid Link</h1>
           <p className="text-sm font-body text-on-surface-variant mt-2 mb-6">This invitation link is invalid or malformed.</p>
        </div>
      </div>
    );
  }

  if (invite.used) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-on-background p-4">
        <div className="bg-surface p-8 max-w-md w-full rounded-2xl shadow-xl text-center border border-outline-variant/10">
           <span className="material-symbols-outlined text-outline-variant text-6xl mb-4">check_circle</span>
           <h1 className="text-xl font-black font-headline text-primary">Already Claimed</h1>
           <p className="text-sm font-body text-on-surface-variant mt-2 mb-6">This flat allocation has already been claimed by an active user.</p>
           <Link href="/dashboard/buyer" className="px-6 py-2.5 bg-primary text-white font-bold rounded-lg tracking-widest uppercase text-xs">View My Flats</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-on-background p-4 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-surface-container-highest rounded-full blur-[100px] opacity-40 z-0"></div>

      <div className="bg-surface p-10 max-w-md w-full rounded-3xl shadow-2xl z-10 border border-outline-variant/10 relative">
        <div className="text-center mb-8">
           <span className="material-symbols-outlined text-primary text-5xl mb-4">real_estate_agent</span>
           <h1 className="text-2xl font-black font-headline text-primary tracking-tighter">Claim Your Property</h1>
           <p className="text-sm font-body text-on-surface-variant mt-2 max-w-[250px] mx-auto">You've been invited to track construction progress and compliance for your upcoming home.</p>
        </div>

        <div className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-6 mb-8 text-center space-y-4">
          <div>
            <div className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant mb-1">Project</div>
            <div className="text-lg font-black font-headline text-primary">{invite.project.name}</div>
          </div>
          {(invite.towerName || invite.flatNo) && (
            <div className="grid grid-cols-2 gap-4 border-t border-surface-container-low pt-4">
              <div>
                <div className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant mb-1">Tower</div>
                <div className="text-sm font-bold text-secondary">{invite.towerName || "Any"}</div>
              </div>
              <div>
                <div className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant mb-1">Flat / Unit</div>
                <div className="text-sm font-bold text-secondary">{invite.flatNo || "Any"}</div>
              </div>
            </div>
          )}
        </div>

        <AcceptInviteForm token={invite.token} />
      </div>
    </div>
  );
}
