import { motion, useReducedMotion } from 'framer-motion';
import {
  CARD_BG,
  GOLD,
  HAND_FONT,
  INK,
  MONO_FONT,
  MorphStickman,
  SpeechBubble,
  StickmanActor,
} from './stickmanPrimitives';

/**
 * 01 // BIỂN SỐ VIỆT
 * Beat 1: Motorbike rides under roadside CCTV
 * Beat 2: YOLO11n locks 2-line VN plate (59-X3 / 123.45) + ONNX CCT S v2 OCR scan
 * Beat 3: 3-frame Temporal Consensus (F1✓ F2✓ F3✓) writes to SQLite & CSV
 * Beat 4: Operator shifts from checking -> cheering "Lưu CSV OK!"
 */
export function BienSoVietStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.2;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa Biển Số Việt: xe máy đi qua camera, YOLO11n bắt biển số 59-X3 123.45, ONNX OCR đồng thuận 3 khung hình và lưu SQLite CSV."
    >
      {/* Ground line */}
      <line x1="36" y1="354" x2="764" y2="354" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* Camera Pole + CCTV */}
      <path d="M 86 354 V 74 H 164" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="150" y="58" width="54" height="28" rx="5" fill={CARD_BG} stroke={INK} strokeWidth="4.2" transform="rotate(24 176 72)" />
      <circle cx="198" cy="83" r="5" fill={GOLD} />

      {/* Camera scan cone */}
      <motion.polygon
        points="200,88 214,316 370,316"
        fill={GOLD}
        animate={play ? { opacity: [0.05, 0.22, 0.22, 0.06] } : { opacity: 0.14 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.2, 0.68, 1] }}
      />

      {/* Beat 1: Vietnamese Motorbike + Stickman Rider rolling into frame */}
      <motion.g
        animate={play ? { x: [-125, 0, 0, 14] } : { x: 0 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.2, 0.85, 1], ease: 'easeOut' }}
      >
        {/* Rider stickman on scooter */}
        <circle cx="294" cy="222" r="17" fill={CARD_BG} stroke={INK} strokeWidth="4" />
        <circle cx="301" cy="220" r="2.4" fill={INK} />
        <path
          d="M 294 239 L 288 278 L 314 298 M 292 252 L 326 262"
          fill="none"
          stroke={INK}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Scooter frame & wheels */}
        <path
          d="M 226 322 H 346 L 336 254 H 316 M 248 286 H 312"
          fill="none"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="250" cy="332" r="20" fill={CARD_BG} stroke={INK} strokeWidth="4.5" />
        <circle cx="342" cy="332" r="20" fill={CARD_BG} stroke={INK} strokeWidth="4.5" />

        {/* 2-line VN License plate on rear + YOLO11n gold bbox */}
        <motion.g
          animate={play ? { opacity: [0.35, 0.35, 1, 1, 0.35] } : { opacity: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.18, 0.25, 0.85, 1] }}
        >
          <rect x="200" y="274" width="60" height="44" rx="4" fill={GOLD} stroke={INK} strokeWidth="3.2" />
          <text x="230" y="294" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="11.5" fontWeight="700">
            59-X3
          </text>
          <text x="230" y="310" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="11.5" fontWeight="700">
            123.45
          </text>
        </motion.g>
      </motion.g>

      {/* Beat 2: Zoomed ONNX CCT S v2 OCR Scanner */}
      <motion.g
        animate={play ? { opacity: [0, 0, 1, 1, 0], y: [10, 10, 0, 0, -4] } : { opacity: 1, y: 0 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.24, 0.32, 0.88, 1] }}
      >
        <path d="M 244 268 L 328 168" stroke={INK} strokeWidth="3" strokeDasharray="6 6" />
        <rect x="318" y="88" width="218" height="82" rx="10" fill={GOLD} stroke={INK} strokeWidth="3.8" />
        <text x="427" y="120" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="22" fontWeight="700">
          59-X3 · 123.45
        </text>
        <text x="427" y="148" textAnchor="middle" fill="#0D0D0D" fontFamily={HAND_FONT} fontSize="21">
          YOLO11n + ONNX OCR
        </text>
        {/* Laser sweep bar */}
        <motion.line
          x1="334"
          x2="520"
          y1="100"
          y2="100"
          stroke={CARD_BG}
          strokeWidth="3.2"
          animate={play ? { y1: [98, 156, 98], y2: [98, 156, 98] } : { y1: 126, y2: 126 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.g>

      {/* Beat 3: Temporal Consensus 3-Frame Check + SQLite/CSV */}
      <g transform="translate(384, 206)">
        {[
          { label: 'F1 ✓', x: 0, t: 0.44 },
          { label: 'F2 ✓', x: 64, t: 0.52 },
          { label: 'F3 ✓', x: 128, t: 0.6 },
        ].map((f) => (
          <motion.g
            key={f.label}
            animate={play ? { opacity: [0.2, 0.2, 1, 1, 0.2], scale: [0.9, 0.9, 1.05, 1, 0.9] } : { opacity: 1 }}
            transition={{ duration: D, repeat: Infinity, times: [0, f.t - 0.04, f.t + 0.04, 0.88, 1] }}
            style={{ transformOrigin: `${f.x + 26}px 18px` }}
          >
            <rect x={f.x} y="0" width="54" height="36" rx="6" fill={CARD_BG} stroke={GOLD} strokeWidth="3" />
            <text x={f.x + 27} y="24" textAnchor="middle" fill={INK} fontFamily={MONO_FONT} fontSize="13" fontWeight="700">
              {f.label}
            </text>
          </motion.g>
        ))}

        {/* SQLite + CSV badge */}
        <motion.g
          animate={play ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.64, 0.72, 0.92, 1] }}
        >
          <path d="M 92 42 V 68" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <rect x="18" y="72" width="148" height="44" rx="8" fill={CARD_BG} stroke={INK} strokeWidth="3.5" />
          <text x="92" y="100" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="13" fontWeight="700">
            SQLite → CSV ✓
          </text>
        </motion.g>
      </g>

      {/* Beat 4: Operator reacts & cheers */}
      <MorphStickman
        x={692}
        y={330}
        facing={-1}
        beforeMood="neutral"
        beforeArms="rest"
        afterMood="happy"
        afterArms="cheer"
        label="FastAPI UI"
        play={play}
        duration={D}
        switchAt={0.68}
      />

      <SpeechBubble
        x={566}
        y={92}
        width={198}
        text="Khớp 3/3 · Xuất CSV!"
        tailX={686}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.68}
      />
    </svg>
  );
}

