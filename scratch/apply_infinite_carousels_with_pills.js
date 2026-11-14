const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'components', 'about', 'AboutContent.jsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. In export default function AboutContent(), add the state hooks and timers
const stateHookTarget = 'export default function AboutContent() {';
const stateHookReplacement = `export default function AboutContent() {
  const [clientIndex, setClientIndex] = useState(0);
  const [isClientTransition, setIsClientTransition] = useState(true);
  const [isClientPaused, setIsClientPaused] = useState(false);

  const [customerIndex, setCustomerIndex] = useState(0);
  const [isCustomerTransition, setIsCustomerTransition] = useState(true);
  const [isCustomerPaused, setIsCustomerPaused] = useState(false);

  // Auto-scroll Client Logos forward every 3.5s in seamless loop
  useEffect(() => {
    if (isClientPaused) return;
    const timer = setInterval(() => {
      setIsClientTransition(true);
      setClientIndex((prev) => prev + 1);
    }, 3500);
    return () => clearInterval(timer);
  }, [isClientPaused]);

  const handleClientTransitionEnd = () => {
    if (clientIndex >= 4) {
      setIsClientTransition(false);
      setClientIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsClientTransition(true);
        });
      });
    }
  };

  // Auto-scroll Testimonials forward every 4s in seamless loop
  useEffect(() => {
    if (isCustomerPaused) return;
    const timer = setInterval(() => {
      setIsCustomerTransition(true);
      setCustomerIndex((prev) => prev + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, [isCustomerPaused]);

  const handleCustomerTransitionEnd = () => {
    if (customerIndex >= 6) {
      setIsCustomerTransition(false);
      setCustomerIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsCustomerTransition(true);
        });
      });
    }
  };`;

content = content.replace(stateHookTarget, stateHookReplacement);

// 2. Locate Section 06.5 and Section 10
const sec65Idx = content.indexOf('{/* =========================================================================\n          SECTION 06.5: OUR CLIENTELE');
const sec10Idx = content.indexOf('{/* =========================================================================\n          SECTION 10: WHAT OUR CUSTOMERS SAY');
const sec11Idx = content.indexOf('{/* =========================================================================\n          SECTION 11: TEAM AND COMPANY CULTURE');

if (sec65Idx === -1 || sec10Idx === -1 || sec11Idx === -1) {
  console.error('Marker check failed:', { sec65Idx, sec10Idx, sec11Idx });
  process.exit(1);
}

// Group CLIENT_COLUMNS into 4 slides of 4 columns each:
// Slide 0: columns 0..3
// Slide 1: columns 4..7
// Slide 2: columns 8..11
// Slide 3: columns 12..15
// Slide 4: clone of Slide 0 (columns 0..3)

