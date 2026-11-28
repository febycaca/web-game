import React, { useState } from 'react';
import { Sparkles, Rocket, Star, Compass, Moon } from 'lucide-react';

export default function App() {
  const [selectedGame, setSelectedGame] = useState<string>('space-mission');

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#09122C] via-[#13294B] to-[#1D4370] text-[#FDF6D8] font-sans selection:bg-[#F4C430] selection:text-[#09122C]">
      
      {/* ================= ORNAMEN LUKISAN STARRY NIGHT (SVG) ================= */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* Bulan Sabit Emas Hangat di Pojok Kanan Atas */}
        <div className="absolute top-10 right-10 md:right-20 w-24 h-24 rounded-full bg-[#F4C430] shadow-[0_0_60px_20px_rgba(244,196,48,0.45)] flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-[#0D1B3E] -translate-x-4 -translate-y-2" />
        </div>

        {/* Pusaran Angin Langit Ala Sapuan Kuas Van Gogh */}
        <svg
          className="w-full h-full opacity-35"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Pusaran Besar Tengah */}
          <path
            d="M250 260 C 400 120, 650 120, 780 260 C 890 380, 720 490, 580 410 C 480 350, 540 230, 650 260 C 710 280, 690 340, 630 330"
            stroke="#5C95CD"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="35 20"
          />
          <path
            d="M220 290 C 390 140, 680 140, 810 290 C 920 410, 740 530, 570 440"
            stroke="#F4C430"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="20 30"
          />
          {/* Gelombang Angin Kanan */}
          <path
            d="M860 220 C 1020 140, 1180 280, 1340 190"
            stroke="#7FB3D5"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="40 18"
          />
          <path
            d="M890 255 C 1040 175, 1190 315, 1360 225"
            stroke="#F7DC6F"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="15 25"
          />
          {/* Gelombang Angin Kiri */}
          <path
            d="M-50 180 C 100 120, 210 240, 340 160"
            stroke="#5499C7"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="30 15"
          />
        </svg>

        {/* Bintang-Bintang Berpendar (Glowing Stars) */}
        <div className="absolute top-20 left-[15%] w-4 h-4 rounded-full bg-[#F7DC6F] shadow-[0_0_25px_12px_rgba(247,220,111,0.6)] animate-pulse" />
        <div className="absolute top-44 left-[38%] w-5 h-5 rounded-full bg-[#F4C430] shadow-[0_0_30px_14px_rgba(244,196,48,0.65)] animate-pulse" />
        <div className="absolute top-16 left-[60%] w-3 h-3 rounded-full bg-[#FCF3CF] shadow-[0_0_20px_10px_rgba(252,243,207,0.5)] animate-pulse" />
        <div className="absolute top-56 right-[25%] w-4 h-4 rounded-full bg-[#F4C430] shadow-[0_0_28px_12px_rgba(244,196,48,0.6)] animate-pulse" />

        {/* Siluet Pohon Cemara & Bukit Khas Starry Night di Bagian Bawah */}
        <svg
          className="absolute bottom-0 left-0 w-full h-48 md:h-64"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          {/* Bukit Bergelombang */}
          <path
            fill="#0A1329"
            d="M0,224L80,213.3C160,203,320,181,480,192C640,203,800,245,960,245.3C1120,245,1280,203,1360,181.3L1440,160L1440,320L0,320Z"
          />
          {/* Pohon Cemara Melengkung (Cypress Tree) di Kiri */}
          <path
            fill="#060B19"
            d="M110,320 C95,220 125,130 145,40 C165,120 185,210 175,320 Z"
          />
        </svg>
      </div>

      {/* ================= KONTEN UTAMA ================= */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        
        {/* Header / Judul */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B3B6F]/80 border border-[#F4C430]/50 text-[#F7DC6F] text-sm mb-4 shadow-lg">
            <Moon className="w-4 h-4 text-[#F4C430]" />
            <span>Starry Night Space Edition</span>
          </div>

          <h1
            className="text-4xl md:text-6xl font-extrabold tracking-wide text-[#F7DC6F] drop-shadow-[0_4px_12px_rgba(244,196,48,0.45)]"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Mini Games Feby&apos;s
          </h1>

          <p className="mt-3 text-[#C5D8F2] max-w-xl mx-auto text-base md:text-lg">
            Jelajahi galaksi penuh bintang berputar dan taklukkan misi luar angkasa di bawah langit malam Van Gogh.
          </p>
        </header>

        {/* Menu Pilihan Mini-Game */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button
            onClick={() => setSelectedGame('space-mission')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all cursor-pointer border ${
              selectedGame === 'space-mission'
                ? 'bg-[#F4C430] text-[#09122C] border-[#F7DC6F] shadow-[0_0_20px_rgba(244,196,48,0.5)] scale-105'
                : 'bg-[#102347]/80 text-[#FDF6D8] border-[#5C95CD]/40 hover:border-[#F4C430]'
            }`}
          >
            <Rocket className="w-4 h-4" />
            Misi Luar Angkasa
          </button>

          <button
            onClick={() => setSelectedGame('coming-soon')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all cursor-pointer border ${
              selectedGame === 'coming-soon'
                ? 'bg-[#F4C430] text-[#09122C] border-[#F7DC6F] shadow-[0_0_20px_rgba(244,196,48,0.5)] scale-105'
                : 'bg-[#102347]/80 text-[#FDF6D8] border-[#5C95CD]/40 hover:border-[#F4C430]'
            }`}
          >
            <Compass className="w-4 h-4" />
            Mini-Game Berikutnya
          </button>
        </div>

        {/* Area Kanvas Game (Siap Diisi Logika Game Luar Angkasa) */}
        <main className="bg-[#0D1B3E]/85 backdrop-blur-md border-2 border-[#F4C430]/50 rounded-3xl p-6 md:p-10 shadow-[0_0_40px_rgba(9,18,44,0.9)]">
          {selectedGame === 'space-mission' ? (
            <div className="text-center py-10">
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-[#1B3B6F] border-2 border-[#F4C430] flex items-center justify-center shadow-[0_0_25px_rgba(244,196,48,0.4)]">
                <Rocket className="w-10 h-10 text-[#F4C430]" />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-[#F7DC6F] mb-2">
                Arena Game Luar Angkasa
              </h2>
              <p className="text-[#C5D8F2] max-w-md mx-auto mb-6">
                Area ini sudah siap! Ceritakan mekanik game luar angkasa yang kamu mau untuk dipasang di sini.
              </p>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#162F5B] border border-[#5C95CD]/40 text-sm text-[#F7DC6F]">
                <Sparkles className="w-4 h-4" />
                <span>Menunggu detail aturan game dari Feby...</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Star className="w-12 h-12 text-[#F4C430] mx-auto mb-3 animate-spin" style={{ animationDuration: '8s' }} />
              <h3 className="text-xl font-bold text-[#F7DC6F]">Slot Game Tambahan</h3>
              <p className="text-[#C5D8F2] mt-1">Bisa diisi mini-game luar angkasa kedua nanti.</p>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-10 text-sm text-[#8FB3D9]">
          Dibuat dengan ✨ oleh <span className="text-[#F7DC6F] font-semibold">Feby Calista Balqis</span>
        </footer>
      </div>
    </div>
  );
}