/**
 * 02 // ZONEGUARD
 * Beat 1: Vehicle crosses into dashed Polygon Restricted Zone
 * Beat 2: ByteTrack locks ID#04 + 3 Dwell-Time confirmation pips fill (1s -> 2s -> 3s)
 * Beat 3: Alert Beacon fires (with duplicate-alert guard) + Evidence Snapshot flies to Dashboard
 * Beat 4: Guard reacts from crossed arms -> alert + "Đã lưu Snapshot!"
 */
export function ZoneGuardStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.2;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa ZoneGuard: xe đi vào vùng cấm đa giác, ByteTrack đếm thời gian dừng 3 giây, bật cảnh báo chống lặp và chụp ảnh bằng chứng."
    >
      {/* Polygon Restricted Zone */}
      <polygon
        points="92,360 158,224 460,224 522,360"
        fill="rgba(255, 200, 0, 0.14)"
        stroke={GOLD}
        strokeWidth="4.5"
        strokeDasharray="14 10"
      />
      <text x="308" y="394" textAnchor="middle" fill={GOLD} fontFamily={HAND_FONT} fontSize="27">
        Vùng cấm đa giác (Polygon Zone)
      </text>

      {/* Beat 1: Vehicle entering & stopping inside zone */}
      <motion.g
        animate={play ? { x: [-155, 0, 0, 0] } : { x: 0 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.22, 0.9, 1], ease: 'easeOut' }}
      >
        <path
          d="M 212 326 H 404 V 284 L 372 252 H 260 L 232 284 H 212 Z"
          fill={CARD_BG}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <circle cx="256" cy="330" r="18" fill={CARD_BG} stroke={INK} strokeWidth="4.5" />
        <circle cx="358" cy="330" r="18" fill={CARD_BG} stroke={INK} strokeWidth="4.5" />

        {/* Beat 2: ByteTrack BBox */}
        <motion.g
          animate={play ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.2, 0.28, 0.9, 1] }}
        >
          <rect x="198" y="238" width="220" height="114" rx="4" fill="none" stroke={GOLD} strokeWidth="3.8" />
          <rect x="198" y="206" width="152" height="30" fill={GOLD} />
          <text x="274" y="226" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="13.5" fontWeight="700">
            ByteTrack #04
          </text>
        </motion.g>
      </motion.g>

      {/* Beat 2b: Sequential Dwell-Time Pips (1s -> 2s -> 3s) */}
      <g transform="translate(184, 146)">
        {[
          { label: '1s', x: 0, t: 0.3 },
          { label: '2s', x: 56, t: 0.4 },
          { label: '3s!', x: 112, t: 0.5 },
        ].map((pip) => (
          <motion.g
            key={pip.label}
            animate={play ? { opacity: [0.22, 0.22, 1, 1, 0.22] } : { opacity: 1 }}
            transition={{ duration: D, repeat: Infinity, times: [0, pip.t - 0.04, pip.t + 0.04, 0.9, 1] }}
          >
            <circle cx={pip.x + 20} cy="20" r="19" fill={GOLD} stroke={INK} strokeWidth="3" />
            <text x={pip.x + 20} y="25" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="12.5" fontWeight="700">
              {pip.label}
            </text>
          </motion.g>
        ))}
        <text x="76" y="-8" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="22">
          Xác nhận dừng (Dwell)
        </text>
      </g>

      {/* Beat 3: Alert Siren + Evidence Snapshot flying right */}
      <motion.g
        animate={play ? { scale: [0.9, 0.9, 1.12, 0.98, 1.12, 0.9], opacity: [0.2, 0.2, 1, 1, 1, 0.2] } : { opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.52, 0.58, 0.68, 0.78, 1] }}
        style={{ transformOrigin: '412px 118px' }}
      >
        <path d="M 384 134 A 28 28 0 0 1 440 134 Z" fill={GOLD} stroke={INK} strokeWidth="3.8" />
        <line x1="372" y1="136" x2="452" y2="136" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
        <path d="M 412 84 V 66 M 372 98 L 358 84 M 452 98 L 466 84" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
        <text x="412" y="54" textAnchor="middle" fill={INK} fontFamily={MONO_FONT} fontSize="12" fontWeight="700">
          ALERT (NO DUP ✓)
        </text>
      </motion.g>

      <motion.g
        animate={play ? { x: [0, 0, 128, 128], opacity: [0, 0, 1, 0] } : { x: 118, opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.58, 0.76, 0.94] }}
      >
        <rect x="424" y="156" width="82" height="64" rx="6" fill={INK} />
        <rect x="433" y="165" width="64" height="34" fill={GOLD} />
        <text x="465" y="187" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="11" fontWeight="700">
          SNAP
        </text>
        <text x="465" y="213" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="9.5" fontWeight="700">
          JSON/CSV
        </text>
      </motion.g>

      {/* Beat 4: Guard Stickman switches from calm crossed arms -> Alert point! */}
      <MorphStickman
        x={688}
        y={330}
        facing={-1}
        beforeMood="neutral"
        beforeArms="crossed"
        afterMood="alert"
        afterArms="point"
        label="Dashboard"
        play={play}
        duration={D}
        switchAt={0.6}
      />

      <SpeechBubble
        x={550}
        y={90}
        width={216}
        text="Cảnh báo + Snapshot!"
        tailX={682}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.62}
      />
    </svg>
  );
}

