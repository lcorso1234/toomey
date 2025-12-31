"use client";

import { useCallback, useMemo } from "react";

const profile = {
  firstName: "Anne",
  lastName: "Corso",
  phone: "317.643.2510",
  company: "Corso Dental PLLC",
  headline: "I only do root canals",
  note: "I only do root canals",
  smsMessage:
    "Hi! You’ve been added to Corso Dental PLLC. Save my contact so we can stay connected.",
};

export default function Home() {
  const vcard = useMemo(() => {
    return [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${profile.lastName};${profile.firstName};;;`,
      `FN:${profile.firstName} ${profile.lastName}`,
      `ORG:${profile.company}`,
      `TITLE:${profile.headline}`,
      `TEL;TYPE=CELL,VOICE:${profile.phone}`,
      `NOTE:${profile.note}`,
      "END:VCARD",
    ].join("\n");
  }, []);

  const handleSaveContact = useCallback(() => {
    const blob = new Blob([vcard], {
      type: "text/vcard;charset=utf-8",
    });

    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = `${profile.firstName}-${profile.lastName}.vcf`;
    link.rel = "noopener";
    link.click();
    URL.revokeObjectURL(downloadUrl);

    const smsHref = `sms:${profile.phone.replaceAll(
      /[^\\d+]/g,
      ""
    )}?&body=${encodeURIComponent(profile.smsMessage)}`;

    // Slight delay keeps download responsive before switching apps.
    setTimeout(() => {
      window.location.href = smsHref;
    }, 200);
  }, [vcard]);

  return (
    <div
      className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6"
      style={{
        backgroundColor: "#fefefe",
        backgroundImage:
          "radial-gradient(rgba(0,0,0,0.05) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.035) 1px, transparent 0)",
        backgroundPosition: "0 0, 20px 20px",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="relative w-full max-w-sm overflow-hidden rounded-[28px] border border-zinc-200 bg-white shadow-[0_22px_60px_rgba(0,0,0,0.14),inset_0_1px_0_rgba(255,255,255,0.7)]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-white/70 via-white to-[#0000000a]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,0,0,0.08),transparent_35%),radial-gradient(circle_at_80%_0,rgba(0,0,0,0.1),transparent_30%)]" />
        </div>

        <div className="relative flex flex-col gap-6 px-7 py-9">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-black shadow-[0_0_20px_rgba(0,0,0,0.55)]" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                Corso Dental
              </p>
              <div className="mt-1 h-1 w-12 rounded-full bg-black shadow-[0_0_16px_rgba(0,0,0,0.5)]" />
            </div>
          </div>

          <header className="space-y-2">
            <p className="text-sm font-medium text-zinc-500">{profile.note}</p>
            <h1 className="text-3xl font-semibold leading-[1.05] text-zinc-900">
              “I only do root canals”
            </h1>
          </header>

          <div className="rounded-2xl border border-zinc-100 bg-white/70 p-4 shadow-[0_14px_36px_rgba(0,0,0,0.06)] backdrop-blur">
            <p className="text-xs font-medium tracking-[0.12em] text-zinc-500">
              Contact
            </p>
            <div className="mt-3 space-y-2 text-lg font-semibold text-zinc-900">
              <p>{profile.firstName} {profile.lastName}</p>
              <p className="text-base text-zinc-700">{profile.company}</p>
              <p className="text-base text-zinc-900">{profile.phone}</p>
            </div>
          </div>

          <button
            onClick={handleSaveContact}
            className="save-button relative flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-black px-5 py-4 text-base font-semibold text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/15 via-transparent to-white/25" />
            <span className="relative">Save contact &amp; text me</span>
          </button>
        </div>

        <footer className="relative border-t border-zinc-100 px-7 py-5 text-center text-sm text-zinc-700">
          <p>Built in America, on earth.</p>
          <p className="mt-1 italic text-zinc-500">
            Making relationships built to last, the American Way.
          </p>
        </footer>
      </div>
    </div>
  );
}
