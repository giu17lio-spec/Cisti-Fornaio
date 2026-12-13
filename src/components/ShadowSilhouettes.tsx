import type { CharacterId, StageLightingMood } from '../types/theater';

interface SilhouetteProps {
  id: CharacterId;
  className?: string;
  lensGlowColor?: string;
}

export function CharacterSilhouette({
  id,
  className = 'w-full h-full',
  lensGlowColor = '#F59E0B',
}: SilhouetteProps) {
  switch (id) {
    case 'cisti':
      return (
        <svg
          viewBox="0 0 220 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          {/* Baker soft cap & head */}
          <path
            d="M84 44C82 31 94 21 108 22C122 23 130 33 128 45C132 51 131 61 124 67C122 72 118 76 112 78L114 87L95 87L95 75C88 70 84 58 84 44Z"
            fill="currentColor"
          />
          <path d="M127 52L134 57L127 61Z" fill="currentColor" />
          {/* Rigid torso with baker apron */}
          <path
            d="M78 90C86 85 118 85 126 92L134 155L140 228L70 228L76 150L78 90Z"
            fill="currentColor"
          />
          <path
            d="M72 228L74 248H95L97 228H114L116 248H137L139 228Z"
            fill="currentColor"
          />
          {/* Rigid outstretched arm with wine chalice */}
          <path
            d="M122 96L156 114L172 104L178 112L156 127L118 110Z"
            fill="currentColor"
          />
          <path
            d="M170 74H190L187 90C185 95 182 97 180 97V109H186V113H174V109H180V97C178 97 175 95 173 90L170 74Z"
            fill="currentColor"
          />
          {/* Wooden control rod */}
          <line
            x1="104"
            y1="230"
            x2="104"
            y2="258"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="3"
          />
        </svg>
      );

    case 'geri':
      return (
        <svg
          viewBox="0 0 220 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="105" cy="36" rx="28" ry="12" fill="currentColor" />
          <path
            d="M84 40C84 56 89 72 96 76L95 86H116L115 74C123 70 126 57 125 42Z"
            fill="currentColor"
          />
          <path d="M80 39L64 88L78 92L88 46Z" fill="currentColor" />
          <path d="M124 51L132 56L124 60Z" fill="currentColor" />
          <path
            d="M78 88C92 84 120 84 130 92L144 236L64 236L74 148L78 88Z"
            fill="currentColor"
          />
          <path
            d="M124 96L174 93L184 97L174 103L124 109Z"
            fill="currentColor"
          />
          <path d="M72 128L52 246H57L76 130Z" fill="currentColor" />
          <circle cx="74" cy="128" r="5" fill="currentColor" />
          <line
            x1="104"
            y1="236"
            x2="104"
            y2="258"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="3"
          />
        </svg>
      );

    case 'rachele':
      return (
        <svg
          viewBox="0 0 220 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <circle cx="80" cy="46" r="12" fill="currentColor" />
          <path
            d="M85 40C87 28 103 24 116 30C127 35 129 48 127 60C125 70 118 76 110 78L111 88H93L93 75C86 70 84 56 85 40Z"
            fill="currentColor"
          />
          {/* Cut-out round glasses letting stage backlight shine through */}
          <circle cx="122" cy="50" r="9.5" fill="currentColor" />
          <circle cx="122" cy="50" r="6" fill={lensGlowColor} fillOpacity="0.92" />
          <path
            d="M78 90C90 85 114 85 124 92L135 234H67L75 152L78 90Z"
            fill="currentColor"
          />
          <path d="M80 100L50 122L60 132L86 114Z" fill="currentColor" />
          <path
            d="M38 104H64V146H38C34 146 34 139 38 139V111C34 111 34 104 38 104Z"
            fill="currentColor"
          />
          <path d="M120 97L158 112L153 124L116 110Z" fill="currentColor" />
          <path
            d="M152 120L192 42C196 58 188 86 168 108L156 123L146 132L152 120Z"
            fill="currentColor"
          />
          <line
            x1="101"
            y1="234"
            x2="101"
            y2="258"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="3"
          />
        </svg>
      );

    case 'servo':
      return (
        <svg
          viewBox="0 0 220 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M78 72L70 60L83 62L84 48L95 57L105 46L108 60L121 56L116 68C121 75 118 88 108 92L108 100H90L90 91C81 88 78 80 78 72Z"
            fill="currentColor"
          />
          <path
            d="M78 100C90 96 112 97 120 107L125 182L73 182L75 138L78 100Z"
            fill="currentColor"
          />
          <path
            d="M78 182H94L90 242H74L78 182ZM103 182H119L124 242H108L103 182Z"
            fill="currentColor"
          />
          <path d="M114 108L142 126L136 136L110 120Z" fill="currentColor" />
          <path d="M84 114L126 146L121 155L77 124Z" fill="currentColor" />
          {/* Oversized flask carried beside him */}
          <path
            d="M150 96H168V114C185 123 196 146 196 172C196 204 179 224 159 224C139 224 122 204 122 172C122 146 133 123 150 114V96Z"
            fill="currentColor"
          />
          <path
            d="M170 116C180 116 184 128 176 134"
            stroke={lensGlowColor}
            strokeOpacity="0.65"
            strokeWidth="3"
          />
          <line
            x1="98"
            y1="242"
            x2="98"
            y2="258"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="3"
          />
        </svg>
      );

    case 'ambasciatori':
      return (
        <svg
          viewBox="0 0 220 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="78" cy="48" rx="28" ry="7" fill="currentColor" />
          <path d="M62 46C63 32 93 32 94 46Z" fill="currentColor" />
          <path d="M65 54H91L90 79H66L65 54Z" fill="currentColor" />
          <path
            d="M52 84C64 78 92 78 103 86L108 240H46L52 84Z"
            fill="currentColor"
          />
          <ellipse cx="144" cy="44" rx="29" ry="7.5" fill="currentColor" />
          <path d="M128 42C129 28 159 28 160 42Z" fill="currentColor" />
          <path d="M130 50H158L157 78H131L130 50Z" fill="currentColor" />
          <path d="M158 60L165 65L158 69Z" fill="currentColor" />
          <path
            d="M115 82C128 76 158 77 170 86L178 240H108L115 82Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'pampinea':
      return (
        <svg
          viewBox="0 0 220 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M88 38L94 26L102 35L110 24L118 35L126 27L131 38Z"
            fill="currentColor"
          />
          <path
            d="M84 40C98 34 126 38 130 56C132 69 124 78 116 83L118 94L138 112L150 238H60L66 132C66 95 70 52 84 40Z"
            fill="currentColor"
          />
          <path
            d="M128 116L164 108L174 122L134 134Z"
            fill="currentColor"
          />
          <path d="M156 96L180 88L186 112L162 120Z" fill="currentColor" />
        </svg>
      );
  }
}

interface StageSceneIllustrationProps {
  sceneNumber: number;
  mood?: StageLightingMood;
}

const MOOD_COLORS: Record<
  StageLightingMood,
  { core: string; mid: string; outer: string; sky: string; label: string }
> = {
  'oven-amber': {
    core: '#FFFBEB',
    mid: '#FDE68A',
    outer: '#FDBA74',
    sky: '#F5C487',
    label: 'Mattina d’estate a Santa Maria Ughi',
  },
  'banquet-indigo': {
    core: '#F8FAFC',
    mid: '#DBEAFE',
    outer: '#A5B4FC',
    sky: '#B4C6FC',
    label: 'Banchetto a Palazzo Spini',
  },
  'arno-teal': {
    core: '#F0FDFA',
    mid: '#CCFBF1',
    outer: '#5EEAD4',
    sky: '#8CE9DC',
    label: 'Corse lungo l’Arno',
  },
  'finale-crimson': {
    core: '#FFF1F2',
    mid: '#FFE4E6',
    outer: '#FDE68A',
    sky: '#F9C6C9',
    label: 'Gran Finale a Palazzo Spini',
  },
};

export function StageSceneIllustration({
  sceneNumber,
  mood = 'oven-amber',
}: StageSceneIllustrationProps) {
  const palette = MOOD_COLORS[mood];
  const showOven = [1, 2, 4, 7].includes(sceneNumber);
  const showTable = [3, 5, 6, 8].includes(sceneNumber);
  const showWhiteClothBench = sceneNumber === 2;
  const showGiantFlask = [4, 5].includes(sceneNumber);
  const showSmallFlask = [6, 7].includes(sceneNumber);
  const showFinaleChalice = sceneNumber === 8;

  return (
    <svg
      viewBox="0 0 960 390"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label={`Illustrazione sul telo della Scena ${sceneNumber}: ${palette.label}`}
    >
      <defs>
        <radialGradient id={`clothGlow-${sceneNumber}`} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor={palette.core} stopOpacity="0.96" />
          <stop offset="46%" stopColor={palette.mid} stopOpacity="0.7" />
          <stop offset="82%" stopColor={palette.outer} stopOpacity="0.48" />
          <stop offset="100%" stopColor={palette.sky} stopOpacity="1" />
        </radialGradient>
        <radialGradient id="ovenFire" cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
          <stop offset="50%" stopColor="#FB923C" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#9A3412" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Tinted backlit shadow-theater cloth */}
      <rect width="960" height="390" fill={palette.sky} />
      <ellipse
        cx="480"
        cy="186"
        rx="455"
        ry="198"
        fill={`url(#clothGlow-${sceneNumber})`}
      />

      {/* Florentine skyline silhouettes: Santa Maria Ughi belltower, arches & cypress trees */}
      <path
        d="M0 374V322H52V304H86V328H140V314H172V334H726V312H752V256L766 218L780 256V316H818C822 284 826 268 830 268C834 268 838 284 842 316H864C868 292 872 280 875 280C878 280 882 292 886 316H960V374H0Z"
        fill="#1C1613"
        fillOpacity="0.2"
      />

      {/* Pampinea narrator corner figure on Scenes 1, 3, 8 */}
      {[1, 3, 8].includes(sceneNumber) && (
        <g transform="translate(855, 118)" fill="#090706" opacity="0.92">
          <path d="M22 24L27 14L33 21L39 13L45 21L51 15L55 24Z" />
          <path d="M18 26C30 20 52 24 56 40C58 51 51 59 44 63L46 74L64 90L72 256H8L14 114C14 78 12 36 18 26Z" />
        </g>
      )}

      {/* Left Prop: Brick Oven Arch (Scenes 1, 2, 4, 7) */}
      {showOven && (
        <g>
          <path
            d="M0 376V128C36 94 98 76 158 92C214 106 242 160 242 230V376H0Z"
            fill="#0A0807"
          />
          <path
            d="M52 308V224C52 178 84 150 118 150C152 150 182 178 182 224V308H52Z"
            fill="url(#ovenFire)"
          />
          <rect x="64" y="112" width="26" height="5" rx="2" fill="#FBBF24" fillOpacity="0.7" />
          <rect x="116" y="106" width="30" height="5" rx="2" fill="#FBBF24" fillOpacity="0.55" />
          <rect x="168" y="124" width="24" height="5" rx="2" fill="#FBBF24" fillOpacity="0.65" />
        </g>
      )}

      {/* Scene 2: Bench with translucent white tissue-paper cloth & 2 chalices */}
      {showWhiteClothBench && (
        <g>
          <rect x="256" y="266" width="124" height="16" fill="#090706" />
          <path
            d="M262 282H374L370 330H266L262 282Z"
            fill="#F7F1E3"
            fillOpacity="0.34"
          />
          <rect x="272" y="282" width="9" height="94" fill="#090706" />
          <rect x="354" y="282" width="9" height="94" fill="#090706" />
          <path d="M292 242H308L305 255H295L292 242ZM299 255H301V266H294V268H306V266H299V255Z" fill="#090706" />
          <path d="M332 242H348L345 255H335L332 242ZM339 255H341V266H334V268H346V266H339V255Z" fill="#090706" />
        </g>
      )}

      {/* Banquet Table (Scenes 3, 5, 6, 8) */}
      {showTable && (
        <g transform="translate(278, 224)" fill="#090706">
          <rect x="0" y="38" width="248" height="18" rx="3" />
          <path d="M10 56H238L232 94H16L10 56Z" fill="#F7F1E3" fillOpacity="0.24" />
          <rect x="24" y="56" width="12" height="96" />
          <rect x="212" y="56" width="12" height="96" />
          {/* Goblets & pitchers */}
          <path d="M46 16H62L59 29H49L46 16ZM53 29H55V38H48V40H60V38H53V29Z" />
          <path d="M110 8H132L128 24H114L110 8ZM120 24H122V38H113V40H129V38H120V24Z" />
          <path d="M178 16H194L191 29H181L178 16ZM185 29H187V38H180V40H192V38H185V29Z" />
        </g>
      )}

      {/* Cisti Silhouette on Left-Center when at oven or finale */}
      {[1, 2, 4, 7, 8].includes(sceneNumber) && (
        <g
          transform={
            sceneNumber === 8 ? 'translate(160, 118)' : 'translate(260, 120)'
          }
          fill="#090706"
        >
          <path d="M52 24C52 12 64 5 76 6C88 7 95 16 94 28C97 34 95 45 88 50L89 60H69L69 49C60 44 52 34 52 24Z" />
          <path d="M46 62C58 58 88 58 98 65L108 256H38L46 62Z" />
          {(sceneNumber === 2 || showFinaleChalice) && (
            <g>
              <path d="M94 74L130 90L125 100L90 86Z" />
              {showFinaleChalice && (
                <path d="M126 62H144L141 76H129L126 62ZM134 76H136V88H128V91H142V88H134V76Z" />
              )}
            </g>
          )}
        </g>
      )}

      {/* Il Servo Silhouette (Scenes 3, 4, 5, 6, 7) */}
      {[3, 4, 5, 6, 7].includes(sceneNumber) && (
        <g
          transform={
            sceneNumber === 4 || sceneNumber === 7
              ? 'translate(430, 146)'
              : 'translate(145, 146)'
          }
          fill="#090706"
        >
          <path d="M42 40L36 30L46 32L48 20L56 28L66 19L69 31L79 27L75 38C79 44 77 56 68 60L68 68H52L52 59C44 56 42 48 42 40Z" />
          <path d="M42 68C52 64 72 65 79 74L84 146H37L42 68Z" />
          <path d="M42 146H56L52 230H38L42 146ZM64 146H78L83 230H69L64 146Z" />

          {/* Oversized giant flask in Scenes 4 & 5 */}
          {showGiantFlask && (
            <g transform="translate(80, 62)">
              <path d="M22 0H38V16C52 24 62 45 62 70C62 100 46 118 30 118C14 118 -2 100 -2 70C-2 45 8 24 22 16V0Z" />
              <path
                d="M40 18C48 18 52 28 45 34"
                stroke={palette.core}
                strokeOpacity="0.8"
                strokeWidth="3"
              />
            </g>
          )}

          {/* Tiny small flask in Scenes 6 & 7 */}
          {showSmallFlask && (
            <g transform="translate(82, 102)">
              <path d="M8 0H14V6C19 9 22 16 22 24C22 33 17 39 11 39C5 39 0 33 0 24C0 16 3 9 8 6V0Z" />
            </g>
          )}
        </g>
      )}

      {/* Messer Geri Spina */}
      {[1, 2, 3, 4, 5, 6, 8].includes(sceneNumber) && (
        <g
          transform={
            sceneNumber === 4
              ? 'translate(660, 106)'
              : sceneNumber === 8
                ? 'translate(540, 106)'
                : 'translate(520, 106)'
          }
          fill="#090706"
        >
          <ellipse cx="64" cy="24" rx="24" ry="10" />
          <path d="M47 26H81L80 58H48L47 26Z" />
          <path d="M40 62C54 57 82 57 90 66L102 270H30L40 62Z" />
          <path d="M24 102L8 270H14L30 104Z" />
        </g>
      )}

      {/* Pope Boniface VIII Ambassadors (Scenes 1, 2, 3, 8) */}
      {[1, 2, 3, 8].includes(sceneNumber) && (
        <g transform="translate(618, 114)" fill="#090706">
          <ellipse cx="44" cy="34" rx="22" ry="6" />
          <path d="M30 32C31 20 57 20 58 32Z" />
          <path d="M32 39H56L55 64H33L32 39Z" />
          <path d="M22 68C32 62 56 62 66 70L70 262H18L22 68Z" />

          <ellipse cx="102" cy="30" rx="23" ry="6.5" />
          <path d="M88 28C89 16 115 16 116 28Z" />
          <path d="M90 35H114L113 61H91L90 35Z" />
          <path d="M78 66C89 60 115 61 125 70L132 262H72L78 66Z" />
        </g>
      )}

      {/* Inspector Rachele Vespignani with glowing round glasses & giant quill */}
      {[1, 2, 3, 5, 6, 8].includes(sceneNumber) && (
        <g
          transform={
            sceneNumber === 8 ? 'translate(765, 118)' : 'translate(755, 118)'
          }
          fill="#090706"
        >
          <circle cx="62" cy="34" r="9.5" />
          <path d="M26 30C28 19 44 15 54 21C62 26 63 38 60 48C58 57 51 62 44 64L45 74H29L29 61C24 56 24 42 26 30Z" />
          <circle cx="27" cy="40" r="8" fill="#090706" />
          <circle cx="27" cy="40" r="5" fill={palette.core} />
          <path d="M18 76C30 72 52 72 60 79L69 258H10L18 76Z" />
          {/* Giant feather quill */}
          <path d="M20 88L-12 34C-16 50 -8 76 14 98L24 106Z" />
        </g>
      )}

      {/* Stage Wooden Horizon */}
      <rect x="0" y="372" width="960" height="18" fill="#080605" />
    </svg>
  );
}
