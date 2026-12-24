import React from 'react';

export default function PlanetGlow() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-[14%] z-0 flex justify-center overflow-hidden sm:top-[16%] lg:top-[18%]">
      {/* 1. WIDE OUTER ATMOSPHERIC HAZE (kept as-is) */}
      <div
        className="absolute -top-20 left-1/2 h-[320px] w-[1150px] -translate-x-[44%] rounded-full blur-[70px] sm:h-[380px] sm:w-[1480px] lg:h-[440px] lg:w-[1850px]"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 62% 68%, rgba(165, 185, 215, 0.28) 0%, rgba(105, 125, 160, 0.14) 38%, rgba(6, 7, 11, 0) 72%)',
        }}
      />

      {/* Secondary tighter upper-right atmospheric bloom right off the rim (kept as-is) */}
      <div
        className="absolute -top-8 left-1/2 h-[200px] w-[820px] -translate-x-[40%] rounded-full blur-[42px] sm:w-[1080px] lg:w-[1320px]"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 55% 80%, rgba(215, 228, 250, 0.34) 0%, rgba(130, 150, 185, 0.12) 48%, rgba(6, 7, 11, 0) 78%)',
        }}
      />

      {/* 2. HORIZON MASKED VIEWPORT (extended downward fade curve into #06070b) */}
      <div
        className="relative h-[340px] w-full max-w-[1760px] overflow-hidden sm:h-[400px] lg:h-[460px]"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,0.52) 48%, rgba(0,0,0,0.16) 74%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,0.52) 48%, rgba(0,0,0,0.16) 74%, rgba(0,0,0,0) 100%)',
        }}
      >
        {/* 3. TRUE 3D SPHERE */}
        <div
          className="relative left-1/2 top-0 aspect-square w-[920px] -translate-x-1/2 overflow-hidden rounded-full sm:w-[1260px] lg:w-[1620px]"
          style={{
            backgroundColor: '#06070b',
            boxShadow: `
              inset -18px 14px 38px -6px rgba(235, 242, 255, 0.92),
              inset -48px 34px 92px -14px rgba(145, 168, 206, 0.38),
              inset 0 2px 6px 0 rgba(255, 255, 255, 0.85)
            `,
          }}
        >
          {/* Option A: Real Monochrome Earth Image (swap in if desired)
          <img
            src="/earth-horizon.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-top opacity-80 grayscale contrast-125 brightness-95 mix-blend-screen"
          />
          */}

          {/* Option B: Procedural Grazing-Light Earth Surface Texture */}
          <svg
            className="absolute inset-0 h-full w-full opacity-70 mix-blend-screen"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="earth-grazing-light-3d" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.014 0.032"
                  numOctaves="6"
                  seed="21"
                  result="noise"
                />
                <feColorMatrix
                  in="noise"
                  type="matrix"
                  values="
                    1.2 0   0   0 -0.15
                    0   1.2 0   0 -0.15
                    0   0   1.3 0 -0.1
                    0   0   0   2.2 -0.6"
                  result="sharpNoise"
                />
                <feDiffuseLighting
                  in="sharpNoise"
                  lightingColor="#e2ecff"
                  surfaceScale="4.5"
                  diffuseConstant="1.15"
                >
                  <feDistantLight azimuth="325" elevation="12" />
                </feDiffuseLighting>
              </filter>

              <radialGradient id="sphere-texture-mask-grad" cx="56%" cy="14%" r="34%">
                <stop offset="0%" stopColor="white" stopOpacity="0.95" />
                <stop offset="55%" stopColor="white" stopOpacity="0.38" />
                <stop offset="100%" stopColor="black" stopOpacity="0" />
              </radialGradient>
              <mask id="sphere-texture-mask">
                <rect width="100%" height="100%" fill="url(#sphere-texture-mask-grad)" />
              </mask>
            </defs>

            <rect
              width="100%"
              height="100%"
              filter="url(#earth-grazing-light-3d)"
              mask="url(#sphere-texture-mask)"
            />
          </svg>

          {/* 4. 3D SPHERICAL SHADING PASS */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 66% 14%, rgba(235, 243, 255, 0.2) 0%, rgba(70, 90, 125, 0.08) 22%, rgba(6, 7, 11, 0.84) 42%, rgba(6, 7, 11, 1) 60%)',
            }}
          />

          {/* 5. LEFT TERMINATOR SHADOW */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 18% 28%, rgba(6, 7, 11, 0.95) 0%, rgba(6, 7, 11, 0) 56%)',
            }}
          />

          {/* 6. SMOOTH BG DISSOLVE (matches viewport height so it feathers all the way to #06070b) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[460px]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(6, 7, 11, 0) 0%, rgba(6, 7, 11, 0.18) 34%, rgba(6, 7, 11, 0.62) 68%, #06070b 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}