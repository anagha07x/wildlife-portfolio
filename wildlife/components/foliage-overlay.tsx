type LeafProps = { x: number; y: number; angle?: number; size?: number; tone?: string };

function Leaf({ x, y, angle = 0, size = 1, tone = '#17260F' }: LeafProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <path d="M0 0 C5 -24 26 -45 48 -58 C46 -31 24 -7 0 0Z" fill={tone} />
      <path d="M1 -2 Q23 -25 47 -57" fill="none" stroke="#838E57" strokeOpacity=".34" strokeWidth="1.15" />
    </g>
  );
}

function DesktopCanopy() {
  return (
    <svg className="canopy-desktop" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#0F180A" strokeLinecap="round" strokeWidth="4" strokeOpacity=".9">
        <path d="M-40 30 C110 50 180 116 265 166 S430 238 548 287" />
        <path d="M1490 70 C1330 98 1284 164 1218 220 S1112 290 1010 336" />
        <path d="M-70 575 C115 555 206 594 312 658 S480 738 590 790" />
        <path d="M1500 532 C1328 548 1266 603 1192 664 S1098 732 1008 800" />
      </g>
      <Leaf x={26} y={45} angle={-78} size={1.55} />
      <Leaf x={71} y={70} angle={38} size={1.3} tone="#203116" />
      <Leaf x={124} y={101} angle={-74} size={1.6} tone="#26391B" />
      <Leaf x={179} y={135} angle={44} size={1.42} />
      <Leaf x={235} y={163} angle={-71} size={1.7} tone="#26391B" />
      <Leaf x={291} y={194} angle={42} size={1.4} />
      <Leaf x={354} y={223} angle={-71} size={1.46} tone="#304321" />
      <Leaf x={430} y={254} angle={41} size={1.25} />
      <Leaf x={1402} y={82} angle={115} size={1.5} tone="#26391B" />
      <Leaf x={1351} y={107} angle={-35} size={1.35} />
      <Leaf x={1304} y={141} angle={116} size={1.55} tone="#304321" />
      <Leaf x={1252} y={176} angle={-36} size={1.42} />
      <Leaf x={1202} y={211} angle={116} size={1.55} tone="#203116" />
      <Leaf x={1149} y={246} angle={-38} size={1.38} />
      <Leaf x={1092} y={277} angle={114} size={1.52} tone="#26391B" />
      <Leaf x={33} y={570} angle={-102} size={1.38} tone="#203116" />
      <Leaf x={82} y={578} angle={53} size={1.28} />
      <Leaf x={143} y={592} angle={-107} size={1.42} tone="#304321" />
      <Leaf x={204} y={615} angle={49} size={1.35} />
      <Leaf x={264} y={642} angle={-106} size={1.55} tone="#26391B" />
      <Leaf x={324} y={671} angle={49} size={1.42} />
      <Leaf x={384} y={700} angle={-107} size={1.54} tone="#203116" />
      <Leaf x={1400} y={540} angle={105} size={1.5} />
      <Leaf x={1347} y={563} angle={-38} size={1.38} tone="#203116" />
      <Leaf x={1295} y={598} angle={110} size={1.5} tone="#304321" />
      <Leaf x={1245} y={627} angle={-42} size={1.46} />
      <Leaf x={1195} y={666} angle={111} size={1.58} tone="#26391B" />
      <Leaf x={1142} y={699} angle={-39} size={1.45} />
    </svg>
  );
}

function MobileCanopy() {
  return (
    <svg className="canopy-mobile" viewBox="0 0 390 800" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#0F180A" strokeLinecap="round" strokeWidth="3.2" strokeOpacity=".94">
        <path d="M-30 35 C70 65 98 142 145 206 S215 272 255 318" />
        <path d="M425 115 C326 153 302 218 270 281 S240 354 228 414" />
        <path d="M-35 618 C70 574 118 598 169 655 S235 742 277 808" />
        <path d="M425 565 C344 581 319 624 289 674 S258 738 242 800" />
      </g>
      <Leaf x={3} y={43} angle={-72} size={1.1} />
      <Leaf x={31} y={75} angle={45} size={1.05} tone="#203116" />
      <Leaf x={60} y={117} angle={-77} size={1.12} tone="#26391B" />
      <Leaf x={87} y={154} angle={46} size={1.05} />
      <Leaf x={113} y={192} angle={-76} size={1.1} tone="#304321" />
      <Leaf x={143} y={230} angle={44} size={1.08} />
      <Leaf x={172} y={267} angle={-75} size={1.12} tone="#203116" />
      <Leaf x={395} y={129} angle={114} size={1.17} tone="#26391B" />
      <Leaf x={366} y={163} angle={-38} size={1.08} />
      <Leaf x={339} y={204} angle={115} size={1.13} tone="#304321" />
      <Leaf x={311} y={244} angle={-36} size={1.06} />
      <Leaf x={286} y={285} angle={114} size={1.1} />
      <Leaf x={260} y={326} angle={-40} size={1.07} tone="#203116" />
      <Leaf x={3} y={606} angle={-104} size={1.12} />
      <Leaf x={38} y={600} angle={51} size={1.08} tone="#203116" />
      <Leaf x={76} y={613} angle={-106} size={1.1} tone="#304321" />
      <Leaf x={112} y={638} angle={50} size={1.04} />
      <Leaf x={151} y={668} angle={-108} size={1.12} tone="#26391B" />
      <Leaf x={191} y={704} angle={49} size={1.1} />
      <Leaf x={227} y={744} angle={-106} size={1.15} tone="#203116" />
      <Leaf x={400} y={570} angle={105} size={1.14} tone="#203116" />
      <Leaf x={367} y={590} angle={-39} size={1.06} />
      <Leaf x={337} y={620} angle={110} size={1.12} tone="#304321" />
      <Leaf x={308} y={650} angle={-42} size={1.1} />
      <Leaf x={280} y={686} angle={111} size={1.15} tone="#26391B" />
    </svg>
  );
}

export function FoliageOverlay() {
  return <div className="foliage-svg" aria-hidden="true"><DesktopCanopy /><MobileCanopy /></div>;
}
