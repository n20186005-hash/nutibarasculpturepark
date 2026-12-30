import { axes } from './route-data.json';

const routeGeometry = [
  { line: 'M 168 421 Q 242 379 317 279 L 279 259', points: [[168, 421], [317, 279], [279, 259]] },
  { line: 'M 124 419 Q 93 309 114 182 Q 248 129 365 151', points: [[124, 419], [114, 182], [365, 151]] },
  { line: 'M 221 425 Q 240 383 270 357 L 222 331', points: [[221, 425], [270, 357], [222, 331]] },
  { line: 'M 103 603 L 153 660 L 106 657', points: [[103, 603], [153, 660], [106, 657]] },
  { line: 'M 355 650 L 397 618 L 443 581', points: [[355, 650], [397, 618], [443, 581]] },
];

export default function RouteMap({ labels }: { labels: string[] }) {
  const [river, downtown, university, arvi, north] = labels;

  const drawing = (
    <svg
      viewBox="0 0 500 710"
      className="block h-auto w-full min-w-[440px] rounded-2xl"
      aria-hidden="true"
      focusable="false"
      fontFamily="system-ui, sans-serif"
    >
      <rect width="500" height="710" rx="16" fill="#f7f4ea" />
      <path d="M0 0H182C121 54 181 93 114 144S85 227 60 265 42 376 0 408Z" fill="#dce8d6" />
      <path d="M500 0H391C389 75 432 104 412 173S437 274 468 300 463 390 500 430Z" fill="#dce8d6" />
      <path d="M175 503C189 449 218 410 219 366S230 290 216 255 223 156 264 100 285 57 310 0" fill="none" stroke="#c5dce8" strokeWidth="22" />
      <path d="M175 503C189 449 218 410 219 366S230 290 216 255 223 156 264 100 285 57 310 0" fill="none" stroke="#42788e" strokeWidth="3" />
      <path d="M28 166Q66 128 134 108M17 246Q44 202 80 191M384 230Q449 254 478 302M31 389Q73 351 125 359" fill="none" stroke="#8caa90" strokeWidth="3" />
      <path d="M43 80V40m-10 14 10-14 10 14" fill="none" stroke="#233a31" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="#20352c" fontSize="17" fontWeight="700">
        <text x="43" y="28" textAnchor="middle">{north}</text>
        <text x="256" y="239">{downtown}</text>
        <text x="339" y="112">{university}</text>
        <text x="244" y="465" fill="#13465e">{river}</text>
      </g>
      <path d="M380 133l8-14m22-28 31-40m-12 4 12-4-1 13" fill="none" stroke="#667966" strokeWidth="2" />
      <rect x="20" y="526" width="224" height="166" rx="14" fill="#fffdf7" stroke="#829581" strokeWidth="2" />
      <rect x="256" y="526" width="224" height="166" rx="14" fill="#fffdf7" stroke="#829581" strokeWidth="2" />
      <path d="M46 607Q115 568 212 604M279 665Q334 661 358 626T461 569M282 675Q348 671 375 631T460 593" fill="none" stroke="#cad9c9" strokeWidth="2" />
      <g fill="#20352c" fontSize="17" fontWeight="700" textAnchor="middle">
        <text x="132" y="553">{university}</text>
        <text x="368" y="553">{arvi}</text>
      </g>
      {axes.map((axis, routeIndex) => (
        <g key={axis.id}>
          <path
            d={routeGeometry[routeIndex].line}
            fill="none"
            stroke={axis.color}
            strokeWidth="5"
            strokeDasharray={axis.dashes}
            strokeLinecap="round"
          />
          {routeGeometry[routeIndex].points.map(([x, y], stopIndex) => {
            const number = routeIndex * 3 + stopIndex + 1;
            return (
              <g key={number}>
                <circle cx={x} cy={y} r="17" fill={axis.color} stroke="#fffdf7" strokeWidth="2" />
                <text x={x} y={y + 6} fill="#fff" fontSize="17" fontWeight="800" textAnchor="middle">{number}</text>
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );

  return (
    <>
      <p id="itinerary-map-scroll-hint" className="mb-2">
        <span className="hidden [&:lang(es)]:inline">
          Si no ves todo el mapa, desliza de lado a lado o enfoca el mapa y usa las flechas izquierda y derecha.
        </span>
        <span className="hidden [&:lang(en)]:inline">
          If part of the map is out of view, swipe sideways or focus the map and use the left and right arrow keys.
        </span>
        <span className="hidden [&:lang(zh)]:inline">
          若地图未完整显示，请左右滑动，或按 Tab 键聚焦地图后使用左右方向键。
        </span>
      </p>
      <div
        role="region"
        tabIndex={0}
        aria-labelledby="map-heading"
        aria-describedby="itinerary-map-scroll-hint"
        className="min-w-0 max-w-full overflow-x-auto rounded-2xl [contain:inline-size] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {drawing}
      </div>
    </>
  );
}
