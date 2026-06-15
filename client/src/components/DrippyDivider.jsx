import React from 'react';

const DrippyDivider = ({ color = '#E8650A', direction = 'down', bgColor = '#FFFFFF' }) => {
  const isDown = direction === 'down';

  return (
    <div
      className="drippy-divider"
      style={{ transform: isDown ? 'none' : 'rotate(180deg)' }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '120px' }}
      >
        {/* Main wave base */}
        <path
          d="M0,0 L1440,0 L1440,40 Q1380,38 1320,42 Q1260,48 1200,40 Q1140,32 1080,44 Q1020,56 960,40 Q900,28 840,42 Q780,58 720,40 Q660,24 600,44 Q540,60 480,40 Q420,24 360,42 Q300,58 240,40 Q180,24 120,42 Q60,58 0,40 Z"
          fill={color}
        />

        {/* Drip 1 — left area */}
        <path
          className="drip-tip"
          d="M180,40 Q182,40 184,42 Q188,52 186,68 Q184,80 182,88 Q180,94 178,88 Q176,80 174,68 Q172,52 176,42 Q178,40 180,40 Z"
          fill={color}
        />

        {/* Drip 2 — left-center */}
        <path
          className="drip-tip"
          d="M420,40 Q422,40 424,44 Q428,56 426,76 Q424,92 422,102 Q420,108 418,102 Q416,92 414,76 Q412,56 416,44 Q418,40 420,40 Z"
          fill={color}
        />

        {/* Drip 3 — center (tallest) */}
        <path
          className="drip-tip"
          d="M700,40 Q703,40 706,44 Q710,58 708,82 Q706,100 704,112 Q702,118 700,112 Q698,100 696,82 Q694,58 694,44 Q697,40 700,40 Z"
          fill={color}
        />

        {/* Drip 4 — right-center */}
        <path
          className="drip-tip"
          d="M960,40 Q962,40 964,43 Q968,54 966,72 Q964,86 962,94 Q960,98 958,94 Q956,86 954,72 Q952,54 956,43 Q958,40 960,40 Z"
          fill={color}
        />

        {/* Drip 5 — right area */}
        <path
          className="drip-tip"
          d="M1220,40 Q1222,40 1224,44 Q1228,56 1226,78 Q1224,94 1222,104 Q1220,110 1218,104 Q1216,94 1214,78 Q1212,56 1216,44 Q1218,40 1220,40 Z"
          fill={color}
        />
      </svg>
    </div>
  );
};

export default DrippyDivider;