const newSec65AndSec10 = `      {/* =========================================================================
          SECTION 06.5: OUR CLIENTELE (GLOBAL PARTNERS LOGO GRID)
          ========================================================================= */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-16 bg-[#060709] border-b border-[rgba(200,205,212,0.08)] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Eyebrow Label */}
          <div className="text-center font-mono text-xs sm:text-sm tracking-[0.25em] text-[#C8CDD4] uppercase mb-5">
            Our clientele
          </div>

          {/* Heading - Fixed line wrapping so 'our' never breaks alone */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center tracking-tight text-white max-w-5xl mx-auto leading-tight sm:leading-snug mb-16 sm:mb-20">
            <span className="text-[#E2C784]">300+ valued</span>{' '}
            <span className="text-[#59B0C2]">global partners</span>{' '}
            <span className="whitespace-nowrap">who trust our</span>
            <br />
            <span className="whitespace-nowrap">software development services</span>
          </h2>

          {/* Seamless Logo Grid with Glowing Hairline Gradient Lines */}
          <div 
            className="relative overflow-hidden py-4 sm:py-6"
            onMouseEnter={() => setIsClientPaused(true)}
            onMouseLeave={() => setIsClientPaused(false)}
          >
            {/* Center Horizontal Divider Line with Gradient Fade */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] -translate-y-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent z-20 pointer-events-none" />

            {/* Vertical Hairline Divider Lines with Gradient Fade */}
            <div className="hidden md:block absolute left-1/4 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent z-20 pointer-events-none" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent z-20 pointer-events-none" />
            <div className="hidden md:block absolute left-3/4 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent z-20 pointer-events-none" />
            <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent z-20 pointer-events-none" />

            {/* Forward-Looping Carousel Track */}
            <div 
              onTransitionEnd={handleClientTransitionEnd}
              className={\`flex \${isClientTransition ? 'transition-transform duration-700 ease-in-out' : ''}\`}
              style={{ transform: \`translateX(-\${clientIndex * 100}%)\` }}
            >
              {[0, 1, 2, 3, 0].map((slideStartIdx, slideIdx) => {
                const cols = CLIENT_COLUMNS.slice(slideStartIdx * 4, slideStartIdx * 4 + 4);
                return (
                  <div key={slideIdx} className="w-full min-w-full flex-shrink-0">
                    <div className="grid grid-cols-2 md:grid-cols-4">
                      {cols.map((col, cIdx) => (
                        <div key={cIdx} className="flex flex-col">
                          <div className="h-36 sm:h-44 flex items-center justify-center p-6 sm:p-8 hover:bg-white/[0.03] transition-colors group">
                            {col.top}
                          </div>
                          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
                          <div className="h-36 sm:h-44 flex items-center justify-center p-6 sm:p-8 hover:bg-white/[0.03] transition-colors group">
                            {col.bottom}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Indicator Pills Matching User Screenshot */}
          <div className="flex justify-center items-center gap-2 sm:gap-2.5 mt-10 sm:mt-14">
            {[0, 1, 2, 3].map((idx) => {
              const isActive = (clientIndex % 4) === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setIsClientTransition(true);
                    setClientIndex(idx);
                  }}
                  aria-label={\`Go to client slide \${idx + 1}\`}
                  className={\`h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer \${
                    isActive
                      ? 'w-10 bg-[#59B0C2] shadow-[0_0_12px_rgba(89,176,194,0.6)]'
                      : 'w-7 sm:w-8 bg-[#8E939C]/60 hover:bg-[#8E939C]'
                  }\`}
                />
              );
            })}
          </div>
        </div>
      </section>


      {/* =========================================================================
          SECTION 10: WHAT OUR CUSTOMERS SAY (AUTO-SCROLLING TESTIMONIALS)
          ========================================================================= */}
      <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-16 bg-[#161920] border-b border-[rgba(200,205,212,0.08)] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading matching screenshot */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-12 sm:mb-16">
            What Our Customers Say
          </h2>

          {/* Auto-Scrolling Forward-Looping Carousel Track */}
          <div 
            className="overflow-hidden relative py-2"
            onMouseEnter={() => setIsCustomerPaused(true)}
            onMouseLeave={() => setIsCustomerPaused(false)}
          >
            <div 
              onTransitionEnd={handleCustomerTransitionEnd}
              className={\`flex gap-6 sm:gap-8 \${isCustomerTransition ? 'transition-transform duration-700 ease-out' : ''}\`}
              style={{ transform: \`translateX(calc(-\${customerIndex} * (min(85vw, 420px) + 1.5rem)))\` }}
            >
              {/* 6 Real Cards + Clones of first 3 cards for seamless loop */}
              {[...CUSTOMER_TESTIMONIALS.filter(t => t.type !== 'spotlight'), ...CUSTOMER_TESTIMONIALS.filter(t => t.type !== 'spotlight').slice(0, 3)].map((t, idx) => (
                <div 
                  key={idx} 
                  className="w-[85vw] sm:w-[380px] lg:w-[420px] shrink-0 rounded-3xl bg-white text-[#111318] p-8 sm:p-10 shadow-2xl flex flex-col justify-between min-h-[480px]"
                >
                  <div>
                    <svg className="w-14 h-14 sm:w-16 sm:h-16 mb-6 flex-shrink-0" viewBox="0 0 64 64" fill="none">
                      <defs>
                        <linearGradient id={\`quote-pills-\${idx}\`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#E2C784" />
                          <stop offset="60%" stopColor="#88C4B0" />
                          <stop offset="100%" stopColor="#59B0C2" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M14 36 C14 26 20 20 28 16 L30 20 C24 23 21 27 21 31 C23 31 25 32 27 34 C29 36 30 39 30 42 C30 48 25 52 19 52 C13 52 14 44 14 36 Z M38 36 C38 26 44 20 52 16 L54 20 C48 23 45 27 45 31 C47 31 49 32 51 34 C53 36 54 39 54 42 C54 48 49 52 43 52 C37 52 38 44 38 36 Z" 
                        fill={\`url(#quote-pills-\${idx})\`} 
                      />
                    </svg>

                    <p className="text-sm sm:text-base text-[#2D3139] leading-relaxed mb-6 font-normal">
                      {t.quote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100">
                    <h3 className="text-xl font-bold text-[#111318]">{t.name}</h3>
                    <div className="text-xs text-[#555C68] font-medium mt-0.5">{t.role}</div>
                    <div className="text-xs text-[#555C68] font-medium">{t.company}</div>
                    <div className="flex items-center gap-1 text-[#F5A623] mt-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Indicator Pills Matching User Screenshot (Exactly 6 Pills) */}
          <div className="flex justify-center items-center gap-2 sm:gap-2.5 mt-10 sm:mt-14">
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const isActive = (customerIndex % 6) === idx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setIsCustomerTransition(true);
                    setCustomerIndex(idx);
                  }}
                  aria-label={\`Go to testimonial \${idx + 1}\`}
                  className={\`h-2 sm:h-2.5 rounded-full transition-all duration-300 cursor-pointer \${
                    isActive
                      ? 'w-10 bg-[#59B0C2] shadow-[0_0_12px_rgba(89,176,194,0.6)]'
                      : 'w-7 sm:w-8 bg-[#8E939C]/60 hover:bg-[#8E939C]'
                  }\`}
                />
              );
            })}
          </div>
        </div>
      </section>

`;

const before = content.slice(0, sec65Idx);
const after = content.slice(sec11Idx);

const updatedContent = before + newSec65AndSec10 + after;
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully applied infinite carousels with pills to both sections!');
