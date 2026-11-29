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
 * 07 // VIETNAMESE TRAFFIC SIGN RECOGNITION
 * Beat 1: Roadside Vietnamese traffic sign (No Left Turn / Warning)
 * Beat 2: Single-class YOLO11n gold bbox crops sign cleanly
 * Beat 3: HOG edge gradients + HSV color bars feed into SVM classifier hyperplane
 * Beat 4: Stickman cheers with classified Vietnamese sign label "Cấm rẽ trái · SVM ✓"
 */
export function TrafficSignsStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.2;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa nhận diện biển báo giao thông Việt Nam: YOLO phát hiện biển báo, trích xuất đặc trưng HOG/HSV và phân loại bằng SVM."
    >
      {/* Ground line */}
      <line x1="40" y1="356" x2="760" y2="356" stroke={INK} strokeWidth="4" strokeLinecap="round" />

      {/* Beat 1: Roadside Vietnamese Traffic Sign Pole */}
      <line x1="138" y1="226" x2="138" y2="356" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="138" cy="176" r="50" fill={CARD_BG} stroke={INK} strokeWidth="6" />
      {/* Prohibited turn arrow + slash */}
      <path d="M 148 202 V 166 H 118 M 128 156 L 116 166 L 128 176" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="104" y1="142" x2="172" y2="210" stroke={GOLD} strokeWidth="5.5" strokeLinecap="round" />

      {/* Beat 2: Single-Class YOLO11n Gold Detection Box */}
      <motion.g
        animate={play ? { opacity: [0.15, 1, 1, 0.15], scale: [1.1, 1, 1, 1.05] } : { opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.2, 0.88, 1] }}
        style={{ transformOrigin: '138px 176px' }}
      >
        <rect x="76" y="114" width="124" height="124" rx="4" fill="none" stroke={GOLD} strokeWidth="4" strokeDasharray="10 6" />
        <rect x="76" y="84" width="114" height="28" fill={GOLD} />
        <text x="133" y="103" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="13" fontWeight="700">
          YOLO SIGN
        </text>
      </motion.g>

      {/* Arrow to HOG + HSV Feature Extraction */}
      <line x1="210" y1="176" x2="262" y2="176" stroke={INK} strokeWidth="3.5" strokeDasharray="7 7" />

      {/* Beat 3a: HOG & HSV Feature Extractors */}
      <g transform="translate(268, 92)">
        {/* HOG Box */}
        <motion.g
          animate={play ? { opacity: [0.3, 0.3, 1, 1, 0.3] } : { opacity: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.28, 0.38, 0.9, 1] }}
        >
          <rect x="0" y="0" width="124" height="74" rx="8" fill={CARD_BG} stroke={GOLD} strokeWidth="3.8" />
          <text x="62" y="24" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="12.5" fontWeight="700">
            HOG EDGES
          </text>
          <path d="M 24 52 L 42 38 M 54 54 L 62 36 M 78 52 L 96 42" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        </motion.g>

        {/* HSV Box */}
        <motion.g
          animate={play ? { opacity: [0.3, 0.3, 1, 1, 0.3] } : { opacity: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.36, 0.46, 0.9, 1] }}
        >
          <rect x="0" y="92" width="124" height="74" rx="8" fill={CARD_BG} stroke={INK} strokeWidth="3.8" />
          <text x="62" y="116" textAnchor="middle" fill={INK} fontFamily={MONO_FONT} fontSize="12.5" fontWeight="700">
            HSV COLOR
          </text>
          <rect x="24" y="132" width="16" height="22" fill={GOLD} />
          <rect x="52" y="124" width="16" height="30" fill={INK} />
          <rect x="80" y="138" width="16" height="16" fill={GOLD} opacity="0.7" />
        </motion.g>
      </g>

      {/* Beat 3b: SVM Classifier Hyperplane */}
      <line x1="398" y1="176" x2="438" y2="176" stroke={INK} strokeWidth="3.5" strokeDasharray="7 7" />
      <motion.g
        transform="translate(442, 114)"
        animate={play ? { opacity: [0.3, 0.3, 1, 1, 0.3] } : { opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.5, 0.6, 0.92, 1] }}
      >
        <rect x="0" y="0" width="132" height="128" rx="10" fill={CARD_BG} stroke={INK} strokeWidth="4.2" />
        <line x1="20" y1="104" x2="112" y2="28" stroke={GOLD} strokeWidth="4" />
        <circle cx="38" cy="46" r="7" fill={GOLD} />
        <circle cx="54" cy="36" r="7" fill={GOLD} />
        <circle cx="90" cy="86" r="7" fill={INK} />
        <circle cx="76" cy="98" r="7" fill={INK} />
        <text x="66" y="158" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="14" fontWeight="700">
          SVM CLASSIFIER
        </text>
      </motion.g>

      {/* Beat 4: Right stickman celebrates classified sign */}
      <MorphStickman
        x={688}
        y={332}
        facing={-1}
        beforeMood="neutral"
        beforeArms="rest"
        afterMood="happy"
        afterArms="cheer"
        label="Kết quả CV"
        play={play}
        duration={D}
        switchAt={0.65}
      />

      <SpeechBubble
        x={556}
        y={84}
        width={212}
        text="Cấm rẽ trái · SVM ✓"
        tailX={682}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.66}
      />
    </svg>
  );
}