/**
 * 03 // UTH LIBRARY ASSISTANT
 * Beat 1: Confused student (crossed arms, ?) asks "Tìm sách AI?"
 * Beat 2: Hybrid Search (Dense Vector + BM25 Metadata) scans shelf & lifts cited books [1] and [2]
 * Beat 3: Qwen3 builds source-grounded answer card with [1][2] + nDCG@5 eval tag
 * Beat 4: Student transforms into wide happy grin + cheering arms "Chuẩn nguồn luôn!"
 */
export function UthLibraryRagStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.4;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa UTH Library Assistant: sinh viên hỏi tìm sách, hệ thống Hybrid RAG Qdrant trích xuất tài liệu [1][2] và Qwen3 trả lời kèm nguồn."
    >
      {/* Beat 1 -> Beat 4: Student transforms from Confused (?) to Delighted Cheering! */}
      <MorphStickman
        x={108}
        y={332}
        facing={1}
        beforeMood="confused"
        beforeArms="crossed"
        afterMood="happy"
        afterArms="cheer"
        label="Sinh viên UTH"
        play={play}
        duration={D}
        switchAt={0.66}
      />

      {/* Question bubble (Beats 1-2) */}
      <SpeechBubble
        x={30}
        y={84}
        width={194}
        text="Tìm sách về AI?"
        tailX={108}
        gold={false}
        play={play}
        duration={D}
        appearAt={0.04}
        hideAt={0.62}
      />

      {/* Joyful reaction bubble (Beat 4) */}
      <SpeechBubble
        x={24}
        y={84}
        width={214}
        text="★ Chuẩn nguồn [1][2]!"
        tailX={108}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.66}
      />

      {/* Center: Hybrid Retrieval Bookshelf (Qdrant Dense + Metadata BM25) */}
      <g transform="translate(274, 152)">
        <line x1="-12" y1="168" x2="246" y2="168" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />

        {/* Book 1 (Cited match - Dense) */}
        <motion.g
          animate={play ? { y: [0, 0, -28, -28, 0] } : { y: -22 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.24, 0.36, 0.88, 1] }}
        >
          <rect x="10" y="48" width="58" height="116" rx="5" fill={GOLD} stroke={INK} strokeWidth="3.8" />
          <text x="39" y="98" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="16" fontWeight="700">
            [1]
          </text>
          <text x="39" y="132" textAnchor="middle" fill="#0D0D0D" fontFamily={HAND_FONT} fontSize="19">
            Dense
          </text>
        </motion.g>

        {/* Book 2 (Irrelevant - stays dim) */}
        <rect x="86" y="60" width="54" height="104" rx="5" fill={CARD_BG} stroke={INK} strokeWidth="3.8" opacity="0.45" />

        {/* Book 3 (Cited match - BM25 Meta) */}
        <motion.g
          animate={play ? { y: [0, 0, -28, -28, 0] } : { y: -22 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.32, 0.44, 0.88, 1] }}
        >
          <rect x="158" y="48" width="58" height="116" rx="5" fill={GOLD} stroke={INK} strokeWidth="3.8" />
          <text x="187" y="98" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="16" fontWeight="700">
            [2]
          </text>
          <text x="187" y="132" textAnchor="middle" fill="#0D0D0D" fontFamily={HAND_FONT} fontSize="19">
            BM25
          </text>
        </motion.g>

        {/* Sweeping Hybrid Search Magnifier */}
        <motion.g
          animate={play ? { x: [-6, 152, 76, -6] } : { x: 76 }}
          transition={{ duration: D, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="34" cy="96" r="30" fill="rgba(255,255,255,0.14)" stroke={INK} strokeWidth="4.2" />
          <line x1="56" y1="118" x2="78" y2="140" stroke={INK} strokeWidth="5.8" strokeLinecap="round" />
        </motion.g>

        <text x="114" y="204" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="25">
          Qdrant Hybrid Retrieval
        </text>
      </g>

      {/* Right: Qwen3 Grounded Answer Card + nDCG@5 */}
      <motion.g
        animate={play ? { opacity: [0.25, 0.25, 1, 1, 0.25], y: [10, 10, 0, 0, 10] } : { opacity: 1, y: 0 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.48, 0.58, 0.92, 1] }}
      >
        <rect x="576" y="120" width="186" height="202" rx="12" fill={CARD_BG} stroke={INK} strokeWidth="4.4" />
        <rect x="596" y="140" width="146" height="32" rx="6" fill={GOLD} />
        <text x="669" y="161" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="14" fontWeight="700">
          QWEN3 ANSWER
        </text>

        {/* Simulated grounded answer lines */}
        <line x1="598" y1="196" x2="736" y2="196" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <line x1="598" y1="218" x2="718" y2="218" stroke={INK} strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        <line x1="598" y1="240" x2="692" y2="240" stroke={INK} strokeWidth="4" strokeLinecap="round" opacity="0.8" />

        {/* Grounded Citations */}
        <rect x="598" y="262" width="62" height="34" rx="6" fill={GOLD} />
        <text x="629" y="284" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="13" fontWeight="700">
          [1] ✓
        </text>
        <rect x="670" y="262" width="62" height="34" rx="6" fill={GOLD} />
        <text x="701" y="284" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="13" fontWeight="700">
          [2] ✓
        </text>

        <text x="669" y="356" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="14" fontWeight="700">
          Eval: nDCG@5 ↑
        </text>
      </motion.g>
    </svg>
  );
}

