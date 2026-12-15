import type { Language } from "../../context/LanguageContext";
import type { PlanTabKey } from "./types";

export function HyderabadSkylineSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`${className} h3-skyline-pulse`}
      viewBox="0 590 720 200"
      preserveAspectRatio="xMinYMax meet"
      aria-hidden="true"
    >
      <rect x="0" y="700" width="46" height="90" fill="#DDEAFF" />
      <rect x="50" y="660" width="60" height="130" fill="#DDEAFF" />
      <rect x="114" y="716" width="40" height="74" fill="#DDEAFF" />
      <rect x="520" y="670" width="50" height="120" fill="#DDEAFF" />
      <rect x="574" y="620" width="38" height="170" fill="#DDEAFF" />
      <rect x="616" y="686" width="58" height="104" fill="#DDEAFF" />
      <rect x="678" y="650" width="40" height="140" fill="#DDEAFF" />
      <rect x="1396" y="640" width="60" height="150" fill="#DDEAFF" />
      <g transform="translate(250 790)" fill="#DDEAFF">
        <path d="M-62 0V-92H62V0H34V-38a34 34 0 0 0 -68 0V0z" />
        <rect x="-66" y="-104" width="132" height="12" />
        <rect x="-69" y="-160" width="14" height="160" />
        <path d="M-71 -160q9 -26 18 0z" />
        <rect x="-72" y="-132" width="20" height="5" />
        <rect x="55" y="-160" width="14" height="160" />
        <path d="M53 -160q9 -26 18 0z" />
        <rect x="52" y="-132" width="20" height="5" />
      </g>
      <g stroke="#DDEAFF" fill="none">
        <path d="M350 752H510" strokeWidth="7" />
        <path d="M430 790V650" strokeWidth="8" />
        <path d="M430 658L356 750M430 658L504 750" strokeWidth="2" />
        <path d="M430 664L370 750M430 664L490 750" strokeWidth="2" />
        <path d="M430 670L384 750M430 670L476 750" strokeWidth="2" />
        <path d="M430 676L398 750M430 676L462 750" strokeWidth="2" />
        <path d="M430 682L412 750M430 682L448 750" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function HeroTowersSvg({
  language,
  className = "",
}: {
  language: Language;
  className?: string;
}) {
  const practiceLabel = language === "te" ? "Practice" : "Practise";
  return (
    <svg viewBox="730 30 730 760" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="h3TowerFace" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DFB654" />
          <stop offset="55%" stopColor="#D3A53E" />
          <stop offset="100%" stopColor="#BC8C22" />
        </linearGradient>
        <linearGradient id="h3TowerSide" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A57717" />
          <stop offset="100%" stopColor="#855D0B" />
        </linearGradient>
      </defs>
      <circle cx="1115" cy="375" r="325" fill="#EEF4FF" className="h3-halo-outer" />
      <circle cx="1115" cy="375" r="232" fill="#E1ECFF" className="h3-halo-inner" />

                            
      <g
        className="h3-tower-loop"
        style={{ transformOrigin: "845px 790px", animationDelay: "0s" }}
      >
        <polygon points="902,560 938,538 938,800 902,800" fill="url(#h3TowerSide)" />
        <polygon points="752,560 788,538 938,538 902,560" fill="#F0D898" />
        <rect x="752" y="560" width="150" height="240" fill="url(#h3TowerFace)" />
        {[634, 672, 710, 748, 786].map((y, row) =>
          [770, 814, 858].map((x, col) => {
            const dark = (row + col) % 3 === 2;
            return (
              <rect
                key={`t1-${row}-${col}`}
                x={x}
                y={y}
                width="26"
                height="20"
                rx="2"
                fill={dark ? "#9E6E10" : "#FFF8E8"}
                opacity={dark ? 0.45 : 0.72}
                className={dark ? "h3-win-dark-glow" : "h3-win-glow"}
                style={{
                  animationDelay: `${((row * 3 + col) % 7) * 0.42}s`,
                }}
              />
            );
          })
        )}
        <text x="827" y="608" textAnchor="middle" fontSize="35" fontWeight="800" fill="#0B1D3A">
          Learn
        </text>

                        
        <g transform="translate(846 550) scale(1.02)">
          <g className="h3-person-idle">
            <path d="M-8 -2V-56M8 -2V-56" stroke="#1E3A74" strokeWidth="14" />
            <path d="M-17 0h14M4 0h14" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" />
            <path d="M-19 -52L-20 -96q1 -9 11 -11h18q10 2 11 11L19 -52z" fill="#fff" />
            <path d="M-19 -55h38v5h-38z" fill="#0B1D3A" />
            <path d="M-6 -107L0 -100L6 -107" fill="none" stroke="#C9D3EA" strokeWidth="3" />
            <path d="M0 -99V-56" stroke="#DCE4F6" strokeWidth="1.5" />
            <path d="M-17 -95L-25 -74L-6 -66M17 -95L25 -74L8 -66" fill="none" stroke="#E3E9F7" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-14" y="-86" width="28" height="21" rx="2.5" fill="#102B63" />
            <rect x="-11" y="-83" width="22" height="15" fill="#F0D898" />
            <circle cx="-10" cy="-65" r="4.5" fill="#8A5230" />
            <circle cx="10" cy="-65" r="4.5" fill="#8A5230" />
            <rect x="-5.5" y="-117" width="11" height="14" fill="#7A4627" />
            <ellipse cx="0" cy="-128" rx="14.5" ry="16.5" fill="#8A5230" />
            <path d="M-15.5 -129q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
            <path d="M-5 -121q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </g>
      </g>

                               
      <g
        className="h3-tower-loop"
        style={{ transformOrigin: "1058px 790px", animationDelay: "0.75s" }}
      >
        <polygon points="1120,420 1156,398 1156,800 1120,800" fill="url(#h3TowerSide)" />
        <polygon points="960,420 996,398 1156,398 1120,420" fill="#F0D898" />
        <rect x="960" y="420" width="160" height="380" fill="url(#h3TowerFace)" />
        {[494, 532, 570, 608, 646, 684, 722, 760, 798].map((y, row) =>
          [978, 1027, 1076].map((x, col) => {
            const dark = (row + col) % 3 === 2;
            return (
              <rect
                key={`t2-${row}-${col}`}
                x={x}
                y={y}
                width="26"
                height="20"
                rx="2"
                fill={dark ? "#9E6E10" : "#FFF8E8"}
                opacity={dark ? 0.45 : 0.72}
                className={dark ? "h3-win-dark-glow" : "h3-win-glow"}
                style={{
                  animationDelay: `${((row * 2 + col) % 7) * 0.4}s`,
                }}
              />
            );
          })
        )}
        <text x="1040" y="468" textAnchor="middle" fontSize="35" fontWeight="800" fill="#0B1D3A">
          {practiceLabel}
        </text>

                        
        <g transform="translate(1058 410) scale(1.08)">
          <g className="h3-person-idle" style={{ animationDelay: "1.3s" }}>
            <path d="M-11 -118q-5 -30 12 -31q19 0 16 31l2 18h-32z" fill="#1A1420" />
            <path d="M-8 -2V-58M8 -2V-58" stroke="#16316A" strokeWidth="14" />
            <path d="M-17 0h14M4 0h14" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" />
            <path d="M-18 -50L-19 -96q1 -9 11 -11h16q10 2 11 11L18 -50z" fill="#0891B2" />
            <path d="M-7 -107L0 -76L7 -107z" fill="#fff" />
            <path d="M-7 -107L-11 -92L0 -72L11 -92L7 -107" fill="none" stroke="#0E7490" strokeWidth="2.5" />
            <path d="M-17 -94L-27 -72L-40 -84" fill="none" stroke="#0E7490" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-43" cy="-87" r="5" fill="#8A5230" />
            <rect x="-5.5" y="-117" width="11" height="14" fill="#7A4627" />
            <ellipse cx="0" cy="-128" rx="14.5" ry="16.5" fill="#8A5230" />
            <path d="M-15.5 -127q-1 -20 15 -20q17 0 16 20q-8 -3 -10 -11q-8 8 -21 11z" fill="#1A1420" />
            <path d="M-5 -121q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M17 -94L29 -92L18 -120" fill="none" stroke="#0E7490" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="12" y="-138" width="7" height="19" rx="2" fill="#0B1D3A" />
            <circle cx="17" cy="-124" r="5.5" fill="#8A5230" />
          </g>
        </g>
      </g>

                           
      <g
        className="h3-tower-loop"
        style={{ transformOrigin: "1281px 790px", animationDelay: "1.5s" }}
      >
        <polygon points="1346,262 1382,240 1382,800 1346,800" fill="url(#h3TowerSide)" />
        <polygon points="1180,262 1216,240 1382,240 1346,262" fill="#F0D898" />
        <rect x="1180" y="262" width="166" height="538" fill="url(#h3TowerFace)" />
        {[336, 374, 412, 450, 488, 526, 564, 602, 640, 678, 716, 754, 792].map(
          (y, row) =>
            [1198, 1250, 1302].map((x, col) => {
              const dark = (row + col) % 3 === 1;
              return (
                <rect
                  key={`t3-${row}-${col}`}
                  x={x}
                  y={y}
                  width="26"
                  height="20"
                  rx="2"
                  fill={dark ? "#9E6E10" : "#FFF8E8"}
                  opacity={dark ? 0.45 : 0.72}
                  className={dark ? "h3-win-dark-glow" : "h3-win-glow"}
                  style={{
                    animationDelay: `${((row + col * 2) % 8) * 0.36}s`,
                  }}
                />
              );
            })
        )}
        <text x="1263" y="310" textAnchor="middle" fontSize="35" fontWeight="800" fill="#0B1D3A">
          Earn
        </text>

                        
        <g transform="translate(1282 252) scale(1.12)">
          <g className="h3-person-idle" style={{ animationDelay: "2.5s" }}>
            <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
            <path d="M-19 0h16M4 0h16" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" />
            <path d="M-21 -54L-22 -98q1 -9 12 -11h20q11 2 12 11L21 -54z" fill="#A9BDE8" />
            <path d="M-8 -109L0 -72L8 -109z" fill="#fff" />
            <path d="M-3 -107h6l1.5 8L0 -78L-4.5 -99z" fill="#C99A2E" />
            <path d="M-8 -109L-13 -92L0 -70L13 -92L8 -109" fill="none" stroke="#7F98CF" strokeWidth="2.5" />
            <path d="M-19 -96L-28 -70L-12 -58" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-18" y="-78" width="24" height="30" rx="2" fill="#FFF8E8" />
            <path d="M-13 -70h14M-13 -64h14M-13 -58h9" stroke="#A87A18" strokeWidth="2" />
            <circle cx="-13" cy="-57" r="5" fill="#8A5230" />
            <path d="M19 -96L27 -72L25 -50" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="25" cy="-45" r="5" fill="#8A5230" />
            <rect x="-5.5" y="-119" width="11" height="14" fill="#7A4627" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#8A5230" />
            <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
            <path d="M-5 -123q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function WorkshopIllustrationSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="8 -4 104 72" className={className} aria-hidden="true">
      <rect x="20" y="0" width="80" height="38" rx="4" fill="#F0D898" />
      <path d="M32 26l12-10 12 7 18-14" stroke="#0B1D3A" strokeWidth="4" fill="none" strokeLinecap="round" />
      {[24, 48, 72, 96].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="50" r="6.5" fill="#A9BDE8" />
          <path d={`M${cx - 11} 66a11 10 0 0 1 22 0z`} fill="#A9BDE8" />
        </g>
      ))}
    </svg>
  );
}