/**
 * 08 // CARRENTAL
 * Beat 1: Customer logs in & selects car card + rental dates (12/05 -> 15/05)
 * Beat 2: PHP + MySQL booking request routes to Admin Dashboard
 * Beat 3: Admin approves & tosses golden Car Key across
 * Beat 4: Customer switches to delighted cheer "Nhận xe thôi!"
 */
export function CarRentalStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.4;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa CarRental: khách hàng đăng nhập, chọn xe và ngày thuê qua hệ thống PHP MySQL, quản trị viên duyệt đơn và bàn giao chìa khóa xe."
    >
      {/* Beat 1 -> Beat 4: Customer Stickman */}
      <MorphStickman
        x={106}
        y={332}
        facing={1}
        beforeMood="neutral"
        beforeArms="point"
        afterMood="happy"
        afterArms="cheer"
        label="Khách thuê"
        play={play}
        duration={D}
        switchAt={0.68}
      />

      <SpeechBubble
        x={28}
        y={84}
        width={194}
        text="Đặt SUV 3 ngày!"
        tailX={106}
        gold={false}
        play={play}
        duration={D}
        appearAt={0.04}
        hideAt={0.62}
      />

      <SpeechBubble
        x={28}
        y={84}
        width={198}
        text="★ Nhận xe thôi!"
        tailX={106}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.68}
      />

      {/* Center: Booking Card + PHP/MySQL Approval Flow */}
      <g transform="translate(248, 102)">
        <rect x="0" y="0" width="286" height="214" rx="12" fill={CARD_BG} stroke={INK} strokeWidth="4.4" />
        <text x="143" y="34" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="14" fontWeight="700">
          PHP · MYSQL BOOKING
        </text>

        {/* Sketched Car inside card */}
        <path
          d="M 54 134 H 232 V 100 L 200 72 H 98 L 70 100 H 54 Z"
          fill={CARD_BG}
          stroke={INK}
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <circle cx="94" cy="138" r="16" fill={CARD_BG} stroke={INK} strokeWidth="4.2" />
        <circle cx="192" cy="138" r="16" fill={CARD_BG} stroke={INK} strokeWidth="4.2" />

        {/* Date range pill */}
        <rect x="34" y="166" width="218" height="32" rx="6" fill="rgba(255,255,255,0.12)" stroke={INK} strokeWidth="2.4" />
        <text x="143" y="187" textAnchor="middle" fill={INK} fontFamily={MONO_FONT} fontSize="13">
          12/05 → 15/05 · AUTH ✓
        </text>

        {/* Approved Stamp popping in Beat 3 */}
        <motion.g
          animate={play ? { scale: [1.5, 1.5, 1, 1, 1.3], opacity: [0, 0, 1, 1, 0] } : { opacity: 1, scale: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.46, 0.54, 0.9, 1] }}
          style={{ transformOrigin: '220px 64px' }}
        >
          <rect x="164" y="44" width="114" height="38" rx="6" fill={GOLD} stroke={INK} strokeWidth="3" transform="rotate(-10 220 64)" />
          <text x="220" y="69" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="13.5" fontWeight="700" transform="rotate(-10 220 64)">
            APPROVED ✓
          </text>
        </motion.g>
      </g>

      {/* Golden Car Key flying from Admin -> Customer */}
      <motion.g
        animate={play ? { x: [410, 410, 0, 0], y: [0, 0, -28, 0], opacity: [0, 0, 1, 0] } : { x: 200, opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.52, 0.72, 0.95], ease: 'easeInOut' }}
      >
        <circle cx="182" cy="252" r="14" fill={GOLD} stroke={INK} strokeWidth="3.2" />
        <path d="M 196 252 H 236 M 220 252 V 264 M 230 252 V 262" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      </motion.g>

      {/* Right Admin Stickman */}
      <StickmanActor x={688} y={332} facing={-1} mood="happy" arms="point" label="Admin" />
      <SpeechBubble
        x={566}
        y={84}
        width={194}
        text="Đã duyệt đơn ✓"
        tailX={684}
        gold={false}
        play={play}
        duration={D}
        appearAt={0.44}
      />
    </svg>
  );
}

