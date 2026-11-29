import { motion, useReducedMotion } from 'framer-motion';

interface HeroProjectTilesProps {
  normX: number;
  normY: number;
}

/**
 * 01 // Biển Số Việt — Nocturnal traffic cam scene with crisp 2-line VN plate,
 * YOLO11 gold detection brackets, and live OCR scanline.
 */
function BienSoVietArtwork() {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 240 144" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id="bsv-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141418" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
        <radialGradient id="bsv-glow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFC800" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFC800" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="240" height="144" fill="url(#bsv-bg)" />
      <rect width="240" height="144" fill="url(#bsv-glow)" />

      {/* Subtle perspective road & camera reticle */}
      <path d="M0 118 L72 78 M240 118 L168 78" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
      <line x1="0" y1="78" x2="240" y2="78" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />

      {/* Subtle car rear bumper silhouette */}
      <path
        d="M36 106 L52 58 Q58 46 74 46 H166 Q182 46 188 58 L204 106 Z"
        fill="#1D1D22"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />
      {/* Warm vermilion tail lights */}
      <rect x="48" y="64" width="22" height="10" rx="3" fill="#D83320" opacity="0.9" />
      <rect x="170" y="64" width="22" height="10" rx="3" fill="#D83320" opacity="0.9" />

      {/* Authentic Vietnamese white license plate */}
      <rect x="78" y="54" width="84" height="50" rx="4" fill="#F5F3EC" stroke="#0D0D0D" strokeWidth="1.5" />
      <rect x="81" y="57" width="78" height="44" rx="2.5" fill="none" stroke="#0D0D0D" strokeWidth="0.9" opacity="0.45" />
      <text
        x="120"
        y="76"
        textAnchor="middle"
        fill="#0D0D0D"
        fontFamily="JetBrains Mono, monospace"
        fontSize="13.5"
        fontWeight="700"
        letterSpacing="1.2"
      >
        51F-889
      </text>
      <text
        x="120"
        y="94"
        textAnchor="middle"
        fill="#0D0D0D"
        fontFamily="JetBrains Mono, monospace"
        fontSize="14"
        fontWeight="700"
        letterSpacing="2"
      >
        .24
      </text>

      {/* Gold YOLO11 Detection Bounding Box + Corner Brackets */}
      <rect
        x="71"
        y="47"
        width="98"
        height="64"
        rx="2"
        fill="none"
        stroke="#FFC800"
        strokeWidth="1.2"
        strokeDasharray="4 3"
        opacity="0.85"
      />
      <path
        d="M68 58 V44 H82 M158 44 H172 V58 M68 100 V114 H82 M158 114 H172 V100"
        fill="none"
        stroke="#FFC800"
        strokeWidth="2.2"
        strokeLinecap="square"
      />

      {/* Animated Horizontal OCR Scanline */}
      <motion.line
        x1="74"
        x2="166"
        y1="52"
        y2="52"
        stroke="#D83320"
        strokeWidth="1.8"
        animate={reduced ? { y1: 79, y2: 79 } : { y1: [52, 106, 52], y2: [52, 106, 52] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Confidence Chip & Camera HUD */}
      <rect x="68" y="30" width="74" height="14" rx="1.5" fill="#FFC800" />
      <text
        x="105"
        y="40"
        textAnchor="middle"
        fill="#0D0D0D"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8.5"
        fontWeight="700"
      >
        PLATE 0.98
      </text>

      <circle cx="16" cy="16" r="3" fill="#D83320" />
      <text x="24" y="19" fill="#FFFFFF" fillOpacity="0.65" fontFamily="JetBrains Mono, monospace" fontSize="8">
        YOLO11N · ONNX
      </text>
      <text x="226" y="132" textAnchor="end" fill="#FFC800" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
        CONSENSUS 3/3 ✓
      </text>
    </svg>
  );
}

/**
 * 02 // ZoneGuard — Overhead surveillance map with striped red polygon zone,
 * ByteTrack trajectory vector, and pulsing alert beacon.
 */
function ZoneGuardArtwork() {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 240 144" className="w-full h-full block" aria-hidden="true">
      <defs>
        <pattern id="zg-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#D83320" strokeWidth="1.6" strokeOpacity="0.32" />
        </pattern>
        <pattern id="zg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="240" height="144" fill="#0C0C0F" />
      <rect width="240" height="144" fill="url(#zg-grid)" />

      {/* Restricted Polygon Zone with Warning Hatch */}
      <polygon
        points="42,118 76,36 184,30 210,114"
        fill="url(#zg-hatch)"
        stroke="#D83320"
        strokeWidth="1.8"
      />
      {/* Polygon vertices */}
      {[
        [42, 118],
        [76, 36],
        [184, 30],
        [210, 114],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3" fill="#FFC800" stroke="#0C0C0F" strokeWidth="1" />
      ))}

      {/* Vehicle Trajectory Path */}
      <path
        d="M12 104 Q 64 92, 124 76"
        fill="none"
        stroke="#FFC800"
        strokeWidth="1.8"
        strokeDasharray="4 4"
      />
      <circle cx="12" cy="104" r="2.5" fill="#FFC800" opacity="0.6" />

      {/* Pulsing Dwell Alert Ring */}
      <motion.circle
        cx="132"
        cy="74"
        r="24"
        fill="none"
        stroke="#D83320"
        strokeWidth="1.5"
        animate={reduced ? { opacity: 0.65 } : { r: [16, 32], opacity: [0.85, 0] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
      />

      {/* Tracked Vehicle Top-Down Icon + BBox */}
      <g transform="translate(114, 62)">
        <rect x="0" y="0" width="36" height="22" rx="4" fill="#F3F3F3" />
        <rect x="6" y="3" width="10" height="16" rx="1.5" fill="#18181D" />
        <rect x="22" y="4" width="6" height="14" rx="1" fill="#18181D" opacity="0.7" />
        <rect x="-5" y="-5" width="46" height="32" rx="2" fill="none" stroke="#FFC800" strokeWidth="1.6" />
      </g>

      {/* Alert Pill */}
      <rect x="109" y="40" width="62" height="14" rx="1.5" fill="#D83320" />
      <text x="140" y="50" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8" fontWeight="700">
        ID#04 ALERT
      </text>

      <text x="14" y="19" fill="#FFFFFF" fillOpacity="0.65" fontFamily="JetBrains Mono, monospace" fontSize="8">
        ZONE_01 · BYTETRACK
      </text>
      <text x="226" y="133" textAnchor="end" fill="#FFFFFF" fillOpacity="0.6" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
        DWELL 3.2S · SNAPSHOT
      </text>
    </svg>
  );
}

/**
 * 03 // UTH Library Assistant — Clean Hybrid RAG architecture card showing Query -> Dense/BM25 -> Cited Answer.
 */
function UthLibraryArtwork() {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 240 144" className="w-full h-full block" aria-hidden="true">
      <rect width="240" height="144" fill="#101014" />

      {/* Subtle dot field */}
      <circle cx="190" cy="36" r="56" fill="#D83320" opacity="0.09" />
      <circle cx="52" cy="112" r="44" fill="#FFC800" opacity="0.08" />

      {/* Query Bar */}
      <rect x="14" y="14" width="136" height="22" rx="3" fill="#1B1B21" stroke="#FFFFFF" strokeOpacity="0.16" />
      <circle cx="25" cy="25" r="3.5" fill="none" stroke="#FFC800" strokeWidth="1.4" />
      <line x1="27.5" y1="27.5" x2="30" y2="30" stroke="#FFC800" strokeWidth="1.4" />
      <text x="36" y="28" fill="#F3F3F3" fontFamily="JetBrains Mono, monospace" fontSize="8">
        &quot;Sách AI &amp; RAG?&quot;
      </text>

      {/* Connector lines from Query to Retrieval nodes */}
      <path d="M56 36 V50 H48 V56 M106 36 V50 H118 V56" fill="none" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.2" />

      {/* Dual Retrieval Nodes */}
      <rect x="14" y="56" width="70" height="26" rx="3" fill="#1A1A20" stroke="#FFC800" strokeWidth="1.2" />
      <text x="49" y="68" textAnchor="middle" fill="#FFC800" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
        DENSE VEC
      </text>
      <text x="49" y="77" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.6" fontFamily="JetBrains Mono, monospace" fontSize="6.5">
        Qdrant
      </text>

      <rect x="92" y="56" width="62" height="26" rx="3" fill="#1A1A20" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.2" />
      <text x="123" y="68" textAnchor="middle" fill="#F3F3F3" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="600">
        BM25
      </text>
      <text x="123" y="77" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.6" fontFamily="JetBrains Mono, monospace" fontSize="6.5">
        Metadata
      </text>

      {/* Animated pulse flow to Answer Card */}
      <path d="M154 69 H172" stroke="#D83320" strokeWidth="1.5" strokeDasharray="3 2" />
      <motion.circle
        cx="162"
        cy="69"
        r="2.6"
        fill="#FFC800"
        animate={reduced ? { cx: 163 } : { cx: [154, 172] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />

      {/* Right Grounded Qwen3 Answer Card */}
      <rect x="172" y="18" width="56" height="108" rx="4" fill="#F5F3EC" />
      <rect x="178" y="26" width="44" height="12" rx="1.5" fill="#D83320" />
      <text x="200" y="34.5" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
        QWEN3
      </text>
      <line x1="179" y1="49" x2="221" y2="49" stroke="#0D0D0D" strokeWidth="2" opacity="0.7" />
      <line x1="179" y1="57" x2="215" y2="57" stroke="#0D0D0D" strokeWidth="2" opacity="0.45" />
      <line x1="179" y1="65" x2="219" y2="65" stroke="#0D0D0D" strokeWidth="2" opacity="0.45" />
      <line x1="179" y1="73" x2="207" y2="73" stroke="#0D0D0D" strokeWidth="2" opacity="0.45" />

      {/* Cited Badges [1] [2] */}
      <rect x="178" y="88" width="20" height="14" rx="2" fill="#FFC800" />
      <text x="188" y="98" textAnchor="middle" fill="#0D0D0D" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
        [1]
      </text>
      <rect x="202" y="88" width="20" height="14" rx="2" fill="#FFC800" />
      <text x="212" y="98" textAnchor="middle" fill="#0D0D0D" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fontWeight="700">
        [2]
      </text>
      <text x="200" y="117" textAnchor="middle" fill="#0D0D0D" fontFamily="JetBrains Mono, monospace" fontSize="6.8" fontWeight="600">
        CITED ✓
      </text>

      {/* Bottom Metric Strip */}
      <rect x="14" y="98" width="140" height="28" rx="3" fill="#17171C" stroke="#FFFFFF" strokeOpacity="0.1" />
      <text x="23" y="110" fill="#FFFFFF" fillOpacity="0.55" fontFamily="JetBrains Mono, monospace" fontSize="6.8">
        RETRIEVAL EVAL
      </text>
      <text x="23" y="121" fill="#FFC800" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        nDCG@5 · HYBRID
      </text>
    </svg>
  );
}

/**
 * 04 // Traffic Lens — Perspective multi-lane highway counting scene with tripwire & 5-class vehicle boxes.
 */
function TrafficLensArtwork() {
  const reduced = useReducedMotion();

  return (
    <svg viewBox="0 0 240 144" className="w-full h-full block" aria-hidden="true">
      <rect width="240" height="144" fill="#0D0D10" />

      {/* Perspective Highway Road Surface */}
      <polygon points="78,12 162,12 232,144 8,144" fill="#16161B" />
      <line x1="78" y1="12" x2="8" y2="144" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.4" />
      <line x1="162" y1="12" x2="232" y2="144" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.4" />
      <line x1="120" y1="12" x2="120" y2="144" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="7 7" />

      {/* Glowing Gold Line-Crossing Tripwire */}
      <line x1="22" y1="84" x2="218" y2="84" stroke="#FFC800" strokeWidth="2.4" />
      <line x1="22" y1="84" x2="218" y2="84" stroke="#FFC800" strokeWidth="6" opacity="0.2" />

      {/* Tracked Car (Left Lane Moving Down) */}
      <motion.g
        animate={reduced ? { y: 0 } : { y: [-8, 12, -8] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="64" y="60" width="34" height="22" rx="3" fill="#F3F3F3" opacity="0.92" />
        <rect x="60" y="56" width="42" height="30" rx="2" fill="none" stroke="#FFC800" strokeWidth="1.5" />
        <rect x="60" y="45" width="30" height="11" fill="#FFC800" />
        <text x="75" y="53" textAnchor="middle" fill="#0D0D0D" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
          CAR
        </text>
      </motion.g>

      {/* Tracked Bus/Truck (Right Lane Moving Up) */}
      <motion.g
        animate={reduced ? { y: 0 } : { y: [10, -10, 10] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="136" y="76" width="42" height="28" rx="3" fill="#D83320" opacity="0.92" />
        <rect x="132" y="72" width="50" height="36" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="132" y="61" width="32" height="11" fill="#D83320" />
        <text x="148" y="69" textAnchor="middle" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="7" fontWeight="700">
          BUS
        </text>
      </motion.g>

      {/* Top Counter Telemetry HUD */}
      <rect x="12" y="10" width="96" height="22" rx="2" fill="#09090B" fillOpacity="0.88" stroke="#FFFFFF" strokeOpacity="0.16" />
      <text x="20" y="24" fill="#FFC800" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fontWeight="700">
        IN ↑ 142
      </text>
      <text x="68" y="24" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
        OUT ↓ 98
      </text>

      <text x="228" y="22" textAnchor="end" fill="#FFFFFF" fillOpacity="0.6" fontFamily="JetBrains Mono, monospace" fontSize="7.5">
        5-CLASS
      </text>
    </svg>
  );
}

const TILES = [
  {
    id: 'bien-so-viet',
    num: '01',
    title: 'Biển Số Việt',
    tag: 'OCR',
    position: 'top-[13%] left-[2%] 2xl:left-[4.5%]',
    tilt: '-rotate-[4.5deg]',
    parallaxX: -18,
    parallaxY: -14,
    Artwork: BienSoVietArtwork,
  },
  {
    id: 'zoneguard',
    num: '02',
    title: 'ZoneGuard',
    tag: 'TRACK',
    position: 'top-[12%] right-[2%] 2xl:right-[4.5%]',
    tilt: 'rotate-[4deg]',
    parallaxX: 20,
    parallaxY: -15,
    Artwork: ZoneGuardArtwork,
  },
  {
    id: 'uth-library-rag',
    num: '03',
    title: 'UTH Library',
    tag: 'RAG',
    position: 'bottom-[12%] left-[2.5%] 2xl:left-[5%]',
    tilt: 'rotate-[3.5deg]',
    parallaxX: -16,
    parallaxY: 16,
    Artwork: UthLibraryArtwork,
  },
  {
    id: 'traffic-lens',
    num: '04',
    title: 'Traffic Lens',
    tag: 'COUNT',
    position: 'bottom-[12%] right-[2.5%] 2xl:right-[5%]',
    tilt: '-rotate-[4deg]',
    parallaxX: 18,
    parallaxY: 16,
    Artwork: TrafficLensArtwork,
  },
] as const;

export function HeroProjectTiles({ normX, normY }: HeroProjectTilesProps) {
  const reduced = useReducedMotion();

  return (
    <div className="hidden xl:block absolute inset-0 z-10 pointer-events-none">
      {TILES.map(({ id, num, title, tag, position, tilt, parallaxX, parallaxY, Artwork }) => (
        <motion.a
          key={id}
          href="#projects"
          aria-label={`Jump to ${title} project demo`}
          animate={{
            x: reduced ? 0 : normX * parallaxX,
            y: reduced ? 0 : normY * parallaxY,
          }}
          transition={{ type: 'spring', stiffness: 120, damping: 22 }}
          className={`group pointer-events-auto absolute ${position} w-[196px] 2xl:w-[238px] ${tilt} hover:rotate-0 hover:-translate-y-1.5 hover:z-30 transition-all duration-300 ease-editorial bg-white p-2 pb-3 rounded-[4px] border border-ink/10 shadow-[0_22px_44px_-18px_rgba(13,13,13,0.26)] hover:shadow-[0_28px_56px_-18px_rgba(216,51,32,0.32)] hover:border-brand/40`}
        >
          {/* Crisp 16:10 Project Visual Frame */}
          <div className="aspect-[16/10] w-full rounded-[2px] overflow-hidden bg-obsidian mb-2.5">
            <Artwork />
          </div>

          {/* Editorial Polaroid Caption Row */}
          <div className="px-0.5 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5 min-w-0">
              <span className="font-mono text-[10px] text-inkMuted">{num}</span>
              <span className="font-sans text-[12px] font-bold tracking-[-0.02em] text-ink group-hover:text-brand transition-colors truncate">
                {title}
              </span>
            </div>
            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] px-1.5 py-0.5 bg-paper group-hover:bg-brand group-hover:text-white text-brand rounded-[2px] transition-colors shrink-0">
              {tag}
            </span>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
