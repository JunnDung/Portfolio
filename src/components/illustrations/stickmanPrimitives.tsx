import { motion } from 'framer-motion';

export const HAND_FONT = '"Patrick Hand", "Be Vietnam Pro", cursive';
export const MONO_FONT = '"JetBrains Mono", monospace';
export const GOLD = '#FFC800';
export const INK = '#FFFFFF';
export const CARD_BG = '#D83320';

export type StickmanMood = 'neutral' | 'happy' | 'confused' | 'alert' | 'tired';
export type StickmanArms = 'rest' | 'cheer' | 'point' | 'crossed';

interface StickmanActorProps {
  x: number;
  y: number;
  facing?: 1 | -1;
  mood?: StickmanMood;
  arms?: StickmanArms;
  label?: string;
  tie?: boolean;
}

/**
 * Crisp KP3-style hand-drawn Stickman figure rendered in white monoline ink on Signal Red.
 */
export function StickmanActor({
  x,
  y,
  facing = 1,
  mood = 'neutral',
  arms = 'rest',
  label,
  tie = true,
}: StickmanActorProps) {
  const eyeOffset = facing * 6;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Head */}
      <circle cx="0" cy="-112" r="24" fill={CARD_BG} stroke={INK} strokeWidth="4.6" />

      {/* Eyes */}
      {mood === 'happy' ? (
        <>
          <path
            d={`M ${eyeOffset - 10} -114 Q ${eyeOffset - 6} -122 ${eyeOffset - 2} -114`}
            fill="none"
            stroke={INK}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d={`M ${eyeOffset + 2} -114 Q ${eyeOffset + 6} -122 ${eyeOffset + 10} -114`}
            fill="none"
            stroke={INK}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      ) : mood === 'tired' ? (
        <>
          <line x1={eyeOffset - 10} y1="-114" x2={eyeOffset - 2} y2="-114" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <line x1={eyeOffset + 2} y1="-114" x2={eyeOffset + 10} y2="-114" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={eyeOffset - 6} cy="-115" r="3.2" fill={INK} />
          <circle cx={eyeOffset + 6} cy="-115" r="3.2" fill={INK} />
        </>
      )}

      {/* Expressive eyebrows */}
      {mood === 'confused' && (
        <path
          d={`M ${eyeOffset - 11} -125 L ${eyeOffset - 2} -122 M ${eyeOffset + 2} -126 L ${eyeOffset + 11} -122`}
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      {mood === 'alert' && (
        <path
          d={`M ${eyeOffset - 11} -125 L ${eyeOffset - 3} -127 M ${eyeOffset + 3} -127 L ${eyeOffset + 11} -125`}
          stroke={INK}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      {/* Mouth */}
      {mood === 'happy' && (
        <path d={`M ${eyeOffset - 10} -104 Q ${eyeOffset} -91 ${eyeOffset + 10} -104 Z`} fill={INK} />
      )}
      {mood === 'neutral' && (
        <path
          d={`M ${eyeOffset - 7} -102 Q ${eyeOffset} -96 ${eyeOffset + 7} -102`}
          fill="none"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      {mood === 'confused' && (
        <path
          d={`M ${eyeOffset - 6} -100 L ${eyeOffset + 6} -100`}
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      {mood === 'tired' && (
        <path
          d={`M ${eyeOffset - 7} -98 Q ${eyeOffset} -104 ${eyeOffset + 7} -98`}
          fill="none"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      {mood === 'alert' && (
        <circle cx={eyeOffset} cy="-100" r="5.5" fill="none" stroke={INK} strokeWidth="3" />
      )}

      {/* Torso + Legs */}
      <path
        d="M 0 -88 V -30 L -18 24 M 0 -30 L 18 24"
        fill="none"
        stroke={INK}
        strokeWidth="4.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Signature gold necktie accent */}
      {tie && <path d="M 0 -84 L -4 -75 L 0 -58 L 4 -75 Z" fill={GOLD} />}

      {/* Arms */}
      {arms === 'rest' && (
        <path
          d="M 0 -74 L -18 -46 L -20 -24 M 0 -74 L 18 -46 L 20 -24"
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {arms === 'cheer' && (
        <path
          d="M 0 -74 L -24 -102 L -30 -132 M 0 -74 L 24 -102 L 30 -132"
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {arms === 'point' && (
        <path
          d={`M 0 -74 L ${-facing * 18} -46 L ${-facing * 20} -24 M 0 -74 L ${facing * 28} -84 L ${facing * 44} -96`}
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {arms === 'crossed' && (
        <path
          d="M 0 -74 L -22 -54 L 18 -54 M 0 -74 L 22 -54 L -18 -54"
          fill="none"
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Handwritten caption below feet */}
      {label && (
        <text x="0" y="56" textAnchor="middle" fill={INK} fontFamily={HAND_FONT} fontSize="25">
          {label}
        </text>
      )}
    </g>
  );
}

interface MorphStickmanProps {
  x: number;
  y: number;
  facing?: 1 | -1;
  beforeMood: StickmanMood;
  beforeArms: StickmanArms;
  afterMood: StickmanMood;
  afterArms: StickmanArms;
  label?: string;
  play: boolean;
  duration: number;
  switchAt: number; // 0..1 fraction where character reacts!
  tie?: boolean;
}

/**
 * Expressive Stickman that visibly switches emotion & gesture mid-story
 * (e.g. skeptical/crossed arms -> delighted/cheering arms, just like KP3's Offer animation!).
 */
export function MorphStickman({
  x,
  y,
  facing = 1,
  beforeMood,
  beforeArms,
  afterMood,
  afterArms,
  label,
  play,
  duration,
  switchAt,
  tie = true,
}: MorphStickmanProps) {
  const s = Math.max(0.15, Math.min(0.85, switchAt));
  const e = Math.min(0.95, s + 0.05);

  return (
    <g>
      {/* Before reaction state */}
      <motion.g
        initial={{ opacity: play ? 1 : 0 }}
        animate={
          play
            ? { opacity: [1, 1, 0, 0, 1] }
            : { opacity: 0 }
        }
        transition={{ duration, repeat: Infinity, times: [0, s, e, 0.94, 1] }}
      >
        <StickmanActor
          x={x}
          y={y}
          facing={facing}
          mood={beforeMood}
          arms={beforeArms}
          label={label}
          tie={tie}
        />
      </motion.g>

      {/* After reaction state (gentle celebratory bounce) */}
      <motion.g
        initial={{ opacity: play ? 0 : 1, y: 0 }}
        animate={
          play
            ? { opacity: [0, 0, 1, 1, 0], y: [0, 0, -7, 0, 0] }
            : { opacity: 1, y: 0 }
        }
        transition={{ duration, repeat: Infinity, times: [0, s, e, 0.94, 1] }}
      >
        <StickmanActor
          x={x}
          y={y}
          facing={facing}
          mood={afterMood}
          arms={afterArms}
          label={label}
          tie={tie}
        />
      </motion.g>
    </g>
  );
}

interface SpeechBubbleProps {
  x: number;
  y: number;
  width: number;
  text: string;
  tailX: number;
  gold?: boolean;
  play: boolean;
  duration: number;
  appearAt: number;
  hideAt?: number;
}

/**
 * Animated hand-drawn speech bubble popping in smoothly at a chosen story beat.
 */
export function SpeechBubble({
  x,
  y,
  width,
  text,
  tailX,
  gold = false,
  play,
  duration,
  appearAt,
  hideAt = 0.94,
}: SpeechBubbleProps) {
  const a1 = Math.max(0.02, appearAt);
  const a2 = Math.min(hideAt - 0.04, a1 + 0.06);
  const bg = gold ? GOLD : CARD_BG;
  const fg = gold ? '#0D0D0D' : INK;

  return (
    <motion.g
      initial={{ opacity: play ? 0 : 1, scale: play ? 0.9 : 1 }}
      animate={
        play
          ? { opacity: [0, 0, 1, 1, 0], scale: [0.9, 0.9, 1, 1, 0.95] }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration, repeat: Infinity, times: [0, a1, a2, hideAt, 1] }}
      style={{ transformOrigin: `${x + width / 2}px ${y + 26}px` }}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height="52"
        rx="22"
        fill={bg}
        stroke={INK}
        strokeWidth="3.8"
      />
      <path
        d={`M ${tailX - 11} ${y + 50} L ${tailX} ${y + 82} L ${tailX + 12} ${y + 50}`}
        fill={bg}
        stroke={INK}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <text
        x={x + width / 2}
        y={y + 34}
        textAnchor="middle"
        fill={fg}
        fontFamily={HAND_FONT}
        fontSize="24"
        fontWeight={gold ? '700' : '400'}
      >
        {text}
      </text>
    </motion.g>
  );
}