/**
 * 04 // TRAFFIC LENS
 * Beat 1: VisDrone 2-lane vehicles tracked with ByteTrack IDs
 * Beat 2: Vehicles cross gold directional counting line (IN ↑ / OUT ↓) popping +1
 * Beat 3: Dashboard video progress bar fills 0% -> 100% with 5-class tally
 * Beat 4: Analyst reacts with happy cheer "Tải thống kê 5 lớp xe!"
 */
export function TrafficLensStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.0;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa Traffic Lens: đếm 5 loại phương tiện qua vạch định hướng với YOLO11n VisDrone, thanh tiến độ xử lý video và tải thống kê."
    >
      {/* Two-lane road */}
      <line x1="42" y1="348" x2="514" y2="348" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="42" y1="242" x2="514" y2="242" stroke={INK} strokeWidth="3" strokeDasharray="14 14" opacity="0.45" />
      <line x1="42" y1="146" x2="514" y2="146" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* Bold Gold Directional Tripwire */}
      <line x1="278" y1="126" x2="278" y2="368" stroke={GOLD} strokeWidth="6" strokeDasharray="12 8" />
      <text x="278" y="398" textAnchor="middle" fill={GOLD} fontFamily={HAND_FONT} fontSize="25">
        Vạch đếm 2 chiều (IN / OUT)
      </text>

      {/* Lower lane Car moving right */}
      <motion.g
        animate={play ? { x: [-110, 190] } : { x: 40 }}
        transition={{ duration: 3.0, repeat: Infinity, ease: 'linear' }}
      >
        <rect x="150" y="274" width="114" height="58" rx="4" fill="none" stroke={GOLD} strokeWidth="3" />
        <path
          d="M 160 322 H 254 V 296 L 236 278 H 182 L 166 296 H 160 Z"
          fill={CARD_BG}
          stroke={INK}
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
        <circle cx="184" cy="326" r="12" fill={CARD_BG} stroke={INK} strokeWidth="3.8" />
        <circle cx="234" cy="326" r="12" fill={CARD_BG} stroke={INK} strokeWidth="3.8" />
      </motion.g>

      {/* Upper lane Truck/Bus moving left */}
      <motion.g
        animate={play ? { x: [190, -110] } : { x: 48 }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
      >
        <rect x="172" y="162" width="132" height="64" rx="4" fill="none" stroke={INK} strokeWidth="2.8" strokeDasharray="6 4" />
        <rect x="180" y="170" width="116" height="46" rx="7" fill={CARD_BG} stroke={INK} strokeWidth="3.8" />
        <circle cx="206" cy="220" r="11" fill={CARD_BG} stroke={INK} strokeWidth="3.8" />
        <circle cx="270" cy="220" r="11" fill={CARD_BG} stroke={INK} strokeWidth="3.8" />
      </motion.g>

      {/* +1 Counter Flash */}
      <motion.g
        animate={play ? { y: [12, -22], opacity: [0, 1, 1, 0] } : { y: -12, opacity: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
      >
        <circle cx="278" cy="98" r="26" fill={GOLD} stroke={INK} strokeWidth="3.5" />
        <text x="278" y="106" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="19" fontWeight="700">
          +1
        </text>
      </motion.g>

      {/* Beat 3: Dashboard Progress + 5-Class Tally Board */}
      <g transform="translate(526, 76)">
        <rect x="0" y="0" width="234" height="108" rx="10" fill={CARD_BG} stroke={INK} strokeWidth="4" />
        <text x="117" y="28" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="13.5" fontWeight="700">
          IN ↑ 14 · OUT ↓ 09
        </text>
        <text x="117" y="52" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="20">
          Motor · Car · Van · Bus · Truck
        </text>
        {/* Progress bar track */}
        <rect x="18" y="68" width="198" height="18" rx="9" fill="rgba(255,255,255,0.18)" />
        <motion.rect
          x="18"
          y="68"
          height="18"
          rx="9"
          fill={GOLD}
          animate={play ? { width: [24, 198, 198] } : { width: 198 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.72, 1], ease: 'easeInOut' }}
        />
      </g>

      {/* Beat 4: Analyst Stickman cheers when video export completes */}
      <MorphStickman
        x={668}
        y={334}
        facing={-1}
        beforeMood="neutral"
        beforeArms="point"
        afterMood="happy"
        afterArms="cheer"
        label="Video Stats"
        play={play}
        duration={D}
        switchAt={0.68}
      />
    </svg>
  );
}