/**
 * 09 // HYDROMATE
 * Beat 1: Thirsty/tired stickman beside Android Compose phone (250 / 2000 ml)
 * Beat 2: Taps +250ml -> animated hydration wave rises smoothly inside phone & logs Room DB
 * Beat 3: Reaches 100% Daily Goal ★ with sparkling water droplets
 * Beat 4: Stickman transforms from tired -> refreshed cheer "Đủ 2L hôm nay ✓"
 */
export function HydroMateStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.2;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa HydroMate: ứng dụng Android Kotlin Jetpack Compose theo dõi lượng nước uống hàng ngày với Room Database, tăng từ 250ml lên đủ mục tiêu 2 lít."
    >
      {/* Left Stickman: Tired -> Refreshed Cheering */}
      <MorphStickman
        x={152}
        y={332}
        facing={1}
        beforeMood="tired"
        beforeArms="rest"
        afterMood="happy"
        afterArms="cheer"
        label="Người dùng"
        play={play}
        duration={D}
        switchAt={0.64}
      />

      <SpeechBubble
        x={64}
        y={84}
        width={186}
        text="Khát quá..."
        tailX={152}
        gold={false}
        play={play}
        duration={D}
        appearAt={0.04}
        hideAt={0.58}
      />

      <SpeechBubble
        x={54}
        y={84}
        width={214}
        text="★ Đủ 2000ml rồi!"
        tailX={152}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.64}
      />

      {/* Center: Android Phone (Jetpack Compose + Water Gauge) */}
      <g transform="translate(328, 60)">
        <rect x="0" y="0" width="184" height="320" rx="26" fill={CARD_BG} stroke={INK} strokeWidth="5" />
        {/* Phone speaker notch */}
        <line x1="68" y1="20" x2="116" y2="20" stroke={INK} strokeWidth="4" strokeLinecap="round" />

        {/* Inner screen hydration tank */}
        <rect x="22" y="46" width="140" height="190" rx="14" fill="rgba(255,255,255,0.08)" stroke={INK} strokeWidth="3.5" />

        {/* Rising Gold Hydration Fill */}
        <motion.rect
          x="26"
          width="132"
          rx="10"
          fill={GOLD}
          animate={
            play
              ? { y: [192, 148, 102, 54, 54], height: [40, 84, 130, 178, 178] }
              : { y: 54, height: 178 }
          }
          transition={{ duration: D, repeat: Infinity, times: [0, 0.25, 0.45, 0.66, 1], ease: 'easeInOut' }}
        />

        {/* Water droplet icon inside gauge */}
        <path
          d="M 92 92 C 92 92 66 128 66 146 A 26 26 0 0 0 118 146 C 118 128 92 92 92 92 Z"
          fill={CARD_BG}
          stroke={INK}
          strokeWidth="4"
        />
        <text x="92" y="216" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="15" fontWeight="700">
          2000 ML
        </text>

        {/* Compose +250ml Button */}
        <motion.g
          animate={play ? { scale: [1, 0.92, 1, 0.92, 1] } : { scale: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.22, 0.3, 0.46, 0.56] }}
          style={{ transformOrigin: '92px 276px' }}
        >
          <rect x="28" y="254" width="128" height="44" rx="22" fill={INK} />
          <text x="92" y="282" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="15" fontWeight="700">
            + 250 ML
          </text>
        </motion.g>
      </g>

      {/* Right Tech Stack & Room DB Habit Card */}
      <g transform="translate(558, 138)">
        <rect x="0" y="0" width="194" height="156" rx="12" fill={CARD_BG} stroke={INK} strokeWidth="4" />
        <text x="97" y="34" textAnchor="middle" fill={GOLD} fontFamily={MONO_FONT} fontSize="13.5" fontWeight="700">
          KOTLIN · COMPOSE
        </text>
        <line x1="22" y1="52" x2="172" y2="52" stroke={INK} strokeWidth="2" opacity="0.4" />

        {/* Room DB Cylinder + Streak */}
        <text x="97" y="86" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="24">
          Lưu Room DB ✓
        </text>
        <motion.g
          animate={play ? { opacity: [0.25, 0.25, 1, 1, 0.25] } : { opacity: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.6, 0.68, 0.94, 1] }}
        >
          <rect x="22" y="104" width="150" height="34" rx="8" fill={GOLD} />
          <text x="97" y="126" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="13" fontWeight="700">
            100% DAILY GOAL ★
          </text>
        </motion.g>
      </g>
    </svg>
  );
}

