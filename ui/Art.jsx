import React from "react";
export function Art({ kind }) {
  return (
    <svg viewBox="0 0 340 190" aria-hidden="true" className="art">
      <defs>
        <pattern id="dots" patternUnits="userSpaceOnUse" width="7" height="7">
          <circle cx="2" cy="2" r=".9" fill="#426458" opacity=".42" />
        </pattern>
      </defs>
      <ellipse cx="178" cy="163" rx="142" ry="14" fill="url(#dots)" />
      <g fill="none" stroke="#263d36" strokeWidth="2.3" strokeLinejoin="round">
        <path
          d="M27 98 Q-8 28 85 56T193 91T312 32"
          strokeDasharray="4 6"
          stroke="#67887c"
        />
        <g transform="rotate(-13 127 98)">
          <rect x="70" y="45" width="132" height="100" rx="10" fill="#30836a" />
          <path
            fill="#91d3aa"
            d="M70 57L136 111L202 57V135Q202 145 192 145H80Q70 145 70 135Z"
          />
          <path d="M73 141L116 97M198 141L156 96" />
        </g>
        <g transform="rotate(10 200 92)">
          <path
            d="M141 22 L152 28L163 22L174 28L185 22L196 28L207 22L218 28L229 22L240 28L251 22V149L240 143L229 149L218 143L207 149L196 143L185 149L174 143L163 149L152 143L141 149Z"
            fill="#fffdf3"
          />
          <path
            d="M155 43H193M155 65H182 M213 65H237M155 78H198M220 78H237M155 91H185M213 91H237"
            strokeLinecap="round"
            strokeWidth="4"
          />
          <path d="M155 105H237" strokeDasharray="3 4" />
          <path d="M155 120H181M206 120H237" strokeWidth="5" stroke="#228766" />
          <circle cx="227" cy="44" r="10" fill="#b7e2b7" />
          <path d="M222 44L226 48L232 40" />
        </g>
        <g transform="rotate(-12 112 123)">
          <circle cx="106" cy="124" r="37" fill="#d99541" />
          <circle cx="112" cy="124" r="37" fill="#ffce68" />
          <circle cx="112" cy="124" r="29" strokeWidth="1.2" />
          <text
            x="112"
            y="137"
            fontFamily="Arial"
            fontWeight="700"
            fontSize="38"
            fill="#263d36"
            stroke="none"
            textAnchor="middle"
          >
            {kind === "gst" ? "%" : "₹"}
          </text>
        </g>
        <g transform="rotate(17 260 127)">
          <rect x="230" y="87" rx="8" width="63" height="77" fill="#355a50" />
          <rect x="226" y="84" rx="8" width="63" height="77" fill="#f79568" />
          <rect x="235" y="93" width="45" height="15" rx="2" fill="#f9f4da" />
          {[0, 1, 2].map((i) =>
            [0, 1, 2].map((j) => (
              <rect
                key={j}
                x={236 + i * 16}
                y={115 + j * 13}
                width="10"
                height="8"
                rx="2"
                fill={i === 2 ? "#253e34" : "#fff9ed"}
                strokeWidth="1.6"
              />
            )),
          )}
        </g>
        <path
          fill="#ffcd6c"
          d="M51 49l4 11 10 4-10 4-4 11-4-11-10-4 10-4zM287 45l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"
        />
      </g>
    </svg>
  );
}
