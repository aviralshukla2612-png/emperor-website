'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Cpu, 
  Sparkles, 
  Globe, 
  Server, 
  Smartphone, 
  Database, 
  Cloud, 
  Workflow, 
  CheckCircle2, 
  Mic, 
  Zap 
} from 'lucide-react';
import { TECH_CATEGORIES } from '../data/technologies';
import { 
  AzureLogo, 
  AwsLogo, 
  SqsLogo, 
  DynamoDbLogo, 
  S3Logo, 
  SnsLogo, 
  DocumentDbLogo, 
  CloudFrontLogo, 
  GcpLogo,
  ExpressLogo,
  NestjsLogo,
  GraphQlLogo,
  GoLogo,
  ReactLogo,
  NextjsLogo,
  TypescriptLogo,
  NodejsLogo,
  PythonLogo,
  PostgresLogo,
  MongoDbLogo,
  RedisLogo,
  OpenAiLogo,
  HuggingFaceLogo,
  LangChainLogo,
  QdrantLogo,
  KubernetesLogo,
  FlutterLogo,
  DockerLogo,
  PhpLogo,
  LaravelLogo,
  VueLogo,
  AndroidLogo,
  AppleLogo,
  IsoWatermarkSeal
} from './ui/TechLogos';

export default function TechExpertiseSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(TECH_CATEGORIES[0].id);

  const activeCategory = TECH_CATEGORIES.find(c => c.id === activeCategoryId) || TECH_CATEGORIES[0];
  const activeIndex = Math.max(0, TECH_CATEGORIES.findIndex(c => c.id === activeCategoryId));
  // Exact 1:1 alignment with active button on the left (button height 54px + gap 10px = 64px)
  const followOffset = activeIndex * 64;

  // Helper to render compact/small logo for each tech item (Matching Screenshot 1)
  const renderTechLogo = (logoKey) => {
    const props = { className: "w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-200 group-hover:scale-105" };
    switch (logoKey) {
      case 'openai': return <OpenAiLogo {...props} />;
      case 'huggingface': return <HuggingFaceLogo {...props} />;
      case 'langchain': return <LangChainLogo className="w-9 h-5 object-contain transition-transform duration-200 group-hover:scale-105" />;
      case 'qdrant': return <QdrantLogo {...props} />;
      case 'kubernetes': return <KubernetesLogo {...props} />;
      case 'docker': return <DockerLogo {...props} />;
      case 'express': return <ExpressLogo {...props} />;
      case 'nestjs': return <NestjsLogo {...props} />;
      case 'graphql': return <GraphQlLogo {...props} />;
      case 'go': return <GoLogo {...props} />;
      case 'azure': return <AzureLogo {...props} />;
      case 'aws': return <AwsLogo className="w-9 h-6 object-contain transition-transform duration-200 group-hover:scale-105" />;
      case 'sqs': return <SqsLogo {...props} />;
      case 'dynamodb': return <DynamoDbLogo {...props} />;
      case 's3': return <S3Logo {...props} />;
      case 'sns': return <SnsLogo {...props} />;
      case 'documentdb': return <DocumentDbLogo {...props} />;
      case 'cloudfront': return <CloudFrontLogo {...props} />;
      case 'gcp': return <GcpLogo {...props} />;
      case 'react': return <ReactLogo {...props} />;
      case 'nextjs': return <NextjsLogo {...props} />;
      case 'typescript': return <TypescriptLogo {...props} />;
      case 'nodejs': return <NodejsLogo {...props} />;
      case 'python': return <PythonLogo {...props} />;
      case 'postgres': return <PostgresLogo {...props} />;
      case 'mongodb': return <MongoDbLogo {...props} />;
      case 'redis': return <RedisLogo {...props} />;
      case 'flutter': return <FlutterLogo {...props} />;
      case 'laravel': return <LaravelLogo {...props} />;
      case 'vue': return <VueLogo {...props} />;
      case 'android': return <AndroidLogo {...props} />;
      case 'ios': return <AppleLogo {...props} />;
      case 'php': return <PhpLogo {...props} />;
      case 'cpu': return <Cpu className="w-6 h-6 text-slate-800" />;
      case 'sparkles': return <Sparkles className="w-6 h-6 text-slate-800" />;
      case 'database': return <Database className="w-6 h-6 text-slate-800" />;
      case 'mic': return <Mic className="w-6 h-6 text-slate-800" />;
      case 'workflow': return <Workflow className="w-6 h-6 text-slate-800" />;
      case 'check': return <CheckCircle2 className="w-6 h-6 text-slate-800" />;
      case 'zap': return <Zap className="w-6 h-6 text-slate-800" />;
      default: return <Globe className="w-6 h-6 text-slate-800" />;
    }
  };

  return (
    <section 
      id="technologies" 
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#090A0D] text-slate-100 border-t border-[rgba(200,205,212,0.1)] overflow-hidden"
    >
      {/* Ambient Radial Silver & Champagne Glows */}
      <div className="absolute top-1/4 -left-32 w-[550px] h-[550px] bg-gradient-to-br from-[rgba(200,205,212,0.07)] via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[rgba(240,235,225,0.04)] via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-[46px] font-black tracking-tight text-white leading-tight">
              <span>Technology </span>
              <span className="text-gradient-silver">
                Expertise
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#94A3B8] leading-relaxed font-normal">
            Our Developers work on varied technology platforms and frameworks to build high-performance enterprise applications.
          </p>
        </div>

        {/* MAIN CONTAINER CARD - FLOATING LUXURY CONTAINER */}
        <div className="bg-[#090B11]/98 rounded-[28px] sm:rounded-[36px] border border-white/[0.12] shadow-[0_30px_90px_rgba(0,0,0,0.95),inset_0_1px_1px_rgba(255,255,255,0.15)] p-6 sm:p-8 lg:p-10 relative min-h-[640px] pb-14">
          
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            
            {/* LEFT SIDEBAR: VERTICAL CATEGORY NAV TABS */}
            <div className="w-full lg:w-72 xl:w-80 flex-shrink-0 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2.5">
                {TECH_CATEGORIES.map((cat) => {
                  const isActive = activeCategoryId === cat.id;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategoryId(cat.id)}
                      className={`w-full flex items-center justify-between px-5 py-3.5 rounded-2xl font-bold transition-all duration-200 cursor-pointer group text-left backdrop-blur-md ${
                        isActive
                          ? 'bg-[#0F1424]/90 text-white border border-[#3b82f6]/60 shadow-[0_0_25px_rgba(59,130,246,0.22),inset_0_1px_1px_rgba(255,255,255,0.18)] scale-[1.01]'
                          : 'bg-white/[0.03] hover:bg-white/[0.07] text-[#89919D] hover:text-white border border-white/[0.08]'
                      }`}
                    >
                      <span className="text-sm sm:text-base tracking-tight">{cat.label}</span>
                      
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                        isActive 
                          ? 'bg-[#3b82f6] text-white shadow-[0_0_12px_rgba(59,130,246,0.5)] font-black' 
                          : 'bg-white/[0.05] border border-white/[0.1] text-[#89919D] group-hover:text-white group-hover:border-white/[0.25] group-hover:translate-x-1'
                      }`}>
                        <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT MAIN PANEL: TRANSPARENT CONTAINER WITH CLEAN BORDER */}
            <div 
              className="relative flex-1 bg-transparent rounded-2xl border border-white/[0.12] p-6 sm:p-7 min-w-0 w-full transition-transform duration-500 ease-out lg:translate-y-[var(--follow-offset)]"
              style={{
                '--follow-offset': `${followOffset}px`
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 items-center w-full">
                {activeCategory.items.map((tech, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-[#C8CDD4]/35 bg-[#10141E]/90 shadow-[0_4px_18px_rgba(0,0,0,0.5),inset_0_1px_1.5px_rgba(255,255,255,0.22)] hover:border-[#C8CDD4]/80 hover:bg-[#151B28] hover:shadow-[0_0_22px_rgba(200,205,212,0.22),inset_0_1px_1.5px_rgba(255,255,255,0.35)] hover:-translate-y-0.5 transition-all duration-200 group cursor-pointer"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
                      {renderTechLogo(tech.logo)}
                    </div>

                    <span className="text-sm sm:text-[14px] font-bold text-white tracking-tight whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
