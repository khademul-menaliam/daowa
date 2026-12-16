"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/primitives";

export default function DeviceTestPage() {
  const [camTested, setCamTested] = useState(false);
  const [micTesting, setMicTesting] = useState(false);
  const [level, setLevel] = useState(0);
  const [camera, setCamera] = useState("FaceTime HD Camera");
  const [mic, setMic] = useState("Built-in Microphone");
  const [speaker, setSpeaker] = useState("Built-in Speakers");

  function startMicTest() {
    if (micTesting) {
      setMicTesting(false);
      setLevel(0);
      return;
    }
    setMicTesting(true);
    setLevel(35);
    // Simulated level meter for the demo; real device access belongs to the live call SDK.
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 1;
      setLevel(25 + Math.round(Math.abs(Math.sin(tick / 2)) * 65));
      if (tick > 40) window.clearInterval(id);
    }, 180);
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="h-14 px-4 sm:px-8 bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="hidden sm:inline font-label text-label-md text-on-surface-variant">
            Device &amp; Camera Test
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
            WebRTC / LiveKit Ready
          </span>
          <Link href="/consult/c-1001/waiting-room" className="font-label text-label-md text-primary hover:underline">
            Enter Waiting Room
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 sm:px-8 py-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-lg text-primary">Step 1 of 2</span>
          <h1 className="font-headline text-headline-md sm:text-headline-lg text-on-surface">Check Your Audio &amp; Video</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Confirm your devices before entering the consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Preview */}
          <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-4 sm:p-5 flex flex-col gap-4">
            <div className="relative aspect-video rounded-md overflow-hidden bg-dark-navy border border-outline-variant flex items-center justify-center">
              {camTested ? (
                <div className="w-full h-full bg-primary-container flex flex-col items-center justify-center gap-3 relative">
                  <Avatar name="Tanvir Hasan" size={96} />
                  <p className="font-title text-title-md text-on-surface">Camera preview · You</p>
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest font-label text-label-sm text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" aria-hidden="true" />
                    {camera}
                  </span>
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-lowest font-label text-label-sm text-primary">
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">videocam</span>
                    Preview on
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 text-white/85 px-6 text-center">
                  <span className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">videocam_off</span>
                  </span>
                  <p className="font-title text-title-md">Camera preview is off</p>
                  <p className="font-body text-body-sm text-white/65 max-w-xs">
                    This demo shows a placeholder preview. Your browser will ask for camera permission during a real call.
                  </p>
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setCamTested((v) => !v)}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] font-label text-label-lg transition-colors duration-100 ${
                  camTested
                    ? "bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low"
                    : "bg-primary text-on-primary hover:opacity-95"
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {camTested ? "videocam_off" : "videocam"}
                </span>
                {camTested ? "Stop Camera Preview" : "Test Camera Preview"}
              </button>
            </div>
          </section>

          {/* Controls & checks */}
          <aside className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Camera</span>
                <select
                  value={camera}
                  onChange={(e) => setCamera(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  <option>FaceTime HD Camera</option>
                  <option>USB 2.0 Camera</option>
                  <option>External Webcam (HD)</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Microphone</span>
                <select
                  value={mic}
                  onChange={(e) => setMic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  <option>Built-in Microphone</option>
                  <option>Headset Microphone</option>
                  <option>USB Microphone</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Speaker</span>
                <select
                  value={speaker}
                  onChange={(e) => setSpeaker(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-[8px] bg-surface border border-outline-variant font-body text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  <option>Built-in Speakers</option>
                  <option>Headset Earphone</option>
                  <option>External Speaker</option>
                </select>
              </label>

              <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface">Speak to test your microphone</span>
                  <button
                    type="button"
                    onClick={startMicTest}
                    className={`px-3 py-1.5 rounded-[8px] font-label text-label-md ${
                      micTesting ? "bg-error-container text-on-error-container" : "bg-primary-container text-primary"
                    }`}
                  >
                    {micTesting ? "Stop Test" : "Start Test"}
                  </button>
                </div>
                <div className="h-2.5 rounded-full bg-surface-container-high overflow-hidden" role="meter" aria-label="Microphone input level" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100}>
                  <div
                    className="h-full rounded-full bg-secondary transition-all duration-150"
                    style={{ width: `${level}%` }}
                  />
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {micTesting ? "Say a few words — the bar should move with your voice." : "Tap Start Test and say “Assalamu alaikum”."}
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 flex flex-col gap-3">
              <h2 className="font-title text-title-md text-on-surface">Connection check</h2>
              {[
                { icon: "wifi", label: "Network Latency", value: "24 ms · Strong", ok: true },
                { icon: "videocam", label: "Camera", value: camTested ? "Video HD" : "Not tested", ok: camTested },
                { icon: "mic", label: "Microphone", value: micTesting ? "Mic Working" : "Not tested", ok: micTesting },
                { icon: "volume_up", label: "Speaker", value: "Ready", ok: true },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-body text-body-md text-on-surface">
                    <span className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">{row.icon}</span>
                    {row.label}
                  </span>
                  <span className={`inline-flex items-center gap-1 font-label text-label-md ${row.ok ? "text-primary" : "text-on-surface-variant"}`}>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">{row.ok ? "check_circle" : "radio_button_unchecked"}</span>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/consult/c-1001/waiting-room"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              Enter Waiting Room
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
}
