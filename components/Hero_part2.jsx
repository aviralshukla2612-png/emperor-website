        {/* 4. Subtitle Description */}
        <p className="mt-5 sm:mt-7 text-sm sm:text-base lg:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
          Emperor Smart Solutions is an IT solutions company in Ahmedabad, building websites, custom software, algo trading platforms, MLM systems, and digital marketing campaigns. Projects start with a real conversation about what the business actually needs.
        </p>

        {/* 5. Hero CTA: Contact Us → */}
        <div className="mt-8 sm:mt-10">
          <AnimatedButton href="/contact" size="md" showArrow={true}>
            Contact Us
          </AnimatedButton>
        </div>
      </div>

      {/* ===================================================
          BOTTOM FLOATING STATS CARD (Exact match to media_1790248044826.png)
         =================================================== */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mt-10 sm:mt-14">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.06)] p-4 sm:p-6 lg:p-7">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {STAT_CARDS.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div 
                  key={stat.id} 
                  className={`flex items-center gap-3.5 text-left ${
                    idx > 0 ? 'sm:pl-6 pt-3 sm:pt-0' : ''
                  }`}
                >
                  {/* Rounded Icon Box */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-slate-100/90 border border-slate-200/60 flex items-center justify-center text-slate-800 shrink-0">
                    <StatIcon className="w-5 h-5" strokeWidth={1.8} />
                  </div>

                  {/* Numbers & Label */}
                  <div>
                    <div className="text-xs sm:text-[13px] font-medium text-slate-500">
                      {stat.label}
                    </div>
                    <div className="text-xl sm:text-2xl lg:text-[28px] font-extrabold text-slate-950 tracking-tight leading-tight">
                      {stat.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

