import React from 'react';
import { AnimalGroup, HabitatId } from '../types/animal';
import { HABITATS } from '../data/habitats';

interface AnimalIllustrationProps {
  id: string;
  habitat: HabitatId;
  animalGroup?: AnimalGroup;
  commonName?: string;
  className?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

function HabitatBackdrop({ habitat, uid }: { habitat: HabitatId; uid: string }) {
  if (habitat === 'desert') {
    return (
      <g>
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBE6B7" />
            <stop offset="65%" stopColor="#F1C774" />
            <stop offset="100%" stopColor="#D6A044" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill={`url(#bg-${uid})`} />
        <circle cx="256" cy="52" r="24" fill="#FFF3CE" opacity="0.85" />
        <path d="M0 165 Q90 132 185 158 T320 148 L320 240 L0 240 Z" fill="#E1AE52" />
        <path d="M0 188 Q120 164 235 190 T320 178 L320 240 L0 240 Z" fill="#C98F34" />
        <path d="M44 166 L44 132 M44 146 L32 135 M44 142 L56 132" stroke="#5A7D42" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="160" cy="208" rx="74" ry="12" fill="#8C5F1B" opacity="0.22" />
      </g>
    );
  }
  if (habitat === 'ocean') {
    return (
      <g>
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#66C5DD" />
            <stop offset="55%" stopColor="#2187A5" />
            <stop offset="100%" stopColor="#125870" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill={`url(#bg-${uid})`} />
        <polygon points="90,0 135,0 185,205 60,205" fill="#9CE0F0" opacity="0.16" />
        <polygon points="180,0 225,0 275,205 160,205" fill="#9CE0F0" opacity="0.12" />
        <path d="M0 202 Q80 186 165 202 T320 196 L320 240 L0 240 Z" fill="#1B6D87" />
        <path d="M22 210 C22 184 36 178 40 196 C46 174 60 184 54 210 Z" fill="#E58A54" opacity="0.85" />
        <path d="M268 208 C264 182 280 176 286 196 C292 178 306 186 298 208 Z" fill="#398254" opacity="0.7" />
        <circle cx="56" cy="60" r="5" fill="#DDF6FC" opacity="0.55" />
        <circle cx="72" cy="42" r="3" fill="#DDF6FC" opacity="0.45" />
        <circle cx="268" cy="78" r="4" fill="#DDF6FC" opacity="0.45" />
      </g>
    );
  }
  if (habitat === 'wild') {
    return (
      <g>
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#CBE8C8" />
            <stop offset="60%" stopColor="#6BB07D" />
            <stop offset="100%" stopColor="#398254" />
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill={`url(#bg-${uid})`} />
        <circle cx="60" cy="48" r="42" fill="#EBF6DF" opacity="0.45" />
        <path d="M0 175 Q95 148 180 170 T320 162 L320 240 L0 240 Z" fill="#2D6D44" />
        <path d="M0 198 Q125 182 245 200 T320 192 L320 240 L0 240 Z" fill="#205433" />
        <path d="M18 190 C10 148 36 125 56 154 C38 164 36 180 42 192 Z" fill="#173D32" opacity="0.45" />
        <path d="M298 188 C306 146 278 122 260 154 C278 164 280 180 274 190 Z" fill="#173D32" opacity="0.45" />
        <ellipse cx="160" cy="208" rx="76" ry="12" fill="#102C23" opacity="0.22" />
      </g>
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6F5FA" />
          <stop offset="60%" stopColor="#A8D9E8" />
          <stop offset="100%" stopColor="#6DB2C9" />
        </linearGradient>
      </defs>
      <rect width="320" height="240" fill={`url(#bg-${uid})`} />
      <polygon points="10,162 56,84 102,162" fill="#D5EFF7" />
      <polygon points="56,84 102,162 72,162" fill="#B6E1EE" />
      <polygon points="222,164 268,96 312,164" fill="#DDF3FA" />
      <polygon points="268,96 312,164 282,164" fill="#B2DFED" />
      <path d="M0 176 Q105 162 210 176 T320 170 L320 240 L0 240 Z" fill="#F2FAFC" />
      <path d="M0 202 Q130 190 250 204 T320 198 L320 240 L0 240 Z" fill="#D7EEF5" />
      <ellipse cx="160" cy="208" rx="72" ry="11" fill="#468399" opacity="0.2" />
    </g>
  );
}

function AnimalCharacter({ id, animalGroup }: { id: string; animalGroup?: AnimalGroup }) {
  const stroke = '#173D32';
  switch (id) {
    case 'addax':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Legs */}
          <path d="M122 152 L118 198 M136 154 L136 198 M184 152 L180 198 M198 152 L202 198" strokeWidth="5" stroke="#EFE6D2" />
          <path d="M122 152 L118 198 M136 154 L136 198 M184 152 L180 198 M198 152 L202 198" strokeWidth="2.2" />
          {/* Body */}
          <ellipse cx="162" cy="134" rx="46" ry="25" fill="#F4ECE0" />
          {/* Neck & Head */}
          <path d="M116 130 Q106 105 112 86 L132 92 Q132 118 138 134 Z" fill="#EDE2CF" />
          <ellipse cx="105" cy="86" rx="18" ry="12" transform="rotate(-18 105 86)" fill="#F4ECE0" />
          {/* Spiral horns */}
          <path d="M116 74 Q124 52 134 48 Q144 40 150 22" fill="none" stroke="#5A4634" strokeWidth="4.2" />
          <path d="M122 76 Q132 56 142 52 Q152 42 158 26" fill="none" stroke="#5A4634" strokeWidth="3.8" />
          {/* Facial dark patch + white X */}
          <ellipse cx="108" cy="78" rx="8" ry="5" fill="#4F3D2D" stroke="none" />
          <path d="M98 86 L112 81" stroke="#FFFFFF" strokeWidth="3" />
          {/* Eye & Ear */}
          <ellipse cx="122" cy="82" rx="7" ry="3.5" transform="rotate(20 122 82)" fill="#F4ECE0" />
          <circle cx="103" cy="83" r="2.6" fill={stroke} stroke="none" />
          <circle cx="102" cy="82" r="0.9" fill="#FFFFFF" stroke="none" />
          {/* Tail */}
          <path d="M207 128 Q222 138 220 156" fill="none" stroke="#5A4634" strokeWidth="2.4" />
        </g>
      );

    case 'fennec-fox':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Tail */}
          <path d="M192 162 Q232 154 238 128 Q242 148 226 174 Q206 184 188 174 Z" fill="#F2D199" />
          <path d="M234 134 Q240 144 233 156 L224 148 Z" fill="#3D2B1F" stroke="none" />
          {/* Legs */}
          <path d="M132 166 L128 200 M148 168 L148 200 M180 166 L180 200" stroke="#E5BE7C" strokeWidth="6" />
          <path d="M132 166 L128 200 M148 168 L148 200 M180 166 L180 200" stroke={stroke} strokeWidth="2" />
          {/* Body */}
          <ellipse cx="162" cy="154" rx="36" ry="22" fill="#F6DAA7" />
          <ellipse cx="152" cy="160" rx="22" ry="13" fill="#FFF4DF" stroke="none" />
          {/* Giant Ears */}
          <path d="M110 106 L82 44 Q108 54 126 92 Z" fill="#F6DAA7" />
          <path d="M108 100 L90 56 Q108 64 120 92 Z" fill="#F2B4AA" stroke="none" />
          <path d="M134 94 L152 38 Q166 64 148 108 Z" fill="#F6DAA7" />
          <path d="M136 92 L150 52 Q158 70 144 102 Z" fill="#F2B4AA" stroke="none" />
          {/* Head */}
          <ellipse cx="124" cy="116" rx="24" ry="20" fill="#F8E1B8" />
          <ellipse cx="116" cy="123" rx="16" ry="10" fill="#FFF7E8" stroke="none" />
          {/* Eyes & Nose */}
          <circle cx="112" cy="113" r="4" fill={stroke} stroke="none" />
          <circle cx="110.8" cy="111.5" r="1.4" fill="#FFFFFF" stroke="none" />
          <circle cx="132" cy="113" r="4" fill={stroke} stroke="none" />
          <circle cx="130.8" cy="111.5" r="1.4" fill="#FFFFFF" stroke="none" />
          <ellipse cx="119" cy="123" rx="3.4" ry="2.4" fill={stroke} stroke="none" />
          <path d="M115 128 Q119 131 123 128" fill="none" strokeWidth="1.8" />
        </g>
      );

    case 'dromedary':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Legs */}
          <path d="M126 146 L120 202 M142 148 L142 202 M186 148 L184 202 M202 146 L208 202" stroke="#D5A66A" strokeWidth="6.5" />
          <path d="M126 146 L120 202 M142 148 L142 202 M186 148 L184 202 M202 146 L208 202" stroke={stroke} strokeWidth="2" />
          {/* Body with single hump */}
          <path d="M118 138 Q122 108 142 96 Q165 62 186 96 Q210 104 212 138 Q206 160 164 160 Q122 160 118 138 Z" fill="#E3B97D" />
          {/* Curved Neck & Head */}
          <path d="M124 136 Q96 138 92 108 Q90 86 102 74 L118 78 Q110 98 114 114 Q120 120 132 120 Z" fill="#E3B97D" />
          <ellipse cx="96" cy="76" rx="18" ry="11" transform="rotate(-10 96 76)" fill="#E7C28D" />
          <circle cx="112" cy="68" r="4.5" fill="#D5A66A" />
          {/* Friendly Eye & Nose */}
          <circle cx="96" cy="74" r="2.8" fill={stroke} stroke="none" />
          <circle cx="95" cy="73" r="1" fill="#FFFFFF" stroke="none" />
          <path d="M80 79 Q86 83 92 80" fill="none" strokeWidth="1.8" />
          <path d="M211 124 Q222 136 218 152" fill="none" />
        </g>
      );

    case 'desert-tortoise':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Legs */}
          <rect x="114" y="156" width="18" height="36" rx="7" fill="#A6906A" />
          <rect x="142" y="160" width="16" height="34" rx="7" fill="#8C7754" />
          <rect x="184" y="158" width="18" height="35" rx="7" fill="#A6906A" />
          {/* Head & Neck */}
          <path d="M108 146 Q86 144 82 128 Q82 114 98 114 Q112 114 118 132 Z" fill="#B59F76" />
          {/* Domed Carapace */}
          <path d="M106 164 C106 102 214 102 214 164 Z" fill="#8B6B43" />
          <path d="M104 164 L216 164 L210 174 L110 174 Z" fill="#D8BA7C" />
          {/* Scute patterns */}
          <polygon points="140,122 160,114 180,122 174,142 146,142" fill="#A98652" />
          <polygon points="116,144 138,128 144,156 112,158" fill="#A98652" />
          <polygon points="176,142 184,126 206,144 208,158 178,158" fill="#A98652" />
          {/* Eye */}
          <circle cx="92" cy="124" r="3" fill={stroke} stroke="none" />
          <circle cx="91" cy="123" r="1" fill="#FFFFFF" stroke="none" />
          <path d="M83 132 Q90 135 96 132" fill="none" strokeWidth="1.8" />
        </g>
      );

    case 'meerkat':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Tail support */}
          <path d="M172 168 Q208 182 222 198 Q196 196 170 180 Z" fill="#D1A66E" />
          <path d="M210 189 L222 198 L206 196 Z" fill="#3D2B1F" stroke="none" />
          {/* Hind legs */}
          <ellipse cx="148" cy="196" rx="12" ry="6" fill="#C99D65" />
          <ellipse cx="172" cy="196" rx="12" ry="6" fill="#C99D65" />
          {/* Upright Body */}
          <path d="M138 112 Q132 152 138 192 L180 192 Q186 150 176 112 Z" fill="#E3BD87" />
          <ellipse cx="158" cy="156" rx="13" ry="26" fill="#F8E7CA" stroke="none" />
          {/* Dorsal stripes */}
          <path d="M174 134 L182 134 M176 146 L184 146 M176 158 L184 158" stroke="#6E4E2E" strokeWidth="3" />
          {/* Paws */}
          <path d="M142 126 Q134 144 146 150 M174 126 Q182 144 170 150" fill="none" strokeWidth="4.5" stroke="#D1A66E" />
          <path d="M142 126 Q134 144 146 150 M174 126 Q182 144 170 150" fill="none" />
          {/* Head */}
          <ellipse cx="158" cy="90" rx="22" ry="18" fill="#EED1A4" />
          {/* Ears & Eye patches */}
          <ellipse cx="136" cy="86" rx="5" ry="6" fill="#473323" />
          <ellipse cx="180" cy="86" rx="5" ry="6" fill="#473323" />
          <ellipse cx="147" cy="89" rx="6.5" ry="5.5" fill="#473323" stroke="none" />
          <ellipse cx="169" cy="89" rx="6.5" ry="5.5" fill="#473323" stroke="none" />
          <circle cx="147" cy="89" r="2.7" fill="#FFFFFF" stroke="none" />
          <circle cx="147" cy="89" r="1.5" fill={stroke} stroke="none" />
          <circle cx="169" cy="89" r="2.7" fill="#FFFFFF" stroke="none" />
          <circle cx="169" cy="89" r="1.5" fill={stroke} stroke="none" />
          <ellipse cx="158" cy="96" rx="3.2" ry="2.2" fill="#3D2B1F" stroke="none" />
        </g>
      );

    case 'arabian-oryx':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Dark lower legs */}
          <path d="M126 152 L122 200 M142 154 L142 200 M184 152 L182 200 M198 152 L202 200" stroke="#5A4230" strokeWidth="5" />
          <path d="M126 152 L122 200 M142 154 L142 200 M184 152 L182 200 M198 152 L202 200" stroke={stroke} strokeWidth="2" />
          {/* White Body */}
          <ellipse cx="164" cy="134" rx="44" ry="23" fill="#FAF7F0" />
          <path d="M122 130 Q112 104 116 84 L134 90 Q132 116 140 134 Z" fill="#FAF7F0" />
          {/* Long straight horns */}
          <path d="M116 74 L142 20" stroke="#473526" strokeWidth="3.8" />
          <path d="M122 76 L150 24" stroke="#473526" strokeWidth="3.5" />
          {/* Head + dark facial markings */}
          <ellipse cx="107" cy="85" rx="18" ry="11" transform="rotate(-18 107 85)" fill="#FFFFFF" />
          <ellipse cx="109" cy="82" rx="6" ry="3.5" transform="rotate(-18 109 82)" fill="#3E2E20" stroke="none" />
          <circle cx="102" cy="83" r="2.5" fill={stroke} stroke="none" />
          <circle cx="101" cy="82" r="0.9" fill="#FFFFFF" stroke="none" />
          <path d="M207 128 Q220 142 218 158" fill="none" stroke="#473526" />
        </g>
      );

    case 'hawksbill-turtle':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Flippers */}
          <path d="M122 126 Q86 154 78 178 Q98 184 128 144 Z" fill="#D5A049" />
          <path d="M196 146 Q214 166 230 162 Q218 142 198 134 Z" fill="#C48F3B" />
          {/* Head with hooked beak */}
          <path d="M108 108 Q82 94 74 106 Q70 116 84 122 L96 122 Q108 124 114 116 Z" fill="#DFAA53" />
          <path d="M74 108 L70 115 L78 116" fill="#DFAA53" />
          {/* Serrated Amber Shell */}
          <path d="M106 120 C122 74 202 82 222 132 C192 152 134 150 106 120 Z" fill="#9A5B25" />
          <polygon points="134,104 160,92 184,106 172,126 140,124" fill="#D6943B" />
          <polygon points="116,116 134,104 140,124 122,128" fill="#5D3516" />
          <polygon points="184,106 206,116 202,134 172,126" fill="#5D3516" />
          {/* Front flipper foreground */}
          <path d="M138 134 Q112 174 124 196 Q142 192 156 144 Z" fill="#E3B15B" />
          {/* Eye */}
          <circle cx="88" cy="105" r="3.4" fill={stroke} stroke="none" />
          <circle cx="87" cy="104" r="1.2" fill="#FFFFFF" stroke="none" />
        </g>
      );

    case 'blue-whale':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Flukes */}
          <path d="M240 124 Q274 96 286 108 Q266 128 284 148 Q266 154 238 134 Z" fill="#3D7EA1" />
          {/* Main body */}
          <path d="M40 128 C58 84 176 80 244 124 C216 154 112 162 40 128 Z" fill="#4E94B8" />
          {/* Dorsal fin tiny & far back */}
          <path d="M204 101 Q212 88 218 103 Z" fill="#3D7EA1" />
          {/* Ventral pleats */}
          <path d="M48 132 C84 154 142 156 170 144 C122 146 78 142 48 132 Z" fill="#B7DFEE" stroke="none" />
          <path d="M58 138 Q98 149 138 148 M66 143 Q104 153 142 151" fill="none" stroke="#316A88" strokeWidth="1.6" />
          {/* Mottled spots */}
          <circle cx="140" cy="112" r="5" fill="#7AB8D6" stroke="none" opacity="0.7" />
          <circle cx="164" cy="118" r="4" fill="#7AB8D6" stroke="none" opacity="0.7" />
          <circle cx="182" cy="112" r="3" fill="#7AB8D6" stroke="none" opacity="0.7" />
          {/* Pectoral fin */}
          <path d="M126 138 Q106 168 126 174 Q142 158 144 140 Z" fill="#4E94B8" />
          {/* Eye */}
          <circle cx="88" cy="121" r="3" fill={stroke} stroke="none" />
          <circle cx="87" cy="120" r="1" fill="#FFFFFF" stroke="none" />
          {/* Gentle spout */}
          <path d="M84 92 Q78 66 64 56 M86 92 Q92 66 106 56" fill="none" stroke="#E0F6FD" strokeWidth="3" />
        </g>
      );

    case 'clownfish':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Anemone tentacles hint below */}
          <path d="M86 196 Q90 166 104 176 Q116 156 124 182 Q138 164 146 196 Z" fill="#F29F79" opacity="0.85" />
          {/* Tail & Fins */}
          <path d="M214 120 Q244 96 246 122 Q244 148 214 124 Z" fill="#F46F27" />
          <path d="M132 88 Q154 68 176 92 Z" fill="#F46F27" />
          <path d="M168 148 Q182 168 194 144 Z" fill="#F46F27" />
          {/* Body */}
          <ellipse cx="154" cy="122" rx="64" ry="36" fill="#F6752B" />
          {/* 3 White Bars with black outline */}
          <path d="M120 92 Q132 122 120 152 Q110 150 106 146 Q118 122 106 98 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <path d="M158 86 Q142 122 158 158 L172 156 Q160 122 172 88 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <path d="M198 98 Q206 122 198 146 L208 140 Q214 122 208 104 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          {/* Pectoral fin */}
          <ellipse cx="144" cy="134" rx="14" ry="9" transform="rotate(-18 144 134)" fill="#F98A42" />
          {/* Eye */}
          <circle cx="102" cy="116" r="5" fill="#F9C74F" stroke="#111111" strokeWidth="1.6" />
          <circle cx="101.5" cy="116" r="2.8" fill="#111111" stroke="none" />
          <circle cx="100.5" cy="114.8" r="1" fill="#FFFFFF" stroke="none" />
          <path d="M90 126 Q96 130 102 126" fill="none" strokeWidth="2" />
        </g>
      );

    case 'octopus':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Eight arms */}
          <path d="M132 138 Q92 154 78 180 Q72 194 86 194 Q98 182 122 156" fill="#D96B52" />
          <path d="M142 144 Q112 174 108 198 Q116 204 126 194 Q134 176 150 150" fill="#E37C63" />
          <path d="M158 146 Q152 184 156 202 Q166 204 170 192 Q170 170 168 148" fill="#D96B52" />
          <path d="M176 144 Q194 178 206 198 Q216 198 214 184 Q198 164 184 140" fill="#E37C63" />
          <path d="M188 136 Q226 150 242 176 Q246 190 232 188 Q218 172 192 148" fill="#D96B52" />
          {/* Bulbous mantle */}
          <ellipse cx="160" cy="96" rx="46" ry="42" transform="rotate(-12 160 96)" fill="#E67E66" />
          <circle cx="144" cy="80" r="6" fill="#F29E8A" stroke="none" />
          <circle cx="176" cy="76" r="4" fill="#F29E8A" stroke="none" />
          {/* Expressive eyes */}
          <ellipse cx="142" cy="118" rx="8" ry="9" fill="#FFF7EC" />
          <ellipse cx="178" cy="118" rx="8" ry="9" fill="#FFF7EC" />
          <rect x="137" y="117" width="9" height="3.2" rx="1.5" fill={stroke} stroke="none" />
          <rect x="174" y="117" width="9" height="3.2" rx="1.5" fill={stroke} stroke="none" />
          {/* Suckers */}
          <circle cx="88" cy="186" r="2.8" fill="#FAD2C5" stroke="none" />
          <circle cx="118" cy="192" r="2.8" fill="#FAD2C5" stroke="none" />
          <circle cx="208" cy="190" r="2.8" fill="#FAD2C5" stroke="none" />
          <circle cx="234" cy="182" r="2.8" fill="#FAD2C5" stroke="none" />
        </g>
      );

    case 'dolphin':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Dorsal fin */}
          <path d="M150 96 Q164 60 182 68 Q174 88 176 98 Z" fill="#548FA8" />
          {/* Body curving gracefully */}
          <path d="M68 134 Q112 86 184 96 Q230 106 254 148 Q268 158 276 144 Q276 168 258 172 Q264 188 242 184 Q242 166 226 154 Q174 134 114 144 Q82 148 68 134 Z" fill="#6AA8C2" />
          {/* Belly light shading */}
          <path d="M74 136 Q128 144 198 144 Q162 128 114 134 Z" fill="#DDEFF7" stroke="none" />
          {/* Rostrum / beak */}
          <path d="M74 128 Q52 132 48 140 Q60 144 80 140" fill="#6AA8C2" />
          {/* Pectoral flipper */}
          <path d="M124 138 Q112 168 132 174 Q144 156 144 138 Z" fill="#548FA8" />
          {/* Eye & smile line */}
          <circle cx="92" cy="126" r="3.4" fill={stroke} stroke="none" />
          <circle cx="91" cy="125" r="1.2" fill="#FFFFFF" stroke="none" />
          <path d="M56 138 Q70 138 82 134" fill="none" strokeWidth="1.8" />
        </g>
      );

    case 'seahorse':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Dorsal fin */}
          <path d="M180 108 Q206 104 202 134 Q188 138 178 128 Z" fill="#F9D776" />
          {/* Head, tubular snout, body & curled tail */}
          <path d="M148 64 L160 54 L168 62 L176 58 L176 74 Q188 94 186 122 Q184 156 168 178 Q154 196 142 186 Q134 176 146 168 Q158 164 156 176 Q162 172 164 154 Q146 142 146 116 Q146 96 154 88 L120 92 L120 82 L148 76 Z" fill="#F2B84B" />
          {/* Body armor rings */}
          <path d="M150 112 Q168 114 184 110 M148 128 Q168 130 183 126 M152 144 Q168 146 178 142" fill="none" stroke="#B87E1E" strokeWidth="2" />
          {/* Eye */}
          <circle cx="156" cy="76" r="3.8" fill="#FFF7D6" stroke={stroke} strokeWidth="1.6" />
          <circle cx="155" cy="76" r="2" fill={stroke} stroke="none" />
        </g>
      );

    case 'bornean-orangutan':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Long hanging arms */}
          <path d="M126 112 Q90 124 84 166 Q84 182 96 178 Q106 154 128 134" fill="#C9592B" />
          <path d="M194 112 Q230 124 236 166 Q236 182 224 178 Q214 154 192 134" fill="#C9592B" />
          {/* Body */}
          <ellipse cx="160" cy="148" rx="40" ry="38" fill="#C9592B" />
          {/* Legs tucked */}
          <ellipse cx="136" cy="184" rx="16" ry="11" fill="#A6431D" />
          <ellipse cx="184" cy="184" rx="16" ry="11" fill="#A6431D" />
          {/* Cheek pads (flanges) */}
          <ellipse cx="160" cy="96" rx="34" ry="28" fill="#B54920" />
          <ellipse cx="160" cy="98" rx="22" ry="20" fill="#5D463A" />
          {/* Hair tuft */}
          <path d="M138 72 Q160 56 182 72" fill="#D96634" />
          {/* Eyes & Muzzle */}
          <circle cx="150" cy="92" r="3.2" fill="#FFFFFF" stroke="none" />
          <circle cx="150" cy="92" r="2" fill="#171717" stroke="none" />
          <circle cx="170" cy="92" r="3.2" fill="#FFFFFF" stroke="none" />
          <circle cx="170" cy="92" r="2" fill="#171717" stroke="none" />
          <ellipse cx="160" cy="106" rx="13" ry="9" fill="#735849" stroke="none" />
          <path d="M154 109 Q160 113 166 109" fill="none" stroke="#2D201A" strokeWidth="2" />
        </g>
      );

    case 'jaguar':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Tail */}
          <path d="M206 140 Q240 132 246 154" fill="none" stroke="#E2A43B" strokeWidth="8" />
          <path d="M206 140 Q240 132 246 154" fill="none" stroke={stroke} strokeWidth="2.2" />
          {/* Robust muscular legs */}
          <rect x="116" y="152" width="16" height="44" rx="7" fill="#E2A43B" />
          <rect x="136" y="156" width="15" height="40" rx="7" fill="#CE912D" />
          <rect x="178" y="154" width="16" height="42" rx="7" fill="#CE912D" />
          <rect x="194" y="152" width="16" height="44" rx="7" fill="#E2A43B" />
          {/* Body */}
          <ellipse cx="162" cy="138" rx="48" ry="27" fill="#E8AD44" />
          {/* Rosettes with central spot */}
          <g fill="none" stroke="#2D2016" strokeWidth="2.2">
            <circle cx="152" cy="132" r="6" />
            <circle cx="152" cy="132" r="1.5" fill="#2D2016" />
            <circle cx="172" cy="128" r="6.5" />
            <circle cx="172" cy="128" r="1.5" fill="#2D2016" />
            <circle cx="188" cy="142" r="5.5" />
            <circle cx="188" cy="142" r="1.4" fill="#2D2016" />
            <circle cx="164" cy="148" r="5" />
          </g>
          {/* Broad Head */}
          <circle cx="110" cy="108" r="24" fill="#E8AD44" />
          <circle cx="94" cy="88" r="7" fill="#E8AD44" />
          <circle cx="126" cy="88" r="7" fill="#E8AD44" />
          <ellipse cx="110" cy="117" rx="11" ry="8" fill="#FAF0DA" stroke="none" />
          <circle cx="101" cy="105" r="3.2" fill="#77A63B" stroke={stroke} strokeWidth="1.2" />
          <circle cx="101" cy="105" r="1.6" fill="#171717" stroke="none" />
          <circle cx="119" cy="105" r="3.2" fill="#77A63B" stroke={stroke} strokeWidth="1.2" />
          <circle cx="119" cy="105" r="1.6" fill="#171717" stroke="none" />
          <polygon points="107,114 113,114 110,118" fill="#D97C7C" stroke="none" />
        </g>
      );

    case 'red-panda':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Tree branch */}
          <path d="M52 174 Q160 156 268 168" fill="none" stroke="#5E412B" strokeWidth="14" />
          <path d="M52 174 Q160 156 268 168" fill="none" stroke={stroke} strokeWidth="2.2" />
          {/* Bushy ringed tail */}
          <path d="M188 154 Q236 160 250 186 Q226 196 184 166 Z" fill="#C95226" />
          <path d="M210 164 L216 178 M224 168 L230 184 M236 174 L242 186" stroke="#7A2A12" strokeWidth="4.5" />
          {/* Dark legs */}
          <rect x="128" y="148" width="14" height="26" rx="6" fill="#3B2318" />
          <rect x="172" y="146" width="14" height="26" rx="6" fill="#3B2318" />
          {/* Body */}
          <ellipse cx="158" cy="138" rx="38" ry="25" fill="#C95226" />
          {/* Head & White cheeks */}
          <circle cx="116" cy="108" r="24" fill="#D45B2D" />
          <polygon points="94,94 98,74 112,86" fill="#FFFFFF" />
          <polygon points="122,86 136,74 140,94" fill="#FFFFFF" />
          <ellipse cx="104" cy="112" rx="8" ry="6" fill="#FFFFFF" stroke="none" />
          <ellipse cx="128" cy="112" rx="8" ry="6" fill="#FFFFFF" stroke="none" />
          <ellipse cx="116" cy="118" rx="9" ry="7" fill="#FFFFFF" stroke="none" />
          {/* Tear stripes */}
          <path d="M107 110 L105 120 M125 110 L127 120" stroke="#7A2A12" strokeWidth="2.8" />
          <circle cx="107" cy="107" r="3" fill={stroke} stroke="none" />
          <circle cx="125" cy="107" r="3" fill={stroke} stroke="none" />
          <circle cx="116" cy="117" r="3" fill="#231812" stroke="none" />
        </g>
      );

    case 'african-elephant':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Legs */}
          <rect x="122" y="148" width="22" height="50" rx="6" fill="#8C918E" />
          <rect x="148" y="150" width="20" height="48" rx="6" fill="#777C79" />
          <rect x="184" y="150" width="20" height="48" rx="6" fill="#777C79" />
          <rect x="204" y="148" width="22" height="50" rx="6" fill="#8C918E" />
          {/* Body */}
          <ellipse cx="172" cy="126" rx="54" ry="38" fill="#999E9B" />
          {/* Head & Trunk */}
          <circle cx="114" cy="104" r="28" fill="#999E9B" />
          <path d="M92 112 Q80 144 92 164 Q102 172 108 162 Q98 144 108 118" fill="#999E9B" />
          {/* Large African ear */}
          <path d="M126 76 C158 66 168 112 142 132 C126 134 122 108 126 76 Z" fill="#8A8F8C" />
          {/* Ivory tusk */}
          <path d="M98 118 Q76 134 68 122" fill="none" stroke="#FFF8E6" strokeWidth="5.5" />
          <path d="M98 118 Q76 134 68 122" fill="none" stroke={stroke} strokeWidth="1.8" />
          {/* Eye */}
          <circle cx="104" cy="99" r="3.2" fill={stroke} stroke="none" />
          <circle cx="103" cy="98" r="1" fill="#FFFFFF" stroke="none" />
        </g>
      );

    case 'sloth':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Overhead branch */}
          <path d="M40 82 Q160 94 280 78" fill="none" stroke="#6E4E34" strokeWidth="14" />
          <path d="M40 82 Q160 94 280 78" fill="none" stroke={stroke} strokeWidth="2.2" />
          {/* Hanging limbs + 3 claws */}
          <path d="M124 88 L134 128 M194 88 L184 128" stroke="#9B866B" strokeWidth="12" />
          <path d="M124 88 L134 128 M194 88 L184 128" stroke={stroke} strokeWidth="2.2" />
          <path d="M120 74 L124 86 M126 74 L130 86 M190 74 L194 86 M196 74 L200 86" stroke="#FAF2E2" strokeWidth="2.5" />
          {/* Body upside down */}
          <ellipse cx="160" cy="136" rx="40" ry="28" fill="#8C7B63" />
          {/* Algae tint */}
          <ellipse cx="164" cy="146" rx="28" ry="14" fill="#6D8C57" stroke="none" opacity="0.45" />
          {/* Smiling head */}
          <circle cx="118" cy="128" r="22" fill="#A69378" />
          <ellipse cx="118" cy="130" rx="17" ry="14" fill="#EFE4D2" stroke="none" />
          <path d="M104 125 L112 129 M132 125 L124 129" stroke="#5A4837" strokeWidth="4.2" />
          <circle cx="110" cy="127" r="2.6" fill={stroke} stroke="none" />
          <circle cx="126" cy="127" r="2.6" fill={stroke} stroke="none" />
          <ellipse cx="118" cy="133" rx="3" ry="2.2" fill="#3B2D21" stroke="none" />
          <path d="M113 137 Q118 141 123 137" fill="none" strokeWidth="1.8" />
        </g>
      );

    case 'giraffe':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Long slender legs */}
          <path d="M128 148 L124 202 M142 150 L142 202 M176 150 L176 202 M190 148 L194 202" stroke="#F4CF7B" strokeWidth="5.5" />
          <path d="M128 148 L124 202 M142 150 L142 202 M176 150 L176 202 M190 148 L194 202" stroke={stroke} strokeWidth="2" />
          {/* Body */}
          <ellipse cx="160" cy="136" rx="36" ry="22" fill="#F4CF7B" />
          {/* Very long neck */}
          <path d="M124 134 L108 54 L124 54 L144 128 Z" fill="#F4CF7B" />
          {/* Ossicones */}
          <path d="M110 46 L108 34 M120 46 L122 34" stroke="#7A4924" strokeWidth="3" />
          <circle cx="108" cy="34" r="3" fill="#7A4924" />
          <circle cx="122" cy="34" r="3" fill="#7A4924" />
          {/* Head */}
          <ellipse cx="108" cy="54" rx="16" ry="10" transform="rotate(-14 108 54)" fill="#F7D88E" />
          {/* Polygonal patches */}
          <polygon points="146,126 160,122 162,134 148,136" fill="#A8652E" stroke="none" />
          <polygon points="168,128 182,126 180,140 166,138" fill="#A8652E" stroke="none" />
          <polygon points="122,94 130,92 132,104 124,106" fill="#A8652E" stroke="none" />
          <polygon points="116,74 124,74 125,84 117,84" fill="#A8652E" stroke="none" />
          {/* Eye */}
          <circle cx="108" cy="51" r="2.6" fill={stroke} stroke="none" />
          <circle cx="107" cy="50" r="0.9" fill="#FFFFFF" stroke="none" />
        </g>
      );

    case 'polar-bear':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Sturdy legs */}
          <rect x="114" y="150" width="22" height="46" rx="9" fill="#EEF4F7" />
          <rect x="142" y="154" width="20" height="42" rx="9" fill="#DCE7EC" />
          <rect x="182" y="150" width="22" height="46" rx="9" fill="#EEF4F7" />
          {/* Body */}
          <ellipse cx="164" cy="134" rx="52" ry="34" fill="#F9FCFD" />
          {/* Long neck & head */}
          <path d="M122 124 Q96 112 90 96 Q90 80 108 80 Q124 80 132 104 Z" fill="#F9FCFD" />
          <ellipse cx="96" cy="96" rx="18" ry="13" fill="#FFFFFF" />
          {/* Small rounded ears */}
          <circle cx="116" cy="78" r="6" fill="#F9FCFD" />
          {/* Black nose & friendly eye */}
          <circle cx="80" cy="98" r="4" fill="#17242A" stroke="none" />
          <circle cx="101" cy="91" r="2.8" fill={stroke} stroke="none" />
          <circle cx="100" cy="90" r="1" fill="#FFFFFF" stroke="none" />
          <path d="M84 103 Q90 106 96 103" fill="none" strokeWidth="1.8" />
        </g>
      );

    case 'arctic-fox':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Fluffy white tail */}
          <path d="M188 156 Q234 152 240 128 Q236 168 206 180 Q190 182 184 170 Z" fill="#FFFFFF" />
          {/* Short compact legs */}
          <path d="M132 162 L130 198 M148 164 L148 198 M178 162 L178 198" stroke="#EAF2F6" strokeWidth="7" />
          <path d="M132 162 L130 198 M148 164 L148 198 M178 162 L178 198" stroke={stroke} strokeWidth="2" />
          {/* Compact white body */}
          <ellipse cx="162" cy="148" rx="38" ry="24" fill="#FFFFFF" />
          {/* Small rounded ears */}
          <ellipse cx="112" cy="92" rx="7" ry="10" transform="rotate(-14 112 92)" fill="#FFFFFF" />
          <ellipse cx="136" cy="92" rx="7" ry="10" transform="rotate(14 136 92)" fill="#FFFFFF" />
          {/* Head */}
          <ellipse cx="122" cy="116" rx="24" ry="20" fill="#FFFFFF" />
          <ellipse cx="112" cy="122" rx="12" ry="8" fill="#F2F8FB" stroke="none" />
          <circle cx="111" cy="112" r="3.2" fill={stroke} stroke="none" />
          <circle cx="110" cy="111" r="1.1" fill="#FFFFFF" stroke="none" />
          <circle cx="130" cy="112" r="3.2" fill={stroke} stroke="none" />
          <circle cx="129" cy="111" r="1.1" fill="#FFFFFF" stroke="none" />
          <circle cx="112" cy="122" r="3.4" fill="#17242A" stroke="none" />
        </g>
      );

    case 'emperor-penguin':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Feet */}
          <ellipse cx="144" cy="196" rx="13" ry="5" fill="#323B42" />
          <ellipse cx="176" cy="196" rx="13" ry="5" fill="#323B42" />
          {/* Body */}
          <ellipse cx="160" cy="138" rx="34" ry="54" fill="#23313B" />
          {/* White belly */}
          <ellipse cx="158" cy="146" rx="23" ry="42" fill="#FFFFFF" stroke="none" />
          {/* Golden-orange auricular & chest gradient */}
          <path d="M142 96 Q156 116 176 96 Q168 122 146 114 Z" fill="#F6B945" stroke="none" />
          {/* Flippers */}
          <path d="M128 118 Q112 152 126 170 Q138 152 134 120 Z" fill="#2A3945" />
          <path d="M192 118 Q208 152 194 170 Q182 152 186 120 Z" fill="#2A3945" />
          {/* Head & long beak */}
          <circle cx="160" cy="78" r="20" fill="#1D2730" />
          <path d="M142 78 L116 86 L144 86 Z" fill="#23313B" />
          <path d="M122 85 L142 84" stroke="#E8843C" strokeWidth="2.5" />
          {/* Auricular patch */}
          <ellipse cx="166" cy="84" rx="7" ry="10" fill="#F6BA49" stroke="none" />
          <circle cx="150" cy="75" r="2.8" fill="#FFFFFF" stroke="none" />
          <circle cx="150" cy="75" r="1.6" fill="#111111" stroke="none" />
        </g>
      );

    case 'seal':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Rear flippers */}
          <path d="M214 166 Q246 154 252 168 Q238 178 248 188 Q232 192 212 178 Z" fill="#7D8C96" />
          {/* Body curving on ice */}
          <path d="M88 154 C94 114 168 116 218 164 C188 186 110 186 88 154 Z" fill="#DCE5EA" />
          {/* Harp dark dorsal band */}
          <path d="M132 130 Q176 128 200 156 Q178 160 144 142 Z" fill="#323F47" stroke="none" />
          {/* Front flipper */}
          <path d="M122 156 Q104 182 124 186 Q138 172 138 156 Z" fill="#9AAAB3" />
          {/* Dark facial mask */}
          <circle cx="96" cy="128" r="22" fill="#323F47" />
          {/* Friendly eyes & whiskers */}
          <circle cx="88" cy="124" r="3.6" fill="#FFFFFF" stroke="none" />
          <circle cx="88" cy="124" r="2.2" fill="#111111" stroke="none" />
          <circle cx="104" cy="124" r="3.6" fill="#FFFFFF" stroke="none" />
          <circle cx="104" cy="124" r="2.2" fill="#111111" stroke="none" />
          <ellipse cx="94" cy="133" rx="3.4" ry="2.2" fill="#182026" stroke="none" />
          <path d="M74 134 L86 135 M74 138 L86 138 M104 135 L116 134 M104 138 L116 138" stroke="#DCE5EA" strokeWidth="1.4" />
        </g>
      );

    case 'walrus':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Rear flippers */}
          <path d="M216 168 Q244 160 248 184 Q228 190 212 178 Z" fill="#7D5845" />
          {/* Heavy wrinkled body */}
          <ellipse cx="164" cy="152" rx="60" ry="36" fill="#9E7159" />
          {/* Front flippers */}
          <path d="M116 154 Q96 184 118 190 Q132 174 132 156 Z" fill="#875F4A" />
          {/* Head & Mustache */}
          <circle cx="106" cy="116" r="26" fill="#A67A62" />
          {/* Long ivory tusks */}
          <path d="M94 134 L90 174 Q94 176 98 172 L102 134 Z" fill="#FAF2DE" />
          <path d="M112 134 L110 174 Q114 176 118 172 L120 134 Z" fill="#FAF2DE" />
          {/* Bristled whisker pads */}
          <ellipse cx="96" cy="128" rx="10" ry="8" fill="#CFA48A" />
          <ellipse cx="114" cy="128" rx="10" ry="8" fill="#CFA48A" />
          <circle cx="96" cy="110" r="2.8" fill={stroke} stroke="none" />
          <circle cx="116" cy="110" r="2.8" fill={stroke} stroke="none" />
        </g>
      );

    case 'snowy-owl':
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          {/* Snow mound */}
          <path d="M116 196 Q160 180 204 196 Z" fill="#FFFFFF" />
          {/* Feathered legs */}
          <rect x="142" y="166" width="12" height="24" rx="5" fill="#F5FAFC" />
          <rect x="166" y="166" width="12" height="24" rx="5" fill="#F5FAFC" />
          {/* Body */}
          <ellipse cx="160" cy="134" rx="38" ry="44" fill="#FFFFFF" />
          {/* Subtle brown bars */}
          <path d="M134 128 L142 128 M178 128 L186 128 M142 146 L152 146 M168 146 L178 146" stroke="#8C7B6E" strokeWidth="2.6" />
          {/* Round owl head */}
          <circle cx="160" cy="86" r="26" fill="#FFFFFF" />
          {/* Facial disc */}
          <ellipse cx="148" cy="86" rx="10" ry="9" fill="#F0F6FA" stroke="#C5D4DE" strokeWidth="1.4" />
          <ellipse cx="172" cy="86" rx="10" ry="9" fill="#F0F6FA" stroke="#C5D4DE" strokeWidth="1.4" />
          {/* Golden eyes */}
          <circle cx="148" cy="86" r="5" fill="#F7C948" stroke={stroke} strokeWidth="1.4" />
          <circle cx="148" cy="86" r="2.4" fill="#171717" stroke="none" />
          <circle cx="172" cy="86" r="5" fill="#F7C948" stroke={stroke} strokeWidth="1.4" />
          <circle cx="172" cy="86" r="2.4" fill="#171717" stroke="none" />
          {/* Black beak */}
          <polygon points="156,91 164,91 160,100" fill="#232B30" />
        </g>
      );

    default: {
      // Custom species clean 2D vector emblem based on animalGroup
      const groupColors: Record<string, string> = {
        Mamíferos: '#D6A044',
        Aves: '#2187A5',
        Reptiles: '#398254',
        Anfibios: '#4F9E68',
        Peces: '#2C9BB8',
        Invertebrados: '#E58A54',
      };
      const fill = groupColors[animalGroup || 'Mamíferos'] || '#398254';
      return (
        <g stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
          <circle cx="160" cy="124" r="46" fill={fill} opacity="0.9" />
          <circle cx="144" cy="116" r="5" fill="#FFFFFF" stroke="none" />
          <circle cx="144" cy="116" r="2.6" fill={stroke} stroke="none" />
          <circle cx="176" cy="116" r="5" fill="#FFFFFF" stroke="none" />
          <circle cx="176" cy="116" r="2.6" fill={stroke} stroke="none" />
          <path d="M148 136 Q160 144 172 136" fill="none" stroke="#FFFFFF" strokeWidth="2.8" />
        </g>
      );
    }
  }
}

export const AnimalIllustration: React.FC<AnimalIllustrationProps> = ({
  id,
  habitat,
  animalGroup,
  commonName,
  className = 'w-full h-full',
  svgRef,
}) => {
  const uid = React.useId().replace(/:/g, '');
  const meta = HABITATS[habitat];
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 320 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Ilustración 2D de ${commonName || id} en ${meta.name}`}
      className={className}
    >
      <HabitatBackdrop habitat={habitat} uid={uid} />
      <AnimalCharacter id={id} animalGroup={animalGroup} />
    </svg>
  );
};
