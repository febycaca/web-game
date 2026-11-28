import React, { useState } from 'react';
import { Sparkles, Rocket, Star, Compass, Moon } from 'lucide-react';

export default function App() {
  const [selectedGame, setSelectedGame] = useState<'space-mission' | 'coming-soon'>('space-mission');

  return (
    <div
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #09122C 0%, #13294B 55%, #1D4370 100%)',
        color: '#FDF6D8',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {/* ================= ORNAMEN LUKISAN STARRY NIGHT ================= */}
      <div
        style={{
          pointerEvents: 'none',
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        {/* Bulan Sabit Emas Hangat */}
        <div
          style={{
            position: 'absolute',
            top: '36px',
            right: '48px',
            width: '92px',
            height: '92px',
            borderRadius: '9999px',
            backgroundColor: '#F4C430',
            boxShadow: '0 0 55px 18px rgba(244, 196, 48, 0.45)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-6px',
              left: '-14px',
              width: '78px',
              height: '78px',
              borderRadius: '9999px',
              backgroundColor: '#0B1736',
            }}
          />
        </div>

        {/* Pusaran Angin & Sapuan Kuas Ala Van Gogh */}
        <svg
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: 0.38,
          }}
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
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
          <path
            d="M-50 180 C 100 120, 210 240, 340 160"
            stroke="#5499C7"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="30 15"
          />
        </svg>

        {/* Bintang-Bintang Berpendar */}
        <div
          style={{
            position: 'absolute',
            top: '80px',
            left: '15%',
            width: '14px',
            height: '14px',
            borderRadius: '9999px',
            backgroundColor: '#F7DC6F',
            boxShadow: '0 0 24px 10px rgba(247, 220, 111, 0.65)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '175px',
            left: '38%',
            width: '18px',
            height: '18px',
            borderRadius: '9999px',
            backgroundColor: '#F4C430',
            boxShadow: '0 0 30px 12px rgba(244, 196, 48, 0.65)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '68px',
            left: '60%',
            width: '12px',
            height: '12px',
            borderRadius: '9999px',
            backgroundColor: '#FCF3CF',
            boxShadow: '0 0 20px 8px rgba(252, 243, 207, 0.55)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '215px',
            right: '24%',
            width: '15px',
            height: '15px',
            borderRadius: '9999px',
            backgroundColor: '#F4C430',
            boxShadow: '0 0 26px 10px rgba(244, 196, 48, 0.6)',
          }}
        />

        {/* Bukit & Pohon Cemara di Bagian Bawah */}
        <svg
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '210px',
          }}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="#0A1329"
            d="M0,224L80,213.3C160,203,320,181,480,192C640,203,800,245,960,245.3C1120,245,1280,203,1360,181.3L1440,160L1440,320L0,320Z"
          />
          <path
            fill="#060B19"
            d="M110,320 C95,220 125,130 145,40 C165,120 185,210 175,320 Z"
          />
        </svg>
      </div>

      {/* ================= KONTEN UTAMA ================= */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '880px',
          margin: '0 auto',
          padding: '48px 24px',
        }}
      >
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 16px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(27, 59, 111, 0.85)',
              border: '1px solid rgba(244, 196, 48, 0.55)',
              color: '#F7DC6F',
              fontSize: '14px',
              marginBottom: '16px',
            }}
          >
            <Moon size={16} color="#F4C430" />
            <span>Starry Night Space Edition</span>
          </div>

          <h1
            style={{
              fontSize: '44px',
              fontWeight: 800,
              letterSpacing: '1px',
              color: '#F7DC6F',
              fontFamily: "'Georgia', serif",
              textShadow: '0 4px 14px rgba(244, 196, 48, 0.45)',
              margin: 0,
            }}
          >
            Mini Games Feby&apos;s
          </h1>

          <p
            style={{
              marginTop: '12px',
              color: '#C5D8F2',
              maxWidth: '560px',
              marginLeft: 'auto',
              marginRight: 'auto',
              fontSize: '16px',
              lineHeight: 1.6,
            }}
          >
            Jelajahi galaksi penuh bintang berputar dan taklukkan misi luar angkasa di bawah langit malam Van Gogh.
          </p>
        </header>

        {/* Tombol Pilihan Game */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '28px',
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedGame('space-mission')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: selectedGame === 'space-mission' ? '#F4C430' : 'rgba(16, 35, 71, 0.85)',
              color: selectedGame === 'space-mission' ? '#09122C' : '#FDF6D8',
              border: '1px solid rgba(244, 196, 48, 0.65)',
            }}
          >
            <Rocket size={16} />
            Misi Luar Angkasa
          </button>

          <button
            type="button"
            onClick={() => setSelectedGame('coming-soon')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: selectedGame === 'coming-soon' ? '#F4C430' : 'rgba(16, 35, 71, 0.85)',
              color: selectedGame === 'coming-soon' ? '#09122C' : '#FDF6D8',
              border: '1px solid rgba(244, 196, 48, 0.65)',
            }}
          >
            <Compass size={16} />
            Mini-Game Berikutnya
          </button>
        </div>

        {/* Kanvas Utama */}
        <main
          style={{
            backgroundColor: 'rgba(13, 27, 62, 0.88)',
            border: '2px solid rgba(244, 196, 48, 0.5)',
            borderRadius: '24px',
            padding: '36px 24px',
            boxShadow: '0 0 40px rgba(9, 18, 44, 0.9)',
            textAlign: 'center',
          }}
        >
          {selectedGame === 'space-mission' ? (
            <div>
              <div
                style={{
                  width: '76px',
                  height: '76px',
                  margin: '0 auto 20px',
                  borderRadius: '9999px',
                  backgroundColor: '#1B3B6F',
                  border: '2px solid #F4C430',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 24px rgba(244, 196, 48, 0.4)',
                }}
              >
                <Rocket size={36} color="#F4C430" />
              </div>

              <h2
                style={{
                  fontSize: '26px',
                  fontWeight: 700,
                  color: '#F7DC6F',
                  margin: '0 0 8px',
                }}
              >
                Arena Game Luar Angkasa
              </h2>
              <p
                style={{
                  color: '#C5D8F2',
                  maxWidth: '460px',
                  margin: '0 auto 24px',
                  lineHeight: 1.6,
                }}
              >
                Area ini sudah siap! Ceritakan mekanik game luar angkasa yang kamu mau untuk dipasang di sini.
              </p>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  backgroundColor: '#162F5B',
                  border: '1px solid rgba(92, 149, 205, 0.45)',
                  fontSize: '14px',
                  color: '#F7DC6F',
                }}
              >
                <Sparkles size={16} />
                <span>Menunggu detail aturan game dari Feby...</span>
              </div>
            </div>
          ) : (
            <div style={{ padding: '24px 0' }}>
              <Star size={44} color="#F4C430" style={{ margin: '0 auto 12px' }} />
              <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#F7DC6F', margin: 0 }}>
                Slot Game Tambahan
              </h3>
              <p style={{ color: '#C5D8F2', marginTop: '8px' }}>
                Bisa diisi mini-game luar angkasa kedua nanti.
              </p>
            </div>
          )}
        </main>

        <footer
          style={{
            textAlign: 'center',
            marginTop: '36px',
            fontSize: '14px',
            color: '#8FB3D9',
          }}
        >
          Dibuat dengan ✨ oleh <strong style={{ color: '#F7DC6F' }}>Feby Calista Balqis</strong>
        </footer>
      </div>
    </div>
  );
}