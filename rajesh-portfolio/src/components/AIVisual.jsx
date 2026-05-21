export default function AIVisual() {
  return (
    <div className="ai-visual-wrapper">
      <svg
        className="ai-visual-svg"
        viewBox="0 0 280 340"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Glow filters */}
          <filter id="glow-lg" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-md" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="glow-sm" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>

          {/* Gradients */}
          <radialGradient id="bgGlow" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="headGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#2d2a6e" />
          </linearGradient>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a1848" />
            <stop offset="100%" stopColor="#252360" />
          </linearGradient>
          <linearGradient id="visorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0c0b2e" />
            <stop offset="100%" stopColor="#07071f" />
          </linearGradient>

          {/* Subtle hex pattern */}
          <pattern id="hexPat" x="0" y="0" width="24" height="28" patternUnits="userSpaceOnUse">
            <path d="M12 0 L24 7 L24 21 L12 28 L0 21 L0 7 Z"
              fill="none" stroke="#818cf8" strokeWidth="0.4" opacity="0.12" />
          </pattern>
        </defs>

        {/* Hex background */}
        <rect width="280" height="340" fill="url(#hexPat)" />

        {/* Central glow blob */}
        <ellipse cx="140" cy="165" rx="105" ry="110" fill="url(#bgGlow)" />

        {/* ── Orbit rings ── */}
        <circle cx="140" cy="165" r="82"
          fill="none" stroke="#818cf8" strokeWidth="0.6"
          strokeDasharray="5 9" opacity="0.22" />
        <circle cx="140" cy="165" r="116"
          fill="none" stroke="#6366f1" strokeWidth="0.5"
          strokeDasharray="3 11" opacity="0.15" />

        {/* ── Connection lines (center → nodes) ── */}
        {/* Node positions: A(240,90) B(255,198) C(182,295) D(40,272) E(20,168) F(52,62) */}
        <line x1="140" y1="165" x2="240" y2="90"  stroke="#818cf8" strokeWidth="0.9" opacity="0.28" />
        <line x1="140" y1="165" x2="255" y2="198" stroke="#818cf8" strokeWidth="0.9" opacity="0.28" />
        <line x1="140" y1="165" x2="182" y2="295" stroke="#818cf8" strokeWidth="0.9" opacity="0.22" />
        <line x1="140" y1="165" x2="40"  cy="272" stroke="#818cf8" strokeWidth="0.9" opacity="0.22" />
        <line x1="140" y1="165" x2="20"  y2="168" stroke="#818cf8" strokeWidth="0.9" opacity="0.28" />
        <line x1="140" y1="165" x2="52"  y2="62"  stroke="#818cf8" strokeWidth="0.9" opacity="0.28" />

        {/* ── Outer nodes ── */}
        {/* A – top right */}
        <circle cx="240" cy="90" r="7" fill="#6366f1" filter="url(#glow-md)">
          <animate attributeName="opacity" values="1;0.4;1" dur="2.8s" repeatCount="indefinite" />
        </circle>
        <text x="252" y="87" fontSize="8" fill="#a5b4fc" fontWeight="700" opacity="0.8">LLM</text>

        {/* B – right */}
        <circle cx="255" cy="198" r="7" fill="#818cf8" filter="url(#glow-md)">
          <animate attributeName="r" values="7;9;7" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <text x="264" y="201" fontSize="8" fill="#a5b4fc" fontWeight="700" opacity="0.8">Agent</text>

        {/* C – bottom right */}
        <circle cx="182" cy="295" r="6" fill="#6366f1" filter="url(#glow-sm)" opacity="0.85">
          <animate attributeName="opacity" values="0.85;0.3;0.85" dur="3.4s" repeatCount="indefinite" />
        </circle>
        <text x="190" y="293" fontSize="8" fill="#a5b4fc" fontWeight="700" opacity="0.7">RAG</text>

        {/* D – bottom left */}
        <circle cx="40" cy="272" r="6" fill="#818cf8" filter="url(#glow-sm)" opacity="0.8">
          <animate attributeName="r" values="6;8;6" dur="3s" repeatCount="indefinite" />
        </circle>
        <text x="5" y="270" fontSize="8" fill="#a5b4fc" fontWeight="700" opacity="0.7">Vector</text>

        {/* E – left */}
        <circle cx="20" cy="168" r="7" fill="#6366f1" filter="url(#glow-md)">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <text x="0" y="158" fontSize="8" fill="#a5b4fc" fontWeight="700" opacity="0.75">Neural</text>

        {/* F – top left */}
        <circle cx="52" cy="62" r="7" fill="#818cf8" filter="url(#glow-md)">
          <animate attributeName="r" values="7;9;7" dur="3.8s" repeatCount="indefinite" />
        </circle>
        <text x="14" y="59" fontSize="8" fill="#a5b4fc" fontWeight="700" opacity="0.8">Tools</text>

        {/* ── Traveling data particles ── */}
        <circle r="3.5" fill="#c7d2fe" filter="url(#glow-lg)">
          <animateMotion dur="2.2s" repeatCount="indefinite" begin="0s"
            path="M140,165 L240,90" />
          <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite" begin="0s" />
        </circle>
        <circle r="3.5" fill="#c7d2fe" filter="url(#glow-lg)">
          <animateMotion dur="2s" repeatCount="indefinite" begin="0.7s"
            path="M20,168 L140,165" />
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" begin="0.7s" />
        </circle>
        <circle r="3" fill="#a5b4fc" filter="url(#glow-md)">
          <animateMotion dur="2.6s" repeatCount="indefinite" begin="1.3s"
            path="M140,165 L255,198" />
          <animate attributeName="opacity" values="0;1;0" dur="2.6s" repeatCount="indefinite" begin="1.3s" />
        </circle>
        <circle r="3" fill="#a5b4fc" filter="url(#glow-md)">
          <animateMotion dur="2.4s" repeatCount="indefinite" begin="2s"
            path="M52,62 L140,165" />
          <animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite" begin="2s" />
        </circle>
        <circle r="2.5" fill="#c7d2fe" filter="url(#glow-sm)">
          <animateMotion dur="2.8s" repeatCount="indefinite" begin="2.8s"
            path="M140,165 L182,295" />
          <animate attributeName="opacity" values="0;1;0" dur="2.8s" repeatCount="indefinite" begin="2.8s" />
        </circle>

        {/* ── Robot: Antenna ── */}
        <line x1="140" y1="96" x2="140" y2="64"
          stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
        <circle cx="140" cy="57" r="8" fill="#818cf8" filter="url(#glow-lg)">
          <animate attributeName="r" values="8;11;8" dur="1.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.45;1" dur="1.6s" repeatCount="indefinite" />
        </circle>
        {/* Antenna cap ring */}
        <circle cx="140" cy="57" r="14" fill="none" stroke="#818cf8" strokeWidth="0.8" opacity="0.3">
          <animate attributeName="r" values="14;18;14" dur="1.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.3;0;0.3" dur="1.6s" repeatCount="indefinite" />
        </circle>

        {/* ── Robot: Head ── */}
        <rect x="86" y="96" width="108" height="88" rx="18"
          fill="url(#headGrad)" stroke="#4338ca" strokeWidth="1.5" />

        {/* Head highlight rim */}
        <rect x="86" y="96" width="108" height="88" rx="18"
          fill="none" stroke="#818cf8" strokeWidth="0.6" opacity="0.5" />

        {/* ── Visor / Screen ── */}
        <rect x="96" y="106" width="88" height="52" rx="8"
          fill="url(#visorGrad)" stroke="#4338ca" strokeWidth="1" />

        {/* Visor scanline */}
        <rect x="96" y="106" width="88" height="4" rx="2" fill="#818cf8" opacity="0.25">
          <animate attributeName="y" values="106;154;106" dur="2.4s" repeatCount="indefinite" calcMode="linear" />
          <animate attributeName="opacity" values="0.25;0.05;0.25" dur="2.4s" repeatCount="indefinite" />
        </rect>

        {/* ── Eyes ── */}
        {/* Left eye housing */}
        <rect x="103" y="113" width="30" height="20" rx="5" fill="#1a1860" />
        {/* Left eye glow */}
        <rect x="105" y="115" width="26" height="16" rx="4" fill="#818cf8" filter="url(#glow-md)">
          <animate attributeName="opacity" values="1;0.55;1" dur="3s" repeatCount="indefinite" />
        </rect>
        {/* Left pupil */}
        <rect x="111" y="118" width="14" height="10" rx="2.5" fill="#e0e7ff" />
        {/* Left pupil shift */}
        <rect x="113" y="120" width="6" height="6" rx="1.5" fill="#c7d2fe" opacity="0.8">
          <animate attributeName="x" values="113;116;113" dur="4s" repeatCount="indefinite" />
        </rect>

        {/* Right eye housing */}
        <rect x="147" y="113" width="30" height="20" rx="5" fill="#1a1860" />
        {/* Right eye glow */}
        <rect x="149" y="115" width="26" height="16" rx="4" fill="#818cf8" filter="url(#glow-md)">
          <animate attributeName="opacity" values="0.55;1;0.55" dur="3s" repeatCount="indefinite" />
        </rect>
        {/* Right pupil */}
        <rect x="155" y="118" width="14" height="10" rx="2.5" fill="#e0e7ff" />
        <rect x="157" y="120" width="6" height="6" rx="1.5" fill="#c7d2fe" opacity="0.8">
          <animate attributeName="x" values="157;154;157" dur="4s" repeatCount="indefinite" />
        </rect>

        {/* ── Mouth grille ── */}
        <rect x="107" y="142" width="66" height="3.5" rx="1.8" fill="#3730a3" opacity="0.9" />
        <rect x="112" y="149" width="56" height="3" rx="1.5" fill="#3730a3" opacity="0.7" />

        {/* ── Ears ── */}
        <rect x="78" y="110" width="10" height="30" rx="4"
          fill="url(#bodyGrad)" stroke="#4338ca" strokeWidth="1" />
        <rect x="82" y="117" width="3" height="5" rx="1.5" fill="#818cf8" opacity="0.7">
          <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2s" repeatCount="indefinite" />
        </rect>
        <rect x="192" y="110" width="10" height="30" rx="4"
          fill="url(#bodyGrad)" stroke="#4338ca" strokeWidth="1" />
        <rect x="195" y="117" width="3" height="5" rx="1.5" fill="#818cf8" opacity="0.7">
          <animate attributeName="opacity" values="0.2;0.7;0.2" dur="2s" repeatCount="indefinite" />
        </rect>

        {/* ── Neck connector ── */}
        <rect x="124" y="184" width="32" height="10" rx="4"
          fill="#1e1b4b" stroke="#3730a3" strokeWidth="1" />

        {/* ── Body ── */}
        <rect x="92" y="194" width="96" height="58" rx="14"
          fill="url(#bodyGrad)" stroke="#4338ca" strokeWidth="1.5" />
        <rect x="92" y="194" width="96" height="58" rx="14"
          fill="none" stroke="#818cf8" strokeWidth="0.6" opacity="0.4" />

        {/* Body – left panel */}
        <rect x="100" y="203" width="34" height="22" rx="5"
          fill="#0f0d36" stroke="#3730a3" strokeWidth="0.8" />
        {/* Panel dots */}
        <circle cx="108" cy="211" r="3" fill="#818cf8" filter="url(#glow-sm)">
          <animate attributeName="fill" values="#818cf8;#a5b4fc;#818cf8" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="118" cy="211" r="3" fill="#4338ca" filter="url(#glow-sm)">
          <animate attributeName="fill" values="#4338ca;#818cf8;#4338ca" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="128" cy="211" r="3" fill="#6366f1" filter="url(#glow-sm)">
          <animate attributeName="fill" values="#6366f1;#c7d2fe;#6366f1" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <rect x="103" y="218" width="28" height="4" rx="2" fill="#1e1b4b" />

        {/* Body – right panel (power core) */}
        <rect x="146" y="203" width="34" height="22" rx="5"
          fill="#0f0d36" stroke="#3730a3" strokeWidth="0.8" />
        {/* Power core */}
        <circle cx="163" cy="214" r="7" fill="#1e1b4b" stroke="#6366f1" strokeWidth="1.2" />
        <circle cx="163" cy="214" r="4" fill="#818cf8" filter="url(#glow-md)">
          <animate attributeName="r" values="4;5.5;4" dur="1.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="1;0.5;1" dur="1.4s" repeatCount="indefinite" />
        </circle>

        {/* Body – bottom text */}
        <text x="140" y="241" fontSize="6.5" fill="#4338ca" fontWeight="700"
          textAnchor="middle" letterSpacing="2" opacity="0.9">AI · AGENT · v2.0</text>

        {/* ── Floating ambient particles ── */}
        <circle cx="62" cy="155" r="2" fill="#a5b4fc" opacity="0.5">
          <animate attributeName="cy" values="155;145;155" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0.1;0.5" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx="224" cy="130" r="2" fill="#818cf8" opacity="0.4">
          <animate attributeName="cy" values="130;120;130" dur="3.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="78" cy="248" r="1.8" fill="#a5b4fc" opacity="0.45">
          <animate attributeName="cy" values="248;238;248" dur="5s" repeatCount="indefinite" />
        </circle>
        <circle cx="214" cy="255" r="1.8" fill="#818cf8" opacity="0.4">
          <animate attributeName="cy" values="255;265;255" dur="4.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="140" cy="318" r="2" fill="#6366f1" opacity="0.35">
          <animate attributeName="opacity" values="0.35;0.1;0.35" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}