export function ExpertAvatarSvg({
  variant,
  className = "",
}: {
  variant: "trainers" | "subject" | "working";
  className?: string;
}) {
  if (variant === "trainers") {
    return (
      <svg viewBox="-50 -182 100 140" className={className} aria-hidden="true">
        <g transform="translate(0 0) scale(1.12)">
          <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
          <path d="M-19 0h16M4 0h16" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" />
          <path d="M-21 -54L-22 -98q1 -9 12 -11h20q11 2 12 11L21 -54z" fill="#A9BDE8" />
          <path d="M-8 -109L0 -72L8 -109z" fill="#fff" />
          <path d="M-3 -107h6l1.5 8L0 -78L-4.5 -99z" fill="#C99A2E" />
          <path d="M-8 -109L-13 -92L0 -70L13 -92L8 -109" fill="none" stroke="#7F98CF" strokeWidth="2.5" />
          <path d="M-19 -96L-28 -70L-12 -58" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="-18" y="-78" width="24" height="30" rx="2" fill="#FFF8E8" />
          <path d="M-13 -70h14M-13 -64h14M-13 -58h9" stroke="#A87A18" strokeWidth="2" />
          <circle cx="-13" cy="-57" r="5" fill="#8A5230" />
          <path d="M19 -96L27 -72L25 -50" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="25" cy="-45" r="5" fill="#8A5230" />
          <rect x="-5.5" y="-119" width="11" height="14" fill="#7A4627" />
          <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#8A5230" />
          <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
          <path d="M-5 -123q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    );
  }
  if (variant === "subject") {
    return (
      <svg viewBox="-50 -182 100 140" className={className} aria-hidden="true">
        <g transform="translate(0 0) scale(1.02)">
          <path d="M-8 -2V-56M8 -2V-56" stroke="#1E3A74" strokeWidth="14" />
          <path d="M-17 0h14M4 0h14" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" />
          <path d="M-19 -52L-20 -96q1 -9 11 -11h18q10 2 11 11L19 -52z" fill="#fff" />
          <path d="M-19 -55h38v5h-38z" fill="#0B1D3A" />
          <path d="M-6 -107L0 -100L6 -107" fill="none" stroke="#C9D3EA" strokeWidth="3" />
          <path d="M0 -99V-56" stroke="#DCE4F6" strokeWidth="1.5" />
          <path d="M-17 -95L-25 -74L-6 -66M17 -95L25 -74L8 -66" fill="none" stroke="#E3E9F7" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="-14" y="-86" width="28" height="21" rx="2.5" fill="#102B63" />
          <rect x="-11" y="-83" width="22" height="15" fill="#F0D898" />
          <circle cx="-10" cy="-65" r="4.5" fill="#8A5230" />
          <circle cx="10" cy="-65" r="4.5" fill="#8A5230" />
          <rect x="-5.5" y="-117" width="11" height="14" fill="#7A4627" />
          <ellipse cx="0" cy="-128" rx="14.5" ry="16.5" fill="#8A5230" />
          <path d="M-15.5 -129q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
          <path d="M-5 -121q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="-50 -182 100 140" className={className} aria-hidden="true">
      <g transform="translate(0 0) scale(1.08)">
        <path d="M-11 -118q-5 -30 12 -31q19 0 16 31l2 18h-32z" fill="#1A1420" />
        <path d="M-8 -2V-58M8 -2V-58" stroke="#16316A" strokeWidth="14" />
        <path d="M-17 0h14M4 0h14" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" />
        <path d="M-18 -50L-19 -96q1 -9 11 -11h16q10 2 11 11L18 -50z" fill="#0891B2" />
        <path d="M-7 -107L0 -76L7 -107z" fill="#fff" />
        <path d="M-7 -107L-11 -92L0 -72L11 -92L7 -107" fill="none" stroke="#0E7490" strokeWidth="2.5" />
        <path d="M-17 -94L-27 -72L-40 -84" fill="none" stroke="#0E7490" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-43" cy="-87" r="5" fill="#8A5230" />
        <rect x="-5.5" y="-117" width="11" height="14" fill="#7A4627" />
        <ellipse cx="0" cy="-128" rx="14.5" ry="16.5" fill="#8A5230" />
        <path d="M-15.5 -127q-1 -20 15 -20q17 0 16 20q-8 -3 -10 -11q-8 8 -21 11z" fill="#1A1420" />
        <path d="M-5 -121q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M17 -94L29 -92L18 -120" fill="none" stroke="#0E7490" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="12" y="-138" width="7" height="19" rx="2" fill="#DCE4F6" />
        <circle cx="17" cy="-124" r="5.5" fill="#8A5230" />
      </g>
    </svg>
  );
}

export function AudienceIllustrationSvg({
  variant,
  activeFocus = null,
  accentHalo = "#DDEAFF",
  className = "",
}: {
  variant: "experienced" | "employee" | "student";
  activeFocus?: "left" | "right" | null;
  accentHalo?: string;
  className?: string;
}) {
  const leftOpacity = activeFocus === "right" ? 0.42 : 1;
  const rightOpacity = activeFocus === "left" ? 0.42 : 1;
  const leftScale = activeFocus === "left" ? 1.07 : 1;
  const rightScale = activeFocus === "right" ? 1.07 : 1;
  const haloFill = activeFocus ? accentHalo : "#DDEAFF";

  if (variant === "experienced") {
    return (
      <svg viewBox="5 0 424 334" className={className} aria-hidden="true">
        <circle
          cx="217"
          cy="200"
          r="190"
          fill={haloFill}
          style={{ transition: "fill 320ms ease" }}
          className="h3-halo-inner"
        />
        <g transform="translate(128 330) scale(1.78)">
          <g
            className="h3-person-idle"
            style={{
              opacity: leftOpacity,
              transform: `scale(${leftScale})`,
              transformOrigin: "0px 0px",
              transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 240ms ease",
            }}
          >
            <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
            <path d="M-20 0h17M4 0h17" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" opacity=".9" />
            <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#A9BDE8" />
            <path d="M-8 -108L0 -72L8 -108z" fill="#fff" />
            <path d="M-8 -108L-13 -92L0 -70L13 -92L8 -108" fill="none" stroke="#94ABDD" strokeWidth="2.5" />
            <rect x="-5.5" y="-119" width="11" height="15" fill="#7A4627" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#8A5230" />
            <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#C9CFDE" />
            <path d="M-7 -125.5q7 -4 14 0" stroke="#C9CFDE" strokeWidth="3" fill="none" strokeLinecap="round" />
            <g fill="none" stroke="#0B1D3A" strokeWidth="1.8">
              <circle cx="-6" cy="-132" r="4.6" />
              <circle cx="6" cy="-132" r="4.6" />
              <path d="M-1.4 -132h2.8" />
            </g>
            <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-19 -96L-28 -71L-12 -60" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-17" y="-80" width="25" height="31" rx="2" fill="#FFF8E8" />
            <path d="M-12 -72h14M-12 -66h14M-12 -60h9" stroke="#A87A18" strokeWidth="2" />
            <circle cx="-12" cy="-58" r="5.2" fill="#8A5230" />
            <path d="M19 -96L27 -72L25 -52" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="25" cy="-46" r="5.2" fill="#8A5230" />
          </g>
        </g>
        <g transform="translate(306 330) scale(1.78)">
          <g
            className="h3-person-idle"
            style={{
              animationDelay: "1.4s",
              opacity: rightOpacity,
              transform: `scale(${rightScale})`,
              transformOrigin: "0px 0px",
              transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 240ms ease",
            }}
          >
            <path d="M-9 -2V-58M9 -2V-58" stroke="#5B72AE" strokeWidth="15" />
            <path d="M-20 0h17M4 0h17" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" opacity=".9" />
            <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#fff" />
            <path d="M-7 -108L0 -100L7 -108" fill="none" stroke="#DCE4F6" strokeWidth="3.5" />
            <path d="M0 -100V-53" stroke="#DCE4F6" strokeWidth="1.5" />
            <rect x="-5.5" y="-119" width="11" height="15" fill="#955A35" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#A96A41" />
            <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
            <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-18 -96L-26 -74L-8 -66" fill="none" stroke="#DCE4F6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M18 -96L26 -74L9 -66" fill="none" stroke="#DCE4F6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-15" y="-87" width="30" height="22" rx="2.5" fill="#0B1D3A" />
            <rect x="-12" y="-84" width="24" height="16" fill="#F0D898" />
            <circle cx="-11" cy="-65" r="5.2" fill="#A96A41" />
            <circle cx="11" cy="-65" r="5.2" fill="#A96A41" />
          </g>
        </g>
      </svg>
    );
  }
  if (variant === "employee") {
    return (
      <svg viewBox="449 0 424 334" className={className} aria-hidden="true">
        <circle
          cx="661"
          cy="200"
          r="190"
          fill={haloFill}
          style={{ transition: "fill 320ms ease" }}
          className="h3-halo-inner"
        />
        <g transform="translate(566 330) scale(1.78)">
          <g
            className="h3-person-idle"
            style={{
              animationDelay: "0.5s",
              opacity: leftOpacity,
              transform: `scale(${leftScale})`,
              transformOrigin: "0px 0px",
              transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 240ms ease",
            }}
          >
            <path d="M-14 -122q-5 -29 14 -30q19 1 14 30l4 25h-36z" fill="#1A1420" />
            <path d="M-9 -2V-58M9 -2V-58" stroke="#16316A" strokeWidth="15" />
            <path d="M-20 0h17M4 0h17" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" opacity=".9" />
            <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#0891B2" />
            <path d="M-8 -108L0 -72L8 -108z" fill="#fff" />
            <path d="M-8 -108L-13 -92L0 -70L13 -92L8 -108" fill="none" stroke="#0E7490" strokeWidth="2.5" />
            <rect x="-5.5" y="-119" width="11" height="15" fill="#A66A42" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#BD7C50" />
            <path d="M-15.5 -129q-1 -20 15 -20q17 0 16 20q-8 -3 -11 -11q-8 8 -20 11z" fill="#1A1420" />
            <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-8 -106L0 -78L8 -106" fill="none" stroke="#D5AA45" strokeWidth="2.5" />
            <rect x="-6.5" y="-79" width="13" height="17" rx="2" fill="#fff" />
            <circle cx="0" cy="-73" r="2.8" fill="#102B63" />
            <path d="M-19 -96L-27 -72L-24 -52" fill="none" stroke="#0E7490" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-24" cy="-46" r="5.2" fill="#BD7C50" />
            <path d="M19 -96L28 -74L20 -60" fill="none" stroke="#0E7490" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="10" y="-72" width="24" height="30" rx="2" fill="#DCE4F6" transform="rotate(8 22 -58)" />
            <circle cx="21" cy="-57" r="5.2" fill="#BD7C50" />
          </g>
        </g>
        <g transform="translate(756 330) scale(1.78)">
          <g
            className="h3-person-idle"
            style={{
              animationDelay: "1.9s",
              opacity: rightOpacity,
              transform: `scale(${rightScale})`,
              transformOrigin: "0px 0px",
              transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 240ms ease",
            }}
          >
            <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
            <path d="M-20 0h17M4 0h17" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" opacity=".9" />
            <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#D5AA45" />
            <path d="M-7 -108L0 -100L7 -108" fill="none" stroke="#C99A2E" strokeWidth="3.5" />
            <path d="M0 -100V-53" stroke="#C99A2E" strokeWidth="1.5" />
            <rect x="-5.5" y="-119" width="11" height="15" fill="#5F341D" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#6F3F24" />
            <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
            <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-18 -95L-29 -74L-42 -86" fill="none" stroke="#C99A2E" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-45" cy="-90" r="5.2" fill="#6F3F24" />
            <path d="M18 -95L30 -93L19 -121" fill="none" stroke="#C99A2E" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="12.5" y="-140" width="7.5" height="20" rx="2" fill="#0B1D3A" />
            <circle cx="18" cy="-126" r="5.2" fill="#6F3F24" />
          </g>
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="889 0 424 334" className={className} aria-hidden="true">
      <circle
        cx="1101"
        cy="200"
        r="190"
        fill={haloFill}
        style={{ transition: "fill 320ms ease" }}
        className="h3-halo-inner"
      />
      <g transform="translate(1012 330) scale(1.78)">
        <g
          className="h3-person-idle"
          style={{
            animationDelay: "0.9s",
            opacity: leftOpacity,
            transform: `scale(${leftScale})`,
            transformOrigin: "0px 0px",
            transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 240ms ease",
          }}
        >
          <rect x="-27" y="-108" width="54" height="50" rx="12" fill="#D5AA45" />
          <path d="M-14 -122q-5 -29 14 -30q19 1 14 30l4 25h-36z" fill="#1A1420" />
          <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
          <path d="M-20 0h17M4 0h17" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" opacity=".9" />
          <path d="M-21 -34L-21 -97q1 -9 12 -11h18q11 2 12 11L21 -34z" fill="#6366F1" />
          <path d="M-13 -107q13 16 26 0l5 40" fill="none" stroke="#F0D898" strokeWidth="6" />
          <rect x="-5.5" y="-119" width="11" height="15" fill="#7A4627" />
          <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#8A5230" />
          <path d="M-15.5 -129q-1 -20 15 -20q17 0 16 20q-8 -3 -11 -11q-8 8 -20 11z" fill="#1A1420" />
          <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M-14 -106L-13 -66M14 -106L13 -66" stroke="#A87A18" strokeWidth="5" />
          <path d="M-19 -96L-27 -73L-9 -62" fill="none" stroke="#4F46E5" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-17 -80L2 -76V-52L-17 -56z" fill="#FFF8E8" />
          <path d="M2 -76L19 -80V-56L2 -52z" fill="#F0D898" />
          <path d="M19 -96L27 -73L14 -62" fill="none" stroke="#4F46E5" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-11" cy="-61" r="5.2" fill="#8A5230" />
          <circle cx="14" cy="-61" r="5.2" fill="#8A5230" />
        </g>
      </g>
      <g transform="translate(1190 330) scale(1.78)">
        <g
          className="h3-person-idle"
          style={{
            animationDelay: "2.2s",
            opacity: rightOpacity,
            transform: `scale(${rightScale})`,
            transformOrigin: "0px 0px",
            transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 240ms ease",
          }}
        >
          <path d="M-9 -2V-58M9 -2V-58" stroke="#5B6478" strokeWidth="15" />
          <path d="M-20 0h17M4 0h17" stroke="#0B1D3A" strokeWidth="6" strokeLinecap="round" opacity=".9" />
          <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#DCE4F6" />
          <path d="M-7 -108L0 -100L7 -108" fill="none" stroke="#C3CEE8" strokeWidth="3.5" />
          <path d="M0 -100V-53" stroke="#C3CEE8" strokeWidth="1.5" />
          <rect x="-5.5" y="-119" width="11" height="15" fill="#955A35" />
          <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#A96A41" />
          <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
          <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M-17 -104L20 -48" stroke="#A87A18" strokeWidth="4" />
          <rect x="8" y="-58" width="32" height="25" rx="4" fill="#A87A18" />
          <path d="M8 -50h32" stroke="#F0D898" strokeWidth="2" />
          <path d="M-19 -96L-28 -74L-25 -52" fill="none" stroke="#C3CEE8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-25" cy="-46" r="5.2" fill="#A96A41" />
          <path d="M19 -96L30 -76L27 -60" fill="none" stroke="#C3CEE8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="26" cy="-55" r="5.2" fill="#A96A41" />
        </g>
      </g>
    </svg>
  );
}

export function EcosystemLinesSvg({
  activeRole = null,
  className = "",
}: {
  activeRole?: PlanTabKey | null;
  className?: string;
}) {
  const traces: Array<{
    role: PlanTabKey;
    d: string;
    dur: string;
    delay: string;
    anchor: [number, number];
  }> = [
    {
      role: "companies",
      d: "M482 228 L430 175 L352 175",
      dur: "2.8s",
      delay: "0s",
      anchor: [352, 175],
    },
    {
      role: "trainers",
      d: "M482 324 L430 377 L352 377",
      dur: "2.8s",
      delay: "0.7s",
      anchor: [352, 377],
    },
    {
      role: "professionals",
      d: "M658 228 L710 175 L788 175",
      dur: "2.8s",
      delay: "0.35s",
      anchor: [788, 175],
    },
    {
      role: "experts",
      d: "M658 324 L710 377 L788 377",
      dur: "2.8s",
      delay: "1.05s",
      anchor: [788, 377],
    },
  ];

  const topActive =
    activeRole === null ||
    activeRole === "companies" ||
    activeRole === "professionals";
  const bottomActive =
    activeRole === null ||
    activeRole === "trainers" ||
    activeRole === "experts";
  const leftActive =
    activeRole === null ||
    activeRole === "companies" ||
    activeRole === "trainers";
  const rightActive =
    activeRole === null ||
    activeRole === "professionals" ||
    activeRole === "experts";

  return (
    <svg className={className} viewBox="0 0 1140 552" aria-hidden="true">
                                                                 
      <g style={{ transition: "opacity 250ms ease", opacity: topActive ? 1 : 0.2 }}>
        <path
          d="M352 74 L788 74"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path
          d="M352 74 L570 74"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2.2"
          className="h3-flow"
          opacity="0.85"
        />
        <path
          d="M788 74 L570 74"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2.2"
          className="h3-flow"
          opacity="0.85"
        />
        <circle r="3.5" fill="#C99A2E">
          <animateMotion
            dur="3.6s"
            repeatCount="indefinite"
            path="M352 74 L570 74"
          />
        </circle>
        <circle r="3.5" fill="#C99A2E">
          <animateMotion
            dur="3.6s"
            begin="1.8s"
            repeatCount="indefinite"
            path="M788 74 L570 74"
          />
        </circle>
      </g>

                                                                         
      <g style={{ transition: "opacity 250ms ease", opacity: bottomActive ? 1 : 0.2 }}>
        <path
          d="M352 478 L788 478"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path
          d="M352 478 L570 478"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2.2"
          className="h3-flow"
          opacity="0.85"
        />
        <path
          d="M788 478 L570 478"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2.2"
          className="h3-flow"
          opacity="0.85"
        />
        <circle r="3.5" fill="#C99A2E">
          <animateMotion
            dur="3.6s"
            repeatCount="indefinite"
            path="M352 478 L570 478"
          />
        </circle>
        <circle r="3.5" fill="#C99A2E">
          <animateMotion
            dur="3.6s"
            begin="1.8s"
            repeatCount="indefinite"
            path="M788 478 L570 478"
          />
        </circle>
      </g>

                                                       
      <g style={{ transition: "opacity 250ms ease", opacity: leftActive ? 1 : 0.2 }}>
        <path
          d="M176 242 L176 310"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2"
          opacity="0.7"
        />
        <path
          d="M176 242 L176 276"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2"
          className="h3-flow"
        />
        <path
          d="M176 310 L176 276"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2"
          className="h3-flow"
        />
        <circle r="3" fill="#C99A2E">
          <animateMotion
            dur="1.8s"
            repeatCount="indefinite"
            path="M176 242 L176 276"
          />
        </circle>
        <circle r="3" fill="#C99A2E">
          <animateMotion
            dur="1.8s"
            begin="0.9s"
            repeatCount="indefinite"
            path="M176 310 L176 276"
          />
        </circle>
      </g>

                                                                     
      <g style={{ transition: "opacity 250ms ease", opacity: rightActive ? 1 : 0.2 }}>
        <path
          d="M964 242 L964 310"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2"
          opacity="0.7"
        />
        <path
          d="M964 242 L964 276"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2"
          className="h3-flow"
        />
        <path
          d="M964 310 L964 276"
          fill="none"
          stroke="#C99A2E"
          strokeWidth="2"
          className="h3-flow"
        />
        <circle r="3" fill="#C99A2E">
          <animateMotion
            dur="1.8s"
            repeatCount="indefinite"
            path="M964 242 L964 276"
          />
        </circle>
        <circle r="3" fill="#C99A2E">
          <animateMotion
            dur="1.8s"
            begin="0.9s"
            repeatCount="indefinite"
            path="M964 310 L964 276"
          />
        </circle>
      </g>

                                                                
      <rect
        x="430"
        y="175"
        width="280"
        height="202"
        rx="4"
        fill="none"
        stroke="#0B1D3A"
        strokeOpacity="0.06"
        strokeWidth="1.5"
      />

                                                                          
      {traces.map((t) => {
        const isOn = activeRole === null || activeRole === t.role;
        const isHi = activeRole === t.role;
        return (
          <g
            key={t.role}
            style={{
              transition: "opacity 250ms ease",
              opacity: isOn ? 1 : 0.18,
            }}
          >
            <path
              d={t.d}
              fill="none"
              stroke={isHi ? "#E2C068" : "#CBD5E1"}
              strokeWidth={isHi ? 4.5 : 3}
              strokeLinejoin="round"
            />
            <path
              d={t.d}
              fill="none"
              stroke="#C99A2E"
              strokeWidth={isHi ? 2.5 : 1.8}
              strokeLinejoin="round"
              className="h3-flow"
              opacity={isHi ? 1 : 0.8}
            />
            <circle r={isHi ? 4.5 : 3.5} fill="#C99A2E">
              <animateMotion
                dur={t.dur}
                begin={t.delay}
                repeatCount="indefinite"
                path={t.d}
              />
            </circle>
            <circle
              cx={t.anchor[0]}
              cy={t.anchor[1]}
              r="4.5"
              fill={isHi ? "#E2C068" : "#0B1D3A"}
              stroke="#C99A2E"
              strokeWidth="2"
            />
          </g>
        );
      })}
    </svg>
  );
}

export function EcosystemCardSceneSvg({
  role,
  className = "",
}: {
  role: PlanTabKey;
  className?: string;
}) {
  if (role === "companies") {
    return (
      <svg aria-hidden="true" viewBox="0 0 440 176" className={className}>
        <circle cx="120" cy="112" r="92" fill="#16316A" />
        <g transform="translate(0 18)">
          <rect x="232" y="34" width="66" height="124" fill="#A87A18" />
          <rect x="298" y="66" width="60" height="92" fill="#D5AA45" />
          {[46, 66, 86, 106, 126].map((y) =>
            [241, 258, 275].map((x) => (
              <rect key={`c1-${x}-${y}`} x={x} y={y} width="9" height="11" fill="#F0D898" />
            ))
          )}
          {[78, 98, 118, 138].map((y) =>
            [307, 324, 341].map((x) => (
              <rect key={`c2-${x}-${y}`} x={x} y={y} width="9" height="11" fill="#102B63" />
            ))
          )}
        </g>
        <g transform="translate(122 -46)">
          <g transform="translate(0 330) scale(1.78)">
            <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
            <path d="M-20 0h17M4 0h17" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
            <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#A9BDE8" />
            <path d="M-8 -108L0 -72L8 -108z" fill="#fff" />
            <path d="M-8 -108L-13 -92L0 -70L13 -92L8 -108" fill="none" stroke="#94ABDD" strokeWidth="2.5" />
            <rect x="-5.5" y="-119" width="11" height="15" fill="#7A4627" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#8A5230" />
            <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#C9CFDE" />
            <path d="M-7 -125.5q7 -4 14 0" stroke="#C9CFDE" strokeWidth="3" fill="none" strokeLinecap="round" />
            <g fill="none" stroke="#0B1D3A" strokeWidth="1.8">
              <circle cx="-6" cy="-132" r="4.6" />
              <circle cx="6" cy="-132" r="4.6" />
              <path d="M-1.4 -132h2.8" />
            </g>
            <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-19 -96L-28 -71L-12 -60" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="-17" y="-80" width="25" height="31" rx="2" fill="#FFF8E8" />
            <path d="M-12 -72h14M-12 -66h14M-12 -60h9" stroke="#A87A18" strokeWidth="2" />
            <circle cx="-12" cy="-58" r="5.2" fill="#8A5230" />
            <path d="M19 -96L27 -72L25 -52" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="25" cy="-46" r="5.2" fill="#8A5230" />
          </g>
        </g>
      </svg>
    );
  }
  if (role === "professionals") {
    return (
      <svg aria-hidden="true" viewBox="0 0 440 176" className={className}>
        <circle cx="120" cy="112" r="92" fill="#16316A" />
        <g transform="translate(0 18)">
          {[36, 80, 124].map((y, idx) => (
            <g key={idx}>
              <rect x="226" y={y} width="144" height="36" rx="6" fill="#fff" />
              <circle cx="244" cy={y + 18} r="9" fill="#D5AA45" />
              <path d={`M262 ${y + 13}h62M262 ${y + 23}h42`} stroke="#102B63" strokeWidth="4" strokeLinecap="round" />
              <path d={`M344 ${y + 18}l5 5l9 -10`} fill="none" stroke="#10B981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </g>
        <g transform="translate(122 -46)">
          <g transform="translate(0 330) scale(1.78)">
            <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
            <path d="M-20 0h17M4 0h17" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
            <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#D5AA45" />
            <path d="M-7 -108L0 -100L7 -108" fill="none" stroke="#C99A2E" strokeWidth="3.5" />
            <path d="M0 -100V-53" stroke="#C99A2E" strokeWidth="1.5" />
            <rect x="-5.5" y="-119" width="11" height="15" fill="#5F341D" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#6F3F24" />
            <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
            <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-18 -95L-29 -74L-42 -86" fill="none" stroke="#C99A2E" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-45" cy="-90" r="5.2" fill="#6F3F24" />
            <path d="M18 -95L30 -93L19 -121" fill="none" stroke="#C99A2E" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="12.5" y="-140" width="7.5" height="20" rx="2" fill="#DCE4F6" />
            <circle cx="18" cy="-126" r="5.2" fill="#6F3F24" />
          </g>
        </g>
      </svg>
    );
  }
  if (role === "trainers") {
    return (
      <svg aria-hidden="true" viewBox="0 0 440 176" className={className}>
        <circle cx="120" cy="112" r="92" fill="#16316A" />
        <g transform="translate(0 18)">
          <rect x="222" y="30" width="152" height="98" rx="5" fill="#FFF8E8" />
          <path d="M244 108V86M272 108V72M300 108V58" stroke="#D5AA45" strokeWidth="16" />
          <path d="M324 58h32M324 72h32M324 86h22" stroke="#102B63" strokeWidth="4" strokeLinecap="round" />
          <path d="M262 128l-12 30M334 128l12 30" stroke="#A87A18" strokeWidth="6" />
        </g>
        <g transform="translate(122 -46)">
          <g transform="translate(0 330) scale(1.78)">
            <path d="M-14 -122q-5 -29 14 -30q19 1 14 30l4 25h-36z" fill="#1A1420" />
            <path d="M-9 -2V-58M9 -2V-58" stroke="#16316A" strokeWidth="15" />
            <path d="M-20 0h17M4 0h17" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
            <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#0891B2" />
            <path d="M-8 -108L0 -72L8 -108z" fill="#fff" />
            <path d="M-8 -108L-13 -92L0 -70L13 -92L8 -108" fill="none" stroke="#0E7490" strokeWidth="2.5" />
            <rect x="-5.5" y="-119" width="11" height="15" fill="#A66A42" />
            <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#BD7C50" />
            <path d="M-15.5 -129q-1 -20 15 -20q17 0 16 20q-8 -3 -11 -11q-8 8 -20 11z" fill="#1A1420" />
            <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M-8 -106L0 -78L8 -106" fill="none" stroke="#D5AA45" strokeWidth="2.5" />
            <rect x="-6.5" y="-79" width="13" height="17" rx="2" fill="#fff" />
            <circle cx="0" cy="-73" r="2.8" fill="#102B63" />
            <path d="M-19 -96L-27 -72L-24 -52" fill="none" stroke="#0E7490" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="-24" cy="-46" r="5.2" fill="#BD7C50" />
            <path d="M19 -96L28 -74L20 -60" fill="none" stroke="#0E7490" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="10" y="-72" width="24" height="30" rx="2" fill="#DCE4F6" transform="rotate(8 22 -58)" />
            <circle cx="21" cy="-57" r="5.2" fill="#BD7C50" />
          </g>
        </g>
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 440 176" className={className}>
      <circle cx="120" cy="112" r="92" fill="#16316A" />
      <g transform="translate(0 18)">
        <path d="M232 34h124q8 0 8 8v52q0 8 -8 8h-96l-22 20v-20h-6q-8 0 -8 -8v-52q0 -8 8 -8z" fill="#fff" />
        <g transform="translate(294 66)">
          <path d="M0 -24a17 17 0 0 1 9 31v7h-18v-7a17 17 0 0 1 9 -31z" fill="#D5AA45" />
          <path d="M-7 19h14M-5 25h10" stroke="#A87A18" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(122 -46)">
        <g transform="translate(0 330) scale(1.78)">
          <path d="M-9 -2V-58M9 -2V-58" stroke="#5B72AE" strokeWidth="15" />
          <path d="M-20 0h17M4 0h17" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
          <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#fff" />
          <path d="M-7 -108L0 -100L7 -108" fill="none" stroke="#DCE4F6" strokeWidth="3.5" />
          <path d="M0 -100V-53" stroke="#DCE4F6" strokeWidth="1.5" />
          <rect x="-5.5" y="-119" width="11" height="15" fill="#955A35" />
          <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#A96A41" />
          <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
          <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M-18 -96L-26 -74L-8 -66" fill="none" stroke="#DCE4F6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 -96L26 -74L9 -66" fill="none" stroke="#DCE4F6" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="-15" y="-87" width="30" height="22" rx="2.5" fill="#0B1D3A" />
          <rect x="-12" y="-84" width="24" height="16" fill="#F0D898" />
          <circle cx="-11" cy="-65" r="5.2" fill="#A96A41" />
          <circle cx="11" cy="-65" r="5.2" fill="#A96A41" />
        </g>
      </g>
    </svg>
  );
}

export function ClosingQaIllustrationSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 334" className={className} aria-hidden="true">
      <circle cx="280" cy="210" r="200" fill="#1E3A74" opacity="0.65" />
      <g transform="translate(150 330) scale(1.78)">
        <path d="M-14 -122q-5 -29 14 -30q19 1 14 30l4 25h-36z" fill="#1A1420" />
        <path d="M-9 -2V-58M9 -2V-58" stroke="#1E3A74" strokeWidth="15" />
        <path d="M-20 0h17M4 0h17" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
        <path d="M-21 -34L-21 -97q1 -9 12 -11h18q11 2 12 11L21 -34z" fill="#818CF8" />
        <path d="M-13 -107q13 16 26 0l5 40" fill="none" stroke="#F0D898" strokeWidth="6" />
        <rect x="-5.5" y="-119" width="11" height="15" fill="#A66A42" />
        <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#BD7C50" />
        <path d="M-15.5 -129q-1 -20 15 -20q17 0 16 20q-8 -3 -11 -11q-8 8 -20 11z" fill="#1A1420" />
        <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M-17 -104L20 -48" stroke="#A87A18" strokeWidth="4" />
        <rect x="8" y="-58" width="32" height="25" rx="4" fill="#A87A18" />
        <path d="M8 -50h32" stroke="#F0D898" strokeWidth="2" />
        <path d="M-19 -96L-28 -74L-25 -52" fill="none" stroke="#6366F1" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="-25" cy="-46" r="5.2" fill="#BD7C50" />
        <path d="M19 -96L30 -76L27 -60" fill="none" stroke="#6366F1" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26" cy="-55" r="5.2" fill="#BD7C50" />
      </g>
      <g transform="translate(405 330) scale(1.78)">
        <path d="M-9 -2V-58M9 -2V-58" stroke="#16316A" strokeWidth="15" />
        <path d="M-20 0h17M4 0h17" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".9" />
        <path d="M-21 -52L-22 -97q1 -9 12 -11h20q11 2 12 11L21 -52z" fill="#A9BDE8" />
        <path d="M-8 -108L0 -72L8 -108z" fill="#fff" />
        <path d="M-8 -108L-13 -92L0 -70L13 -92L8 -108" fill="none" stroke="#94ABDD" strokeWidth="2.5" />
        <rect x="-5.5" y="-119" width="11" height="15" fill="#7A4627" />
        <ellipse cx="0" cy="-130" rx="14.5" ry="16.5" fill="#8A5230" />
        <path d="M-15.5 -131q-2 -19 15 -19.5q18 0 16 20q-3 -3 -4 -9q-12 1 -20 -2q-5 3 -7 10.5z" fill="#1A1420" />
        <path d="M-5 -122q5 3.5 10 0" stroke="#FCEBDD" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M-19 -96L-28 -71L-12 -60" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="-17" y="-80" width="25" height="31" rx="2" fill="#FFF8E8" />
        <path d="M-12 -72h14M-12 -66h14M-12 -60h9" stroke="#A87A18" strokeWidth="2" />
        <circle cx="-12" cy="-58" r="5.2" fill="#8A5230" />
        <path d="M19 -96L27 -72L25 -52" fill="none" stroke="#94ABDD" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="-46" r="5.2" fill="#8A5230" />
      </g>
    </svg>
  );
}
