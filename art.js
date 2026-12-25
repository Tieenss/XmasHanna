// Hand-drawn cozy storybook SVG artwork & sample Polaroid illustrations
window.XmasArt = (function () {
  const INK = '#3b2e2a';

  function sleighSvg() {
    return `
    <svg viewBox="0 0 240 105" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Reins -->
      <path d="M98 63 Q125 56 155 58" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M98 68 Q145 64 198 62" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>

      <!-- Runners -->
      <path d="M18 90 L94 90 Q106 90 106 80" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="36" y1="81" x2="36" y2="90" stroke="${INK}" stroke-width="3"/>
      <line x1="78" y1="81" x2="78" y2="90" stroke="${INK}" stroke-width="3"/>

      <!-- Santa inside sleigh -->
      <g transform="translate(36, 16)">
        <!-- Hat -->
        <path d="M14 22 C12 6, 36 3, 44 16 L49 12" fill="#d9534f" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="50" cy="12" r="5" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>
        <rect x="11" y="19" width="33" height="8" rx="4" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>
        <!-- Face -->
        <circle cx="27" cy="36" r="14" fill="#fddcc5" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="23" cy="34" r="1.8" fill="${INK}"/>
        <circle cx="32" cy="34" r="1.8" fill="${INK}"/>
        <ellipse cx="19" cy="38" rx="2.6" ry="1.6" fill="#f39c9c"/>
        <ellipse cx="36" cy="38" rx="2.6" ry="1.6" fill="#f39c9c"/>
        <!-- Beard -->
        <path d="M14 39 C13 53, 42 53, 41 39 C36 43, 19 43, 14 39 Z" fill="#fffaf0" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Smile -->
        <path d="M25 40 Q27.5 43 30 40" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- Sleigh Body -->
      <path d="M16 48 C14 75, 24 83, 44 83 L86 83 C98 83, 102 70, 96 58 L74 58 C68 58, 66 48, 52 48 Z"
            fill="#d9534f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M16 48 C24 45, 36 47, 52 48" stroke="#f8d882" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Little white heart on sleigh -->
      <path d="M58 68 C58 65, 53 65, 53 68 C53 71, 58 74, 58 74 C58 74, 63 71, 63 68 C63 65, 58 65, 58 68 Z" fill="#fffaf0"/>

      <!-- Reindeer 1 (back) -->
      <g transform="translate(122, 34)">
        <!-- Antlers -->
        <path d="M30 14 L28 3 M28 9 L23 6 M36 14 L39 3 M38 9 L43 6" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Legs -->
        <path d="M10 42 L6 56 M20 44 L19 57 M32 42 L35 56" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <!-- Tail -->
        <ellipse cx="4" cy="30" rx="4" ry="3" fill="#c78d65" stroke="${INK}" stroke-width="2.2"/>
        <!-- Body -->
        <ellipse cx="20" cy="36" rx="16" ry="11" fill="#c78d65" stroke="${INK}" stroke-width="2.8"/>
        <!-- Scarf -->
        <path d="M26 26 Q33 32 38 26" stroke="#d9534f" stroke-width="4" stroke-linecap="round"/>
        <!-- Head -->
        <ellipse cx="36" cy="22" rx="11" ry="10" fill="#c78d65" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="38" cy="20" r="1.8" fill="${INK}"/>
        <circle cx="46" cy="24" r="3.8" fill="#e56b6f" stroke="${INK}" stroke-width="2"/>
      </g>

      <!-- Reindeer 2 (front) -->
      <g transform="translate(174, 30)">
        <!-- Antlers -->
        <path d="M30 14 L28 3 M28 9 L23 6 M36 14 L39 3 M38 9 L43 6" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Legs -->
        <path d="M10 42 L5 56 M20 44 L21 57 M32 42 L38 54" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <!-- Tail -->
        <ellipse cx="4" cy="30" rx="4" ry="3" fill="#b97d56" stroke="${INK}" stroke-width="2.2"/>
        <!-- Body -->
        <ellipse cx="20" cy="36" rx="16" ry="11" fill="#b97d56" stroke="${INK}" stroke-width="2.8"/>
        <!-- Collar -->
        <path d="M26 26 Q33 32 38 26" stroke="#79a88e" stroke-width="4" stroke-linecap="round"/>
        <!-- Head -->
        <ellipse cx="36" cy="22" rx="11" ry="10" fill="#b97d56" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="38" cy="20" r="1.8" fill="${INK}"/>
        <circle cx="46" cy="24" r="4" fill="#d94e4e" stroke="${INK}" stroke-width="2"/>
      </g>
    </svg>`;
  }

  function houseSvg(opts = {}) {
    const showMatArrow = opts.showMatArrow !== false;
    const showRoofCat = opts.showRoofCat !== false;
    return `
    <svg viewBox="0 0 430 390" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Distant Snowy Hills -->
      <path d="M0 320 Q95 265 200 305 Q320 260 430 300 L430 390 L0 390 Z" fill="#c5d7e3" stroke="${INK}" stroke-width="2.5"/>
      <path d="M0 345 Q130 320 250 340 Q360 320 430 345 L430 390 L0 390 Z" fill="#f8f7f2" stroke="${INK}" stroke-width="2.5"/>

      <!-- Left Pine Tree -->
      <g transform="translate(-8, 228)">
        <polygon points="44,12 10,65 78,65" fill="#7fa896" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="44,45 4,102 84,102" fill="#6d9986" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="44,78 0,136 88,136" fill="#5d8976" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M44 12 L28 36 Q44 42 60 36 Z" fill="#f8f7f2" stroke="${INK}" stroke-width="2"/>
      </g>

      <!-- Right Pine Tree -->
      <g transform="translate(362, 238)">
        <polygon points="36,10 8,58 64,58" fill="#7fa896" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
        <polygon points="36,42 2,96 70,96" fill="#6d9986" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
      </g>

      <!-- House Walls -->
      <rect x="64" y="182" width="294" height="176" rx="8" fill="#e5a89b" stroke="${INK}" stroke-width="3.2"/>
      <!-- Subtle bricks on wall -->
      <line x1="82" y1="214" x2="108" y2="214" stroke="#cb8e81" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="305" y1="224" x2="338" y2="224" stroke="#cb8e81" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="88" y1="316" x2="118" y2="316" stroke="#cb8e81" stroke-width="2.5" stroke-linecap="round"/>

      <!-- Windows -->
      <g>
        <path d="M90 250 C90 232, 140 232, 140 250 L140 296 L90 296 Z" fill="#f9d876" stroke="${INK}" stroke-width="3"/>
        <line x1="115" y1="237" x2="115" y2="296" stroke="${INK}" stroke-width="2.6"/>
        <line x1="90" y1="266" x2="140" y2="266" stroke="${INK}" stroke-width="2.6"/>
      </g>
      <g>
        <path d="M294 250 C294 232, 336 232, 336 250 L336 296 L294 296 Z" fill="#f9d876" stroke="${INK}" stroke-width="3"/>
        <line x1="315" y1="237" x2="315" y2="296" stroke="${INK}" stroke-width="2.6"/>
        <line x1="294" y1="266" x2="336" y2="266" stroke="${INK}" stroke-width="2.6"/>
      </g>

      <!-- Door -->
      <path d="M180 264 C180 236, 244 236, 244 264 L244 358 L180 358 Z" fill="#79a88e" stroke="${INK}" stroke-width="3.2"/>
      <!-- Wreath -->
      <circle cx="212" cy="285" r="14" fill="none" stroke="#4d7c60" stroke-width="7"/>
      <circle cx="212" cy="285" r="14" fill="none" stroke="${INK}" stroke-width="2.2"/>
      <circle cx="212" cy="272" r="3.5" fill="#d9534f"/>
      <!-- Door handle -->
      <circle cx="232" cy="312" r="3.5" fill="#f8d882" stroke="${INK}" stroke-width="2"/>
      <!-- Doorstep -->
      <rect x="166" y="352" width="92" height="14" rx="5" fill="#c98e6b" stroke="${INK}" stroke-width="2.8"/>

      <!-- Fairy Lights under eaves -->
      <path d="M62 204 Q118 220 170 206 Q230 222 290 206 Q335 218 360 202" stroke="${INK}" stroke-width="2.2" fill="none"/>
      <circle cx="92" cy="212" r="5" fill="#f9d876" stroke="${INK}" stroke-width="2"/>
      <circle cx="132" cy="214" r="5" fill="#ee7b7b" stroke="${INK}" stroke-width="2"/>
      <circle cx="174" cy="208" r="5" fill="#92d1b3" stroke="${INK}" stroke-width="2"/>
      <circle cx="218" cy="214" r="5" fill="#f9d876" stroke="${INK}" stroke-width="2"/>
      <circle cx="262" cy="212" r="5" fill="#9cc9e8" stroke="${INK}" stroke-width="2"/>
      <circle cx="304" cy="209" r="5" fill="#ee7b7b" stroke="${INK}" stroke-width="2"/>
      <circle cx="342" cy="209" r="5" fill="#f9d876" stroke="${INK}" stroke-width="2"/>

      <!-- Roof -->
      <path d="M36 186 L92 104 L338 104 L394 186 C380 198, 355 196, 344 188 C330 198, 304 198, 290 188 C276 198, 250 198, 236 188 C222 198, 196 198, 182 188 C168 198, 142 198, 128 188 C114 198, 88 198, 74 188 C62 196, 46 196, 36 186 Z"
            fill="#d66b6b" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <!-- Scallop tile lines -->
      <path d="M78 148 Q98 158 118 148 Q138 158 158 148 Q178 158 198 148 Q218 158 238 148 Q258 158 278 148 Q298 158 318 148 Q338 158 358 148"
            stroke="#b45050" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M58 170 Q80 180 102 170 Q124 180 146 170 Q168 180 190 170 Q212 180 234 170 Q256 180 278 170 Q300 180 322 170 Q344 180 366 170"
            stroke="#b45050" stroke-width="2.4" fill="none" stroke-linecap="round"/>

      <!-- Snow cap on top ridge -->
      <path d="M84 106 C100 94, 326 94, 342 106 C348 116, 330 122, 314 117 C296 125, 272 122, 254 116 C234 124, 206 122, 188 115 C166 124, 136 122, 118 116 C100 122, 80 116, 84 106 Z"
            fill="#f8f7f2" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>

      <!-- Landing Mat on left side of roof -->
      <g transform="translate(108, 88)">
        <rect x="0" y="6" width="68" height="14" rx="5" fill="#fbf4e2" stroke="${INK}" stroke-width="2.6"/>
        <path d="M12 6 L12 20 M56 6 L56 20" stroke="#d9534f" stroke-width="4"/>
        <circle cx="34" cy="13" r="3" fill="#d9534f"/>
        ${showMatArrow ? `
          <g transform="translate(22, -32)">
            <path d="M12 0 L12 22 M5 15 L12 23 L19 15" stroke="#f8d882" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        ` : ''}
      </g>

      ${showRoofCat ? `
      <!-- Sleeping Cat on roof (static for intro) -->
      <g transform="translate(212, 74)">
        <ellipse cx="26" cy="23" rx="19" ry="12" fill="#e8aa66" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="14" cy="18" r="10" fill="#e8aa66" stroke="${INK}" stroke-width="2.6"/>
        <polygon points="7,12 10,4 15,10" fill="#e8aa66" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="16,10 21,4 23,12" fill="#e8aa66" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M10 18 Q12 20 14 18 M16 18 Q18 20 20 18" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
        <text x="34" y="6" fill="#fffaf0" font-size="13" font-weight="700">Z</text>
        <text x="44" y="-3" fill="#fffaf0" font-size="10" font-weight="700">z</text>
      </g>` : ''}

      <!-- Chimney on right -->
      <g transform="translate(274, 46)">
        <rect x="6" y="18" width="56" height="82" fill="#c7786a" stroke="${INK}" stroke-width="3"/>
        <line x1="6" y1="40" x2="62" y2="40" stroke="${INK}" stroke-width="2"/>
        <line x1="6" y1="62" x2="62" y2="62" stroke="${INK}" stroke-width="2"/>
        <line x1="34" y1="18" x2="34" y2="40" stroke="${INK}" stroke-width="2"/>
        <line x1="22" y1="40" x2="22" y2="62" stroke="${INK}" stroke-width="2"/>
        <line x1="46" y1="40" x2="46" y2="62" stroke="${INK}" stroke-width="2"/>
        <!-- Rim + snow -->
        <rect x="0" y="6" width="68" height="15" rx="5" fill="#b76659" stroke="${INK}" stroke-width="3"/>
        <path d="M2 10 C12 0, 56 0, 66 10 C60 15, 48 12, 34 15 C20 12, 8 15, 2 10 Z" fill="#f8f7f2" stroke="${INK}" stroke-width="2.4"/>
      </g>

      <!-- Cute Snowman on right -->
      <g transform="translate(332, 310)">
        <circle cx="24" cy="46" r="18" fill="#f8f7f2" stroke="${INK}" stroke-width="2.6"/>
        <circle cx="24" cy="20" r="13" fill="#f8f7f2" stroke="${INK}" stroke-width="2.6"/>
        <!-- Hat -->
        <rect x="14" y="2" width="20" height="10" rx="2" fill="#4f6d8a" stroke="${INK}" stroke-width="2.2"/>
        <line x1="10" y1="12" x2="38" y2="12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        <!-- Scarf -->
        <path d="M13 30 Q24 35 35 30" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>
        <!-- Face -->
        <circle cx="20" cy="18" r="1.7" fill="${INK}"/>
        <circle cx="28" cy="18" r="1.7" fill="${INK}"/>
        <polygon points="24,20 33,22 24,24" fill="#eb8a44" stroke="${INK}" stroke-width="1.4"/>
        <!-- Stick arms -->
        <path d="M8 42 L-3 34 M40 42 L51 35" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  function moonSvg() {
    return `
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="38" fill="#fce494" stroke="${INK}" stroke-width="3"/>
      <circle cx="34" cy="36" r="5" fill="#f5d576"/>
      <circle cx="66" cy="64" r="7" fill="#f5d576"/>
      <path d="M35 48 Q40 53 45 48" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M55 48 Q60 53 65 48" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="32" cy="55" rx="4.5" ry="2.6" fill="#f5a5a5"/>
      <ellipse cx="68" cy="55" rx="4.5" ry="2.6" fill="#f5a5a5"/>
      <path d="M46 57 Q50 61 54 57" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;
  }

  function parachuteSantaSvg() {
    return `
    <svg viewBox="0 0 130 165" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Bear ears -->
      <circle cx="28" cy="24" r="14" fill="#b7835a" stroke="${INK}" stroke-width="3"/>
      <circle cx="28" cy="24" r="7" fill="#e5c1a1"/>
      <circle cx="102" cy="24" r="14" fill="#b7835a" stroke="${INK}" stroke-width="3"/>
      <circle cx="102" cy="24" r="7" fill="#e5c1a1"/>
      <!-- Bear canopy -->
      <path d="M12 66 C12 22, 118 22, 118 66 C100 58, 86 66, 65 60 C44 66, 30 58, 12 66 Z"
            fill="#b7835a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <!-- Bear face -->
      <circle cx="48" cy="40" r="3" fill="${INK}"/>
      <circle cx="82" cy="40" r="3" fill="${INK}"/>
      <ellipse cx="65" cy="48" rx="12" ry="9" fill="#f2dec4" stroke="${INK}" stroke-width="2.2"/>
      <ellipse cx="65" cy="45" rx="4" ry="2.8" fill="${INK}"/>
      <path d="M61 51 Q65 54 69 51" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>

      <!-- Strings -->
      <line x1="22" y1="64" x2="56" y2="112" stroke="#f8f7f2" stroke-width="2"/>
      <line x1="48" y1="62" x2="62" y2="112" stroke="#f8f7f2" stroke-width="2"/>
      <line x1="82" y1="62" x2="68" y2="112" stroke="#f8f7f2" stroke-width="2"/>
      <line x1="108" y1="64" x2="74" y2="112" stroke="#f8f7f2" stroke-width="2"/>

      <!-- Santa hanging -->
      <g transform="translate(26, 86)">
        <!-- Gift sack -->
        <ellipse cx="16" cy="48" rx="13" ry="15" fill="#d9a66c" stroke="${INK}" stroke-width="2.6"/>
        <!-- Body -->
        <rect x="24" y="34" width="32" height="28" rx="12" fill="#d9534f" stroke="${INK}" stroke-width="2.8"/>
        <rect x="24" y="45" width="32" height="6" fill="${INK}"/>
        <rect x="36" y="44" width="8" height="8" rx="1.5" fill="#f8d882" stroke="${INK}" stroke-width="1.8"/>
        <!-- Feet -->
        <ellipse cx="32" cy="65" rx="6" ry="4" fill="${INK}"/>
        <ellipse cx="48" cy="65" rx="6" ry="4" fill="${INK}"/>
        <!-- Head -->
        <circle cx="40" cy="24" r="14" fill="#fddcc5" stroke="${INK}" stroke-width="2.8"/>
        <!-- Hat -->
        <path d="M26 17 C26 2, 52 2, 56 16 L62 12" fill="#d9534f" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="63" cy="12" r="4.5" fill="#fffaf0" stroke="${INK}" stroke-width="2.2"/>
        <rect x="24" y="13" width="32" height="7" rx="3.5" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/>
        <!-- Face -->
        <circle cx="35" cy="24" r="1.8" fill="${INK}"/>
        <circle cx="45" cy="24" r="1.8" fill="${INK}"/>
        <path d="M27 28 C27 42, 53 42, 53 28 C46 32, 34 32, 27 28 Z" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/>
      </g>
    </svg>`;
  }

  function santaWalkSvg(withCat = false) {
    return `
    <svg viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Sack -->
      <ellipse cx="22" cy="58" rx="14" ry="17" fill="#d9a66c" stroke="${INK}" stroke-width="2.8"/>
      ${withCat ? `
      <!-- Cute Cat riding on Santa's sack -->
      <g transform="translate(8, 22)">
        <ellipse cx="14" cy="24" rx="11" ry="12" fill="#e8aa66" stroke="${INK}" stroke-width="2.4"/>
        <circle cx="14" cy="13" r="9" fill="#e8aa66" stroke="${INK}" stroke-width="2.4"/>
        <polygon points="7,8 9,1 13,6" fill="#e8aa66" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="15,6 19,1 21,8" fill="#e8aa66" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="11" cy="13" r="1.5" fill="${INK}"/>
        <circle cx="17" cy="13" r="1.5" fill="${INK}"/>
        <path d="M12.5 16 Q14 18 15.5 16" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>
      </g>` : ''}

      <!-- Body -->
      <rect x="30" y="42" width="38" height="32" rx="14" fill="#d9534f" stroke="${INK}" stroke-width="2.8"/>
      <rect x="30" y="56" width="38" height="6" fill="${INK}"/>
      <rect x="44" y="55" width="10" height="8" rx="1.5" fill="#f8d882" stroke="${INK}" stroke-width="1.8"/>
      <!-- Boots -->
      <ellipse cx="40" cy="77" rx="7" ry="4.5" fill="${INK}"/>
      <ellipse cx="58" cy="77" rx="7" ry="4.5" fill="${INK}"/>
      <!-- Head -->
      <circle cx="49" cy="30" r="16" fill="#fddcc5" stroke="${INK}" stroke-width="2.8"/>
      <!-- Hat -->
      <path d="M33 21 C34 4, 62 4, 66 20 L73 16" fill="#d9534f" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="74" cy="16" r="5" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/>
      <rect x="31" y="18" width="36" height="8" rx="4" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>
      <!-- Eyes + Blush + Beard -->
      <circle cx="43" cy="30" r="2" fill="${INK}"/>
      <circle cx="55" cy="30" r="2" fill="${INK}"/>
      <ellipse cx="38" cy="34" rx="2.8" ry="1.8" fill="#f39c9c"/>
      <ellipse cx="60" cy="34" rx="2.8" ry="1.8" fill="#f39c9c"/>
      <path d="M34 35 C34 50, 64 50, 64 35 C56 40, 42 40, 34 35 Z" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/>
    </svg>`;
  }

  function catSvg(awake = false) {
    if (!awake) {
      return `
      <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="44" cy="40" rx="22" ry="13" fill="#e8aa66" stroke="${INK}" stroke-width="2.8"/>
        <path d="M62 38 C72 34, 72 48, 58 48" stroke="#e8aa66" stroke-width="6" stroke-linecap="round"/>
        <path d="M62 38 C72 34, 72 48, 58 48" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="28" cy="34" r="12" fill="#e8aa66" stroke="${INK}" stroke-width="2.8"/>
        <polygon points="19,27 22,17 28,24" fill="#e8aa66" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="29,24 35,17 37,27" fill="#e8aa66" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M22 34 Q24.5 36.5 27 34 M30 34 Q32.5 36.5 35 34" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
        <text x="50" y="18" fill="#fffaf0" font-size="14" font-weight="700">Z</text>
        <text x="61" y="10" fill="#fffaf0" font-size="11" font-weight="700">z</text>
      </svg>`;
    }
    return `
    <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="44" cy="42" rx="18" ry="13" fill="#e8aa66" stroke="${INK}" stroke-width="2.8"/>
      <path d="M60 40 C70 28, 74 36, 65 44" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="30" cy="28" r="13" fill="#e8aa66" stroke="${INK}" stroke-width="2.8"/>
      <polygon points="20,20 22,10 29,17" fill="#e8aa66" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <polygon points="31,17 38,10 40,20" fill="#e8aa66" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="25" cy="28" r="2.2" fill="${INK}"/>
      <circle cx="35" cy="28" r="2.2" fill="${INK}"/>
      <ellipse cx="21" cy="31" rx="2.5" ry="1.5" fill="#f39c9c"/>
      <ellipse cx="39" cy="31" rx="2.5" ry="1.5" fill="#f39c9c"/>
      <path d="M27 32 Q30 35 33 32" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  function roomBgSvg() {
    return `
    <svg viewBox="0 0 430 820" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Floor -->
      <rect x="0" y="640" width="430" height="180" fill="#e7d7bf" stroke="${INK}" stroke-width="3"/>
      <!-- Red Rug -->
      <ellipse cx="215" cy="742" rx="198" ry="62" fill="#d97a73" stroke="${INK}" stroke-width="3"/>
      <ellipse cx="215" cy="742" rx="172" ry="48" fill="none" stroke="#e9a09a" stroke-width="3" stroke-dasharray="10 8"/>

      <!-- Chimney column -->
      <rect x="74" y="0" width="136" height="440" fill="#c77e71" stroke="${INK}" stroke-width="3"/>
      <path d="M74 60 H210 M74 120 H210 M74 180 H210 M74 240 H210 M74 300 H210 M74 360 H210" stroke="#9e5a4e" stroke-width="2"/>
      <path d="M142 0 V60 M108 60 V120 M176 60 V120 M142 120 V180 M108 180 V240 M176 180 V240 M142 240 V300 M108 300 V360 M176 300 V360" stroke="#9e5a4e" stroke-width="2"/>

      <!-- Fireplace body -->
      <rect x="44" y="454" width="194" height="206" rx="6" fill="#d48c7e" stroke="${INK}" stroke-width="3.2"/>
      <!-- Mantle -->
      <rect x="30" y="432" width="222" height="26" rx="8" fill="#79a88e" stroke="${INK}" stroke-width="3.2"/>
      <!-- Fireplace opening -->
      <path d="M76 660 L76 544 C76 502, 206 502, 206 544 L206 660 Z" fill="#5e4b47" stroke="${INK}" stroke-width="3.2"/>
      <path d="M90 660 L90 554 C90 520, 192 520, 192 554 L192 660 Z" fill="#f7e8d4" stroke="${INK}" stroke-width="2.5"/>

      <!-- Stockings -->
      <g transform="translate(66, 456)">
        <path d="M4 0 H24 V36 C24 46, 8 48, 2 44 C-4 40, -2 30, 4 28 Z" fill="#d9534f" stroke="${INK}" stroke-width="2.5"/>
        <rect x="2" y="0" width="24" height="8" rx="3" fill="#fffaf0" stroke="${INK}" stroke-width="2.2"/>
      </g>
      <g transform="translate(106, 456)">
        <path d="M4 0 H24 V36 C24 46, 8 48, 2 44 C-4 40, -2 30, 4 28 Z" fill="#79a88e" stroke="${INK}" stroke-width="2.5"/>
        <rect x="2" y="0" width="24" height="8" rx="3" fill="#fffaf0" stroke="${INK}" stroke-width="2.2"/>
      </g>

      <!-- Small side gift box on right corner -->
      <g transform="translate(362, 650)">
        <rect x="0" y="14" width="54" height="44" rx="5" fill="#d2e4f0" stroke="${INK}" stroke-width="2.8"/>
        <rect x="22" y="14" width="10" height="44" fill="#6f9ec2" stroke="${INK}" stroke-width="2"/>
        <rect x="-4" y="6" width="62" height="12" rx="4" fill="#e5f1f8" stroke="${INK}" stroke-width="2.8"/>
      </g>
    </svg>`;
  }

  function treeSvg() {
    const ornaments = [
      { idx: 0, cx: 120, cy: 132, color: '#ee6c6c' },
      { idx: 1, cx: 88, cy: 174, color: '#f9d876' },
      { idx: 2, cx: 152, cy: 186, color: '#8ac6e8' },
      { idx: 3, cx: 74, cy: 232, color: '#f3a6b8' },
      { idx: 4, cx: 126, cy: 244, color: '#f8b96a' },
      { idx: 5, cx: 170, cy: 256, color: '#a2d9a8' }
    ];

    return `
    <svg viewBox="0 0 240 330" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Trunk -->
      <rect x="105" y="280" width="30" height="42" rx="6" fill="#a87353" stroke="${INK}" stroke-width="3"/>
      <!-- Tree Layers -->
      <path d="M120 44 L54 152 Q120 166 186 152 Z" fill="#7fa88e" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M120 104 L36 220 Q120 238 204 220 Z" fill="#749e84" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M120 166 L20 286 Q120 306 220 286 Z" fill="#6a957a" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>

      <!-- Cute Face on Tree -->
      <circle cx="104" cy="204" r="3.2" fill="${INK}"/>
      <circle cx="136" cy="204" r="3.2" fill="${INK}"/>
      <ellipse cx="95" cy="210" rx="5" ry="2.8" fill="#f3a6a6"/>
      <ellipse cx="145" cy="210" rx="5" ry="2.8" fill="#f3a6a6"/>
      <path d="M114 208 Q120 214 126 208" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>

      <!-- Star on top -->
      <polygon class="tree-star" id="tree-star"
        points="120,10 128,28 148,30 133,43 137,62 120,52 103,62 107,43 92,30 112,28"
        fill="#dcd7cc" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>

      <!-- 6 Tappable Ornaments -->
      ${ornaments
        .map(
          (o) => `
        <g class="ornament-hit" data-idx="${o.idx}" data-color="${o.color}">
          <circle cx="${o.cx}" cy="${o.cy}" r="14" fill="#d8d4c8" stroke="${INK}" stroke-width="2.8"/>
          <circle cx="${o.cx - 4}" cy="${o.cy - 4}" r="3.2" fill="#ffffff" opacity="0.65"/>
        </g>`
        )
        .join('')}
    </svg>`;
  }

  function giftBoxSvg() {
    return `
    <svg viewBox="0 0 140 135" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Ribbon Bow -->
      <path d="M70 36 C46 10, 26 24, 42 40 C50 46, 62 42, 70 38 Z" fill="#d9534f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M70 36 C94 10, 114 24, 98 40 C90 46, 78 42, 70 38 Z" fill="#d9534f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="70" cy="36" r="7" fill="#e56b6f" stroke="${INK}" stroke-width="2.8"/>
      <!-- Lid -->
      <rect x="14" y="38" width="112" height="22" rx="6" fill="#fffaf0" stroke="${INK}" stroke-width="3.2"/>
      <!-- Box Body -->
      <rect x="20" y="60" width="100" height="66" rx="8" fill="#fbf4e6" stroke="${INK}" stroke-width="3.2"/>
      <!-- Vertical Ribbon -->
      <rect x="61" y="38" width="18" height="88" fill="#d9534f" stroke="${INK}" stroke-width="2.8"/>
      <!-- Horizontal Ribbon -->
      <rect x="20" y="84" width="100" height="15" fill="#d9534f" stroke="${INK}" stroke-width="2.6"/>
      <!-- Cute dots -->
      <circle cx="38" cy="72" r="3" fill="#f8d882"/>
      <circle cx="102" cy="72" r="3" fill="#92d1b3"/>
      <circle cx="38" cy="112" r="3" fill="#9cc9e8"/>
      <circle cx="102" cy="112" r="3" fill="#f3a6b8"/>
    </svg>`;
  }

  function letterBuddiesSvg() {
    return `
    <svg viewBox="0 0 180 95" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Cute Bear (left) -->
      <g transform="translate(18, 26)">
        <circle cx="14" cy="14" r="10" fill="#b7835a" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="56" cy="14" r="10" fill="#b7835a" stroke="${INK}" stroke-width="2.8"/>
        <circle cx="35" cy="34" r="24" fill="#b7835a" stroke="${INK}" stroke-width="3"/>
        <circle cx="26" cy="30" r="2.6" fill="${INK}"/>
        <circle cx="44" cy="30" r="2.6" fill="${INK}"/>
        <ellipse cx="35" cy="38" rx="9" ry="7" fill="#f2dec4"/>
        <ellipse cx="35" cy="36" rx="3.2" ry="2.2" fill="${INK}"/>
        <path d="M32 41 Q35 44 38 41" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
        <!-- Scarf -->
        <rect x="14" y="52" width="42" height="10" rx="5" fill="#d9534f" stroke="${INK}" stroke-width="2.5"/>
      </g>

      <!-- Cute Bunny (right) -->
      <g transform="translate(92, 6)">
        <!-- Long ears -->
        <ellipse cx="26" cy="24" rx="8" ry="22" transform="rotate(-10 26 24)" fill="#fffaf0" stroke="${INK}" stroke-width="2.8"/>
        <ellipse cx="26" cy="25" rx="4" ry="14" transform="rotate(-10 26 25)" fill="#f7c8cf"/>
        <ellipse cx="50" cy="24" rx="8" ry="22" transform="rotate(10 50 24)" fill="#fffaf0" stroke="${INK}" stroke-width="2.8"/>
        <ellipse cx="50" cy="25" rx="4" ry="14" transform="rotate(10 50 25)" fill="#f7c8cf"/>
        <!-- Head -->
        <circle cx="38" cy="54" r="23" fill="#fffaf0" stroke="${INK}" stroke-width="3"/>
        <circle cx="30" cy="50" r="2.6" fill="${INK}"/>
        <circle cx="46" cy="50" r="2.6" fill="${INK}"/>
        <ellipse cx="23" cy="56" rx="4.2" ry="2.5" fill="#f5a5a5"/>
        <ellipse cx="53" cy="56" rx="4.2" ry="2.5" fill="#f5a5a5"/>
        <path d="M35 56 Q38 59 41 56" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
        <!-- Scarf -->
        <rect x="17" y="72" width="42" height="10" rx="5" fill="#f8d882" stroke="${INK}" stroke-width="2.5"/>
      </g>

      <!-- Little floating heart between them -->
      <path d="M90 28 C90 22, 82 22, 82 28 C82 34, 90 39, 90 39 C90 39, 98 34, 98 28 C98 22, 90 22, 90 28 Z"
            fill="#e56b6f" stroke="${INK}" stroke-width="2.2"/>
    </svg>`;
  }

  // 8 adorable cozy hand-drawn sample Polaroid illustrations (offline SVG data URLs)
  function samplePhotoDataUrl(idx) {
    const scenes = [
      // 0: Hot Cocoa Date
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#fce8d5"/>
        <circle cx="150" cy="120" r="88" fill="#f9d8a7" opacity="0.5"/>
        <rect x="0" y="210" width="300" height="90" fill="#d9a679"/>
        <!-- Mug 1 -->
        <rect x="65" y="152" width="68" height="72" rx="12" fill="#e56b6f" stroke="${INK}" stroke-width="5"/>
        <path d="M133 170 C152 170, 152 206, 133 206" fill="none" stroke="${INK}" stroke-width="5"/>
        <path d="M85 138 Q90 120 85 106 M106 138 Q112 120 106 106" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <!-- Mug 2 -->
        <rect x="165" y="156" width="68" height="68" rx="12" fill="#79a88e" stroke="${INK}" stroke-width="5"/>
        <path d="M233 174 C252 174, 252 208, 233 208" fill="none" stroke="${INK}" stroke-width="5"/>
        <path d="M188 140 Q193 122 188 108 M208 140 Q214 122 208 108" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <path d="M150 96 C150 84, 134 84, 134 96 C134 108, 150 118, 150 118 C150 118, 166 108, 166 96 C166 84, 150 84, 150 96 Z" fill="#e56b6f" stroke="${INK}" stroke-width="4"/>
      </svg>`,
      // 1: Walking in Snowy Park
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#b8d4e6"/>
        <circle cx="236" cy="64" r="30" fill="#fce494" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="150" cy="270" rx="185" ry="70" fill="#f8f7f2" stroke="${INK}" stroke-width="4"/>
        <polygon points="56,110 20,210 92,210" fill="#749e84" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="244,120 212,210 276,210" fill="#749e84" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Two cute characters holding hands -->
        <circle cx="122" cy="170" r="20" fill="#fddcc5" stroke="${INK}" stroke-width="4"/>
        <rect x="106" y="190" width="32" height="44" rx="12" fill="#e56b6f" stroke="${INK}" stroke-width="4"/>
        <circle cx="176" cy="174" r="19" fill="#fddcc5" stroke="${INK}" stroke-width="4"/>
        <rect x="160" y="193" width="32" height="41" rx="12" fill="#f8d882" stroke="${INK}" stroke-width="4"/>
        <path d="M138 206 Q150 214 160 206" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      </svg>`,
      // 2: Cozy Cat Cafe
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#f5e3c8"/>
        <rect x="35" y="42" width="230" height="160" rx="14" fill="#fffaf0" stroke="${INK}" stroke-width="5"/>
        <!-- Big cute cat face -->
        <polygon points="95,126 104,78 134,108" fill="#e8aa66" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="205,126 196,78 166,108" fill="#e8aa66" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="150" cy="155" r="58" fill="#e8aa66" stroke="${INK}" stroke-width="5"/>
        <circle cx="130" cy="150" r="6" fill="${INK}"/>
        <circle cx="170" cy="150" r="6" fill="${INK}"/>
        <ellipse cx="116" cy="164" rx="9" ry="5" fill="#f39c9c"/>
        <ellipse cx="184" cy="164" rx="9" ry="5" fill="#f39c9c"/>
        <path d="M142 164 Q150 174 158 164" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
        <text x="150" y="256" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="${INK}">Meow ~ ♡</text>
      </svg>`,
      // 3: Starry Night Together
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#355573"/>
        <circle cx="62" cy="58" r="4" fill="#fffaf0"/><circle cx="110" cy="40" r="3" fill="#fce494"/>
        <circle cx="210" cy="52" r="5" fill="#fce494"/><circle cx="250" cy="95" r="3.5" fill="#fffaf0"/>
        <circle cx="78" cy="112" r="3" fill="#fffaf0"/>
        <circle cx="150" cy="95" r="34" fill="#fce494" stroke="${INK}" stroke-width="4"/>
        <path d="M0 230 Q150 175 300 230 L300 300 L0 300 Z" fill="#507a6d" stroke="${INK}" stroke-width="4"/>
        <!-- Bear & Bunny silhouettes -->
        <circle cx="122" cy="200" r="24" fill="#b7835a" stroke="${INK}" stroke-width="4"/>
        <circle cx="176" cy="200" r="24" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="168" cy="166" rx="7" ry="18" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="184" cy="166" rx="7" ry="18" fill="#fffaf0" stroke="${INK}" stroke-width="4"/>
      </svg>`,
      // 4: Ice Cream & Sunshine
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#fde3e3"/>
        <circle cx="150" cy="150" r="100" fill="#fff5e4"/>
        <polygon points="150,258 106,160 194,160" fill="#e5b378" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="124" cy="144" r="34" fill="#f3a6b8" stroke="${INK}" stroke-width="5"/>
        <circle cx="176" cy="144" r="34" fill="#a8d8c0" stroke="${INK}" stroke-width="5"/>
        <circle cx="150" cy="108" r="34" fill="#fce494" stroke="${INK}" stroke-width="5"/>
        <circle cx="150" cy="68" r="11" fill="#e56b6f" stroke="${INK}" stroke-width="4"/>
      </svg>`,
      // 5: Sunny Meadow Picnic
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#c9e6f5"/>
        <circle cx="234" cy="66" r="32" fill="#f9d876" stroke="${INK}" stroke-width="4"/>
        <path d="M0 185 Q150 145 300 185 L300 300 L0 300 Z" fill="#9bc78e" stroke="${INK}" stroke-width="4"/>
        <polygon points="60,260 110,205 240,205 270,260" fill="#f3a6a6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <!-- Basket -->
        <rect x="122" y="178" width="66" height="44" rx="10" fill="#d9a66c" stroke="${INK}" stroke-width="4.5"/>
        <path d="M134 178 C134 146, 176 146, 176 178" fill="none" stroke="${INK}" stroke-width="4.5"/>
        <!-- Flowers -->
        <circle cx="52" cy="224" r="8" fill="#fffaf0"/><circle cx="52" cy="224" r="3" fill="#f8d882"/>
        <circle cx="246" cy="236" r="8" fill="#fffaf0"/><circle cx="246" cy="236" r="3" fill="#f8d882"/>
      </svg>`,
      // 6: Road Trip Van
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#f9dec9"/>
        <rect x="0" y="216" width="300" height="84" fill="#8fa89b" stroke="${INK}" stroke-width="4"/>
        <!-- Cute Camper Van -->
        <rect x="52" y="124" width="196" height="96" rx="22" fill="#fffaf0" stroke="${INK}" stroke-width="5"/>
        <path d="M52 178 H248 V198 C248 210, 238 220, 226 220 H74 C62 220, 52 210, 52 198 Z" fill="#e58a7b" stroke="${INK}" stroke-width="5"/>
        <rect x="74" y="142" width="44" height="28" rx="6" fill="#a7cde4" stroke="${INK}" stroke-width="4"/>
        <rect x="132" y="142" width="44" height="28" rx="6" fill="#a7cde4" stroke="${INK}" stroke-width="4"/>
        <rect x="190" y="142" width="42" height="28" rx="6" fill="#a7cde4" stroke="${INK}" stroke-width="4"/>
        <circle cx="96" cy="222" r="20" fill="#4f4542" stroke="${INK}" stroke-width="5"/>
        <circle cx="96" cy="222" r="7" fill="#fffaf0"/>
        <circle cx="204" cy="222" r="20" fill="#4f4542" stroke="${INK}" stroke-width="5"/>
        <circle cx="204" cy="222" r="7" fill="#fffaf0"/>
      </svg>`,
      // 7: Beach Sunset Trip
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
        <rect width="300" height="300" fill="#f7c8a4"/>
        <circle cx="150" cy="142" r="46" fill="#fce494" stroke="${INK}" stroke-width="4"/>
        <rect x="0" y="156" width="300" height="72" fill="#6d9cc0" stroke="${INK}" stroke-width="4"/>
        <path d="M0 222 Q150 202 300 222 L300 300 L0 300 Z" fill="#f2d6a7" stroke="${INK}" stroke-width="4"/>
        <!-- Beach Umbrella -->
        <line x1="210" y1="175" x2="210" y2="255" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
        <path d="M164 176 C164 140, 256 140, 256 176 Z" fill="#e56b6f" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
        <!-- Heart in sand -->
        <path d="M104 252 C104 242, 90 242, 90 252 C90 262, 104 270, 104 270 C104 270, 118 262, 118 252 C118 242, 104 242, 104 252 Z" fill="none" stroke="${INK}" stroke-width="4"/>
      </svg>`
    ];

    const svg = scenes[idx % scenes.length];
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // Hand-drawn UI icons (no OS emojis!)
  function iconSoundOn() {
    return `<svg viewBox="0 0 28 28" width="20" height="20" fill="none">
      <path d="M5 11 H10 L16 6 V22 L10 17 H5 Z" fill="#f8d882" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M19.5 10.5 Q22.5 14 19.5 17.5" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M22.2 8 Q26.2 14 22.2 20" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`;
  }

  function iconSoundOff() {
    return `<svg viewBox="0 0 28 28" width="20" height="20" fill="none">
      <path d="M5 11 H10 L16 6 V22 L10 17 H5 Z" fill="#dcd4c8" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M19.5 10.5 L25 17.5 M25 10.5 L19.5 17.5" stroke="#c94f4f" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`;
  }

  function iconPencil() {
    return `<svg viewBox="0 0 28 28" width="19" height="19" fill="none">
      <path d="M18.5 5.5 L22.5 9.5 L10.5 21.5 L5.5 22.5 L6.5 17.5 Z" fill="#f8d882" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M15.8 8.2 L19.8 12.2" stroke="${INK}" stroke-width="2"/>
      <path d="M6.5 17.5 L10.5 21.5" stroke="${INK}" stroke-width="2"/>
    </svg>`;
  }

  function iconHeartSvg(color = '#e56b6f', size = 18) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none">
      <path d="M12 20 C12 20 4 14.6 4 8.8 C4 6 6.2 4 8.7 4 C10.4 4 11.5 4.9 12 6 C12.5 4.9 13.6 4 15.3 4 C17.8 4 20 6 20 8.8 C20 14.6 12 20 12 20 Z"
            fill="${color}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    </svg>`;
  }

  function iconSparkleSvg(color = '#fce494', size = 18) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none">
      <path d="M12 2 L14.3 9.7 L22 12 L14.3 14.3 L12 22 L9.7 14.3 L2 12 L9.7 9.7 Z"
            fill="${color}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }

  function iconReplaySvg() {
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none">
      <path d="M4.5 12 A7.5 7.5 0 1 1 7 17.6" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <polyline points="4.5 7.5 4.5 12.5 9.5 12.5" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  function clotheslineSvg() {
    return `<svg class="clothesline-rope" viewBox="0 0 380 28" preserveAspectRatio="none" fill="none">
      <path d="M0 4 Q190 26 380 6" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  return {
    sleighSvg,
    houseSvg,
    moonSvg,
    parachuteSantaSvg,
    santaWalkSvg,
    catSvg,
    roomBgSvg,
    treeSvg,
    giftBoxSvg,
    letterBuddiesSvg,
    samplePhotoDataUrl,
    iconSoundOn,
    iconSoundOff,
    iconPencil,
    iconHeartSvg,
    iconSparkleSvg,
    iconReplaySvg,
    clotheslineSvg
  };
})();
