import { useState } from 'react';
import {
  SpeakerHigh,
  Microphone,
  CloudArrowUp,
  CheckCircle,
  UsersThree,
  FilePdf,
  ArrowRight,
  PaperPlaneTilt,
  Check,
} from '@phosphor-icons/react';

export function DeshKeyboardVisual({ compact = false }) {
  return (
    <div
      className={`relative flex w-full h-full items-center justify-center bg-[#F1F2F3] text-[#111212] overflow-hidden ${
        compact
          ? 'gap-3 sm:gap-4 p-3 pt-10 sm:p-5 sm:pt-11 lg:p-4 lg:pt-10'
          : 'gap-3 sm:gap-5 xl:gap-6 p-4 sm:p-6 lg:p-6 xl:p-8'
      }`}
    >
      {/* Left Phone: Malayalam Optional Onboarding Choice */}
      <div
        className={`shrink-0 rounded-[22px] border-2 border-[#111212] bg-white shadow-md -rotate-2 transition-transform duration-500 group-hover:rotate-0 ${
          compact
            ? 'w-[178px] sm:w-[196px] lg:w-[178px] xl:w-[206px] p-3'
            : 'w-[195px] sm:w-[205px] lg:w-[192px] xl:w-[220px] p-3.5'
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#767777] mb-2">
          <span>STEP 02</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#111212] bg-[#A4E5F8] text-[#111212]">
            <SpeakerHigh size={13} weight="bold" />
          </span>
        </div>

        <div
          className={`mx-auto flex items-center justify-center rounded-xl border-2 border-[#111212] bg-[#111212] text-white font-bold ${
            compact ? 'my-2 h-9 w-9 text-[16px]' : 'my-3 h-11 w-11 text-[18px]'
          }`}
        >
          മ
        </div>

        <p className="text-center text-[10.5px] sm:text-[11px] font-semibold leading-snug text-[#111212]">
          കീബോർഡ് ഉപയോഗിക്കാൻ സഹായം ആവശ്യമുണ്ടോ?
        </p>

        <div className="mt-2.5 flex flex-col gap-1.5">
          <div className="rounded-lg border-2 border-[#111212] bg-[#36C5F0] px-2 py-1 text-center text-[10.5px] font-bold text-[#111212]">
            സഹായം വേണം
          </div>
          <div className="rounded-lg border-2 border-[#111212] bg-white px-2 py-1 text-center text-[10.5px] font-semibold text-[#111212]">
            ഇപ്പോൾ വേണ്ട
          </div>
        </div>
      </div>

      {/* Right Phone: Step-by-Step Guided Typing + Voice Callout */}
      <div
        className={`${
          compact
            ? 'hidden sm:block md:hidden lg:block w-[178px] sm:w-[196px] lg:w-[178px] xl:w-[206px] p-3'
            : 'block w-[195px] sm:w-[205px] lg:w-[192px] xl:w-[220px] p-3.5'
        } shrink-0 rounded-[22px] border-2 border-[#111212] bg-[#111212] text-white shadow-md rotate-2 transition-transform duration-500 group-hover:rotate-0`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-white/75 mb-2">
          <span>VOICE + AUDIO</span>
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ECB22E] text-[#111212]">
            <Microphone size={13} weight="bold" />
          </span>
        </div>

        <div className="rounded-xl border border-white/15 bg-[#1C1C1C] p-2 text-[10.5px] leading-relaxed text-white/95">
          ഇനി <span className="font-mono text-[#36C5F0]">njan</span> എന്ന് ടൈപ്പ് ചെയ്യുക
        </div>

        <div className="mt-2 flex items-center justify-between rounded-lg border border-[#111212] bg-white px-2 py-1 text-[10.5px] font-medium text-[#111212]">
          <span>ഞാൻ</span>
          <span className="rounded bg-[#2FBC81] px-1.5 py-0.5 text-[9px] font-bold text-[#111212]">
            Send
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-5 gap-1">
          {['ഞ', 'ൻ', 'ക', 'മ', 'യ'].map((ch) => (
            <div
              key={ch}
              className="rounded border border-white/20 bg-[#242323] py-1 text-center text-[10.5px] font-semibold"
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
    <div
      className={`relative flex flex-col justify-center w-full h-full bg-[#1C1C1C] text-white overflow-hidden ${
        compact
          ? 'gap-2.5 p-3 pt-10 sm:p-5 sm:pt-11 lg:p-4 lg:pt-10'
          : 'gap-2.5 sm:gap-3.5 p-3 pt-10 sm:p-6 md:p-8'
      }`}
    >
      {/* Top Window: KTU Result Admin Dashboard */}
      <div className="rounded-xl border-2 border-[#111212] bg-white p-3 sm:p-4 text-[#111212] shadow-md -rotate-1 transition-transform duration-500 group-hover:rotate-0">
        <div className="flex items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2 mb-2 sm:pb-2.5 sm:mb-3">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="rounded bg-[#111212] px-1.5 sm:px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold text-white shrink-0">
              SAMS<span className="text-[#36C5F0]">.</span>
            </span>
            <span className="font-mono text-[9px] sm:text-[11px] font-medium text-[#767777] truncate">
              KTU RESULT PARSER
            </span>
          </div>
          <span className="rounded bg-[#A1DFC5] border border-[#111212]/20 px-2 sm:px-2.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-medium text-[#111212] shrink-0">
            DRAFT READY
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#111212]/25 bg-[#F1F2F3] p-2.5 sm:p-3 text-center">
            <CloudArrowUp size={20} weight="bold" className="text-[#36C5F0]" />
            <span className="mt-1 text-[10px] sm:text-[11px] font-semibold">Upload Result PDF</span>
            <span className="font-mono text-[8px] sm:text-[9px] text-[#767777]">
              Consolidated KTU Sheet
            </span>
          </div>

          <div className="rounded-lg border border-[#E5E7EB] bg-[#F1F2F3] p-2.5 sm:p-3">
            <p className="text-[11px] sm:text-[12px] font-semibold text-[#111212]">B.Tech S5 June 2026</p>
            <div className="mt-1.5 sm:mt-2 grid grid-cols-2 gap-1.5 sm:gap-2 font-mono text-[9px] sm:text-[10px]">
              <div>
                <span className="text-[#767777] block">STUDENTS</span>
                <strong className="text-[13px] sm:text-[14px] text-[#111212]">435</strong>
              </div>
              <div>
                <span className="text-[#767777] block">AVG SGPA</span>
                <strong className="text-[13px] sm:text-[14px] text-[#E01E5A]">6.33</strong>
              </div>
            </div>
            <div className="mt-2 inline-flex items-center gap-1 rounded bg-[#111212] px-2 sm:px-2.5 py-1 font-mono text-[9px] sm:text-[10px] text-white">
              <CheckCircle size={11} weight="bold" className="text-[#2FBC81]" />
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
    <div className="border-2 border-[#111212] bg-[#F1F2F3] p-5 md:p-7">
      <p className="font-mono text-[11px] uppercase tracking-wider text-[#767777]">
        AUTOMATED EMAIL ID PARSING PATTERN
      </p>
      <div className="mt-5 flex flex-wrap items-start justify-center gap-2 font-mono text-[16px] sm:text-[19px] xl:text-[21px] font-bold">
        <div className="flex flex-col items-center">
          <span className="border-2 border-[#111212] bg-white px-2.5 py-1.5 text-[#111212]">
            PKD
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#767777]">
            College
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="border-2 border-[#111212] bg-[#36C5F0] px-2.5 py-1.5 text-[#111212]">
            29
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#111212] whitespace-nowrap">
            Academic Year
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="border-2 border-[#111212] bg-[#111212] px-2.5 py-1.5 text-white">
            CS
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#767777]">
            Dept
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="border-2 border-[#111212] bg-[#ECB22E] px-2.5 py-1.5 text-[#111212]">
            058
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#767777] whitespace-nowrap">
            Roll No
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="border-2 border-transparent py-1.5 text-[#767777]">
            @gmail.com
          </span>
          <span className="mt-1.5 text-[11px] font-medium text-[#767777]">
            Domain
          </span>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-center gap-2 text-[13px] text-[#454747]">
        <FilePdf size={16} className="shrink-0 text-[#E01E5A]" />
        <span>Also handles Lateral Entry (LET) prefix patterns (LPKD23CS)</span>
      </div>
    </div>
  );
}

/**
 * SAMSGEC Initial Design screen visual (PDF Page 5: Scheme, Semester, Month/Year & Upload PDF)
 */
export function SamsInitialDesignVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-[#F1F2F3] p-4 sm:p-6 text-[#111212]">
      <div className="rounded-xl border-2 border-[#111212] bg-white p-3.5 sm:p-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#111212] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              sams<span className="text-[#36C5F0]">.</span>
            </span>
            <span className="font-mono text-[10px] text-[#767777]">KTU Result · Initial Admin Flow</span>
          </div>
          <span className="rounded bg-[#F5DDA1] border border-[#111212]/20 px-2 py-0.5 font-mono text-[9px] font-semibold">
            MANUAL METADATA
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-2.5">
            <div>
              <p className="font-mono text-[9px] uppercase text-[#767777] mb-1">Scheme</p>
              <div className="flex gap-1.5 font-mono text-[10px]">
                <span className="rounded-full bg-[#111212] px-2.5 py-0.5 text-white">2019</span>
                <span className="rounded-full border border-[#111212]/25 px-2.5 py-0.5">2024</span>
                <span className="rounded-full border border-[#111212]/25 px-2 py-0.5">+</span>
              </div>
            </div>

            <div>
              <p className="font-mono text-[9px] uppercase text-[#767777] mb-1">Semester</p>
              <div className="flex flex-wrap gap-1 font-mono text-[9px]">
                {['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8'].map((s, idx) => (
                  <span
                    key={s}
                    className={`rounded-full px-1.5 py-0.5 ${
                      idx === 0
                        ? 'bg-[#111212] text-white'
                        : 'border border-[#111212]/20 text-[#111212]'
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1.5 font-mono text-[10px] text-[#767777]">
              Month, Year · September 21, 2026
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border-2 border-dashed border-[#111212]/25 bg-[#F8F9FA] p-3 text-center">
            <div className="flex flex-col items-center my-auto">
              <CloudArrowUp size={20} weight="bold" className="text-[#36C5F0]" />
              <span className="mt-1 text-[11px] font-semibold">Click to Upload PDF</span>
              <span className="font-mono text-[8.5px] text-[#767777]">Supports University Result PDF</span>
            </div>
            <div className="mt-2.5 rounded bg-[#111212] py-1 font-mono text-[10px] text-white">
              Upload
            </div>
          </div>
        </div>

        <div className="mt-3 rounded border border-[#E5E7EB] bg-[#F8F9FA] p-2.5 font-mono text-[9.5px] flex items-center justify-between text-[#454747]">
          <span>History: S3 Sep 2025 · 2019 Scheme</span>
          <span className="text-[#111212] font-semibold">Edit · View · Delete</span>
        </div>
      </div>
    </div>
  );
}

/**
 * SAMSGEC Directory Sync & Batch Auto-Creation screen visual (PDF Page 8)
 */
export function SamsDirectorySyncVisual() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-[#1C1C1C] p-4 sm:p-6 text-white">
      <div className="rounded-xl border-2 border-[#111212] bg-white p-3.5 sm:p-4 text-[#111212] shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[#111212] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
              sams<span className="text-[#36C5F0]">.</span>
            </span>
            <span className="font-mono text-[10px] text-[#767777]">Directory Sync</span>
          </div>
          <span className="rounded bg-[#A4E5F8] border border-[#111212]/20 px-2 py-0.5 font-mono text-[9px] font-bold">
            PREFIX ENGINE
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono mb-3">
          <div className="rounded border border-[#E5E7EB] bg-[#F8F9FA] p-2">
            <span className="block text-[8px] text-[#767777]">SYNCED</span>
            <strong className="text-[14px]">1,253</strong>
          </div>
          <div className="rounded border border-[#E5E7EB] bg-[#F8F9FA] p-2">
            <span className="block text-[8px] text-[#767777]">BATCHES</span>
            <strong className="text-[14px]">18</strong>
          </div>
          <div className="rounded border border-[#E5E7EB] bg-[#F8F9FA] p-2">
            <span className="block text-[8px] text-[#767777]">PREFIXES</span>
            <strong className="text-[14px] text-[#1C6B43]">36 / 36</strong>
          </div>
        </div>

        <div className="rounded-lg border border-[#111212] bg-[#111212] p-3 text-white mb-3">
          <p className="font-mono text-[9px] uppercase text-[#36C5F0]">
            Automated Prefix Sync Engine
          </p>
          <p className="mt-1 font-mono text-[10px] text-white/80">
            Regular: <span className="text-[#ECB22E]">PKD23CS</span> · Lateral Entry:{' '}
            <span className="text-[#A1DFC5]">LPKD23CS</span>
          </p>
          <div className="mt-2.5 flex items-center gap-2 font-mono text-[9.5px]">
            <span className="rounded border border-white/25 px-2.5 py-1 text-white/90">
              Academic Year
            </span>
            <span className="rounded bg-[#36C5F0] px-2.5 py-1 font-bold text-[#111212]">
              Sync Directory
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 font-mono text-[9.5px]">
          {[
            ['CE 2023', '71 Students'],
            ['CSE 2023', '68 Students'],
            ['ECE 2023', '69 Students'],
            ['EEE 2023', '70 Students'],
          ].map(([batch, count]) => (
            <div
              key={batch}
              className="flex items-center justify-between rounded border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-1"
            >
              <span className="font-semibold">{batch}</span>
              <span className="text-[#767777]">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Audit visual evidence reconstructed from Deshkeyboard_Casestudy.pdf (Pages 4 & 5)
 */
export function DeshAuditEvidenceBoard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Audit 01 (PDF Page 4): Step 2 -> Feature Menu Drop-Off */}
      <div className="lg:col-span-7 border-2 border-[#111212] bg-[#F1F2F3] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#111212]/15">
          <span className="font-mono text-[11px] font-medium uppercase text-[#111212]">
            AUDIT EVIDENCE 01 · EXISTING APP FLOW (PDF P.4)
          </span>
          <span className="bg-[#FABED1] border border-[#111212]/20 px-2 py-0.5 font-mono text-[10px] font-medium uppercase text-[#111212]">
            NO ONBOARDING
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Screen A: Step 2 Select Keyboard */}
          <div className="w-[186px] shrink-0 rounded-[20px] border-2 border-[#111212] bg-white p-3 shadow-sm">
            <div className="flex justify-between font-mono text-[9px] text-[#767777] mb-4">
              <span>2:21</span>
              <span>96%</span>
            </div>
            <div className="mx-auto my-5 flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1C6B43] text-white font-bold text-[16px]">
                മ
              </div>
              <span className="mt-2 font-editorial text-[11px] font-medium text-[#111212]">
                മംഗ്ലീഷ് കീബോർഡ്
              </span>
            </div>
            <div className="mt-6 flex items-center justify-between px-1 mb-2">
              <span className="font-mono text-[10px] font-semibold text-[#111212]">
                Step 2
              </span>
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#111212]/30 bg-[#A1DFC5]">
                <SpeakerHigh size={11} weight="bold" />
              </span>
            </div>
            <div className="rounded-md bg-[#1C6B43] py-1.5 text-center text-[10px] font-semibold text-white">
              Select Keyboard
            </div>
          </div>

          <ArrowRight size={20} weight="bold" className="shrink-0 text-[#111212] rotate-90 sm:rotate-0" />

          {/* Screen B: Dense Feature Menu */}
          <div className="w-[202px] shrink-0 rounded-[20px] border-2 border-[#111212] bg-white p-3 shadow-sm">
            <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-1.5 mb-2">
              <span className="text-[10px] font-semibold text-[#111212]">
                മംഗ്ലീഷ് കീബോർഡ്
              </span>
              <span className="font-mono text-[9px] text-[#767777]">? ⋮</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[9px]">
              <div className="rounded border-2 border-[#2FBC81] bg-[#1C1C1C] p-2 text-white">
                <div className="font-mono text-[8px] opacity-70">QWERTY</div>
                <div className="mt-1 font-semibold text-[#A1DFC5]">abc → മലയാളം</div>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#1C1C1C] p-2 text-white">
                <div className="font-mono text-[8px] opacity-70">QWERTY</div>
                <div className="mt-1 font-semibold">English</div>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#242323] p-1.5 text-white overflow-hidden">
                <div className="font-mono text-[8px] opacity-70">DRAW</div>
                <div className="mt-1 text-[8px] leading-tight break-words">കൈയ്യക്ഷരം</div>
              </div>
              <div className="rounded border border-[#E5E7EB] bg-[#242323] p-1.5 text-white overflow-hidden">
                <div className="font-mono text-[8px] opacity-70">TRANSLATE</div>
                <div className="mt-1 text-[8px] leading-tight break-words">
                  തത്സമയ വിവർത്തനം
                </div>
              </div>
              <div className="col-span-1 rounded border border-[#E5E7EB] bg-[#242323] p-2 text-white">
                <Microphone size={11} weight="fill" className="text-[#36C5F0] mb-0.5" />
                <div>Voice typing</div>
              </div>
              <div className="col-span-1 rounded border border-dashed border-[#E01E5A] bg-[#FABED1]/40 p-2 text-[#111212] flex items-center justify-center text-center font-medium">
                Older adults paused here
              </div>
            </div>
            <div className="mt-2 flex justify-around border-t border-[#E5E7EB] pt-1.5 font-mono text-[8px] text-[#767777]">
              <span className="text-[#1C6B43] font-bold">Layouts</span>
              <span>Themes</span>
              <span>Settings</span>
            </div>
          </div>
        </div>

        <p className="mt-4 font-editorial text-[13px] leading-[1.45] text-[#454747]">
          <strong className="text-[#111212]">Observed behaviour:</strong> After tapping
          &ldquo;Select Keyboard&rdquo;, users land directly on dense layout tiles with no
          step-by-step guidance explaining what to select or how to begin.
        </p>
      </div>

      {/* Audit 02 (PDF Page 5): Dual Microphone Ambiguity */}
      <div className="lg:col-span-5 border-2 border-[#111212] bg-[#111212] p-5 sm:p-6 text-white flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/15">
            <span className="font-mono text-[11px] font-medium uppercase text-white/80">
              AUDIT EVIDENCE 02 · WHATSAPP (PDF P.5)
            </span>
            <span className="bg-[#ECB22E] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#111212]">
              ICON CONFLICT
            </span>
          </div>

          <div className="rounded-xl border border-white/20 bg-[#1C1C1C] p-3">
            {/* WhatsApp input bar + green mic #1 */}
            <div className="flex items-center gap-2 mb-2.5">
              <div className="flex-1 rounded-full bg-[#242323] px-3 py-1.5 text-[11px] text-white/60">
                Message
              </div>
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#1C6B43] text-white ring-2 ring-[#ECB22E]">
                <Microphone size={15} weight="fill" />
                <span className="absolute -top-2 -right-2 rounded bg-[#ECB22E] px-1 font-mono text-[9px] font-bold text-[#111212]">
                  1
                </span>
              </div>
            </div>

            {/* Keyboard top toolbar + dark mic #2 */}
            <div className="rounded-lg bg-[#111212] p-2 border border-white/10">
              <div className="flex items-center justify-between text-white/65 pb-2 border-b border-white/10">
                <div className="flex gap-2.5 font-mono text-[10px]">
                  <span>⊞</span>
                  <span>GIF</span>
                  <span>A</span>
                </div>
                <div className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#2F2F2F] text-white ring-2 ring-[#36C5F0]">
                  <Microphone size={12} weight="fill" />
                  <span className="absolute -top-2 -right-2 rounded bg-[#36C5F0] px-1 font-mono text-[9px] font-bold text-[#111212]">
                    2
                  </span>
                </div>
              </div>
              <div className="mt-2 grid grid-cols-10 gap-1 font-mono text-[9px] text-center text-white/80">
                {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((k) => (
                  <span key={k} className="rounded bg-[#242323] py-1">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-[10px]">
            <div className="border border-[#ECB22E]/60 bg-[#1C1C1C] p-2.5">
              <span className="text-[#ECB22E] font-bold block">MIC 1 (WHATSAPP)</span>
              <span className="text-white/80 font-editorial text-[12px]">
                Records audio message
              </span>
            </div>
            <div className="border border-[#36C5F0]/60 bg-[#1C1C1C] p-2.5">
              <span className="text-[#36C5F0] font-bold block">MIC 2 (KEYBOARD)</span>
              <span className="text-white/80 font-editorial text-[12px]">
                Starts Voice Typing
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 border-l-2 border-[#ECB22E] pl-3 font-editorial text-[13px] leading-[1.45] text-white/85">
          &ldquo;Which one to choose?&rdquo; — Older users could not tell these two icons
          apart, causing Voice Typing to go unnoticed.
        </p>
      </div>
    </div>
  );
}

/**
 * Interactive 3-Stage Design Flow Viewer matching Deshkeyboard_Casestudy.pdf (Pages 8 & 9)
 */
export function DeshSolutionFlowViewer() {
  const [activeStage, setActiveStage] = useState(0);
  const [entryPath, setEntryPath] = useState('help');
  const [audioPlays, setAudioPlays] = useState(0);

  const tabs = [
    { id: 0, label: '01 · Entry Screen' },
    { id: 1, label: '02a · Step 1 (Toggle മ)' },
    { id: 2, label: '02b · Type & Send ഞാൻ' },
    { id: 3, label: '03 · Check & Repeat' },
  ];

  return (
    <div className="border-2 border-[#111212] bg-white p-4 sm:p-6 md:p-8">
      {/* Stage Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveStage(tab.id)}
              className={`border-2 border-[#111212] px-3 py-1.5 font-mono text-[11px] font-medium uppercase transition-colors ${
                activeStage === tab.id
                  ? 'bg-[#36C5F0] text-[#111212]'
                  : 'bg-[#F1F2F3] text-[#111212] hover:bg-[#A4E5F8]/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setAudioPlays((c) => c + 1)}
          className="inline-flex items-center gap-1.5 border border-[#111212] bg-[#ECB22E] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase text-[#111212] hover:brightness-95"
        >
          <SpeakerHigh size={14} weight="bold" />
          <span>TEST AUDIO CUE ({audioPlays})</span>
        </button>
      </div>

      {/* Stage 0: Entry Screen (PDF Page 8) */}
      {activeStage === 0 && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[240px] rounded-[26px] border-2 border-[#111212] bg-[#F1F2F3] p-4 shadow-md">
              <div className="flex justify-between font-mono text-[10px] text-[#767777] mb-4">
                <span>2:21</span>
                <span>96%</span>
              </div>
              <div className="mx-auto my-4 flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#111212] text-white font-bold text-[20px]">
                  മ
                </div>
                <span className="mt-2 font-editorial text-[12px] font-medium text-[#111212]">
                  മംഗ്ലീഷ് കീബോർഡ്
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <p className="text-[12px] font-semibold leading-snug text-[#111212]">
                  കീബോർഡ് ഉപയോഗിക്കാൻ സഹായം ആവശ്യമുണ്ടോ?
                </p>
                <button
                  type="button"
                  onClick={() => setAudioPlays((c) => c + 1)}
                  aria-label="Play Malayalam onboarding prompt audio"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#111212] bg-[#A1DFC5] text-[#111212]"
                >
                  <SpeakerHigh size={14} weight="bold" />
                </button>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setEntryPath('help')}
                  className={`rounded-lg border-2 border-[#111212] px-3 py-2 text-center text-[12px] font-bold transition-colors ${
                    entryPath === 'help'
                      ? 'bg-[#1C6B43] text-white'
                      : 'bg-[#A1DFC5] text-[#111212]'
                  }`}
                >
                  സഹായം വേണം
                </button>
                <button
                  type="button"
                  onClick={() => setEntryPath('skip')}
                  className={`rounded-lg border-2 border-[#111212] px-3 py-2 text-center text-[12px] font-semibold transition-colors ${
                    entryPath === 'skip'
                      ? 'bg-[#111212] text-white'
                      : 'bg-white text-[#111212]'
                  }`}
                >
                  ഇപ്പോൾ വേണ്ട
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="border-l-4 border-[#36C5F0] bg-[#F1F2F3] p-4">
              <p className="font-mono text-[10px] uppercase text-[#767777]">
                ANNOTATION 01 · DECISION 04
              </p>
              <p className="mt-1 font-editorial text-[14px] font-medium text-[#111212]">
                Malayalam text (&ldquo;കീബോർഡ് ഉപയോഗിക്കാൻ സഹായം ആവശ്യമുണ്ടോ?&rdquo;) for
                immediate understanding without English friction.
              </p>
            </div>
            <div className="border-l-4 border-[#2FBC81] bg-[#F1F2F3] p-4">
              <p className="font-mono text-[10px] uppercase text-[#767777]">
                ANNOTATION 02 · DECISION 02
              </p>
              <p className="mt-1 font-editorial text-[14px] font-medium text-[#111212]">
                Audio speaker control sits directly beside the prompt so non-reading or
                hurried users hear what to do next.
              </p>
            </div>
            <div className="border-l-4 border-[#ECB22E] bg-[#F1F2F3] p-4">
              <p className="font-mono text-[10px] uppercase text-[#767777]">
                ANNOTATION 03 · DECISION 01 ({entryPath === 'help' ? 'GUIDED SELECTED' : 'SKIP SELECTED'})
              </p>
              <p className="mt-1 font-editorial text-[14px] font-medium text-[#111212]">
                {entryPath === 'help'
                  ? '“സഹായം വേണം” (Need Help) starts step-by-step interactive onboarding on the real keyboard.'
                  : '“ഇപ്പോൾ വേണ്ട” (Not Now) lets experienced users bypass onboarding immediately.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Stage 1: Step 1a — Toggle മ green (PDF Page 9 top-left) */}
      {activeStage === 1 && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[240px] rounded-[26px] border-2 border-[#111212] bg-white p-3.5 shadow-md">
              <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
                <span className="font-mono text-[11px] font-bold text-[#111212]">Step 1</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A1DFC5] border border-[#111212]">
                  <SpeakerHigh size={12} weight="bold" />
                </span>
              </div>

              <div className="mt-3 rounded-xl bg-[#F1F2F3] border border-[#111212]/15 p-3 text-[11px] leading-relaxed text-[#111212]">
                താഴെക്കാണുന്ന <strong className="text-[#1C6B43]">മ</strong> പച്ച നിറം ആണെന്ന്
                ഉറപ്പുവരുത്തുക. അതിനായി താഴെക്കാണുന്ന <strong className="text-[#1C6B43]">മ</strong>{' '}
                - ൽ അമർത്തുക.
              </div>

              <div className="mt-4 flex items-center justify-between rounded-full border border-[#E5E7EB] px-3 py-1.5 text-[10px] text-[#767777]">
                <span>Try typing &lsquo;njan&rsquo; here</span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1C6B43] text-white">
                  <PaperPlaneTilt size={10} weight="fill" />
                </span>
              </div>

              {/* Simulated keyboard with highlighted green മ */}
              <div className="mt-3 rounded-lg bg-[#111212] p-2 text-white">
                <div className="grid grid-cols-5 gap-1 font-mono text-[9px] text-center mb-1.5">
                  {['q', 'w', 'e', 'r', 't'].map((k) => (
                    <span key={k} className="rounded bg-[#242323] py-1">
                      {k}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[10px] pt-1">
                  <span className="rounded bg-[#242323] px-2 py-0.5 font-mono">?123</span>
                  <span className="rounded bg-[#1C6B43] ring-2 ring-[#A1DFC5] px-2.5 py-0.5 font-bold">
                    മ
                  </span>
                  <span className="flex-1 mx-1 rounded bg-[#242323] py-0.5 text-center text-[8px] text-white/60">
                    space
                  </span>
                  <span className="rounded bg-[#1C6B43] px-2 py-0.5">→</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="bg-[#A4E5F8] px-2.5 py-1 font-mono text-[11px] font-medium uppercase">
              STAGE 02A · CONTEXTUAL ACTIVATION
            </span>
            <h4 className="font-editorial text-[22px] font-medium text-[#111212]">
              Teach one control at a time directly on the live keyboard
            </h4>
            <p className="font-editorial text-[15px] leading-[1.55] text-[#454747]">
              Instead of listing every mode on a static menu, the screen asks the user
              to confirm that the <strong className="text-[#111212]">മ</strong> icon is
              green—paired with a persistent top-right audio speaker.
            </p>
          </div>
        </div>
      )}

      {/* Stage 2: Step 1b/1c — Type njan -> Tap ഞാൻ -> Send (PDF Page 9 top-right & bottom-right) */}
      {activeStage === 2 && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[240px] rounded-[26px] border-2 border-[#111212] bg-white p-3.5 shadow-md">
              <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
                <span className="font-mono text-[11px] font-bold text-[#111212]">Step 1</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A1DFC5] border border-[#111212]">
                  <SpeakerHigh size={12} weight="bold" />
                </span>
              </div>

              <div className="mt-2.5 space-y-1.5 text-[10px]">
                <div className="rounded-lg bg-[#F1F2F3] p-2 text-[#111212]">
                  ഇനി <span className="font-mono font-bold text-[#36C5F0]">njan</span> എന്ന്
                  ടൈപ്പ് ചെയ്യുക
                </div>
                <div className="rounded-lg bg-[#F1F2F3] p-2 text-[#111212]">
                  താഴെക്കാണുന്ന <strong>ഞാൻ</strong> -ൽ അമർത്തുക &rarr; Send button അമർത്തുക
                </div>
                <div className="ml-auto w-fit rounded-lg bg-[#A1DFC5] px-2.5 py-1 font-semibold text-[#111212]">
                  ഞാൻ
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-full border border-[#111212]/25 px-3 py-1 text-[10px]">
                <span className="font-mono text-[#111212]">njan</span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1C6B43] text-white">
                  <PaperPlaneTilt size={10} weight="fill" />
                </span>
              </div>

              <div className="mt-2.5 rounded-lg bg-[#111212] p-2 text-white">
                <div className="grid grid-cols-4 gap-1 text-[10px] text-center mb-1.5">
                  <span className="rounded bg-[#36C5F0] text-[#111212] font-bold py-0.5">
                    ഞാൻ
                  </span>
                  <span className="rounded bg-[#242323] py-0.5">njan</span>
                  <span className="rounded bg-[#242323] py-0.5">ഞാനും</span>
                  <span className="rounded bg-[#242323] py-0.5">ഞാ</span>
                </div>
                <div className="grid grid-cols-5 gap-1 font-mono text-[9px] text-center">
                  {['a', 's', 'd', 'f', 'g'].map((k) => (
                    <span key={k} className="rounded bg-[#242323] py-1">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="bg-[#F5DDA1] px-2.5 py-1 font-mono text-[11px] font-medium uppercase">
              STAGE 02B · PRACTICE &amp; IMMEDIATE FEEDBACK
            </span>
            <h4 className="font-editorial text-[22px] font-medium text-[#111212]">
              Users complete one real Malayalam message inside onboarding
            </h4>
            <p className="font-editorial text-[15px] leading-[1.55] text-[#454747]">
              Conversational instruction bubbles guide the user to type{' '}
              <code className="font-mono text-[13px] bg-[#F1F2F3] px-1">njan</code>, select{' '}
              <strong className="text-[#111212]">ഞാൻ</strong> from the suggestion strip,
              and send it—turning abstract concepts into hands-on confidence.
            </p>
          </div>
        </div>
      )}

      {/* Stage 3: Step 1 മനസ്സിലായോ? Confirm or Repeat (PDF Page 9 bottom-left) */}
      {activeStage === 3 && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[240px] rounded-[26px] border-2 border-[#111212] bg-[#F1F2F3] p-4 shadow-md">
              <div className="flex justify-between font-mono text-[10px] text-[#767777] mb-3">
                <span>2:21</span>
                <span>96%</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-[#111212]/15 bg-white p-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1C6B43] text-white font-bold text-[12px]">
                    മ
                  </span>
                  <span className="text-[11px] font-medium text-[#111212]">
                    മലയാളത്തിൽ മെസേജുകൾ അയക്കാം.
                  </span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-[#111212]/15 bg-white p-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1C6B43] text-white font-bold text-[12px]">
                    മ
                  </span>
                  <span className="text-[11px] font-medium text-[#111212]">
                    സാധാരണ രീതിയിൽ മെസേജുകൾ ടൈപ്പ് ചെയ്യാം
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-[12px] font-bold text-[#111212]">
                  Step 1 മനസ്സിലായോ?
                </span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A1DFC5] border border-[#111212]">
                  <SpeakerHigh size={12} weight="bold" />
                </span>
              </div>

              <div className="mt-3 space-y-2">
                <div className="rounded-lg bg-[#1C6B43] py-2 text-center text-[11px] font-bold text-white">
                  അതെ, മനസ്സിലായി.
                </div>
                <div className="rounded-lg border border-[#111212] bg-white py-2 text-center text-[11px] font-medium text-[#111212]">
                  ഇല്ല, വീണ്ടും പറഞ്ഞുതരൂ.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="bg-[#A1DFC5] px-2.5 py-1 font-mono text-[11px] font-medium uppercase">
              STAGE 03 · RETENTION CHECK &amp; REPEATABILITY
            </span>
            <h4 className="font-editorial text-[22px] font-medium text-[#111212]">
              Confirm comprehension or replay the step without frustration
            </h4>
            <p className="font-editorial text-[15px] leading-[1.55] text-[#454747]">
              Before introducing the next feature (such as Voice Typing), the interface
              recaps what the user achieved and explicitly offers{' '}
              <strong className="text-[#111212]">അതെ, മനസ്സിലായി.</strong> (advance to
              next feature) or{' '}
              <strong className="text-[#111212]">ഇല്ല, വീണ്ടും പറഞ്ഞുതരൂ.</strong> (repeat
              guidance again).
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Before/After Iteration Comparison matching Deshkeyboard_Casestudy.pdf (Page 7)
 */
export function DeshIterationComparison() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Before: Text-only initial design */}
      <div className="border-2 border-[#111212] bg-[#FABED1]/35 p-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#111212]/15">
          <span className="font-mono text-[11px] font-bold uppercase text-[#111212]">
            INITIAL DESIGN · TEXT-FIRST
          </span>
          <span className="bg-[#E01E5A] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
            SKIPPED BY TESTERS
          </span>
        </div>

        <div className="mt-4 mx-auto w-[200px] rounded-[20px] border-2 border-[#111212] bg-white p-3.5 text-center shadow-sm">
          <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-[#1C6B43] text-white font-bold text-[15px]">
            മ
          </div>
          <p className="text-[10px] text-[#767777] line-through decoration-[#E01E5A] decoration-2">
            കീബോർഡ് ഉപയോഗിക്കാൻ സഹായം ആവശ്യമുണ്ടോ?
          </p>
          <div className="mt-3 space-y-1.5">
            <div className="rounded bg-[#1C6B43] py-1.5 text-[10px] font-bold text-white">
              സഹായം വേണം
            </div>
            <div className="rounded border border-[#111212]/40 py-1.5 text-[10px] font-medium text-[#111212]">
              ഇപ്പോൾ വേണ്ട
            </div>
          </div>
        </div>

        <p className="mt-4 font-editorial text-[13.5px] leading-[1.5] text-[#111212]">
          <strong>What failed:</strong> Parents ignored the written prompt completely and
          tapped buttons immediately without understanding the choice.
        </p>
      </div>

      {/* After: Audio-supported & guided interaction */}
      <div className="border-2 border-[#111212] bg-[#A1DFC5]/35 p-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#111212]/15">
          <span className="font-mono text-[11px] font-bold uppercase text-[#111212]">
            ITERATED DESIGN · AUDIO + PRACTICE
          </span>
          <span className="bg-[#1C6B43] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
            INDEPENDENT USE
          </span>
        </div>

        <div className="mt-4 mx-auto w-[210px] rounded-[20px] border-2 border-[#111212] bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
            <span className="font-mono text-[10px] font-bold text-[#111212]">
              Step 2 · Audio Ready
            </span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#111212] bg-[#36C5F0] text-[#111212]">
              <SpeakerHigh size={12} weight="bold" />
            </span>
          </div>
          <div className="mt-2.5 rounded bg-[#1C6B43] py-1.5 text-center text-[10px] font-bold text-white">
            Select Keyboard
          </div>
          <div className="mt-2.5 space-y-1 text-[10px] text-[#111212]">
            <div className="flex items-center gap-1.5">
              <Check size={12} weight="bold" className="text-[#1C6B43]" />
              <span>Audio cues on every step</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check size={12} weight="bold" className="text-[#1C6B43]" />
              <span>Live guided keyboard practice</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check size={12} weight="bold" className="text-[#1C6B43]" />
              <span>Repeat option (&ldquo;വീണ്ടും പറഞ്ഞുതരൂ&rdquo;)</span>
            </div>
          </div>
        </div>

        <p className="mt-4 font-editorial text-[13.5px] leading-[1.5] text-[#111212]">
          <strong>Validation improvement:</strong> Adding audio cues and live step-by-step
          guidance enabled testers to act independently without asking for help.
        </p>
      </div>
    </div>
  );
}