/**
 * 05 // TCSA — Vietnamese Toxic-Comment Classification
 * Beat 1: Vietnamese comments enter stream ("Bài hay quá!" & "Đồ rác rưởi!!")
 * Beat 2: VN Preprocess + TF-IDF + Naive Bayes gate classifies + NB vs MLP chart
 * Beat 3: Clean comment passes safely right; Toxic comment zapped in gold & dropped into bin
 * Beat 4: Moderator switches from inspecting -> cheering "Đã lọc sạch ViHSD!"
 */
export function TcsaStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.0;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa TCSA: phân loại bình luận độc hại tiếng Việt bằng TF-IDF và Naive Bayes trên tập ViHSD, so sánh kết quả với MLP."
    >
      {/* Left Commenter */}
      <StickmanActor x={92} y={332} facing={1} mood="neutral" arms="point" label="Bình luận VN" />

      {/* Stream Conveyor */}
      <line x1="164" y1="266" x2="622" y2="266" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />

      {/* Top NB vs MLP Comparison Mini-Chart */}
      <g transform="translate(274, 46)">
        <rect x="0" y="0" width="260" height="72" rx="8" fill={CARD_BG} stroke={INK} strokeWidth="3.2" />
        <text x="16" y="28" fill={GOLD} fontFamily={MONO_FONT} fontSize="12" fontWeight="700">
          NB (My Module)
        </text>
        <rect x="132" y="16" width="108" height="14" rx="3" fill={GOLD} />
        <text x="16" y="54" fill={INK} fontFamily={MONO_FONT} fontSize="12">
          MLP (Team)
        </text>
        <rect x="132" y="42" width="114" height="14" rx="3" fill={INK} opacity="0.7" />
      </g>

      {/* Center Classifier Gate */}
      <rect x="336" y="142" width="138" height="140" rx="10" fill={CARD_BG} stroke={INK} strokeWidth="4.5" />
      <text x="405" y="172" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="13.5" fontWeight="700">
        TF-IDF + NB
      </text>

      {/* Clean Comment gliding through */}
      <motion.g
        animate={play ? { x: [-125, 170], opacity: [0, 1, 1, 0] } : { x: 142, opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="338" y="200" width="128" height="44" rx="16" fill={CARD_BG} stroke={INK} strokeWidth="3.8" />
        <text x="402" y="229" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="22">
          Bài hay quá ✓
        </text>
      </motion.g>

      {/* Toxic Comment caught & dropped into Quarantine Bin */}
      <motion.g
        animate={
          play
            ? { y: [0, 0, 114, 114], opacity: [0, 1, 1, 0] }
            : { y: 92, opacity: 1 }
        }
        transition={{ duration: D, repeat: Infinity, times: [0, 0.34, 0.68, 1] }}
      >
        <rect x="344" y="198" width="122" height="46" rx="14" fill={GOLD} stroke={INK} strokeWidth="3.5" />
        <text x="405" y="228" textAnchor="middle" fill="#0D0D0D" fontFamily={HAND_FONT} fontSize="22" fontWeight="700">
          TOXIC ⚠
        </text>
      </motion.g>

      {/* Quarantine Bin */}
      <path d="M 366 322 L 376 384 H 434 L 444 322" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="405" y="412" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="24">
        Đã chặn (ViHSD)
      </text>

      {/* Right Moderator reacts */}
      <MorphStickman
        x={694}
        y={332}
        facing={-1}
        beforeMood="neutral"
        beforeArms="rest"
        afterMood="happy"
        afterArms="cheer"
        label="Kiểm duyệt"
        play={play}
        duration={D}
        switchAt={0.65}
      />

      <SpeechBubble
        x={568}
        y={92}
        width={194}
        text="Lọc sạch bình luận!"
        tailX={688}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.66}
      />
    </svg>
  );
}

