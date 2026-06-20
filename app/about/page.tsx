import Image from 'next/image';
import Link from 'next/link';

const WA = "https://wa.me/+8801759921341?text=Hello%20BD%20Sourcing%20Team%2C%20I%20would%20like%20to%20discuss%20garments%20sourcing.";

export const metadata = { title: 'About Us – BD Sourcing' };

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ background:'linear-gradient(160deg,#0d1b2e 0%,#162540 60%,#1a3455 100%)',position:'relative',overflow:'hidden' }} className="px-5 py-24">
        <div style={{ position:'absolute',inset:0,backgroundImage:"url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23c9a84c' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",pointerEvents:'none' }} />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-xs font-bold tracking-widest uppercase" style={{ background:'rgba(201,168,76,0.12)',border:'1px solid rgba(201,168,76,0.3)',color:'#c9a84c' }}>
            <span style={{ width:6,height:6,borderRadius:'50%',background:'#c9a84c',display:'inline-block' }} />
            About BD Sourcing
          </div>
          <h1 className="font-bold text-white leading-tight mb-4" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(2rem,5vw,3.4rem)',maxWidth:680 }}>
            Your Trusted Garments Sourcing Partner from <span style={{ color:'#c9a84c' }}>Bangladesh</span>
          </h1>
          <p className="max-w-xl leading-relaxed" style={{ color:'rgba(255,255,255,0.68)',fontSize:15 }}>
            Learn more about our journey, our values, and the team behind BD Sourcing — connecting global fashion brands with world-class manufacturing.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Our Story</span>
            <h2 className="font-bold mb-5" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>Building Bridges Between Buyers & Manufacturers</h2>
            <p className="leading-relaxed mb-4" style={{ color:'#444',fontSize:15 }}>BD Sourcing was founded with a simple vision: to create a transparent, reliable bridge between global fashion brands and Bangladesh&apos;s world-class garment manufacturing industry.</p>
            <p className="leading-relaxed mb-4" style={{ color:'#444',fontSize:15 }}>Our journey began when our founders, with decades of combined experience in the garment industry, recognized a gap in the market. While Bangladesh offered exceptional manufacturing capabilities, international buyers often faced challenges with communication, quality consistency, and supply chain transparency.</p>
            <p className="leading-relaxed" style={{ color:'#444',fontSize:15 }}>BD Sourcing was established to address these challenges head-on, building a reputation for trust, transparency, and committed delivery that has made us the preferred sourcing partner for brands across Europe, North America, and Australia.</p>
          </div>
          <div>
            <h3 className="font-bold mb-6" style={{ fontFamily:'var(--font-playfair)',fontSize:'1.2rem',color:'#0d1b2e' }}>Our Milestones</h3>
            <div style={{ position:'relative',paddingLeft:28 }}>
              <div style={{ position:'absolute',left:0,top:6,bottom:6,width:2,background:'linear-gradient(to bottom,#c9a84c,rgba(201,168,76,0.15))' }} />
              {[['2021','Established Strong Global Partnerships','Built long-term relationships with trusted manufacturers and suppliers to ensure consistent quality across multiple product categories.'],['2022','Expanded Product Portfolio','Extended our sourcing capabilities into knitwear, denim, outerwear, and specialized apparel segments.'],['2023','Strengthened Quality & Compliance Standards','Implemented enhanced quality control processes and partnered with factories meeting international compliance standards.'],['2024','Scaling Production Capacity','Expanded our factory network to handle larger order volumes while maintaining quality and on-time delivery.'],['2025–2026','Driving Sustainable Global Growth','Focused on innovation, sustainable sourcing, and strategic partnerships to support brands worldwide.']].map(([year,label,desc]) => (
                <div key={year} style={{ position:'relative',marginBottom:28 }}>
                  <div style={{ position:'absolute',left:-34,top:4,width:12,height:12,borderRadius:'50%',background:'#c9a84c',border:'2px solid #fff',boxShadow:'0 0 0 2px #c9a84c' }} />
                  <p className="text-xs font-bold tracking-widest uppercase mb-1" style={{ color:'#c9a84c' }}>{year}</p>
                  <p className="font-semibold mb-1 text-sm" style={{ color:'#0d1b2e' }}>{label}</p>
                  <p className="text-xs leading-relaxed" style={{ color:'#6b7280' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="py-20 px-5" style={{ background:'#f8f5ef' }}>
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Our Mission & Values</span>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>Core Principles That Guide Everything We Do</h2>
          <p className="mb-12 leading-relaxed max-w-lg" style={{ color:'#6b7280',fontSize:15 }}>Our values shape every decision we make and every relationship we build with our clients and factory partners.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
            {[['🤝','Trust','We build long-term partnerships based on reliability, honesty, and consistent delivery. Your success is our success — we treat every order as if our own reputation depends on it.'],['🔍','Transparency','No hidden costs, no surprises. We provide clear communication and full visibility throughout the sourcing process, from factory selection to final delivery.'],['⏱️','Committed Delivery','We understand timelines are critical. Our structured processes and proactive communication ensure on-time delivery without compromising quality.']].map(([icon,title,desc]) => (
              <div key={title} className="rounded-xl p-9 bg-white relative overflow-hidden border transition-all hover:-translate-y-1 hover:shadow-xl" style={{ border:'1px solid #e5e2da' }}>
                <div style={{ position:'absolute',top:0,left:0,right:0,height:3,background:'linear-gradient(90deg,#c9a84c,#e8c97a)' }} />
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-5" style={{ background:'rgba(201,168,76,0.1)' }}>{icon}</div>
                <h3 className="font-bold mb-2" style={{ fontSize:16,color:'#0d1b2e' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#6b7280' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY BD SOURCING */}
      <section className="py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Why Choose BD Sourcing</span>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>What Sets Us Apart</h2>
          <p className="mb-12 leading-relaxed max-w-lg" style={{ color:'#6b7280',fontSize:15 }}>In the competitive landscape of garments sourcing, BD Sourcing stands out through expertise, integrity, and an unwavering commitment to quality.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[['🏭','Curated Factory Network','We partner only with reliable, compliant factories that meet international standards for quality and ethics — every partner is vetted rigorously.'],['✅','Rigorous Quality Control','Our multi-stage inspection process ensures every product meets your specifications and quality expectations before it leaves the factory floor.'],['📍','Local Expertise','With deep roots in Bangladesh&apos;s garment industry, we navigate local complexities to deliver seamless sourcing you can rely on.'],['🌿','Ethical & Sustainable','We prioritize factories with strong social compliance records and actively encourage sustainable manufacturing practices across our entire network.']].map(([icon,title,desc]) => (
              <div key={title} className="flex gap-5 p-7 border rounded-xl transition-all hover:shadow-md hover:[border-color:#c9a84c]" style={{ border:'1px solid #e5e2da' }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background:'linear-gradient(135deg,#0d1b2e,#162540)' }}>{icon}</div>
                <div>
                  <h3 className="font-bold mb-1 text-sm" style={{ color:'#0d1b2e' }}>{title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color:'#6b7280' }} dangerouslySetInnerHTML={{__html:desc}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-20 px-5" style={{ background:'#f8f5ef' }}>
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest block mb-2" style={{ color:'#c9a84c' }}>Meet Our Team</span>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)',color:'#0d1b2e' }}>The People Behind BD Sourcing</h2>
          <p className="mb-12 leading-relaxed max-w-lg" style={{ color:'#6b7280',fontSize:15 }}>Our experienced team brings together decades of expertise in garment manufacturing, quality control, and international trade.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 mb-14">
            {[
              { name:'Belayet Hossain', role:'Chairman', credentials:'M.Com (Accounting) · CA (CC)', email:'belayet@bdsourcing.net', img:'https://res.cloudinary.com/dvoetgggv/image/upload/v1780609737/chairman.png', bio:'With a strong academic foundation in accounting and CA professional qualification, Belayet provides strategic leadership and governance at the heart of BD Sourcing.' },
              { name:'Parvez M.A Aual', role:'Chief Executive Officer', credentials:'', email:'parvez@bdsourcing.net', img:'https://res.cloudinary.com/dvoetgggv/image/upload/v1781377917/parvez_vtutj9.png', bio:'Parvez drives overall operations and global growth, forging lasting partnerships with international buyers and ensuring BD Sourcing delivers on every commitment.' },
              { name:'Md. Ziaur Rahman (Zia)', role:'Managing Director', credentials:'', email:'zai@bdsourcing.net', img:'https://res.cloudinary.com/dvoetgggv/image/upload/v1781377865/zia_tlekbf.png', bio:'Zia manages day-to-day operations and factory relationships, ensuring seamless production flow, consistent quality, and on-time delivery for all clients.' },
            ].map(m => (
              <div key={m.name} className="bg-white border rounded-xl p-9 text-center transition-all hover:-translate-y-1 hover:shadow-xl" style={{ border:'1px solid #e5e2da' }}>
                <div className="w-28 h-28 rounded-full mx-auto mb-5 overflow-hidden" style={{ border:'3px solid rgba(201,168,76,0.35)',boxShadow:'0 4px 20px rgba(13,27,46,0.15)' }}>
                  <Image src={m.img} alt={m.name} width={112} height={112} className="w-full h-full object-cover object-top" unoptimized />
                </div>
                <h3 className="font-bold mb-1" style={{ fontSize:16,color:'#0d1b2e' }}>{m.name}</h3>
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color:'#c9a84c' }}>{m.role}</p>
                {m.credentials && <p className="text-xs mb-3" style={{ color:'#c9a84c' }}>{m.credentials}</p>}
                <p className="text-xs leading-relaxed mb-4" style={{ color:'#6b7280' }}>{m.bio}</p>
                <a href={`mailto:${m.email}`} className="text-xs font-semibold no-underline transition-colors" style={{ color:'#c9a84c' }}>{m.email}</a>
              </div>
            ))}
          </div>

          {/* Stats bar */}
          <div className="rounded-xl p-10 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden" style={{ background:'linear-gradient(135deg,#0d1b2e,#1c3558)' }}>
            {[['8+','Years Experience'],['50+','Partner Factories'],['15+','Countries Served'],['5M+','Garments Sourced']].map(([n,l]) => (
              <div key={l} className="text-center py-4 px-2">
                <div className="font-bold mb-1" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.8rem,3vw,2.6rem)',color:'#c9a84c' }}>{n}</div>
                <div className="text-xs font-medium" style={{ color:'rgba(255,255,255,0.6)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-5 text-center" style={{ background:'linear-gradient(160deg,#0d1b2e 0%,#1a3455 100%)' }}>
        <div className="max-w-xl mx-auto">
          <h2 className="font-bold text-white mb-4" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)' }}>Ready to Partner with BD Sourcing?</h2>
          <p className="mb-8 leading-relaxed" style={{ color:'rgba(255,255,255,0.65)',fontSize:15 }}>Let&apos;s discuss how BD Sourcing can streamline your sourcing from Bangladesh with transparency, quality, and reliability.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/contact" className="px-7 py-3 rounded-lg text-sm font-bold no-underline" style={{ background:'#c9a84c',color:'#0d1b2e' }}>✉️ Get In Touch</Link>
            <a href={WA} target="_blank" rel="noopener" className="px-7 py-3 rounded-lg text-sm font-semibold no-underline border" style={{ background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.35)' }}>💬 WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
