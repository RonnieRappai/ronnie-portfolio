import { SpeakerHigh, Microphone, CloudArrowUp, CheckCircle, UsersThree, FilePdf } from '@phosphor-icons/react';

export function DeshKeyboardVisual({ compact = false }) {
  return (
    <div className="relative flex w-full h-full items-center justify-center gap-3 md:gap-6 p-4 sm:p-6 md:p-8 bg-[#F1F2F3] text-[#111212] overflow-hidden">
      {/* Left Phone: Malayalam Optional Onboarding Choice */}
      <div className="w-[180px] sm:w-[210px] shrink-0 rounded-[24px] border-2 border-[#111212] bg-white p-3.5 shadow-md -rotate-2 transition-transform duration-500 group-hover:rotate-0">
        <div className="flex items-center justify-between font-mono text-[10px] text-[#767777] mb-3">
          <span>STEP 02</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#111212] bg-[#A4E5F8] text-[#111212]">
            <SpeakerHigh size={13} weight="bold" />
          </span>
        </div>

        <div className="mx-auto my-3 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#111212] bg-[#111212] text-white font-bold text-[18px]">
          മ
        </div>

        <p className="text-center text-[11px] font-semibold leading-snug text-[#111212]">
          കീബോർഡ് ഉപയോഗിക്കാൻ സഹായം ആവശ്യമുണ്ടോ?
        </p>

        <div className="mt-3 flex flex-col gap-2">
          <div className="rounded-lg border-2 border-[#111212] bg-[#36C5F0] px-2.5 py-1.5 text-center text-[11px] font-bold text-[#111212]">
            സഹായം വേണം
          </div>
          <div className="rounded-lg border-2 border-[#111212] bg-white px-2.5 py-1.5 text-center text-[11px] font-semibold text-[#111212]">
            ഇപ്പോൾ വേണ്ട
          </div>
        </div>
      </div>

      {/* Right Phone: Step-by-Step Guided Typing + Voice Callout */}
      <div
        className={`${
          compact ? 'hidden sm:block' : 'block'
        } w-[180px] sm:w-[210px] shrink-0 rounded-[24px] border-2 border-[#111212] bg-[#111212] p-3.5 text-white shadow-md rotate-2 transition-transform duration-500 group-hover:rotate-0`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-white/75 mb-2">
          <span>VOICE + AUDIO</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ECB22E] text-[#111212]">
            <Microphone size={13} weight="bold" />
          </span>
        </div>

        <div className="rounded-xl border border-white/15 bg-[#1C1C1C] p-2.5 text-[11px] leading-relaxed text-white/95">
          ഇനി <span className="font-mono text-[#36C5F0]">njan</span> എന്ന് ടൈപ്പ് ചെയ്യുക
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-lg border border-[#111212] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#111212]">
          <span>ഞാൻ</span>
          <span className="rounded bg-[#2FBC81] px-1.5 py-0.5 text-[9px] font-bold text-[#111212]">
            Send
          </span>
        </div>

        <div className="mt-3 grid grid-cols-5 gap-1">
          {['ഞ', 'ൻ', 'ക', 'മ', 'യ'].map((ch) => (
            <div
              key={ch}
              className="rounded border border-white/20 bg-[#242323] py-1 text-center text-[11px] font-semibold"
            >
              {ch}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SamsgecVisual({ compact = false }) {
  return (
    <div className="relative flex flex-col justify-center gap-2.5 sm:gap-3.5 w-full h-full p-4 sm:p-6 md:p-8 bg-[#1C1C1C] text-white overflow-hidden">
      {/* Top Window: KTU Result Admin Dashboard */}
      <div className="rounded-xl border-2 border-[#111212] bg-white p-4 text-[#111212] shadow-md -rotate-1 transition-transform duration-500 group-hover:rotate-0">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#111212] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
              SAMS<span className="text-[#36C5F0]">.</span>
            </span>
            <span className="font-mono text-[11px] font-medium text-[#767777]">
              KTU RESULT PARSER
            </span>
          </div>
          <span className="rounded bg-[#A1DFC5] border border-[#111212]/20 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#111212]">
            DRAFT READY
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#111212]/25 bg-[#F1F2F3] p-3 text-center">
            <CloudArrowUp size={22} weight="bold" className="text-[#36C5F0]" />
            <span className="mt-1 text-[11px] font-semibold">Upload Result PDF</span>
            <span className="font-mono text-[9px] text-[#767777]">
              Consolidated KTU Sheet
            </span>
          </div>

          <div className="rounded-lg border border-[#E5E7EB] bg-[#F1F2F3] p-3">
            <p className="text-[12px] font-semibold text-[#111212]">B.Tech S5 June 2026</p>
            <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[10px]">
              <div>
                <span className="text-[#767777] block">STUDENTS</span>
                <strong className="text-[14px] text-[#111212]">435</strong>
              </div>
              <div>
                <span className="text-[#767777] block">AVG SGPA</span>
                <strong className="text-[14px] text-[#E01E5A]">6.33</strong>
              </div>
            </div>
            <div className="mt-2 inline-flex items-center gap-1 rounded bg-[#111212] px-2.5 py-1 font-mono text-[10px] text-white">
              <CheckCircle size={12} weight="bold" className="text-[#2FBC81]" />
              <span>VERIFY &amp; PUBLISH</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Window: Directory Sync & Batch Auto-Creation */}
      {!compact && (
        <div className="hidden sm:block rounded-xl border border-white/25 bg-[#111212] p-4 text-white rotate-1 transition-transform duration-500 group-hover:rotate-0">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <UsersThree size={16} weight="bold" className="text-[#ECB22E]" />
              <span className="text-[12px] font-semibold">
                Directory Sync &amp; Batch Auto-Creation
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#36C5F0]">
              PKD 29 CS 058 @gmail.com
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
            <div className="rounded border border-white/15 bg-[#1C1C1C] p-2">
              <span className="text-[9px] text-white/60 block">SYNCED</span>
              <strong className="text-[14px]">1,253</strong>
            </div>
            <div className="rounded border border-white/15 bg-[#1C1C1C] p-2">
              <span className="text-[9px] text-white/60 block">BATCHES</span>
              <strong className="text-[14px]">18</strong>
            </div>
            <div className="rounded border border-white/15 bg-[#1C1C1C] p-2">
              <span className="text-[9px] text-white/60 block">PREFIX MATCH</span>
              <strong className="text-[14px] text-[#2FBC81]">36/36</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function SamsEmailParserDiagram() {
  return (
    <div className="border-2 border-[#111212] bg-[#F1F2F3] p-6 md:p-8">
      <p className="font-mono text-[11px] uppercase tracking-wider text-[#767777]">
        AUTOMATED EMAIL ID PARSING PATTERN
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-mono text-[18px] sm:text-[26px] font-bold">
        <span className="border-2 border-[#111212] bg-white px-3 py-1.5 text-[#111212]">
          PKD
        </span>
        <div className="flex flex-col items-center">
          <span className="border-2 border-[#111212] bg-[#36C5F0] px-3 py-1.5 text-[#111212]">
            29
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#111212]">
            Academic Year
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="border-2 border-[#111212] bg-[#111212] px-3 py-1.5 text-white">
            CS
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#767777]">
            Dept
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="border-2 border-[#111212] bg-[#ECB22E] px-3 py-1.5 text-[#111212]">
            058
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#767777]">
            Roll No
          </span>
        </div>
        <span className="text-[#767777]">@gmail.com</span>
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 text-[13px] text-[#454747]">
        <FilePdf size={16} className="text-[#E01E5A]" />
        <span>Also handles Lateral Entry (LET) prefix patterns (LPKD23CS)</span>
      </div>
    </div>
  );
}