/**
 * 06 // AURA RETINAL SCREENING
 * Beat 1: Upload retinal fundus image from React web app
 * Beat 2: Request travels React -> FastAPI analysis service & scans retinal vessels with gold reticle
 * Beat 3: Structured report persists in PostgreSQL & displays on Dashboard
 * Beat 4: Doctor reviews & approves ("Hỗ trợ sàng lọc · Prototype ✓")
 */
export function AuraRetinalStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.2;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa AURA Retinal Screening: tải ảnh võng mạc từ ứng dụng web qua FastAPI phân tích mạch máu và trả báo cáo sàng lọc về dashboard."
    >
      {/* Left Technician uploading retinal image */}
      <StickmanActor x={98} y={332} facing={1} mood="neutral" arms="point" label="React Web" />

      {/* Packet traveling React -> FastAPI */}
      <line x1="158" y1="216" x2="250" y2="216" stroke={INK} strokeWidth="3.5" strokeDasharray="8 8" />
      <motion.circle
        cx="166"
        cy="216"
        r="9"
        fill={GOLD}
        stroke={INK}
        strokeWidth="2.8"
        animate={play ? { cx: [164, 244] } : { cx: 204 }}
        transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
      />
      <text x="204" y="194" textAnchor="middle" fill={INK} fontFamily={MONO_FONT} fontSize="12" fontWeight="700">
        API →
      </text>

      {/* Center Retinal Fundus Scan Monitor (FastAPI Service) */}
      <rect x="256" y="88" width="276" height="238" rx="14" fill={CARD_BG} stroke={INK} strokeWidth="4.8" />
      <circle cx="394" cy="206" r="82" fill="rgba(255,255,255,0.08)" stroke={INK} strokeWidth="4" />

      {/* Retinal vessels */}
      <path
        d="M 394 206 Q 360 176 326 164 M 394 206 Q 354 222 324 244 M 394 206 Q 428 176 462 166 M 394 206 Q 430 232 458 250"
        fill="none"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Sweeping Gold Screening Reticle */}
      <motion.g
        animate={play ? { x: [-36, 36, 16, -36], y: [-18, 16, -24, -18] } : { x: 16, y: -18 }}
        transition={{ duration: D, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="394" cy="206" r="24" fill="rgba(255,200,0,0.24)" stroke={GOLD} strokeWidth="4" />
        <path d="M 394 172 V 184 M 394 228 V 240 M 360 206 H 372 M 416 206 H 428" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
      </motion.g>

      <text x="394" y="362" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="14" fontWeight="700">
        FastAPI + PostgreSQL
      </text>
      <text x="394" y="390" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="22" opacity="0.9">
        Academic Prototype · Support Only
      </text>

      {/* Response packet to Doctor Dashboard */}
      <line x1="538" y1="216" x2="620" y2="216" stroke={INK} strokeWidth="3.5" strokeDasharray="8 8" />
      <motion.circle
        cx="546"
        cy="216"
        r="9"
        fill={GOLD}
        stroke={INK}
        strokeWidth="2.8"
        animate={play ? { cx: [544, 616] } : { cx: 584 }}
        transition={{ duration: 2.0, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Right Doctor Stickman reacts with approval */}
      <MorphStickman
        x={692}
        y={332}
        facing={-1}
        beforeMood="neutral"
        beforeArms="crossed"
        afterMood="happy"
        afterArms="point"
        label="Bác sĩ / UI"
        play={play}
        duration={D}
        switchAt={0.62}
      />

      <SpeechBubble
        x={556}
        y={88}
        width={210}
        text="Báo cáo sàng lọc ✓"
        tailX={686}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.62}
      />
    </svg>
  );
}