/**
 * 10 // POD BOOKING — Pod Room Booking System (Django + PostgreSQL + VNPay + Google Calendar)
 * Beat 1: User selects Private Work/Study Pod Room (POD 02) & hourly slot (09:00–11:00)
 * Beat 2: VNPay payment card confirms booking in gold (VNPay ✓)
 * Beat 3: Automatically syncs reservation into Google Calendar with reminder bell
 * Beat 4: User cheers happily "★ Đặt phòng POD + Lịch OK!"
 */
export function PodBookingStory({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  const play = active && !reduced;
  const D = 6.4;

  return (
    <svg
      viewBox="0 0 800 440"
      className="w-full h-full"
      role="img"
      aria-label="Minh họa hệ thống đặt phòng Pod: chọn phòng Pod theo khung giờ, thanh toán qua VNPay và tự động đồng bộ lịch hẹn Google Calendar."
    >
      {/* Left User Stickman */}
      <MorphStickman
        x={96}
        y={334}
        facing={1}
        beforeMood="neutral"
        beforeArms="point"
        afterMood="happy"
        afterArms="cheer"
        label="Người đặt"
        play={play}
        duration={D}
        switchAt={0.68}
      />

      <SpeechBubble
        x={22}
        y={84}
        width={198}
        text="Đặt Pod 09:00–11:00!"
        tailX={96}
        gold={false}
        play={play}
        duration={D}
        appearAt={0.04}
        hideAt={0.62}
      />

      <SpeechBubble
        x={20}
        y={84}
        width={212}
        text="★ Đã đặt & lưu lịch!"
        tailX={96}
        gold={true}
        play={play}
        duration={D}
        appearAt={0.68}
      />

      {/* Center: Sketched Private Work/Study POD Cabin Room */}
      <g transform="translate(232, 80)">
        {/* Hourly Slot Selector Pills */}
        <rect x="0" y="0" width="98" height="32" rx="16" fill={GOLD} stroke={INK} strokeWidth="3" />
        <text x="49" y="21" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="12" fontWeight="700">
          09:00–11:00
        </text>
        <rect x="110" y="0" width="98" height="32" rx="16" fill={CARD_BG} stroke={INK} strokeWidth="2.5" opacity="0.6" />
        <text x="159" y="21" textAnchor="middle" fill={INK} fontFamily={MONO_FONT} fontSize="12">
          14:00–16:00
        </text>

        {/* Private Pod Room Booth (Soundproof Cabin with Glass Door, Desk & Laptop) */}
        <motion.g
          transform="translate(0, 52)"
          animate={play ? { scale: [1, 1.03, 1, 1] } : { scale: 1 }}
          transition={{ duration: D, repeat: Infinity, times: [0, 0.2, 0.32, 1] }}
          style={{ transformOrigin: '104px 104px' }}
        >
          {/* Outer soundproof cabin shell */}
          <rect x="0" y="0" width="208" height="198" rx="18" fill={CARD_BG} stroke={INK} strokeWidth="4.8" />
          {/* Inner glass window & door frame */}
          <rect x="18" y="20" width="172" height="158" rx="10" fill="rgba(255,255,255,0.06)" stroke={INK} strokeWidth="3" />

          {/* Hanging warm lamp inside pod */}
          <line x1="104" y1="20" x2="104" y2="48" stroke={INK} strokeWidth="3" />
          <path d="M 88 54 Q 104 42 120 54 Z" fill={GOLD} stroke={INK} strokeWidth="2.5" />

          {/* Desk + Laptop + Chair inside pod */}
          <line x1="38" y1="134" x2="170" y2="134" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
          <line x1="56" y1="134" x2="56" y2="174" stroke={INK} strokeWidth="3.8" />
          <line x1="152" y1="134" x2="152" y2="174" stroke={INK} strokeWidth="3.8" />
          {/* Sketched open laptop on desk */}
          <path d="M 76 132 L 88 106 H 126 L 136 132 Z" fill={GOLD} stroke={INK} strokeWidth="3" strokeLinejoin="round" />

          {/* Status badge on Pod door */}
          <rect x="26" y="28" width="76" height="24" rx="4" fill={GOLD} />
          <text x="64" y="44" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="11.5" fontWeight="700">
            POD 02 ★
          </text>
        </motion.g>

        <text x="104" y="286" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="25">
          Phòng Pod làm việc / học tập
        </text>
      </g>

      {/* Connector arrows to VNPay & Google Calendar */}
      <path d="M 448 164 H 516 M 448 278 H 516" stroke={INK} strokeWidth="3.5" strokeDasharray="7 7" />

      {/* Beat 2: VNPay Payment Card */}
      <motion.g
        transform="translate(524, 96)"
        animate={play ? { opacity: [0.3, 0.3, 1, 1, 0.3], scale: [0.94, 0.94, 1.03, 1, 0.94] } : { opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.28, 0.38, 0.9, 1] }}
        style={{ transformOrigin: '116px 56px' }}
      >
        <rect x="0" y="0" width="232" height="106" rx="12" fill={GOLD} stroke={INK} strokeWidth="4" />
        {/* Mini QR icon */}
        <rect x="18" y="22" width="56" height="56" rx="6" fill="#0D0D0D" />
        <rect x="25" y="29" width="16" height="16" fill={GOLD} />
        <rect x="51" y="29" width="16" height="16" fill={GOLD} />
        <rect x="25" y="55" width="16" height="16" fill={GOLD} />
        <rect x="51" y="55" width="10" height="10" fill={INK} />

        <text x="90" y="46" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="16" fontWeight="700">
          VNPAY ✓
        </text>
        <text x="90" y="72" fill="#0D0D0D" fontFamily={HAND_FONT} fontSize="22" fontWeight="700">
          Đã thanh toán
        </text>
      </motion.g>

      {/* Beat 3: Google Calendar Sync Card */}
      <motion.g
        transform="translate(524, 224)"
        animate={play ? { opacity: [0.3, 0.3, 1, 1, 0.3], y: [10, 10, 0, 0, 10] } : { opacity: 1 }}
        transition={{ duration: D, repeat: Infinity, times: [0, 0.5, 0.6, 0.92, 1] }}
      >
        <rect x="0" y="0" width="232" height="122" rx="12" fill={CARD_BG} stroke={INK} strokeWidth="4.2" />
        {/* Calendar top binder bar */}
        <rect x="0" y="0" width="232" height="34" rx="10" fill={INK} />
        <text x="116" y="22" textAnchor="middle" fill="#0D0D0D" fontFamily={MONO_FONT} fontSize="13" fontWeight="700">
          GOOGLE CALENDAR
        </text>

        <text x="20" y="68" fill={GOLD} fontFamily={MONO_FONT} fontSize="14" fontWeight="700">
          POD 02 · 09:00
        </text>
        <text x="20" y="98" fill={INK} fontFamily={HAND_FONT} fontSize="23">
          Đồng bộ &amp; nhắc lịch ✓
        </text>
      </motion.g>
    </svg>
  );
}
