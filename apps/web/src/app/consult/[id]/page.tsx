"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/primitives";

const initialMessages = [
  { from: "doctor", text: "Assalamu alaikum, I can see and hear you clearly." },
  { from: "doctor", text: "How long have you had the fever?" },
  { from: "patient", text: "For about 3 days now. It is worse at night." },
];

export default function LiveConsultationPage() {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [panel, setPanel] = useState<"chat" | "medical" | "details" | null>("chat");
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [seconds, setSeconds] = useState(512);
  const chatEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ block: "nearest" });
  }, [messages]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { from: "patient", text }]);
    setDraft("");
  }

  return (
    <div className="min-h-screen bg-on-surface text-white flex flex-col">
      {/* Top bar */}
      <header className="h-16 px-4 sm:px-6 flex items-center justify-between gap-4 border-b border-white/10">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Logo size={28} inverted />
          <span className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/10 font-label text-label-md">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
            Live Consultation
          </span>
          <span className="font-body text-body-sm sm:text-body-md text-white/70 truncate">
            Dr. Farhana Rahman · Medicine Specialist
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 font-label text-label-md text-secondary-container">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">lock</span>
            <span className="hidden sm:inline">End-to-end encrypted</span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/10 font-label text-label-md tabular-nums" aria-label="Call duration">
            {mm}:{ss}
          </span>
        </div>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Stage */}
        <main className="relative flex-1 min-h-[60vh] p-3 sm:p-5 flex flex-col gap-3 sm:gap-4">
          <div className="relative flex-1 rounded-lg overflow-hidden border border-white/10 bg-[#1b2c37] flex items-center justify-center min-h-[300px]">
            {/* Patient's view of the doctor */}
            {camOn ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/doctor_farhana.jpg"
                  alt="Dr. Farhana Rahman on video"
                  className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20" />
              </>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <Avatar name="Dr. Farhana Rahman" src="/images/doctor_farhana.jpg" size={112} />
                <p className="font-title text-title-md">Camera is off</p>
              </div>
            )}
            <div className="absolute left-3 bottom-3 sm:left-4 sm:bottom-4 flex items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur font-label text-label-md">
                <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
                Dr. Farhana Rahman
              </span>
            </div>
            <div className="absolute right-3 top-3 sm:right-4 sm:top-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 font-label text-label-md tabular-nums">
              <span className="material-symbols-outlined text-body-md text-secondary" aria-hidden="true">signal_cellular_alt</span>
              Good connection
            </div>

            {/* Self view (PiP) */}
            <div className="absolute right-3 bottom-3 sm:right-4 sm:bottom-4 w-24 h-32 sm:w-36 sm:h-48 rounded-[8px] overflow-hidden border-2 border-white/30 bg-dark-navy flex items-center justify-center">
              {camOn ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1 bg-primary-container/20">
                  <Avatar name="Tanvir Hasan" size={44} />
                  <span className="font-label text-label-sm text-white/90">You</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">videocam_off</span>
                  <span className="font-label text-label-sm">Camera off</span>
                </div>
              )}
              {!micOn && (
                <span className="absolute left-1.5 bottom-1.5 w-5 h-5 rounded-full bg-error flex items-center justify-center">
                  <span className="material-symbols-outlined text-[12px]" aria-hidden="true">mic_off</span>
                </span>
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="bg-[#1b2c37] border border-white/10 rounded-lg p-3 flex items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setMicOn((v) => !v)}
              aria-label={micOn ? "Mute microphone" : "Unmute microphone"}
              aria-pressed={!micOn}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors duration-100 ${
                micOn ? "bg-white/10 hover:bg-white/20" : "bg-error text-on-error"
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{micOn ? "mic" : "mic_off"}</span>
            </button>
            <button
              type="button"
              onClick={() => setCamOn((v) => !v)}
              aria-label={camOn ? "Turn camera off" : "Turn camera on"}
              aria-pressed={!camOn}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors duration-100 ${
                camOn ? "bg-white/10 hover:bg-white/20" : "bg-error text-on-error"
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">{camOn ? "videocam" : "videocam_off"}</span>
            </button>
            <button
              type="button"
              onClick={() => setPanel(panel === "chat" ? null : "chat")}
              aria-label="Toggle chat"
              aria-pressed={panel === "chat"}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-colors duration-100 ${
                panel === "chat" ? "bg-secondary text-on-secondary" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">chat</span>
            </button>
            <button
              type="button"
              onClick={() => setPanel(panel === "medical" ? null : "medical")}
              aria-label="Toggle medical info"
              aria-pressed={panel === "medical"}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full hidden sm:flex items-center justify-center transition-colors duration-100 ${
                panel === "medical" ? "bg-secondary text-on-secondary" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">edit_note</span>
            </button>
            <Link
              href="/consult/c-1001/completed"
              aria-label="End consultation"
              className="w-14 h-11 sm:h-12 rounded-full bg-error text-on-error flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity duration-100 px-4"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">call_end</span>
              <span className="hidden sm:inline font-label text-label-lg">End</span>
            </Link>
          </div>
        </main>

        {/* Side panel (desktop) with Stitch 3 tabs: Chat | Medical Info | Details */}
        {panel && (
          <aside className="hidden lg:flex w-80 border-l border-white/10 bg-[#1b2c37] flex-col">
            <div className="h-14 px-3 flex items-center justify-between gap-2 border-b border-white/10">
              <div className="flex items-center gap-1 p-1 rounded-[8px] bg-white/5 flex-1">
                {(
                  [
                    { id: "chat", label: "Chat" },
                    { id: "medical", label: "Medical Info" },
                    { id: "details", label: "Details" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPanel(t.id)}
                    className={`flex-1 py-1.5 px-2 rounded-[6px] font-label text-label-sm transition-colors duration-100 ${
                      panel === t.id ? "bg-primary text-on-primary" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPanel(null)}
                aria-label="Close panel"
                className="w-8 h-8 rounded-[8px] hover:bg-white/10 flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
              </button>
            </div>
            {panel === "chat" ? (
              <>
                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`max-w-[85%] px-3 py-2 rounded-md font-body text-body-md ${
                        m.from === "doctor"
                          ? "self-start bg-white/10 text-white"
                          : "self-end bg-primary text-on-primary"
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                  <div ref={chatEnd} />
                </div>
                <form onSubmit={sendMessage} className="p-3 border-t border-white/10 flex items-center gap-2">
                  <label className="sr-only" htmlFor="chat-input">Type a message</label>
                  <input
                    id="chat-input"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-3 py-2.5 rounded-[8px] bg-white/10 border border-white/15 text-body-md text-white placeholder:text-white/50 focus:outline-none focus:border-secondary"
                  />
                  <button type="submit" aria-label="Send message" className="w-10 h-10 rounded-[8px] bg-secondary text-on-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
                  </button>
                </form>
              </>
            ) : panel === "medical" ? (
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                <div className="p-3 rounded-md bg-white/5 border border-white/10 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-label text-label-sm text-secondary">
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">lock</span>
                      Authorized Patient Record
                    </span>
                    <span className="font-label text-label-sm text-white/60">Consent Active</span>
                  </div>
                  <p className="font-title text-title-md">Tanvir Ahmed · 32 yrs · Male</p>
                </div>
                {[
                  { label: "Known Allergies", value: "Penicillin (Mild rash)" },
                  { label: "Current Medications", value: "Sergel 20mg, Vitamin D3" },
                  { label: "Assessment", value: "Viral fever — no red flag symptoms reported." },
                ].map((n) => (
                  <div key={n.label} className="flex flex-col gap-1">
                    <p className="font-label text-label-md text-white/60">{n.label}</p>
                    <p className="font-body text-body-md text-white/90">{n.value}</p>
                  </div>
                ))}
                <div className="mt-auto flex flex-col gap-2">
                  <Link
                    href="/consult/c-1001/completed"
                    className="w-full py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg text-center"
                  >
                    Finish Consultation
                  </Link>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                {[
                  { label: "Booking ID", value: "DAOWA-APT-8492" },
                  { label: "Scheduled", value: "16 Dec · 04:30 PM" },
                  { label: "Physician", value: "Dr. Farhana Rahman (MBBS, FCPS)" },
                  { label: "BMDC Reg", value: "A-48219" },
                ].map((d) => (
                  <div key={d.label} className="p-3 rounded-md bg-white/5 border border-white/10 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-white/60">{d.label}</span>
                    <span className="font-title text-title-md text-white tabular-nums">{d.value}</span>
                  </div>
                ))}
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Mobile chat sheet */}
      {panel && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-50 h-[55vh] bg-surface-container-lowest text-on-surface rounded-t-lg border-t border-outline-variant flex flex-col">
          <div className="h-12 px-4 flex items-center justify-between border-b border-outline-variant">
            <h2 className="font-title text-title-md">{panel === "chat" ? "Consultation Chat" : panel === "medical" ? "Medical Info" : "Details"}</h2>
            <button type="button" onClick={() => setPanel(null)} aria-label="Close panel" className="w-8 h-8 flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
            </button>
          </div>
          {panel === "chat" ? (
            <>
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2.5">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] px-3 py-2 rounded-md font-body text-body-md ${
                      m.from === "doctor" ? "self-start bg-surface-container-low" : "self-end bg-primary text-on-primary"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>
              <form onSubmit={sendMessage} className="p-3 border-t border-outline-variant flex items-center gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a message..."
                  aria-label="Type a message"
                  className="flex-1 px-3 py-2.5 rounded-[8px] bg-surface border border-outline-variant text-body-md focus:outline-none focus:border-primary"
                />
                <button type="submit" aria-label="Send message" className="w-10 h-10 rounded-[8px] bg-primary text-on-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
                </button>
              </form>
            </>
          ) : (
            <div className="p-4 flex flex-col gap-3 font-body text-body-md">
              <p><span className="font-label text-label-md text-on-surface-variant block">Chief complaint</span>Fever 101°F for 3 days, worse at night.</p>
              <p><span className="font-label text-label-md text-on-surface-variant block">Assessment</span>Viral fever — no red flag symptoms.</p>
              <p><span className="font-label text-label-md text-on-surface-variant block">Plan</span>Paracetamol 665mg as needed, hydration, rest.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
