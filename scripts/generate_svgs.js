const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'public', 'assets');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const svgs = {
  'laptop-business.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#0F172A"/>
  <circle cx="300" cy="180" r="160" fill="#1E293B" opacity="0.6"/>
  <!-- Laptop Display -->
  <rect x="140" y="80" width="320" height="200" rx="10" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
  <rect x="155" y="95" width="290" height="170" rx="6" fill="#0B1329"/>
  <!-- Code/Tech on Screen -->
  <rect x="175" y="115" width="120" height="10" rx="5" fill="#38BDF8" opacity="0.8"/>
  <rect x="175" y="135" width="180" height="8" rx="4" fill="#94A3B8" opacity="0.6"/>
  <rect x="175" y="150" width="140" height="8" rx="4" fill="#94A3B8" opacity="0.4"/>
  <rect x="175" y="165" width="220" height="8" rx="4" fill="#38BDF8" opacity="0.5"/>
  <!-- Status Graph on screen -->
  <path d="M175 230 L220 200 L260 215 L320 180 L380 205 L420 170" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
  <circle cx="420" cy="170" r="5" fill="#10B981"/>
  <!-- Laptop Base -->
  <path d="M100 280 L140 280 L460 280 L500 280 L480 300 L120 300 Z" fill="#334155" stroke="#475569" stroke-width="2"/>
  <rect x="250" y="282" width="100" height="6" rx="3" fill="#64748B"/>
  <!-- Badges -->
  <rect x="70" y="40" width="140" height="32" rx="16" fill="#0284C7" fill-opacity="0.2" stroke="#38BDF8"/>
  <text x="140" y="61" fill="#38BDF8" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">CERTIFIED REFURBISHED</text>
  <rect x="390" y="330" width="140" height="32" rx="16" fill="#10B981" fill-opacity="0.2" stroke="#10B981"/>
  <text x="460" y="351" fill="#10B981" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">UP TO 6M WARRANTY</text>
</svg>
`,
  'custom-pc.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#090D16"/>
  <!-- Glow Behind PC -->
  <circle cx="300" cy="200" r="140" fill="#EC4899" opacity="0.15" filter="blur(30px)"/>
  <circle cx="350" cy="180" r="120" fill="#3B82F6" opacity="0.2" filter="blur(30px)"/>
  <!-- PC Tower Body -->
  <rect x="200" y="60" width="200" height="280" rx="12" fill="#1E293B" stroke="#475569" stroke-width="3"/>
  <!-- Glass Window Panel -->
  <rect x="215" y="75" width="170" height="240" rx="8" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.6"/>
  <!-- RGB Fans -->
  <circle cx="270" cy="130" r="32" stroke="#F43F5E" stroke-width="4" fill="#1E1B4B"/>
  <circle cx="270" cy="130" r="12" fill="#F43F5E"/>
  <circle cx="270" cy="210" r="32" stroke="#06B6D4" stroke-width="4" fill="#1E1B4B"/>
  <circle cx="270" cy="210" r="12" fill="#06B6D4"/>
  <!-- GPU Card -->
  <rect x="240" y="260" width="130" height="25" rx="4" fill="#334155" stroke="#10B981" stroke-width="2"/>
  <text x="305" y="277" fill="#10B981" font-size="10" font-family="sans-serif" font-weight="bold" text-anchor="middle">RTX GAMING GPU</text>
  <!-- Power button & Front Ports -->
  <circle cx="380" cy="85" r="4" fill="#38BDF8"/>
  <rect x="376" y="96" width="8" height="3" fill="#64748B"/>
  <rect x="376" y="104" width="8" height="3" fill="#64748B"/>
  <!-- Badges -->
  <rect x="60" y="320" width="130" height="30" rx="15" fill="#8B5CF6" fill-opacity="0.2" stroke="#A78BFA"/>
  <text x="125" y="340" fill="#C4B5FD" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">CUSTOM BUILDS</text>
</svg>
`,
  'motherboard-repair.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#061A14"/>
  <!-- PCB Grid Pattern -->
  <rect x="120" y="70" width="360" height="260" rx="12" fill="#064E3B" stroke="#059669" stroke-width="3"/>
  <!-- Circuit traces -->
  <path d="M150 110 h60 l30 30 v50 l-20 20 h-70" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
  <path d="M380 110 h-50 l-30 30 v40 l30 30 h50" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
  <path d="M220 280 v-40 l30 -30 h100 v30" stroke="#FBBF24" stroke-width="2" stroke-linecap="round"/>
  <!-- BGA Processor Chip -->
  <rect x="250" y="150" width="100" height="100" rx="8" fill="#0F172A" stroke="#F59E0B" stroke-width="3"/>
  <rect x="270" y="170" width="60" height="60" rx="4" fill="#1E293B"/>
  <text x="300" y="205" fill="#FBBF24" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">BGA CHIP</text>
  <!-- Solder Pad Nodes -->
  <circle cx="150" cy="110" r="4" fill="#FBBF24"/>
  <circle cx="380" cy="110" r="4" fill="#FBBF24"/>
  <circle cx="220" cy="280" r="4" fill="#34D399"/>
  <!-- Diagnostic Badge -->
  <rect x="400" y="40" width="150" height="32" rx="16" fill="#059669" fill-opacity="0.25" stroke="#34D399"/>
  <text x="475" y="61" fill="#34D399" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">CHIP-LEVEL SERVICE</text>
</svg>
`,
  'screen-replacement.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#0B132B"/>
  <!-- Bezel -->
  <rect x="130" y="70" width="340" height="230" rx="8" fill="#1C2541" stroke="#48CAE4" stroke-width="3"/>
  <!-- Vibrant Display Screen -->
  <rect x="145" y="85" width="310" height="200" rx="4" fill="#1E293B"/>
  <!-- Color spectrum / vibrant waves on screen -->
  <path d="M145 230 C220 180, 260 270, 340 190 C390 140, 420 170, 455 130 L455 285 L145 285 Z" fill="url(#screenGrad)" opacity="0.8"/>
  <defs>
    <linearGradient id="screenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#3A86FF"/>
      <stop offset="50%" stop-color="#8338EC"/>
      <stop offset="100%" stop-color="#FF006E"/>
    </linearGradient>
  </defs>
  <!-- Crystal Clear Badge -->
  <rect x="60" y="40" width="140" height="30" rx="15" fill="#3A86FF" fill-opacity="0.2" stroke="#3A86FF"/>
  <text x="130" y="60" fill="#60A5FA" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">100% ORIGINAL FHD</text>
  <rect x="390" y="325" width="150" height="30" rx="15" fill="#10B981" fill-opacity="0.2" stroke="#10B981"/>
  <text x="465" y="345" fill="#34D399" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">SAME-DAY FITTING</text>
</svg>
`,
  'ssd-ram-upgrade.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#111827"/>
  <!-- M.2 NVMe SSD -->
  <rect x="150" y="110" width="300" height="75" rx="6" fill="#1E293B" stroke="#0284C7" stroke-width="2.5"/>
  <!-- Gold Pins -->
  <rect x="135" y="130" width="15" height="35" rx="2" fill="#F59E0B"/>
  <rect x="180" y="125" width="60" height="45" rx="4" fill="#0F172A" stroke="#38BDF8"/>
  <text x="210" y="152" fill="#38BDF8" font-size="9" font-family="sans-serif" font-weight="bold" text-anchor="middle">NVMe</text>
  <rect x="260" y="125" width="80" height="45" rx="4" fill="#0F172A"/>
  <rect x="360" y="125" width="70" height="45" rx="4" fill="#0F172A"/>
  <!-- DDR4/DDR5 RAM Stick -->
  <rect x="150" y="215" width="300" height="70" rx="6" fill="#065F46" stroke="#10B981" stroke-width="2.5"/>
  <rect x="170" y="230" width="35" height="35" rx="3" fill="#022C22"/>
  <rect x="220" y="230" width="35" height="35" rx="3" fill="#022C22"/>
  <rect x="270" y="230" width="35" height="35" rx="3" fill="#022C22"/>
  <rect x="320" y="230" width="35" height="35" rx="3" fill="#022C22"/>
  <rect x="370" y="230" width="35" height="35" rx="3" fill="#022C22"/>
  <path d="M150 285 h300" stroke="#F59E0B" stroke-width="4" stroke-dasharray="6 3"/>
  <!-- Speed Badge -->
  <rect x="230" y="45" width="140" height="32" rx="16" fill="#F59E0B" fill-opacity="0.2" stroke="#F59E0B"/>
  <text x="300" y="66" fill="#FBBF24" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">10X SPEED BOOST</text>
</svg>
`,
  'cctv-system.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#0A1128"/>
  <!-- CCTV Camera Body -->
  <g transform="translate(190, 80)">
    <rect x="0" y="50" width="140" height="70" rx="16" fill="#1E293B" stroke="#00B4D8" stroke-width="3"/>
    <!-- Camera Lens and IR LEDs -->
    <circle cx="140" cy="85" r="28" fill="#0F172A" stroke="#00B4D8" stroke-width="3"/>
    <circle cx="140" cy="85" r="14" fill="#023E8A"/>
    <circle cx="140" cy="85" r="5" fill="#EF4444"/>
    <circle cx="120" cy="70" r="3" fill="#EF4444"/>
    <circle cx="120" cy="100" r="3" fill="#EF4444"/>
    <circle cx="160" cy="70" r="3" fill="#EF4444"/>
    <circle cx="160" cy="100" r="3" fill="#EF4444"/>
    <!-- Wall Mount Arm -->
    <path d="M40 50 L40 0 L-20 0" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
  </g>
  <!-- Surveillance Grid Simulation -->
  <rect x="360" y="190" width="170" height="120" rx="8" fill="#03045E" stroke="#0077B6" stroke-width="2"/>
  <path d="M360 250 h170 M445 190 v120" stroke="#0077B6" stroke-width="1.5" stroke-dasharray="3 3"/>
  <circle cx="435" cy="210" r="4" fill="#10B981"/>
  <text x="445" y="214" fill="#10B981" font-size="9" font-family="sans-serif">LIVE CAM 1</text>
  <!-- Mobile Remote View Badge -->
  <rect x="80" y="310" width="160" height="32" rx="16" fill="#0077B6" fill-opacity="0.25" stroke="#00B4D8"/>
  <text x="160" y="331" fill="#90E0EF" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">PHONE REMOTE VIEW</text>
</svg>
`,
  'battery-charger.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#131B2E"/>
  <!-- Battery Outer Shell -->
  <rect x="170" y="110" width="260" height="140" rx="16" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
  <rect x="430" y="150" width="16" height="60" rx="4" fill="#38BDF8"/>
  <!-- Energy Cells -->
  <rect x="195" y="130" width="45" height="100" rx="8" fill="#10B981"/>
  <rect x="250" y="130" width="45" height="100" rx="8" fill="#10B981"/>
  <rect x="305" y="130" width="45" height="100" rx="8" fill="#10B981"/>
  <rect x="360" y="130" width="45" height="100" rx="8" fill="#34D399" opacity="0.6"/>
  <!-- Lightning Bolt -->
  <path d="M295 140 L275 185 H310 L285 225 L325 175 H290 Z" fill="#FBBF24"/>
  <!-- Power Adapter Cord -->
  <path d="M120 280 C180 320, 240 260, 300 300 C360 340, 420 280, 480 310" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
  <!-- 100% Genuine Badge -->
  <rect x="220" y="45" width="160" height="32" rx="16" fill="#10B981" fill-opacity="0.2" stroke="#10B981"/>
  <text x="300" y="66" fill="#34D399" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">100% OEM GENUINE</text>
</svg>
`,
  'data-recovery.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#18181B"/>
  <!-- Hard Drive Enclosure -->
  <rect x="160" y="80" width="280" height="240" rx="16" fill="#27272A" stroke="#71717A" stroke-width="3"/>
  <!-- Disk Platter -->
  <circle cx="280" cy="200" r="85" fill="#3F3F46" stroke="#A1A1AA" stroke-width="2"/>
  <circle cx="280" cy="200" r="30" fill="#18181B" stroke="#71717A" stroke-width="2"/>
  <circle cx="280" cy="200" r="8" fill="#E4E4E7"/>
  <!-- Read/Write Head Arm -->
  <path d="M380 120 L310 180" stroke="#F43F5E" stroke-width="4" stroke-linecap="round"/>
  <circle cx="380" cy="120" r="10" fill="#71717A"/>
  <!-- Rescue Shield / Lock Icon -->
  <rect x="360" y="240" width="100" height="32" rx="16" fill="#10B981" fill-opacity="0.25" stroke="#10B981"/>
  <text x="410" y="261" fill="#34D399" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">100% PRIVATE</text>
  <!-- Cleanroom Badge -->
  <rect x="80" y="45" width="150" height="30" rx="15" fill="#0284C7" fill-opacity="0.25" stroke="#38BDF8"/>
  <text x="155" y="65" fill="#38BDF8" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">CLEANROOM LAB</text>
</svg>
`,
  'amc-service.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#0B132B"/>
  <!-- Server Rack Silhouette -->
  <rect x="180" y="80" width="240" height="240" rx="10" fill="#1C2541" stroke="#3A86FF" stroke-width="2.5"/>
  <rect x="200" y="105" width="200" height="30" rx="4" fill="#0F172A"/>
  <circle cx="215" cy="120" r="4" fill="#10B981"/>
  <circle cx="230" cy="120" r="4" fill="#10B981"/>
  <rect x="200" y="150" width="200" height="30" rx="4" fill="#0F172A"/>
  <circle cx="215" cy="165" r="4" fill="#10B981"/>
  <circle cx="230" cy="165" r="4" fill="#3B82F6"/>
  <rect x="200" y="195" width="200" height="30" rx="4" fill="#0F172A"/>
  <circle cx="215" cy="210" r="4" fill="#10B981"/>
  <circle cx="230" cy="210" r="4" fill="#10B981"/>
  <rect x="200" y="240" width="200" height="30" rx="4" fill="#0F172A"/>
  <circle cx="215" cy="255" r="4" fill="#F59E0B"/>
  <circle cx="230" cy="255" r="4" fill="#10B981"/>
  <!-- AMC Badge -->
  <rect x="210" y="335" width="180" height="32" rx="16" fill="#3A86FF" fill-opacity="0.25" stroke="#3A86FF"/>
  <text x="300" y="356" fill="#93C5FD" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">OFFICE &amp; CLINIC AMC</text>
</svg>
`,
  'peripherals.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#111827"/>
  <!-- Keyboard -->
  <rect x="140" y="120" width="220" height="90" rx="8" fill="#1F2937" stroke="#4B5563" stroke-width="2"/>
  <rect x="155" y="135" width="190" height="60" rx="4" fill="#111827"/>
  <!-- Keys -->
  <circle cx="175" cy="150" r="6" fill="#3B82F6"/>
  <circle cx="195" cy="150" r="6" fill="#3B82F6"/>
  <circle cx="215" cy="150" r="6" fill="#3B82F6"/>
  <circle cx="235" cy="150" r="6" fill="#3B82F6"/>
  <circle cx="255" cy="150" r="6" fill="#3B82F6"/>
  <rect x="190" y="175" width="70" height="10" rx="3" fill="#60A5FA"/>
  <!-- Wireless Mouse -->
  <rect x="390" y="125" width="70" height="110" rx="30" fill="#1F2937" stroke="#3B82F6" stroke-width="2"/>
  <path d="M425 125 v35" stroke="#3B82F6" stroke-width="2"/>
  <rect x="421" y="140" width="8" height="16" rx="4" fill="#60A5FA"/>
  <!-- Wi-Fi Router -->
  <rect x="220" y="250" width="160" height="45" rx="8" fill="#1E293B" stroke="#10B981" stroke-width="2"/>
  <path d="M245 250 v-30 M300 250 v-35 M355 250 v-30" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
  <circle cx="250" cy="275" r="3" fill="#10B981"/>
  <circle cx="265" cy="275" r="3" fill="#10B981"/>
  <circle cx="280" cy="275" r="3" fill="#10B981"/>
  <!-- Genuine Accessories Badge -->
  <rect x="200" y="45" width="200" height="32" rx="16" fill="#3B82F6" fill-opacity="0.25" stroke="#60A5FA"/>
  <text x="300" y="66" fill="#93C5FD" font-size="12" font-family="sans-serif" font-weight="bold" text-anchor="middle">GENUINE ACCESSORIES</text>
</svg>
`,
  'shop-front.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" fill="none">
  <rect width="600" height="400" rx="16" fill="#0A0F1D"/>
  <!-- Store Front Structure -->
  <rect x="100" y="80" width="400" height="240" rx="8" fill="#1E293B" stroke="#334155" stroke-width="3"/>
  <!-- Signboard -->
  <rect x="120" y="95" width="360" height="50" rx="6" fill="#0284C7"/>
  <text x="300" y="128" fill="#ffffff" font-size="18" font-family="sans-serif" font-weight="900" text-anchor="middle" letter-spacing="1">GS IT SOLUTIONS</text>
  <text x="300" y="142" fill="#E0F2FE" font-size="8" font-family="sans-serif" font-weight="bold" text-anchor="middle" letter-spacing="1.5">SOLA · SCIENCE CITY ROAD · AHMEDABAD</text>
  <!-- Glass Window & Door -->
  <rect x="130" y="165" width="150" height="145" rx="4" fill="#0B1329" stroke="#38BDF8" stroke-width="1.5"/>
  <rect x="310" y="165" width="170" height="145" rx="4" fill="#0B1329" stroke="#38BDF8" stroke-width="1.5"/>
  <!-- Inside glow & displays -->
  <rect x="150" y="195" width="50" height="35" rx="3" fill="#1E293B" stroke="#38BDF8"/>
  <rect x="210" y="195" width="50" height="35" rx="3" fill="#1E293B" stroke="#38BDF8"/>
  <rect x="335" y="195" width="120" height="40" rx="4" fill="#1E293B" stroke="#10B981"/>
  <text x="395" y="218" fill="#34D399" font-size="9" font-family="sans-serif" text-anchor="middle">SERVICE COUNTER</text>
  <!-- Walkway & Location Badge -->
  <rect x="200" y="340" width="200" height="30" rx="15" fill="#0284C7" fill-opacity="0.25" stroke="#38BDF8"/>
  <text x="300" y="360" fill="#38BDF8" font-size="11" font-family="sans-serif" font-weight="bold" text-anchor="middle">📍 SATYAM COMPLEX, SOLA</text>
</svg>
`
};

for (const [filename, content] of Object.entries(svgs)) {
  fs.writeFileSync(path.join(targetDir, filename), content.trim());
  console.log('Created: ' + filename);
}
