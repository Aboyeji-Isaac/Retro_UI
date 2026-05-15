import Image from 'next/image';

export default function Page(): JSX.Element {
  return (
    <main className="bg-black min-h-screen p-4 sm:p-5 md:p-6 lg:p-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-max lg:auto-rows-[380px]">

          {/* ─── Card 1: Red Hero ─── */}
          <article
            aria-label="Card 1 - Cyberpunk Hero"
            className="relative overflow-hidden sm:overflow-visible rounded-3xl
                       sm:col-span-2 lg:col-span-1 lg:row-span-2
                       h-[380px] sm:h-[300px] lg:h-auto
                       flex flex-col noise-card"
            style={{
              backgroundImage: 'url(/RedBG_noise.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Top labels */}
            <div className="flex justify-between items-start p-4 sm:p-5">
              <span className="text-xs sm:text-sm font-bold text-black font-mono">01</span>
              <span className="text-[10px] sm:text-xs uppercase text-black tracking-widest font-mono">
                Cyberpunk<br />Tech 2025
              </span>
            </div>

            {/* Center - Robot image */}
            <div className="absolute right-[-80px] top-1/2 -translate-y-1/2 w-full h-full">
              <Image
                src="/Robot_1.png"
                alt="Robot 1"
                fill
                className="object-contain"
              /> 
            </div>

            {/* Left side - Japanese kanji (absolutely positioned) */}
            <div className="absolute bottom-12 left-4 flex flex-col leading-none">
              <span className="text-6xl sm:text-7xl md:text-8xl font-bold text-black/70">独</span>
              <span className="text-6xl sm:text-7xl md:text-8xl font-bold text-black/70">創</span>
            </div>

            {/* Bottom indicator dots */}
            <div className="absolute bottom-4 left-4 flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-black/40" />
              <div className="w-2 h-2 rounded-full bg-black/40" />
            </div>
          </article>

          {/* ─── Card 2: Orange Data Card ─── */}
          <article
            aria-label="Card 2 - CBRPNK Data"
            className="relative overflow-hidden rounded-3xl bg-[#E8A84C]
                       sm:col-span-2 lg:col-span-2
                       h-[380px] sm:h-[300px] lg:h-auto
                       flex flex-col p-4 sm:p-6 lg:p-8 noise-card"
          >
            {/* Top section: Heading + Arrow */}
            <div className="flex justify-between items-start gap-4">
              <div className="flex items-start gap-1.5">
                <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-black leading-none">
                  CBRPNK
                </h2>
                <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#CC4B35] mt-2 flex-shrink-0" />
              </div>

              {/* Arrow Icon */}
              <svg
                viewBox="0 0 100 100"
                className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 flex-shrink-0"
                fill="black"
              >
                <path d="M 20 80 L 20 20 L 80 20 L 80 50 L 50 50 L 50 80 Z" />
                <polygon points="60,10 85,10 85,35" />
              </svg>
            </div>

            {/* ADSR Chart Section */}
            <div className="flex gap-3 items-end mt-4 sm:mt-6">
              <div className="space-y-1 flex-1">
                <div className="space-y-1">
                  <div className="flex gap-1.5">
                    {[40, 65, 50, 35].map((height, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-black rounded-sm"
                          style={{ height: `${height * 1.2}px` }}
                        />
                        <span className="text-[9px] sm:text-xs font-bold text-black text-center">
                          {['A', 'D', 'S', 'R'][i]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Data Panel */}
              <div className="border-2 border-black p-3 sm:p-4 flex-1">
                <div className="text-[9px] sm:text-xs font-bold text-black mb-2">UA 570-B</div>

                <div className="space-y-2 text-[10px] sm:text-xs">
                  <div className="flex justify-between">
                    <span className="font-bold">ROUNDS</span>
                    <span>571</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-bold">TIME</span>
                    <span>2.47</span>
                  </div>
                  <div className="flex justify-between text-[8px] sm:text-[9px]">
                    <span>TEMP</span>
                    <span>RMS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Section */}
            <div className="mt-auto pt-3 sm:pt-4 flex justify-between items-end gap-2">
              <span className="text-[9px] sm:text-xs font-bold text-black">#EOA15E</span>

              <div className="flex items-center gap-1 text-[8px] sm:text-[9px]">
                <div className="w-8 h-4 border border-black flex items-center justify-center">
                  <span>||||</span>
                </div>
                <span className="font-bold text-black">CORP™</span>
              </div>

              <div className="flex gap-1">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border border-black" />
                ))}
              </div>
            </div>
          </article>

          {/* ─── Card 3: Green Minimal ─── */}
          <article
            aria-label="Card 3 - DPM System"
            className="relative overflow-hidden rounded-3xl bg-[#6B7F5E]
                       h-[280px] sm:h-[300px] lg:h-auto
                       flex flex-col p-4 sm:p-6 noise-card"
          >
            {/* Header */}
            <div className="mb-4">
              <h3 className="text-sm sm:text-base font-bold text-black tracking-widest">DPM SYSTM</h3>
              <span className="text-xs text-black">CE</span>
            </div>

            {/* Middle text */}
            <div className="space-y-2 text-[11px] sm:text-xs font-bold text-black">
              <p>SORT</p>
              <p>BEFORE</p>
              <p>SENDING</p>
              <p className="mt-4">©2023</p>
            </div>

            {/* Large text + toggle */}
            <div className="mt-auto flex justify-between items-end">
              <h2 className="font-display text-5xl sm:text-6xl font-bold text-black leading-none">TS26</h2>

              <div className="flex gap-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-black rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-black" />
                </div>
                <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-black rounded-full" />
              </div>
            </div>
          </article>

          {/* ─── Card 4: Silver Type ─── */}
          <article
            aria-label="Card 4 - Retro AI"
            className="relative overflow-hidden rounded-3xl bg-[#B0B0B0]
                       h-[280px] sm:h-[300px] lg:h-auto
                       flex flex-col p-4 sm:p-6 noise-card"
          >
            {/* Top right corner logo */}
            <div className="absolute top-4 right-4 text-xs sm:text-sm font-bold text-black">⚡</div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[9px] sm:text-xs font-bold text-black tracking-wide mb-3">
                  Retro ai<br />
                  technology
                </p>
              </div>

              {/* Large number with overlap effect */}
              <div className="relative flex items-center gap-0">
                <span className="font-display text-7xl sm:text-8xl font-bold text-black leading-none">2</span>
                <span className="font-display text-7xl sm:text-8xl font-bold text-[#C0472A] leading-none -ml-4">5</span>
                <span className="text-xs sm:text-sm ml-2 text-black">®</span>
              </div>
            </div>
          </article>

        </div>
      </div>
    </main>
  );
}
