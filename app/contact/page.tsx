'use client';
import { useState } from 'react';
import Link from 'next/link';

const WA = "https://wa.me/+8801759921341?text=Hello%20BD%20Sourcing%20Team%2C%20I%20would%20like%20to%20discuss%20garments%20sourcing.";
const PRODUCTS = ['Woven Apparel','Knitwear','Denim','Sweaters','Sportswear','Workwear','Lingerie','Accessories'];

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [form, setForm] = useState({ name:'', company:'', email:'', phone:'', country:'', inquiryType:'', message:'' });

  const toggle = (p: string) => setSelected(s => s.includes(p) ? s.filter(x => x !== p) : [...s, p]);

  const validate = () => {
    const e: Record<string,string> = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) e.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.';
    if (!form.message.trim()) e.message = 'Please describe your requirements.';
    return e;
  };

  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setLoading(true);
    setSubmitError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, productInterest: selected }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or contact us via WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  const inp = "w-full border rounded-lg px-3.5 py-2.5 text-sm outline-none transition-all";
  const inpStyle = { border:'1.5px solid #e5e2da', fontFamily:'inherit', color:'#1a1a2e', background:'#fff' };

  const faqs = [
    ['What information should I provide?','For the most accurate response, please include: product type, target quantities, quality requirements, delivery timeline, and any technical specifications or tech packs.'],
    ['How long does it take to get samples?','Sample development typically takes 2–3 weeks depending on complexity. This includes fabric sourcing, pattern making, and sample production.'],
    ['Do you work with small businesses?','Yes! Our minimum order quantities start from 300 pieces for woven and knit products, making us accessible to growing brands and established companies alike.'],
    ['Can you help with certifications?','Absolutely. We partner with factories holding BSCI, SEDEX, WRAP, and OEKO-TEX certifications and can guide you through compliance requirements.'],
    ['What is your typical production lead time?','Production lead times typically range from 45 to 75 days after sample approval and order confirmation. We share a detailed T&A plan at the start of every order.'],
    ['Do you handle shipping and logistics?','We coordinate with your nominated freight forwarder and handle all shipping documentation, packing list review, and ETD/ETA follow-up.'],
  ];
  const [openFaq, setOpenFaq] = useState<number|null>(null);

  return (
    <>
      {/* HERO */}
      <section style={{ background:'#0d1b2e',position:'relative',overflow:'hidden' }} className="px-5 py-16 md:py-20">
        <div style={{ position:'absolute',top:'-60px',right:'-60px',width:280,height:280,borderRadius:'50%',border:'50px solid rgba(201,168,76,0.1)',pointerEvents:'none' }} />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-4" style={{ color:'#c9a84c' }}>
            ✉ Contact Us
          </div>
          <h1 className="font-bold text-white leading-tight mb-4" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(2rem,5vw,3rem)',maxWidth:560 }}>Get In Touch</h1>
          <p className="leading-relaxed max-w-lg" style={{ color:'rgba(255,255,255,0.65)',fontSize:15 }}>
            Ready to start your next sourcing project? Reach out and let&apos;s discuss your requirements — we&apos;re here to help streamline your garment production from Bangladesh.
          </p>
        </div>
      </section>

      {/* REACH CARDS */}
      <section className="py-16 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color:'#c9a84c' }}>Ways to Reach Us</p>
          <h2 className="font-bold mb-10" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.4rem,3vw,2rem)',color:'#0d1b2e' }}>Choose what works best for you.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon:'✉️', color:'#eef2ff', title:'Email Us', desc:'Send detailed sourcing inquiries. We typically respond within 1–2 business days.', link:'mailto:parvez@bdsourcing.net', linkText:'parvez@bdsourcing.net', featured:false },
              { icon:'💬', color:'#e8faf0', title:'WhatsApp', desc:'For quick questions or urgent inquiries. We respond within 2–4 hours during business hours.', link:WA, linkText:'+880 1759 921 341', featured:true },
              { icon:'📞', color:'#fdf4f2', title:'Call Us', desc:'Prefer to speak directly? Call during business hours — Sunday to Friday, 9 AM to 6 PM BST.', link:'tel:+8801759921341', linkText:'+880 1759 921 341', featured:false },
            ].map(c => (
              <div key={c.title} className="rounded-xl p-7 border relative transition-all hover:-translate-y-1 hover:shadow-lg" style={{ border: c.featured ? '2px solid #c9a84c' : '1px solid #e5e2da', background: c.featured ? '#fff' : '#f8f5ef' }}>
                {c.featured && <div className="absolute -top-px right-5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-b-md" style={{ background:'#c9a84c',color:'#0d1b2e' }}>Fastest Response</div>}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5" style={{ background:c.color }}>{c.icon}</div>
                <h3 className="font-semibold mb-2" style={{ fontSize:17,color:'#0d1b2e' }}>{c.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color:'#6b7280' }}>{c.desc}</p>
                <a href={c.link} target={c.featured ? '_blank' : undefined} rel="noopener" className="text-sm font-semibold no-underline border-b pb-0.5 transition-colors" style={{ color: c.featured ? '#2f9e44' : '#0d1b2e', borderColor: c.featured ? '#2f9e44' : '#0d1b2e' }}>{c.linkText} →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM + SIDEBAR */}
      <section className="py-16 px-5" style={{ background:'#f8f5ef' }} id="contact-form">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* FORM */}
          <div className="lg:col-span-2">
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color:'#c9a84c' }}>Send a Message</p>
            <h2 className="font-bold mb-2" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.4rem,3vw,2rem)',color:'#0d1b2e' }}>Tell us about your requirements.</h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color:'#6b7280' }}>Fill out the form and we&apos;ll get back to you as soon as possible.</p>

            {submitted ? (
              <div className="rounded-xl p-12 text-center border" style={{ background:'#f0faf5',border:'1px solid #d4f1e0' }}>
                <div className="text-5xl mb-4">✅</div>
                <h3 className="font-bold mb-2" style={{ fontSize:20,color:'#0d1b2e' }}>Message Sent!</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color:'#6b7280',maxWidth:360,margin:'0 auto 20px' }}>Thank you for reaching out. We&apos;ll get back to you within 1–2 business days.</p>
                <a href={WA} target="_blank" rel="noopener" className="inline-block px-6 py-3 rounded-lg text-sm font-bold no-underline" style={{ background:'#c9a84c',color:'#0d1b2e' }}>WhatsApp Us Now</a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-xl p-7 border" style={{ border:'1px solid #e5e2da' }} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'#3a3a4a' }}>Your Name <span style={{ color:'#c0392b' }}>*</span></label>
                    <input className={inp} style={inpStyle} placeholder="e.g. John Smith" value={form.name} onChange={e => { setForm({...form,name:e.target.value}); setErrors({...errors,name:''}); }} onFocus={e => (e.target.style.borderColor='#c9a84c')} onBlur={e => (e.target.style.borderColor=errors.name ? '#c0392b' : '#e5e2da')} />
                    {errors.name && <p className="text-xs mt-1" style={{ color:'#c0392b' }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'#3a3a4a' }}>Company Name</label>
                    <input className={inp} style={inpStyle} placeholder="e.g. Acme Retail GmbH" value={form.company} onChange={e => setForm({...form,company:e.target.value})} onFocus={e => (e.target.style.borderColor='#c9a84c')} onBlur={e => (e.target.style.borderColor='#e5e2da')} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'#3a3a4a' }}>Email Address <span style={{ color:'#c0392b' }}>*</span></label>
                    <input className={inp} style={inpStyle} type="email" placeholder="you@company.com" value={form.email} onChange={e => { setForm({...form,email:e.target.value}); setErrors({...errors,email:''}); }} onFocus={e => (e.target.style.borderColor='#c9a84c')} onBlur={e => (e.target.style.borderColor=errors.email ? '#c0392b' : '#e5e2da')} />
                    {errors.email && <p className="text-xs mt-1" style={{ color:'#c0392b' }}>{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'#3a3a4a' }}>Phone / WhatsApp</label>
                    <input className={inp} style={inpStyle} type="tel" placeholder="+49 xxx xxx xxxx" value={form.phone} onChange={e => setForm({...form,phone:e.target.value})} onFocus={e => (e.target.style.borderColor='#c9a84c')} onBlur={e => (e.target.style.borderColor='#e5e2da')} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'#3a3a4a' }}>Country</label>
                    <select className={inp} style={inpStyle} value={form.country} onChange={e => setForm({...form,country:e.target.value})} onFocus={e => (e.target.style.borderColor='#c9a84c')} onBlur={e => (e.target.style.borderColor='#e5e2da')}>
                      <option value="">Select country</option>
                      {['Belgium','Germany','United Kingdom','United States','Netherlands','France','Italy','Poland','Sweden','Denmark','Australia','Canada','Other'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color:'#3a3a4a' }}>Inquiry Type</label>
                    <select className={inp} style={inpStyle} value={form.inquiryType} onChange={e => setForm({...form,inquiryType:e.target.value})} onFocus={e => (e.target.style.borderColor='#c9a84c')} onBlur={e => (e.target.style.borderColor='#e5e2da')}>
                      <option value="">Select inquiry type</option>
                      {['Buyer Inquiry','Factory Partnership','General Information','Other'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-xs font-semibold mb-2" style={{ color:'#3a3a4a' }}>Product Interest</label>
                  <div className="flex flex-wrap gap-2">
                    {PRODUCTS.map(p => (
                      <button key={p} type="button" onClick={() => toggle(p)} className="px-4 py-1.5 rounded-full text-xs font-medium border transition-all" style={{ background: selected.includes(p) ? '#c9a84c' : '#fff', border: `1.5px solid ${selected.includes(p) ? '#c9a84c' : '#e5e2da'}`, color: selected.includes(p) ? '#0d1b2e' : '#555' }}>
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-xs font-semibold mb-1.5" style={{ color:'#3a3a4a' }}>Your Message <span style={{ color:'#c0392b' }}>*</span></label>
                  <textarea className={inp} style={{ ...inpStyle, height:120, resize:'vertical', display:'block' }} placeholder="Tell us about your product type, target quantities, quality requirements, delivery timeline..." value={form.message} onChange={e => { setForm({...form,message:e.target.value}); setErrors({...errors,message:''}); }} onFocus={e => (e.target.style.borderColor='#c9a84c')} onBlur={e => (e.target.style.borderColor=errors.message ? '#c0392b' : '#e5e2da')} />
                  {errors.message && <p className="text-xs mt-1" style={{ color:'#c0392b' }}>{errors.message}</p>}
                </div>
                {submitError && (
                  <div className="mb-4 px-4 py-3 rounded-lg text-sm" style={{ background:'#fdf4f2', border:'1px solid #f0c4bb', color:'#7c2415' }}>
                    {submitError}
                  </div>
                )}
                <button type="submit" disabled={loading} className="flex items-center gap-2 px-7 py-3 rounded-lg text-sm font-bold transition-all" style={{ background:'#0d1b2e',color:'#fff',opacity: loading ? 0.8 : 1 }}>
                  {loading ? <span className="animate-spin-slow inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" /> : null}
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>

          {/* SIDEBAR */}
          <div className="flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden border" style={{ border:'1px solid #e5e2da' }}>
              <div className="px-5 py-4 flex items-center gap-3" style={{ background:'#0d1b2e' }}>
                <span style={{ color:'#c9a84c' }}>🏢</span>
                <h3 className="text-sm font-semibold text-white">Our Office</h3>
              </div>
              <div className="p-5 bg-white divide-y" style={{ borderColor:'#e5e2da' }}>
                {[
                  ['📍','Address','Uttara, Dhaka‑1230, Bangladesh'],
                  ['🕐','Business Hours','Sunday – Friday: 9:00 AM – 6:00 PM'],
                  ['🌐','Languages','English · Bengali · Hindi'],
                ].map(([icon,label,val]) => (
                  <div key={label} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                    <span className="text-base flex-shrink-0 mt-0.5">{icon}</span>
                    <div>
                      <strong className="block text-xs font-semibold mb-0.5" style={{ color:'#0d1b2e' }}>{label}</strong>
                      <p className="text-xs leading-relaxed" style={{ color:'#6b7280' }}>{val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-5 border" style={{ background:'#f8f5ef',border:'1px solid #e5e2da' }}>
              <p className="text-lg mb-1">⚡</p>
              <h4 className="text-sm font-semibold mb-3" style={{ color:'#0d1b2e' }}>Quick Response Times</h4>
              {[['Email','Within 24 hours'],['WhatsApp','2–4 hours'],['Phone','Business hours']].map(([l,v]) => (
                <div key={l} className="flex justify-between py-2.5 border-b last:border-b-0 text-xs" style={{ borderColor:'#e5e2da' }}>
                  <span style={{ color:'#6b7280' }}>{l}</span>
                  <span className="font-semibold" style={{ color:'#0d1b2e' }}>{v}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl p-5 border bg-white" style={{ border:'1px solid #e5e2da' }}>
              <h4 className="text-sm font-semibold mb-3" style={{ color:'#0d1b2e' }}>Connect With Us</h4>
              {[
                ['✉️','#eef2ff','Email','parvez@bdsourcing.net','mailto:parvez@bdsourcing.net'],
                ['💬','#e8faf0','WhatsApp','+880 1759 921 341',WA],
                ['📞','#fdf4f2','Phone','+880 1759 921 341','tel:+8801759921341'],
              ].map(([icon,bg,label,val,href]) => (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" className="flex items-center gap-3 py-2.5 border-b last:border-b-0 no-underline transition-all group" style={{ borderColor:'#e5e2da' }}>
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0" style={{ background:bg }}>{icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs" style={{ color:'#aaa' }}>{label}</p>
                    <p className="text-xs font-semibold truncate" style={{ color:'#0d1b2e' }}>{val}</p>
                  </div>
                  <span className="text-xs" style={{ color:'#ccc' }}>→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color:'#c9a84c' }}>FAQ</p>
          <h2 className="font-bold mb-3" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.4rem,3vw,2rem)',color:'#0d1b2e' }}>Frequently Asked Questions</h2>
          <p className="text-sm leading-relaxed mb-10 max-w-lg" style={{ color:'#6b7280' }}>Quick answers to common questions about working with us.</p>
          <div className="max-w-2xl flex flex-col gap-2">
            {faqs.map(([q,a],i) => (
              <div key={i} className="rounded-xl overflow-hidden border" style={{ border:'1px solid #e5e2da' }}>
                <button className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors" style={{ background: openFaq===i ? '#f8f5ef' : '#fff', fontFamily:'inherit', cursor:'pointer', border:'none' }} onClick={() => setOpenFaq(openFaq===i ? null : i)}>
                  <span className="text-sm font-semibold" style={{ color:'#0d1b2e' }}>{q}</span>
                  <span className="text-sm flex-shrink-0 transition-transform" style={{ color:'#c9a84c', transform: openFaq===i ? 'rotate(45deg)' : 'none' }}>+</span>
                </button>
                {openFaq===i && (
                  <div className="px-5 pb-4 text-sm leading-relaxed" style={{ color:'#6b7280',background:'#f8f5ef' }}>{a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 px-5 text-center" style={{ background:'linear-gradient(160deg,#0d1b2e 0%,#1a3455 100%)' }}>
        <div className="max-w-xl mx-auto">
          <h2 className="font-bold text-white mb-4" style={{ fontFamily:'var(--font-playfair)',fontSize:'clamp(1.6rem,3.5vw,2.4rem)' }}>Ready to start your sourcing journey?</h2>
          <p className="mb-8 leading-relaxed" style={{ color:'rgba(255,255,255,0.65)',fontSize:15 }}>Contact us today and let&apos;s discuss how we can help bring your apparel ideas to life with quality manufacturing from Bangladesh.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="#contact-form" className="px-7 py-3 rounded-lg text-sm font-bold no-underline" style={{ background:'#c9a84c',color:'#0d1b2e' }}>Send Message</Link>
            <a href={WA} target="_blank" rel="noopener" className="px-7 py-3 rounded-lg text-sm font-semibold no-underline border" style={{ background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.35)' }}>💬 WhatsApp Now</a>
          </div>
        </div>
      </section>
    </>
  );
}
