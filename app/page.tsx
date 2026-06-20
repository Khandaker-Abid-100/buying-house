import Link from 'next/link';

const LOGO = "https://res.cloudinary.com/dvoetgggv/image/upload/v1781378037/Logo-FB_Profile.jpg_ctym4m.jpg";
const WA = "https://wa.me/+8801759921341?text=Hello%20BD%20Sourcing%20Team%2C%20I%20would%20like%20to%20discuss%20garments%20sourcing.";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={{ background: '#0d1b2e', position: 'relative', overflow: 'hidden' }} className="px-5 py-20 md:py-28">
        <div style={{ position:'absolute',top:'-60px',right:'-60px',width:'360px',height:'360px',borderRadius:'50%',border:'60px solid rgba(201,168,76,0.1)',pointerEvents:'none' }} />
        <div style={{ position:'absolute',bottom:'-80px',left:'30%',width:'260px',height:'260px',borderRadius:'50%',border:'40px solid rgba(255,255,255,0.04)',pointerEvents:'none' }} />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-bold tracking-widest uppercase" style={{ background:'rgba(201,168,76,0.12)',border:'1px solid rgba(201,168,76,0.3)',color:'#c9a84c' }}>
            <span style={{ width:6,height:6,borderRadius:'50%',background:'#c9a84c',display:'inline-block' }} />
            Garments Buying House · Dhaka, Bangladesh
          </div>
          <h1 className="font-bold text-white leading-tight mb-5" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(2rem,5vw,3.4rem)',maxWidth:660 }}>
            Your trusted partner in <em style={{ color:'#c9a84c',fontStyle:'normal' }}>ready-made garments</em> sourcing.
          </h1>
          <p className="mb-8 leading-relaxed max-w-xl" style={{ color:'rgba(255,255,255,0.65)',fontSize:15 }}>
            BD Sourcing directly connects global brands, importers, and retailers with compliant Bangladeshi factories — delivering on Trust, Transparency, and Committed Delivery.
          </p>
          <div className="flex gap-3 flex-wrap mb-14">
            <Link href="/#products" className="px-6 py-3 rounded-md text-sm font-semibold no-underline transition-all hover:opacity-90" style={{ background:'#c9a84c',color:'#0d1b2e' }}>Explore Products</Link>
            <Link href="/contact" className="px-6 py-3 rounded-md text-sm font-semibold no-underline border transition-all" style={{ background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.28)' }}>Work With Us</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-lg overflow-hidden" style={{ background:'rgba(255,255,255,0.08)',border:'1px solid rgba(255,255,255,0.08)' }}>
            {[['50+','Partner Factories'],['8','Categories'],['15+','Global Buyers'],['100%','Export-Oriented']].map(([n,l]) => (
              <div key={l} className="py-4 px-3 text-center" style={{ background:'#0d1b2e' }}>
                <strong className="block text-2xl font-bold" style={{ fontFamily:'var(--font-playfair)',color:'#c9a84c' }}>{n}</strong>
                <span className="text-xs" style={{ color:'rgba(255,255,255,0.5)' }}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div style={{ background:'#c9a84c',overflow:'hidden',whiteSpace:'nowrap' }} className="py-3">
        <div className="inline-flex gap-8 animate-marquee">
          {['Knitwear','Woven','Sweaters','Sportswear','Workwear','Denim','Lingerie','Accessories','Knitwear','Woven','Sweaters','Sportswear','Workwear','Denim','Lingerie','Accessories'].map((t,i) => (
            <span key={i} className="text-xs font-bold tracking-widest uppercase" style={{ color:'#0d1b2e' }}>{t}</span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>About BD Sourcing</span>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>End-to-end sourcing from idea to shipment.</h2>
          <p className="mb-12 leading-relaxed max-w-lg" style={{ color:'#6b7280',fontSize:15 }}>We act as your extended sourcing office in Bangladesh — managing product development, factory sourcing, production follow-up, quality assurance, and logistics coordination.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[['🎯','Mission','Transparent, efficient sourcing services that empower global brands to build sustainable supply chains.'],['👁️','Vision','Become a trusted long-term sourcing partner for international brands through reliability and quality.'],['🛡️','Compliance','Every factory partner is assessed against BSCI, SEDEX, WRAP, and OEKO-TEX standards.'],['🤝','Partnership','We build long-term relationships — not transactional ones — with both buyers and factories.']].map(([icon,title,desc]) => (
              <div key={title} className="rounded-xl p-6 border transition-all hover:-translate-y-1 hover:shadow-lg" style={{ border:'1px solid #e5e2da',background:'#f8f5ef' }}>
                <div className="text-2xl mb-4">{icon}</div>
                <h3 className="font-semibold mb-2 text-sm" style={{ color:'#0d1b2e' }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color:'#6b7280' }}>{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/about" className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-semibold no-underline transition-all" style={{ background:'#0d1b2e',color:'#fff' }}>
              Learn More About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-5" style={{ background:'#f8f5ef' }}>
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>What We Do</span>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>End-to-end sourcing services.</h2>
          <p className="mb-12 leading-relaxed max-w-lg" style={{ color:'#6b7280',fontSize:15 }}>Acting as your in-country office, we manage every step of the supply chain with precision and accountability.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px rounded-xl overflow-hidden" style={{ border:'1px solid #e5e2da',background:'#e5e2da' }}>
            {[['01 — Sourcing','Product Sourcing & Development','Trend-aligned product ideas, fabric and trims sourcing, sample development, and competitive costing at your target price points.'],['02 — Compliance','Factory Screening & Compliance','Comprehensive evaluation of factory capabilities, capacity, and full social and environmental compliance assessment.'],['03 — Planning','Production Planning & Follow-Up','T&A planning, production tracking, raw material follow-up, and risk management with regular buyer status reports.'],['04 — Quality','Quality Assurance & Inspections','Inline inspections, pre-final and final AQL checks, measurement verification, and photo-documented inspection reports.'],['05 — Logistics','Logistics & Documentation','Forwarder coordination, packing list and invoice review, and shipment follow-up through ETD/ETA for smooth delivery.'],['06 — ESG','Sustainability & Ethical Sourcing','Cleaner production, audit support, corrective action planning, and long-term factory capability development.']].map(([num,title,desc]) => (
              <div key={title} className="p-6 transition-colors hover:bg-amber-50" style={{ background:'#fff' }}>
                <div className="text-xs font-bold tracking-widest mb-3" style={{ color:'#c9a84c' }}>{num}</div>
                <h3 className="font-semibold mb-2" style={{ fontFamily:'var(--font-playfair)',fontSize:18,color:'#0d1b2e' }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color:'#6b7280' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Product Range</span>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>Eight garment categories.</h2>
          <p className="mb-12 leading-relaxed max-w-lg" style={{ color:'#6b7280',fontSize:15 }}>From basics to fashion-forward, we cover the full spectrum of ready-made garments for men, women, and kids.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[['01 — Knit','Knitwear','T-shirts, polos, tank tops, leggings, sweatshirts in jersey, rib, pique & fleece.'],['02 — Woven','Woven Apparel','Shirts, blouses, trousers, jackets, and dresses in cotton, twill & blends.'],['03 — Flat Knit','Sweaters','Pullovers, cardigans in cotton, acrylic & blended yarns across various gauges.'],['04 — Active','Sportswear','Joggers, hoodies, tracksuits and performance tops for modern athleisure.'],['05 — Work','Workwear','Industrial uniforms, coveralls, medical scrubs, and corporate wear.'],['06 — Bottoms','Denim','Jeans, jackets and fashion denim with varied washes and finishes.'],['07 — Intimate','Lingerie','Bras, panties, shapewear and intimate apparel with precision finishing.'],['08 — Add-ons','Accessories','Hats, caps, bags, scarves and complementary collection pieces.']].map(([tag,title,desc]) => (
              <div key={title} className="rounded-xl p-6 relative overflow-hidden transition-all hover:-translate-y-1" style={{ background:'#0d1b2e',color:'#fff' }}>
                <div style={{ position:'absolute',bottom:-16,right:-16,width:64,height:64,borderRadius:'50%',background:'rgba(201,168,76,0.15)',pointerEvents:'none' }} />
                <div className="text-xs font-bold tracking-widest mb-2" style={{ color:'#c9a84c' }}>{tag}</div>
                <h3 className="font-semibold mb-2" style={{ fontFamily:'var(--font-playfair)',fontSize:17 }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color:'rgba(255,255,255,0.5)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACTORY NETWORK */}
      <section id="factories" className="py-20 px-5" style={{ background:'#f8f5ef' }}>
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start" style={{ background:'#0d1b2e' }}>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Factory Network</span>
              <h2 className="font-bold mb-4 text-white" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3vw,2.2rem)' }}>50+ vetted factories across Bangladesh.</h2>
              <p className="text-sm leading-relaxed mb-3" style={{ color:'rgba(255,255,255,0.6)' }}>Our carefully curated network spans every major product category. Wide coverage means flexibility and reliable capacity year-round.</p>
              <p className="text-sm leading-relaxed mb-6" style={{ color:'rgba(255,255,255,0.6)' }}>Each factory is selected for technical strength, operational stability, and proven delivery track record.</p>
              <div className="mb-5">
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color:'#c9a84c' }}>Production Hubs</p>
                <div className="flex flex-wrap gap-2">
                  {['Gazipur','Savar','Ashulia','Narayanganj','Chattogram'].map(h => (
                    <span key={h} className="text-xs px-3 py-1 rounded" style={{ background:'rgba(201,168,76,0.15)',border:'1px solid rgba(201,168,76,0.25)',color:'#c9a84c' }}>{h}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['BSCI','SEDEX','WRAP','OEKO-TEX','RSC/ACCORD'].map(c => (
                  <span key={c} className="text-xs px-3 py-1 rounded" style={{ background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.14)',color:'rgba(255,255,255,0.7)' }}>{c}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[['50+','Partner Factories'],['8','Product Categories'],['5','Production Hubs'],['100%','Compliance Assessed']].map(([n,l]) => (
                <div key={l} className="rounded-lg p-5" style={{ background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.08)' }}>
                  <strong className="block text-3xl font-bold mb-1" style={{ fontFamily:'var(--font-playfair)',color:'#c9a84c' }}>{n}</strong>
                  <span className="text-xs" style={{ color:'rgba(255,255,255,0.5)' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section id="process" className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Process</span>
            <h2 className="font-bold mb-4" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>Six steps, zero surprises.</h2>
            <p className="leading-relaxed mb-6" style={{ color:'#6b7280',fontSize:14 }}>Our structured process is designed for transparency at every stage. You always know where your order stands — from first brief to final shipment.</p>
            <div className="flex flex-wrap gap-2">
              {['T&A Planning','AQL Inspections','ETD Tracking','Sample Approvals','Risk Management'].map(t => (
                <span key={t} className="text-xs px-3 py-1.5 rounded" style={{ background:'#fdf4f2',border:'1px solid #f0c4bb',color:'#7c2415' }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="rounded-xl p-8" style={{ background:'#0d1b2e' }}>
            {[['1','Requirement Sharing','Buyer shares tech packs, target prices, and delivery timelines.'],['2','Product Design & Development','Technical specs, patterns, and prototypes created from initial brief.'],['3','Factory & Fabric Matching','Factories shortlisted by product type, volume, and compliance needs.'],['4','Sampling & Approvals','Samples developed, fits refined, approvals secured before confirmation.'],['5','Production & Quality Control','Daily follow-up with inline and final AQL checks throughout production.'],['6','Shipment & Documentation','Forwarder coordination, document review, and status updates until dispatch.']].map(([num,title,desc], i, arr) => (
              <div key={num} className="flex gap-4" style={{ paddingBottom: i < arr.length-1 ? 20 : 0, position:'relative' }}>
                {i < arr.length-1 && <div style={{ position:'absolute',left:15,top:34,width:1,height:'calc(100% - 10px)',background:'rgba(255,255,255,0.1)' }} />}
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 relative z-10" style={{ background:'#c9a84c',color:'#0d1b2e' }}>{num}</div>
                <div style={{ paddingTop:4 }}>
                  <h4 className="font-semibold mb-1 text-sm text-white">{title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color:'rgba(255,255,255,0.5)' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section id="sustainability" className="py-20 px-5" style={{ background:'#f8f5ef' }}>
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Responsibility</span>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>Sustainability & Ethical Sourcing.</h2>
          <p className="mb-12 leading-relaxed max-w-lg" style={{ color:'#6b7280',fontSize:15 }}>Good business is sustainable business. We align every sourcing decision with long-term responsibility.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[['🧑‍🤝‍🧑','People & Workplace','We prioritise factories with safe, fair, and respectful working conditions, and actively encourage continuous improvement in worker welfare.'],['🌿','Process & Environment','Cleaner production practices, responsible chemical management, and reduced environmental impact are key focus areas across our factory network.'],['📈','Long-Term Responsibility','We support factories through audit preparation, corrective action planning, and long-term capability building — not short-term fixes.']].map(([icon,title,desc]) => (
              <div key={title} style={{ borderTop:'2px solid #c9a84c',paddingTop:20 }}>
                <div className="text-2xl mb-3">{icon}</div>
                <h3 className="font-semibold mb-2" style={{ fontFamily:'var(--font-playfair)',fontSize:18,color:'#0d1b2e' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#6b7280' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-5 text-center" style={{ background:'linear-gradient(160deg,#0d1b2e 0%,#1a3455 100%)' }}>
        <div className="max-w-xl mx-auto">
          <h2 className="font-bold text-white mb-4" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)' }}>Ready to start your next collection?</h2>
          <p className="mb-8 leading-relaxed" style={{ color:'rgba(255,255,255,0.65)',fontSize:15 }}>Share your requirements and we&apos;ll propose suitable factories, timelines, and product options tailored to your brand.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/contact" className="px-7 py-3 rounded-lg text-sm font-bold no-underline transition-all hover:opacity-90" style={{ background:'#c9a84c',color:'#0d1b2e' }}>Send Inquiry</Link>
            <a href={WA} target="_blank" rel="noopener" className="px-7 py-3 rounded-lg text-sm font-semibold no-underline transition-all flex items-center gap-2" style={{ background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.35)' }}>WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
