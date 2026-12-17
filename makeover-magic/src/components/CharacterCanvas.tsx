import React, { useId } from 'react';
import {
  BLUSH_SHADES,
  BROW_SHADES,
  EYELINER_OPTIONS,
  EYESHADOW_SHADES,
  FOUNDATION_SHADES,
  HAIR_COLORS,
  HIGHLIGHTER_SHADES,
  LIPSTICK_SHADES,
  MASCARA_OPTIONS,
} from '../data/salonData';
import {
  ActiveTool,
  CharacterProfile,
  MakeupCategory,
  MakeoverLook,
} from '../types/game';

interface CharacterCanvasProps {
  character: CharacterProfile;
  look: MakeoverLook;
  activeTool?: ActiveTool;
  showBareFace?: boolean;
  svgRef?: React.RefObject<SVGSVGElement | null>;
  className?: string;
  onFaceTap?: (
    suggestedCategory: MakeupCategory,
    clientX: number,
    clientY: number
  ) => void;
  interactive?: boolean;
}

export const CharacterCanvas: React.FC<CharacterCanvasProps> = ({
  character,
  look,
  activeTool,
  showBareFace = false,
  svgRef,
  className = '',
  onFaceTap,
  interactive = false,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  const effectiveLook: MakeoverLook = showBareFace
    ? {
        ...look,
        foundation: null,
        blush: null,
        highlighter: null,
        eyeshadow: null,
        eyeliner: null,
        mascara: null,
        brows: null,
        lipstick: null,
        facegems: null,
        headwear: null,
        earrings: null,
        necklace: null,
      }
    : look;

  const foundationSwatch = FOUNDATION_SHADES.find(
    (s) => s.id === effectiveLook.foundation
  );
  const blushSwatch = BLUSH_SHADES.find((s) => s.id === effectiveLook.blush);
  const highlighterSwatch = HIGHLIGHTER_SHADES.find(
    (s) => s.id === effectiveLook.highlighter
  );
  const eyeshadowSwatch = EYESHADOW_SHADES.find(
    (s) => s.id === effectiveLook.eyeshadow
  );
  const eyelinerOpt = EYELINER_OPTIONS.find(
    (s) => s.id === effectiveLook.eyeliner
  );
  const mascaraOpt = MASCARA_OPTIONS.find(
    (s) => s.id === effectiveLook.mascara
  );
  const browSwatch = BROW_SHADES.find((s) => s.id === effectiveLook.brows);
  const lipstickSwatch = LIPSTICK_SHADES.find(
    (s) => s.id === effectiveLook.lipstick
  );
  const hairColorSwatch =
    HAIR_COLORS.find((s) => s.id === effectiveLook.haircolor) || HAIR_COLORS[1];

  const hairPrimary = hairColorSwatch.color;
  const hairHighlight = hairColorSwatch.secondaryColor || hairPrimary;
  const activeBrowColor = browSwatch ? browSwatch.color : character.browColor;

  // Face contour variations per character
  const facePath =
    character.faceShape === 'heart'
      ? 'M 111 196 C 110 138, 138 112, 180 112 C 222 112, 250 138, 249 196 C 248 242, 220 286, 180 293 C 140 286, 112 242, 111 196 Z'
      : character.faceShape === 'sculpted'
        ? 'M 112 195 C 112 138, 139 113, 180 113 C 221 113, 248 138, 248 195 C 246 236, 224 282, 180 292 C 136 282, 114 236, 112 195 Z'
        : 'M 110 198 C 110 138, 137 112, 180 112 C 223 112, 250 138, 250 198 C 250 247, 221 290, 180 293 C 139 290, 110 247, 110 198 Z';

  const handleZoneClick = (
    zone: MakeupCategory,
    e: React.MouseEvent<SVGElement>
  ) => {
    if (!interactive || !onFaceTap) return;
    e.stopPropagation();
    onFaceTap(zone, e.clientX, e.clientY);
  };

  const renderBackHair = () => {
    switch (effectiveLook.hairstyle) {
      case 'sleek':
        return (
          <g>
            <path
              d="M 102 178 C 92 240, 84 325, 86 420 L 274 420 C 276 325, 268 240, 258 178 C 250 112, 220 82, 180 82 C 140 82, 110 112, 102 178 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 102 250 C 96 310, 95 365, 98 415"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
            <path
              d="M 258 250 C 264 310, 265 365, 262 415"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
            {/* Soft neck shadow under hair */}
            <path
              d="M 116 270 Q 124 335 120 390"
              stroke="#000000"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              opacity="0.08"
            />
            <path
              d="M 244 270 Q 236 335 240 390"
              stroke="#000000"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              opacity="0.08"
            />
          </g>
        );
      case 'waves':
        return (
          <g>
            <path
              d="M 96 180 C 78 232, 96 270, 80 322 C 68 364, 82 400, 92 425 L 268 425 C 278 400, 292 364, 280 322 C 264 270, 282 232, 264 180 C 254 110, 220 80, 180 80 C 140 80, 106 110, 96 180 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 96 240 Q 80 278 96 318 Q 108 355 92 396"
              stroke={hairHighlight}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.48"
            />
            <path
              d="M 264 240 Q 280 278 264 318 Q 252 355 268 396"
              stroke={hairHighlight}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              opacity="0.48"
            />
          </g>
        );
      case 'half-up':
        return (
          <g>
            {/* Flowing waves in back + lifted half-crown */}
            <path
              d="M 96 185 C 84 245, 92 325, 86 420 L 274 420 C 268 325, 276 245, 264 185 C 254 114, 220 82, 180 82 C 140 82, 106 114, 96 185 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            {/* Top half-up poof */}
            <ellipse
              cx="180"
              cy="86"
              rx="42"
              ry="20"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 152 78 Q 180 68 208 78"
              stroke={hairHighlight}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M 102 252 Q 92 315 102 385"
              stroke={hairHighlight}
              strokeWidth="5.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
            <path
              d="M 258 252 Q 268 315 258 385"
              stroke={hairHighlight}
              strokeWidth="5.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.45"
            />
          </g>
        );
      case 'braided-crown':
        return (
          <g>
            <path
              d="M 102 184 C 94 246, 90 326, 94 418 L 266 418 C 270 326, 266 246, 258 184 C 250 112, 220 84, 180 84 C 140 84, 110 112, 102 184 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 104 260 Q 98 330 102 405"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.4"
            />
            <path
              d="M 256 260 Q 262 330 258 405"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.4"
            />
          </g>
        );
      case 'ponytail':
        return (
          <g>
            <path
              d="M 192 84 C 245 55, 298 96, 295 178 C 292 246, 314 300, 290 368 C 278 392, 255 398, 246 376 C 256 320, 252 245, 246 185 C 240 132, 214 102, 192 84 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 235 94 C 272 110, 280 175, 274 245 C 270 296, 282 336, 268 370"
              stroke={hairHighlight}
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              opacity="0.48"
            />
            <ellipse
              cx="206"
              cy="92"
              rx="14"
              ry="9"
              transform="rotate(28 206 92)"
              fill="#F472B6"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <path
              d="M 106 185 C 104 115, 138 86, 180 86 C 222 86, 256 115, 254 185 Z"
              fill={`url(#hairGrad-${uid})`}
            />
          </g>
        );
      case 'buns':
        return (
          <g>
            <circle cx="110" cy="106" r="34" fill={`url(#hairGrad-${uid})`} />
            <path
              d="M 92 92 Q 112 78 130 96"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.52"
            />
            <circle cx="250" cy="106" r="34" fill={`url(#hairGrad-${uid})`} />
            <path
              d="M 230 96 Q 248 78 268 92"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.52"
            />
            <path
              d="M 104 195 C 104 120, 138 88, 180 88 C 222 88, 256 120, 256 195 Z"
              fill={`url(#hairGrad-${uid})`}
            />
          </g>
        );
      case 'bob':
        return (
          <g>
            <path
              d="M 95 190 C 90 116, 132 82, 180 82 C 228 82, 270 116, 265 190 C 266 254, 246 300, 212 310 L 148 310 C 114 300, 94 254, 95 190 Z"
              fill={`url(#hairGrad-${uid})`}
            />
          </g>
        );
      case 'side-sweep':
        return (
          <g>
            {/* Asymmetric sweeping waves resting over the left shoulder */}
            <path
              d="M 100 185 C 84 240, 74 322, 84 420 L 222 420 C 242 360, 260 285, 258 184 C 250 112, 220 82, 180 82 C 138 82, 108 114, 100 185 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 104 226 Q 82 292 98 378"
              stroke={hairHighlight}
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M 124 275 Q 108 338 120 402"
              stroke={hairHighlight}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.38"
            />
          </g>
        );
      case 'double-braids': {
        const leftLinks = [225, 250, 275, 300, 325, 350, 375];
        const rightLinks = [225, 250, 275, 300, 325, 350, 375];
        return (
          <g>
            <path
              d="M 104 190 C 102 118, 136 86, 180 86 C 224 86, 258 118, 256 190 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            {/* Left braid */}
            {leftLinks.map((by, i) => (
              <ellipse
                key={`lb-${i}`}
                cx={102 + (i % 2 === 0 ? -2 : 2)}
                cy={by}
                rx="13"
                ry="16"
                fill={i % 2 === 0 ? hairPrimary : hairHighlight}
                stroke={hairPrimary}
                strokeWidth="1.6"
              />
            ))}
            <rect x="94" y="388" width="16" height="6" rx="3" fill="#F472B6" />
            <path
              d="M 96 394 Q 102 418 108 394 Z"
              fill={hairPrimary}
            />
            {/* Right braid */}
            {rightLinks.map((by, i) => (
              <ellipse
                key={`rb-${i}`}
                cx={258 + (i % 2 === 0 ? 2 : -2)}
                cy={by}
                rx="13"
                ry="16"
                fill={i % 2 === 0 ? hairPrimary : hairHighlight}
                stroke={hairPrimary}
                strokeWidth="1.6"
              />
            ))}
            <rect x="250" y="388" width="16" height="6" rx="3" fill="#F472B6" />
            <path
              d="M 252 394 Q 258 418 264 394 Z"
              fill={hairPrimary}
            />
          </g>
        );
      }
      case 'curls':
      default:
        return (
          <g>
            <circle cx="105" cy="148" r="36" fill={hairPrimary} />
            <circle cx="255" cy="148" r="36" fill={hairPrimary} />
            <circle cx="92" cy="196" r="38" fill={hairPrimary} />
            <circle cx="268" cy="196" r="38" fill={hairPrimary} />
            <circle cx="94" cy="248" r="38" fill={`url(#hairGrad-${uid})`} />
            <circle cx="266" cy="248" r="38" fill={`url(#hairGrad-${uid})`} />
            <circle cx="106" cy="298" r="34" fill={hairPrimary} />
            <circle cx="254" cy="298" r="34" fill={hairPrimary} />
            <circle cx="136" cy="108" r="36" fill={hairPrimary} />
            <circle cx="224" cy="108" r="36" fill={hairPrimary} />
            <circle cx="180" cy="94" r="38" fill={hairPrimary} />
            <path
              d="M 88 212 Q 74 235 88 260"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.48"
            />
            <path
              d="M 272 212 Q 286 235 272 260"
              stroke={hairHighlight}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              opacity="0.48"
            />
          </g>
        );
    }
  };

  const renderFrontHair = () => {
    switch (effectiveLook.hairstyle) {
      case 'sleek':
        return (
          <g>
            <path
              d="M 106 196 C 102 126, 136 88, 180 88 C 194 88, 206 94, 212 104 C 185 110, 146 132, 114 196 C 110 198, 108 198, 106 196 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 254 196 C 258 126, 224 88, 180 88 C 174 88, 170 92, 168 102 C 202 110, 228 136, 246 196 C 249 198, 252 198, 254 196 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 134 114 Q 160 100 188 106"
              stroke={hairHighlight}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.58"
            />
          </g>
        );
      case 'waves':
        return (
          <g>
            <path
              d="M 105 198 C 102 128, 135 86, 180 86 C 188 86, 195 90, 198 98 C 166 108, 134 142, 116 206 C 110 206, 106 202, 105 198 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 255 198 C 258 128, 225 86, 180 86 C 175 86, 172 90, 172 98 C 206 112, 232 146, 244 206 C 250 206, 254 202, 255 198 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 114 198 Q 102 238 118 278"
              stroke={hairPrimary}
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 246 198 Q 258 238 242 278"
              stroke={hairPrimary}
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 128 116 Q 158 98 188 104"
              stroke={hairHighlight}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          </g>
        );
      case 'half-up':
        return (
          <g>
            <path
              d="M 107 190 C 104 124, 138 88, 180 88 C 222 88, 256 124, 253 190 C 248 150, 220 120, 180 118 C 140 120, 112 150, 107 190 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            {/* Framing curtain wisps */}
            <path
              d="M 114 178 Q 102 224 116 266"
              stroke={hairPrimary}
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 246 178 Q 258 224 244 266"
              stroke={hairPrimary}
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 140 105 Q 180 94 220 105"
              stroke={hairHighlight}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          </g>
        );
      case 'braided-crown': {
        const braidLinks = [132, 148, 164, 180, 196, 212, 228];
        return (
          <g>
            <path
              d="M 108 190 C 106 126, 138 92, 180 92 C 222 92, 254 126, 252 190 C 245 154, 218 128, 180 126 C 142 128, 115 154, 108 190 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            {/* Braided Halo Segments */}
            {braidLinks.map((bx, i) => (
              <ellipse
                key={i}
                cx={bx}
                cy={103 + Math.abs(bx - 180) * 0.22}
                rx="13"
                ry="8.5"
                transform={`rotate(${(bx - 180) * 0.35} ${bx} ${
                  103 + Math.abs(bx - 180) * 0.22
                })`}
                fill={i % 2 === 0 ? hairPrimary : hairHighlight}
                stroke={hairPrimary}
                strokeWidth="1.5"
              />
            ))}
          </g>
        );
      }
      case 'ponytail':
        return (
          <g>
            <path
              d="M 108 184 C 107 120, 139 88, 180 88 C 221 88, 253 120, 252 184 C 248 152, 224 122, 180 120 C 136 122, 112 152, 108 184 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 113 176 Q 106 205 117 224"
              stroke={hairPrimary}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 247 176 Q 254 205 243 224"
              stroke={hairPrimary}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 142 106 Q 180 96 218 106"
              stroke={hairHighlight}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.58"
            />
          </g>
        );
      case 'buns':
        return (
          <g>
            <path
              d="M 108 186 C 108 122, 138 90, 180 90 C 222 90, 252 122, 252 186 C 245 148, 224 126, 198 120 C 190 144, 184 152, 180 156 C 176 152, 170 144, 162 120 C 136 126, 115 148, 108 186 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 114 176 Q 104 218 118 244"
              stroke={hairPrimary}
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 246 176 Q 256 218 242 244"
              stroke={hairPrimary}
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        );
      case 'bob':
        return (
          <g>
            <path
              d="M 103 200 C 102 122, 136 86, 180 86 C 224 86, 258 122, 257 200 C 254 166, 240 146, 226 144 C 202 152, 158 152, 134 144 C 120 146, 106 166, 103 200 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 106 184 C 98 242, 114 294, 146 306"
              stroke={hairPrimary}
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 254 184 C 262 242, 246 294, 214 306"
              stroke={hairPrimary}
              strokeWidth="16"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 136 112 Q 180 98 224 112"
              stroke={hairHighlight}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.54"
            />
          </g>
        );
      case 'side-sweep':
        return (
          <g>
            {/* Deep side-part sweep across forehead and cheek */}
            <path
              d="M 106 196 C 102 124, 138 86, 184 86 C 216 86, 246 106, 254 176 C 242 138, 224 118, 206 114 C 176 124, 136 154, 114 218 C 108 214, 106 206, 106 196 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            <path
              d="M 112 204 Q 94 268 112 340"
              stroke={hairPrimary}
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 134 112 Q 168 98 206 106"
              stroke={hairHighlight}
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.58"
            />
          </g>
        );
      case 'double-braids':
        return (
          <g>
            <path
              d="M 106 192 C 104 122, 138 88, 180 88 C 222 88, 256 122, 254 192 C 244 152, 218 122, 180 120 C 142 122, 116 152, 106 192 Z"
              fill={`url(#hairGrad-${uid})`}
            />
            {/* Clean center part line */}
            <path
              d="M 180 90 L 180 122"
              stroke={character.skinShadow}
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M 134 108 Q 154 96 172 104 M 188 104 Q 206 96 226 108"
              stroke={hairHighlight}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.52"
            />
          </g>
        );
      case 'curls':
      default:
        return (
          <g>
            <circle cx="132" cy="120" r="24" fill={hairPrimary} />
            <circle cx="164" cy="108" r="24" fill={hairPrimary} />
            <circle cx="198" cy="108" r="24" fill={hairPrimary} />
            <circle cx="228" cy="120" r="24" fill={hairPrimary} />
            <circle cx="114" cy="148" r="20" fill={hairPrimary} />
            <circle cx="246" cy="148" r="20" fill={hairPrimary} />
            <path
              d="M 148 102 Q 165 94 182 104"
              stroke={hairHighlight}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.52"
            />
            <path
              d="M 206 102 Q 222 96 236 110"
              stroke={hairHighlight}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.52"
            />
          </g>
        );
    }
  };

  const renderEyeliner = (side: 'left' | 'right') => {
    if (!eyelinerOpt) return null;
    const isRight = side === 'right';
    const flip = isRight ? 'translate(360, 0) scale(-1, 1)' : '';
    const color = eyelinerOpt.color;

    return (
      <g transform={flip}>
        {eyelinerOpt.style === 'classic' && (
          <path
            d="M 122 197 Q 134 187 148 187 Q 160 188 166 198 Q 158 190 146 190 Q 133 190 124 198 L 114 192 Q 119 194 122 197 Z"
            fill={color}
          />
        )}
        {eyelinerOpt.style === 'cat' && (
          <path
            d="M 122 198 Q 134 186 149 186 Q 161 188 167 199 Q 158 190 146 190 Q 133 190 124 199 L 108 187 Q 118 192 122 198 Z"
            fill={color}
          />
        )}
        {eyelinerOpt.style === 'double' && (
          <g>
            <path
              d="M 122 198 Q 134 186 149 186 Q 161 188 167 199 Q 158 190 146 190 Q 133 190 124 199 L 109 188 Q 118 193 122 198 Z"
              fill={color}
            />
            <path
              d="M 111 196 L 122 201"
              stroke={color}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        )}
        {eyelinerOpt.style === 'soft' && (
          <path
            d="M 118 194 Q 134 187 148 188 Q 160 189 166 198"
            stroke={color}
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        )}
      </g>
    );
  };

  const renderMascara = (side: 'left' | 'right') => {
    const isRight = side === 'right';
    const flip = isRight ? 'translate(360, 0) scale(-1, 1)' : '';

    if (!mascaraOpt) {
      return (
        <g transform={flip}>
          <path
            d="M 124 197 Q 145 186 165 198"
            stroke="#2B1C26"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 126 196 L 120 190 M 135 191 L 132 184 M 146 189 L 146 182"
            stroke="#2B1C26"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      );
    }

    const c = mascaraOpt.color;
    const strokeW =
      mascaraOpt.volume === 'dramatic'
        ? 2.8
        : mascaraOpt.volume === 'doll'
          ? 2.2
          : 1.7;

    return (
      <g transform={flip}>
        <path
          d="M 123 197 Q 145 185 166 198"
          stroke={c}
          strokeWidth={strokeW + 0.6}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 125 196 L 115 186 M 131 193 L 123 181 M 138 190 L 133 177 M 146 188 L 145 175 M 154 190 L 156 178 M 161 193 L 165 184"
          stroke={c}
          strokeWidth={strokeW}
          strokeLinecap="round"
        />
        {mascaraOpt.volume !== 'natural' && (
          <path
            d="M 131 207 L 128 213 M 141 209 L 140 215 M 152 208 L 153 214"
            stroke={c}
            strokeWidth={mascaraOpt.volume === 'dramatic' ? 1.5 : 1.1}
            strokeLinecap="round"
            opacity="0.75"
          />
        )}
      </g>
    );
  };

  const renderFaceGems = () => {
    if (!effectiveLook.facegems) return null;
    switch (effectiveLook.facegems) {
      case 'pearl-dew':
        return (
          <g>
            {[
              [122, 214, 2.4],
              [128, 222, 1.8],
              [118, 223, 1.5],
              [238, 214, 2.4],
              [232, 222, 1.8],
              [242, 223, 1.5],
            ].map(([gx, gy, gr], i) => (
              <circle
                key={i}
                cx={gx}
                cy={gy}
                r={gr}
                fill="#FFFFFF"
                stroke="#E2E8F0"
                strokeWidth="0.6"
              />
            ))}
          </g>
        );
      case 'gold-freckles':
        return (
          <g fill="#FBBF24">
            <circle cx="132" cy="222" r="1.4" />
            <circle cx="140" cy="226" r="1.1" />
            <circle cx="126" cy="228" r="1.3" />
            <circle cx="136" cy="233" r="1" />
            <circle cx="228" cy="222" r="1.4" />
            <circle cx="220" cy="226" r="1.1" />
            <circle cx="234" cy="228" r="1.3" />
            <circle cx="224" cy="233" r="1" />
          </g>
        );
      case 'pink-hearts':
        return (
          <g>
            <path
              d="M 124 222 C 124 219, 119 218, 119 222 C 119 225, 124 228, 124 228 C 124 228, 129 225, 129 222 C 129 218, 124 219, 124 222 Z"
              fill="#F472B6"
              stroke="#FFFFFF"
              strokeWidth="0.8"
            />
            <path
              d="M 236 222 C 236 219, 231 218, 231 222 C 231 225, 236 228, 236 228 C 236 228, 241 225, 241 222 C 241 218, 236 219, 236 222 Z"
              fill="#F472B6"
              stroke="#FFFFFF"
              strokeWidth="0.8"
            />
          </g>
        );
      case 'starlight-gems':
        return (
          <g>
            <polygon
              transform="translate(120, 214) scale(0.55)"
              points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
              fill="#FDE047"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <circle cx="129" cy="222" r="2" fill="#FFFFFF" />
            <polygon
              transform="translate(240, 214) scale(0.55)"
              points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
              fill="#FDE047"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <circle cx="231" cy="222" r="2" fill="#FFFFFF" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderEarrings = () => {
    if (!effectiveLook.earrings) return null;
    switch (effectiveLook.earrings) {
      case 'pearls':
        return (
          <g>
            <circle cx="103" cy="224" r="3.5" fill="#FDE68A" />
            <circle cx="103" cy="234" r="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <circle cx="101" cy="232" r="2" fill="#FFFFFF" />
            <circle cx="257" cy="224" r="3.5" fill="#FDE68A" />
            <circle cx="257" cy="234" r="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
            <circle cx="255" cy="232" r="2" fill="#FFFFFF" />
          </g>
        );
      case 'hoops':
        return (
          <g>
            <circle cx="101" cy="236" r="11" fill="none" stroke="#F59E0B" strokeWidth="3.2" />
            <circle cx="259" cy="236" r="11" fill="none" stroke="#F59E0B" strokeWidth="3.2" />
          </g>
        );
      case 'hearts':
        return (
          <g>
            <path
              d="M 103 230 C 103 226, 97 225, 97 230 C 97 234, 103 238, 103 238 C 103 238, 109 234, 109 230 C 109 225, 103 226, 103 230 Z"
              fill="#EC4899"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
            <path
              d="M 257 230 C 257 226, 251 225, 251 230 C 251 234, 257 238, 257 238 C 257 238, 263 234, 263 230 C 263 225, 257 226, 257 230 Z"
              fill="#EC4899"
              stroke="#FFFFFF"
              strokeWidth="1.2"
            />
          </g>
        );
      case 'stars':
        return (
          <g>
            <polygon
              points="103,225 105.5,231 112,231 106.8,235 108.8,241 103,237.2 97.2,241 99.2,235 94,231 100.5,231"
              fill="#FBBF24"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
            <polygon
              points="257,225 259.5,231 266,231 260.8,235 262.8,241 257,237.2 251.2,241 253.2,235 248,231 254.5,231"
              fill="#FBBF24"
              stroke="#FFFFFF"
              strokeWidth="1"
            />
          </g>
        );
      case 'crystal-drops':
        return (
          <g>
            <circle cx="103" cy="224" r="3" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="1" />
            <polygon points="103,228 109,237 103,248 97,237" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="257" cy="224" r="3" fill="#E0F2FE" stroke="#FFFFFF" strokeWidth="1" />
            <polygon points="257,228 263,237 257,248 251,237" fill="#BAE6FD" stroke="#FFFFFF" strokeWidth="1.2" />
          </g>
        );
      case 'emerald-drops':
        return (
          <g>
            <circle cx="103" cy="224" r="3.2" fill="#FDE68A" />
            <polygon points="103,228 110,237 103,248 96,237" fill="#10B981" stroke="#FDE68A" strokeWidth="1.3" />
            <circle cx="257" cy="224" r="3.2" fill="#FDE68A" />
            <polygon points="257,228 264,237 257,248 250,237" fill="#10B981" stroke="#FDE68A" strokeWidth="1.3" />
          </g>
        );
      default:
        return null;
    }
  };

  const renderNecklace = () => {
    if (!effectiveLook.necklace) return null;
    switch (effectiveLook.necklace) {
      case 'pearl-strand': {
        const pearls = [
          [148, 322],
          [156, 329],
          [164, 334],
          [172, 337],
          [180, 338],
          [188, 337],
          [196, 334],
          [204, 329],
          [212, 322],
        ];
        return (
          <g>
            <path d="M 148 322 Q 180 344 212 322" stroke="#E2E8F0" strokeWidth="2" fill="none" />
            {pearls.map(([px, py], i) => (
              <circle
                key={i}
                cx={px}
                cy={py}
                r={i === 4 ? 5 : 4}
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="0.9"
              />
            ))}
          </g>
        );
      }
      case 'gold-heart':
        return (
          <g>
            <path d="M 150 318 Q 180 348 210 318" stroke="#F59E0B" strokeWidth="2.2" fill="none" />
            <path
              d="M 180 335 C 180 330, 171 329, 171 335 C 171 341, 180 347, 180 347 C 180 347, 189 341, 189 335 C 189 329, 180 330, 180 335 Z"
              fill="#FBBF24"
              stroke="#D97706"
              strokeWidth="1.2"
            />
          </g>
        );
      case 'velvet-choker':
        return (
          <g>
            <path d="M 156 312 Q 180 322 204 312" stroke="#DB2777" strokeWidth="6.5" strokeLinecap="round" fill="none" />
            <circle cx="180" cy="320" r="5" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        );
      case 'ribbon-choker':
        return (
          <g>
            <path d="M 155 314 Q 180 324 205 314" stroke="#F472B6" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            <g transform="translate(180, 321)">
              <path d="M 0 0 C -10 -7, -14 2, -8 6 C -4 8, -1 3, 0 0 Z" fill="#EC4899" />
              <path d="M 0 0 C 10 -7, 14 2, 8 6 C 4 8, 1 3, 0 0 Z" fill="#EC4899" />
              <circle cx="0" cy="0" r="3" fill="#FBCFE8" />
            </g>
          </g>
        );
      default:
        return null;
    }
  };

  const renderHeadwear = () => {
    if (!effectiveLook.headwear) return null;
    switch (effectiveLook.headwear) {
      case 'bow':
        return (
          <g transform="translate(226, 98) rotate(18)">
            <path d="M 0 0 C -18 -18, -32 -6, -24 8 C -16 18, -4 8, 0 0 Z" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M 0 0 C 18 -18, 32 -6, 24 8 C 16 18, 4 8, 0 0 Z" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.8" />
            <path d="M -3 3 L -14 26 L -4 22 Z" fill="#EC4899" />
            <path d="M 3 3 L 14 26 L 4 22 Z" fill="#EC4899" />
            <circle cx="0" cy="1" r="6.5" fill="#FBCFE8" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        );
      case 'tiara':
        return (
          <g transform="translate(180, 92)">
            <path
              d="M -46 8 Q 0 18 46 8 L 38 -10 L 20 0 L 0 -22 L -20 0 L -38 -10 Z"
              fill={`url(#goldGrad-${uid})`}
              stroke="#D97706"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-10" r="4.5" fill="#EC4899" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="-20" cy="3" r="3" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="20" cy="3" r="3" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1" />
          </g>
        );
      case 'diamond-tiara':
        return (
          <g transform="translate(180, 90)">
            <path
              d="M -50 10 Q 0 20 50 10 L 42 -12 L 24 2 L 12 -18 L 0 -26 L -12 -18 L -24 2 L -42 -12 Z"
              fill="#E0F2FE"
              stroke="#94A3B8"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <polygon points="0,-16 5,-8 0,0 -5,-8" fill="#67E8F9" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="-24" cy="4" r="3.2" fill="#FFFFFF" />
            <circle cx="24" cy="4" r="3.2" fill="#FFFFFF" />
          </g>
        );
      case 'flowers': {
        const blooms = [
          { x: 132, y: 112, c: '#F472B6', s: 11 },
          { x: 156, y: 100, c: '#FBBF24', s: 10 },
          { x: 180, y: 95, c: '#FB7185', s: 12 },
          { x: 204, y: 100, c: '#C084FC', s: 10 },
          { x: 228, y: 112, c: '#F472B6', s: 11 },
        ];
        return (
          <g>
            <path d="M 122 118 Q 180 84 238 118" stroke="#4ADE80" strokeWidth="5" strokeLinecap="round" fill="none" />
            {blooms.map((b, idx) => (
              <g key={idx} transform={`translate(${b.x}, ${b.y})`}>
                <circle cx="0" cy={-b.s * 0.45} r={b.s * 0.45} fill={b.c} />
                <circle cx={b.s * 0.42} cy={-b.s * 0.1} r={b.s * 0.45} fill={b.c} />
                <circle cx={b.s * 0.25} cy={b.s * 0.38} r={b.s * 0.45} fill={b.c} />
                <circle cx={-b.s * 0.25} cy={b.s * 0.38} r={b.s * 0.45} fill={b.c} />
                <circle cx={-b.s * 0.42} cy={-b.s * 0.1} r={b.s * 0.45} fill={b.c} />
                <circle cx="0" cy="0" r={b.s * 0.32} fill="#FEF08A" />
              </g>
            ))}
          </g>
        );
      }
      case 'clips':
        return (
          <g>
            <g transform="translate(124, 146) rotate(-25)">
              <rect x="-12" y="-4" width="24" height="8" rx="4" fill="#FDE68A" />
              <circle cx="-6" cy="0" r="3.5" fill="#FFFFFF" />
              <circle cx="1" cy="0" r="3.5" fill="#FFFFFF" />
              <circle cx="8" cy="0" r="3.5" fill="#FFFFFF" />
            </g>
            <g transform="translate(236, 146) rotate(25)">
              <rect x="-12" y="-4" width="24" height="8" rx="4" fill="#FDE68A" />
              <circle cx="-8" cy="0" r="3.5" fill="#FFFFFF" />
              <circle cx="-1" cy="0" r="3.5" fill="#FFFFFF" />
              <circle cx="6" cy="0" r="3.5" fill="#FFFFFF" />
            </g>
          </g>
        );
      case 'butterfly':
        return (
          <g>
            <g transform="translate(125, 134) rotate(-22)">
              <ellipse cx="-6" cy="-4" rx="7" ry="5" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1" />
              <ellipse cx="6" cy="-4" rx="7" ry="5" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1" />
              <ellipse cx="-5" cy="4" rx="5" ry="4" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1" />
              <ellipse cx="5" cy="4" rx="5" ry="4" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1" />
              <rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#FDE68A" />
            </g>
            <g transform="translate(235, 134) rotate(22)">
              <ellipse cx="-6" cy="-4" rx="7" ry="5" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1" />
              <ellipse cx="6" cy="-4" rx="7" ry="5" fill="#C084FC" stroke="#FFFFFF" strokeWidth="1" />
              <ellipse cx="-5" cy="4" rx="5" ry="4" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1" />
              <ellipse cx="5" cy="4" rx="5" ry="4" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1" />
              <rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#FDE68A" />
            </g>
          </g>
        );
      case 'stars':
        return (
          <g>
            {[
              [126, 136, 0.9],
              [142, 118, 0.72],
              [232, 134, 0.9],
              [216, 115, 0.72],
            ].map(([sx, sy, sc], i) => (
              <polygon
                key={i}
                transform={`translate(${sx}, ${sy}) scale(${sc})`}
                points="0,-11 3,-3 11,-3 4.5,2 7,10 0,5 -7,10 -4.5,2 -11,-3 -3,-3"
                fill="#FBBF24"
                stroke="#FFFFFF"
                strokeWidth="1.4"
              />
            ))}
          </g>
        );
      default:
        return null;
    }
  };

  const lipFill = lipstickSwatch ? lipstickSwatch.color : character.naturalLip;
  const lipStroke = lipstickSwatch
    ? lipstickSwatch.color
    : character.naturalLipLine;
  const lipOpacity = lipstickSwatch ? effectiveLook.lipstickIntensity : 0.85;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 360 440"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      role="img"
      aria-label={`${character.name} makeover portrait`}
    >
      <defs>
        <radialGradient id={`bgGrad-${uid}`} cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FFF0F6" />
          <stop offset="100%" stopColor="#FCE7F3" />
        </radialGradient>

        <linearGradient id={`hairGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={hairHighlight} />
          <stop offset="45%" stopColor={hairPrimary} />
          <stop offset="100%" stopColor={hairPrimary} />
        </linearGradient>

        <radialGradient id={`skinGrad-${uid}`} cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor={character.skinHighlight} />
          <stop offset="65%" stopColor={character.skinBase} />
          <stop offset="100%" stopColor={character.skinShadow} />
        </radialGradient>

        {foundationSwatch && (
          <radialGradient id={`foundGrad-${uid}`} cx="50%" cy="40%" r="65%">
            <stop
              offset="0%"
              stopColor={foundationSwatch.secondaryColor || foundationSwatch.color}
            />
            <stop offset="70%" stopColor={foundationSwatch.color} />
            <stop offset="100%" stopColor={foundationSwatch.color} />
          </radialGradient>
        )}

        {blushSwatch && (
          <radialGradient id={`blushGrad-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={blushSwatch.color} stopOpacity="0.85" />
            <stop offset="60%" stopColor={blushSwatch.color} stopOpacity="0.38" />
            <stop offset="100%" stopColor={blushSwatch.color} stopOpacity="0" />
          </radialGradient>
        )}

        {highlighterSwatch && (
          <radialGradient id={`highGrad-${uid}`} cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={highlighterSwatch.secondaryColor || '#FFFFFF'}
              stopOpacity="0.92"
            />
            <stop
              offset="55%"
              stopColor={highlighterSwatch.color}
              stopOpacity="0.48"
            />
            <stop
              offset="100%"
              stopColor={highlighterSwatch.color}
              stopOpacity="0"
            />
          </radialGradient>
        )}

        {eyeshadowSwatch && (
          <linearGradient id={`shadowGrad-${uid}`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={eyeshadowSwatch.color} />
            <stop
              offset="65%"
              stopColor={eyeshadowSwatch.secondaryColor || eyeshadowSwatch.color}
            />
            <stop
              offset="100%"
              stopColor={eyeshadowSwatch.secondaryColor || eyeshadowSwatch.color}
              stopOpacity="0"
            />
          </linearGradient>
        )}

        <radialGradient id={`irisGrad-${uid}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={character.eyeColorInner} />
          <stop offset="65%" stopColor={character.eyeColorOuter} />
          <stop offset="100%" stopColor="#1E1428" />
        </radialGradient>

        <filter id={`softBlur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>

        <filter id={`eyeBlur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>

        <linearGradient id={`goldGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <clipPath id={`faceClip-${uid}`}>
          <path d={facePath} />
        </clipPath>
      </defs>

      {/* Background */}
      <rect width="360" height="440" fill={`url(#bgGrad-${uid})`} />
      <circle
        cx="180"
        cy="206"
        r="165"
        fill="none"
        stroke="#FBCFE8"
        strokeWidth="1.5"
        opacity="0.65"
      />

      {/* 1. Back Hair */}
      {renderBackHair()}

      {/* 2. Neck & Shoulders & Detailed Salon Outfit */}
      <g>
        <path
          d="M 157 272 L 155 330 C 155 344, 205 344, 205 330 L 203 272 Z"
          fill={character.skinBase}
        />
        {/* Chin cast shadow on neck */}
        <path
          d="M 156 276 Q 180 306 204 276 L 204 297 Q 180 318 156 297 Z"
          fill={character.skinShadow}
          opacity="0.72"
        />
        {/* Shoulders / Chest */}
        <path
          d="M 78 440 C 82 372, 114 334, 155 326 C 170 338, 190 338, 205 326 C 246 334, 278 372, 282 440 Z"
          fill={`url(#skinGrad-${uid})`}
        />
        {/* Subtle collarbone contour */}
        <path
          d="M 134 345 Q 156 352 174 348 M 226 345 Q 204 352 186 348"
          stroke={character.skinShadow}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        {foundationSwatch && (
          <path
            d="M 78 440 C 82 372, 114 334, 155 326 L 157 276 L 203 276 L 205 326 C 246 334, 278 372, 282 440 Z"
            fill={`url(#foundGrad-${uid})`}
            opacity={effectiveLook.foundationIntensity * 0.48}
          />
        )}
        {/* Cute Salon Sweetheart Top */}
        <path
          d="M 76 440 C 80 390, 96 362, 122 356 Q 150 374, 180 374 Q 210 374, 238 356 C 264 362, 280 390, 284 440 Z"
          fill={character.outfitPrimary}
        />
        {/* Soft collar ruffle trim */}
        <path
          d="M 120 356 Q 150 376, 180 376 Q 210 376, 240 356"
          fill="none"
          stroke={character.outfitAccent}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 128 363 Q 154 380, 180 380 Q 206 380, 232 363"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeDasharray="3 5"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>

      {/* 3. Necklace */}
      {renderNecklace()}

      {/* 4. Ears */}
      <g>
        <ellipse cx="109" cy="208" rx="11" ry="18" fill={character.skinShadow} />
        <ellipse cx="110" cy="208" rx="7" ry="12" fill={character.skinBase} />
        <ellipse cx="251" cy="208" rx="11" ry="18" fill={character.skinShadow} />
        <ellipse cx="250" cy="208" rx="7" ry="12" fill={character.skinBase} />
      </g>

      {/* 5. Earrings */}
      {renderEarrings()}

      {/* 6. Base Face + Dimensional Shading + Foundation */}
      <g
        onClick={(e) => handleZoneClick('foundation', e)}
        className={interactive ? 'cursor-pointer' : ''}
      >
        <path d={facePath} fill={`url(#skinGrad-${uid})`} />

        {/* Subtle 3D temple, cheek & jaw contour shading */}
        <g clipPath={`url(#faceClip-${uid})`} opacity="0.24">
          <path
            d="M 111 196 C 110 140, 138 112, 180 112 C 154 118, 128 150, 122 200 C 122 246, 146 278, 180 293 C 140 286, 112 242, 111 196 Z"
            fill={character.skinShadow}
          />
          <path
            d="M 249 196 C 250 140, 222 112, 180 112 C 206 118, 232 150, 238 200 C 238 246, 214 278, 180 293 C 220 286, 248 242, 249 196 Z"
            fill={character.skinShadow}
          />
        </g>

        {/* Soft natural chin highlight */}
        <ellipse
          cx="180"
          cy="280"
          rx="14"
          ry="5"
          fill={character.skinHighlight}
          opacity="0.45"
        />

        {foundationSwatch && (
          <g clipPath={`url(#faceClip-${uid})`}>
            <path
              d={facePath}
              fill={`url(#foundGrad-${uid})`}
              opacity={effectiveLook.foundationIntensity * 0.56}
            />
            <ellipse
              cx="180"
              cy="155"
              rx="32"
              ry="14"
              fill="#FFFFFF"
              opacity={effectiveLook.foundationIntensity * 0.16}
              filter={`url(#softBlur-${uid})`}
            />
            <ellipse
              cx="180"
              cy="214"
              rx="5"
              ry="18"
              fill="#FFFFFF"
              opacity={effectiveLook.foundationIntensity * 0.22}
              filter={`url(#eyeBlur-${uid})`}
            />
          </g>
        )}
      </g>

      {/* Optional Freckles / Beauty Mark / Bindi */}
      {character.hasFreckles && !foundationSwatch && (
        <g fill={character.skinShadow} opacity="0.75">
          <circle cx="134" cy="228" r="1.3" />
          <circle cx="141" cy="233" r="1.1" />
          <circle cx="129" cy="234" r="1.2" />
          <circle cx="226" cy="228" r="1.3" />
          <circle cx="219" cy="233" r="1.1" />
          <circle cx="231" cy="234" r="1.2" />
        </g>
      )}
      {character.hasBeautyMark && (
        <circle cx="216" cy="246" r="1.8" fill="#4A2C20" opacity="0.85" />
      )}
      {character.hasBindi && (
        <g>
          <circle cx="180" cy="166" r="3.4" fill="#DC2626" />
          <circle cx="180" cy="166" r="1.4" fill="#FDE047" />
        </g>
      )}

      {/* 7. Blush Layer */}
      <g
        clipPath={`url(#faceClip-${uid})`}
        onClick={(e) => handleZoneClick('blush', e)}
        className={interactive ? 'cursor-pointer' : ''}
      >
        {blushSwatch ? (
          <g opacity={effectiveLook.blushIntensity}>
            <ellipse
              cx="134"
              cy="232"
              rx="25"
              ry="16"
              fill={`url(#blushGrad-${uid})`}
              filter={`url(#softBlur-${uid})`}
            />
            <ellipse
              cx="226"
              cy="232"
              rx="25"
              ry="16"
              fill={`url(#blushGrad-${uid})`}
              filter={`url(#softBlur-${uid})`}
            />
          </g>
        ) : (
          interactive && (
            <g opacity="0">
              <ellipse cx="134" cy="232" rx="26" ry="18" fill="#000" />
              <ellipse cx="226" cy="232" rx="26" ry="18" fill="#000" />
            </g>
          )
        )}
      </g>

      {/* 7b. Highlighter / Glow Layer */}
      {highlighterSwatch && (
        <g
          clipPath={`url(#faceClip-${uid})`}
          opacity={effectiveLook.highlighterIntensity}
          className="pointer-events-none"
        >
          {/* Left & right upper cheekbone glow */}
          <ellipse
            cx="127"
            cy="218"
            rx="18"
            ry="7"
            transform="rotate(-16 127 218)"
            fill={`url(#highGrad-${uid})`}
            filter={`url(#eyeBlur-${uid})`}
          />
          <ellipse
            cx="233"
            cy="218"
            rx="18"
            ry="7"
            transform="rotate(16 233 218)"
            fill={`url(#highGrad-${uid})`}
            filter={`url(#eyeBlur-${uid})`}
          />
          {/* Nose bridge & tip shimmer */}
          <ellipse
            cx="180"
            cy="211"
            rx="3.5"
            ry="13"
            fill={`url(#highGrad-${uid})`}
            filter={`url(#eyeBlur-${uid})`}
          />
          <circle
            cx="180"
            cy="226"
            r="3.2"
            fill="#FFFFFF"
            opacity="0.72"
            filter={`url(#eyeBlur-${uid})`}
          />
          {/* Cupid's bow glow */}
          <ellipse
            cx="180"
            cy="249"
            rx="7"
            ry="2.6"
            fill="#FFFFFF"
            opacity="0.58"
          />
        </g>
      )}

      {/* 7c. Face Gems / Cheek Shimmer */}
      {renderFaceGems()}

      {/* 8. Eyes, Eyeshadow, Eyeliner, Mascara, Brows */}
      <g
        onClick={(e) => {
          const eyeZone: MakeupCategory =
            activeTool === 'eyeliner' ||
            activeTool === 'mascara' ||
            activeTool === 'eyeshadow' ||
            activeTool === 'brows'
              ? activeTool
              : 'eyeshadow';
          handleZoneClick(eyeZone, e);
        }}
        className={interactive ? 'cursor-pointer' : ''}
      >
        {/* Eyeshadow Left & Right */}
        {eyeshadowSwatch && (
          <g opacity={effectiveLook.eyeshadowIntensity} filter={`url(#eyeBlur-${uid})`}>
            <path
              d="M 118 197 C 122 178, 162 178, 168 197 C 158 192, 134 192, 118 197 Z"
              fill={`url(#shadowGrad-${uid})`}
            />
            <path
              d="M 192 197 C 198 178, 238 178, 242 197 C 226 192, 202 192, 192 197 Z"
              fill={`url(#shadowGrad-${uid})`}
            />
          </g>
        )}
        {eyeshadowSwatch?.shimmer && (
          <g opacity={effectiveLook.eyeshadowIntensity * 0.8} fill="#FFFFFF">
            <circle cx="144" cy="187" r="1.4" />
            <circle cx="151" cy="189" r="1" />
            <circle cx="216" cy="187" r="1.4" />
            <circle cx="209" cy="189" r="1" />
          </g>
        )}

        {/* Eyelid crease */}
        {character.eyeShape !== 'graceful' ? (
          <>
            <path
              d="M 124 186 Q 145 178 164 188"
              stroke={character.skinShadow}
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.8"
            />
            <path
              d="M 196 188 Q 215 178 236 186"
              stroke={character.skinShadow}
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.8"
            />
          </>
        ) : (
          <>
            <path
              d="M 125 189 Q 145 183 163 190"
              stroke={character.skinShadow}
              strokeWidth="1"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M 197 190 Q 215 183 235 189"
              stroke={character.skinShadow}
              strokeWidth="1"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
          </>
        )}

        {/* Detailed Left & Right Eyes */}
        {(() => {
          const leftPath =
            character.eyeShape === 'cat'
              ? 'M 121 195 Q 144 186 166 199 Q 144 208 121 195 Z'
              : character.eyeShape === 'graceful'
                ? 'M 122 196 Q 144 189 166 199 Q 144 206 122 196 Z'
                : character.eyeShape === 'almond'
                  ? 'M 122 198 Q 144 187 166 198 Q 144 208 122 198 Z'
                  : 'M 124 198 Q 145 186 165 198 Q 145 210 124 198 Z';

          const leftTopLine =
            character.eyeShape === 'cat'
              ? 'M 121 195 Q 144 186 166 199'
              : character.eyeShape === 'graceful'
                ? 'M 122 196 Q 144 189 166 199'
                : character.eyeShape === 'almond'
                  ? 'M 122 198 Q 144 187 166 198'
                  : 'M 124 198 Q 145 186 165 198';

          const rightPath =
            character.eyeShape === 'cat'
              ? 'M 194 199 Q 216 186 239 195 Q 216 208 194 199 Z'
              : character.eyeShape === 'graceful'
                ? 'M 194 199 Q 216 189 238 196 Q 216 206 194 199 Z'
                : character.eyeShape === 'almond'
                  ? 'M 194 198 Q 216 187 238 198 Q 216 208 194 198 Z'
                  : 'M 195 198 Q 215 186 236 198 Q 215 210 195 198 Z';

          const rightTopLine =
            character.eyeShape === 'cat'
              ? 'M 194 199 Q 216 186 239 195'
              : character.eyeShape === 'graceful'
                ? 'M 194 199 Q 216 189 238 196'
                : character.eyeShape === 'almond'
                  ? 'M 194 198 Q 216 187 238 198'
                  : 'M 195 198 Q 215 186 236 198';

          const irisRadius = character.eyeShape === 'graceful' ? 9.4 : 10.2;

          return (
            <>
              <g>
                <path d={leftPath} fill="#FFFFFF" />
                <circle cx="145" cy="198" r={irisRadius} fill={`url(#irisGrad-${uid})`} />
                <circle cx="145" cy="198" r={irisRadius * 0.72} fill="none" stroke={character.eyeColorInner} strokeWidth="0.8" opacity="0.5" />
                <circle cx="145" cy="198" r="4.8" fill="#170E1F" />
                <circle cx="141.5" cy="194.5" r="3.1" fill="#FFFFFF" />
                <circle cx="148.5" cy="201.5" r="1.3" fill="#FFFFFF" opacity="0.92" />
                {/* Tear-duct corner glint */}
                <circle cx="163.5" cy="198.5" r="1.2" fill="#FFF1F2" opacity="0.85" />
                <path d={leftTopLine} stroke="#3B2335" strokeWidth="1.4" fill="none" opacity="0.55" />
              </g>

              <g>
                <path d={rightPath} fill="#FFFFFF" />
                <circle cx="215" cy="198" r={irisRadius} fill={`url(#irisGrad-${uid})`} />
                <circle cx="215" cy="198" r={irisRadius * 0.72} fill="none" stroke={character.eyeColorInner} strokeWidth="0.8" opacity="0.5" />
                <circle cx="215" cy="198" r="4.8" fill="#170E1F" />
                <circle cx="211.5" cy="194.5" r="3.1" fill="#FFFFFF" />
                <circle cx="218.5" cy="201.5" r="1.3" fill="#FFFFFF" opacity="0.92" />
                <circle cx="196.5" cy="198.5" r="1.2" fill="#FFF1F2" opacity="0.85" />
                <path d={rightTopLine} stroke="#3B2335" strokeWidth="1.4" fill="none" opacity="0.55" />
              </g>
            </>
          );
        })()}

        {/* Eyeliner */}
        {renderEyeliner('left')}
        {renderEyeliner('right')}

        {/* Mascara / Lashes */}
        {renderMascara('left')}
        {renderMascara('right')}

        {/* Eyebrows (tinted by Brows product if selected) */}
        <path
          d="M 120 175 Q 142 164 166 173 Q 143 170 120 175 Z"
          fill={activeBrowColor}
          stroke={activeBrowColor}
          strokeWidth={browSwatch ? '1.8' : '1.4'}
          strokeLinejoin="round"
        />
        <path
          d="M 240 175 Q 218 164 194 173 Q 217 170 240 175 Z"
          fill={activeBrowColor}
          stroke={activeBrowColor}
          strokeWidth={browSwatch ? '1.8' : '1.4'}
          strokeLinejoin="round"
        />
      </g>

      {/* 9. Nose */}
      <g>
        <path
          d="M 177 204 Q 175 216 174 226"
          stroke={character.skinShadow}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.35"
        />
        <path
          d="M 174 228 Q 180 233 186 228"
          stroke={character.skinShadow}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="180" cy="225" r="2.5" fill={character.skinHighlight} opacity="0.7" />
      </g>

      {/* 10. Lips & Lipstick */}
      <g
        onClick={(e) => handleZoneClick('lipstick', e)}
        className={interactive ? 'cursor-pointer' : ''}
      >
        {/* Soft under-lip shadow */}
        <path
          d="M 168 271 Q 180 276 192 271"
          stroke={character.skinShadow}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.45"
        />
        <path
          d="M 157 256 Q 169 247 180 252 Q 191 247 203 256 Q 192 259 180 258 Q 168 259 157 256 Z"
          fill={lipFill}
          opacity={lipOpacity}
          stroke={lipStroke}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M 157 256 Q 180 274 203 256 Q 192 259 180 258 Q 168 259 157 256 Z"
          fill={lipFill}
          opacity={lipOpacity}
          stroke={lipStroke}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <path
          d="M 159 256 Q 180 261 201 256"
          stroke="#5A2830"
          strokeWidth="1.15"
          strokeLinecap="round"
          fill="none"
          opacity="0.48"
        />
        <path
          d="M 171 264 Q 180 267 189 264"
          stroke="#FFFFFF"
          strokeWidth={lipstickSwatch?.shimmer ? '2.6' : '1.6'}
          strokeLinecap="round"
          fill="none"
          opacity={lipstickSwatch ? 0.74 : 0.35}
        />
        {lipstickSwatch?.secondaryColor && (
          <g opacity={lipOpacity * 0.9} fill={lipstickSwatch.secondaryColor}>
            <circle cx="171" cy="262" r="1.1" />
            <circle cx="180" cy="264" r="1.3" />
            <circle cx="188" cy="261" r="1" />
            <circle cx="175" cy="254" r="0.9" />
            <circle cx="185" cy="254" r="0.9" />
          </g>
        )}
      </g>

      {/* 11. Front Hair / Bangs */}
      {renderFrontHair()}

      {/* 12. Headwear / Hair Accessories */}
      {renderHeadwear()}
    </svg>
  );
};
