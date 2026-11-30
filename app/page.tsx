"use client";

import { useState } from 'react';
import { ArrowUpRight, Leaf, Menu, X, Sprout, Trees, Scissors, Flower2, Sun, MapPin, MessageCircle } from 'lucide-react';

const photos = [
  { src:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85', alt:'Garden lawn and stepping stone path', title:'Lawn & Pathway Design', type:'Garden setup' },
  { src:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=85', alt:'Green plants arranged in a garden', title:'Planting & Garden Care', type:'Planting' },
  { src:'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=85', alt:'Outdoor garden landscape', title:'Outdoor Garden Space', type:'Landscaping' },
  { src:'https://images.unsplash.com/photo-1599685315640-6ec5d8c2d1a5?auto=format&fit=crop&w=1000&q=85', alt:'Garden with tropical plants', title:'Green Spaces', type:'Garden design' },
];

const copy = {
  en: {
    nav:['Home','About','Services','Plants','Gallery','Contact'], tag:'Plants & Gardening Services · Kollam',
    hero:'Plants & gardens for the spaces you love.',
    sub:'Looking for plants or planning to set up a garden? We can help with plants, garden setup, landscaping and maintenance.',
    view:'View Services', contact:'Contact Us', intro:'A little more green makes a space feel like home.',
    introText:'Vilayil Gardens is a plant nursery and gardening service based in Mynagappally, Kollam. We help with plant selection, garden setup, landscaping and regular garden care.',
    servicesLabel:'What we do', servicesTitle:'Help with every part of your garden.',
    servicesSub:'From choosing plants to setting up and looking after your garden, tell us what you need.',
    services:[['Plant Sales','Indoor, outdoor and garden plants for different spaces.'],['Garden Setup','Plan and set up a garden that suits your space.'],['Landscaping','Lawn, pathways, planting areas and outdoor layouts.'],['Garden Maintenance','Regular care to keep your garden neat and healthy.'],['Terrace Gardening','Make better use of your terrace with plants and planters.'],['Garden Consultation','Get practical guidance before starting your garden.']],
    galleryLabel:'Garden inspiration', galleryTitle:'Ideas for your garden.',
    gallerySub:'These sample photos show a few styles you could consider for your own garden.',
    processLabel:'How it works', processTitle:'Getting started is simple.',
    steps:[['01','Tell us what you need','Share your idea, location and a few photos of your space.'],['02','Get a plan and quote','We discuss the work and share an estimate.'],['03','We get to work','Once confirmed, we arrange the plants and materials and get started.']],
    aboutLabel:'About Vilayil Gardens', aboutTitle:'Local plants and gardening help in Mynagappally.',
    aboutText:'Whether you need a few plants, want to improve your outdoor space or need help maintaining an existing garden, get in touch with us. We will discuss what works for your space and budget.',
    area:'Based in Mynagappally, Kollam', areaText:'Contact us to check service availability in your area.',
    cta:'Planning a garden?', ctaText:'Tell us a little about your space and what you have in mind. We will get back to you.',
    formName:'Your name', formPhone:'Phone number', formService:'What do you need?', formLocation:'Your location', formMessage:'Tell us a little more', send:'Prepare enquiry',
    footer:'Plants · Garden Setup · Landscaping · Maintenance', rights:'Grow Beautiful Spaces.'
  },
  ml: {
    nav:['ഹോം','ഞങ്ങളെക്കുറിച്ച്','സേവനങ്ങൾ','ചെടികൾ','ചിത്രങ്ങൾ','ബന്ധപ്പെടുക'], tag:'ചെടികളും ഗാർഡൻ സേവനങ്ങളും · കൊല്ലം',
    hero:'നിങ്ങളുടെ ഇടങ്ങൾക്ക് കൂടുതൽ പച്ചപ്പ്.',
    sub:'ചെടികൾ വേണോ? ഒരു ഗാർഡൻ ഒരുക്കാൻ പദ്ധതിയുണ്ടോ? ചെടികൾ, ഗാർഡൻ സെറ്റപ്പ്, ലാൻഡ്‌സ്‌കേപ്പിംഗ്, പരിപാലനം എന്നിവയ്ക്ക് ഞങ്ങളെ ബന്ധപ്പെടാം.',
    view:'സേവനങ്ങൾ കാണുക', contact:'ബന്ധപ്പെടുക', intro:'കുറച്ച് പച്ചപ്പ് നിങ്ങളുടെ ഇടത്തിന് കൂടുതൽ ഭംഗി നൽകും.',
    introText:'കൊല്ലം മൈനാഗപ്പള്ളിയിൽ പ്രവർത്തിക്കുന്ന നഴ്സറിയും ഗാർഡനിംഗ് സേവനവുമാണ് Vilayil Gardens. ചെടികൾ തിരഞ്ഞെടുക്കാനും ഗാർഡൻ ഒരുക്കാനും ലാൻഡ്‌സ്‌കേപ്പിംഗിനും പരിപാലനത്തിനും ഞങ്ങൾ സഹായിക്കുന്നു.',
    servicesLabel:'ഞങ്ങളുടെ സേവനങ്ങൾ', servicesTitle:'നിങ്ങളുടെ ഗാർഡനു വേണ്ട സഹായം.',
    servicesSub:'ചെടികൾ തിരഞ്ഞെടുക്കുന്നത് മുതൽ ഗാർഡൻ ഒരുക്കുന്നതും പരിപാലിക്കുന്നതും വരെ.',
    services:[['ചെടികളുടെ വിൽപ്പന','വീടിനും പുറത്തും ഗാർഡനിലും വളർത്താവുന്ന ചെടികൾ.'],['ഗാർഡൻ സെറ്റപ്പ്','നിങ്ങളുടെ സ്ഥലത്തിന് അനുയോജ്യമായ ഗാർഡൻ ഒരുക്കാം.'],['ലാൻഡ്‌സ്‌കേപ്പിംഗ്','ലോൺ, നടപ്പാത, ചെടികൾക്കുള്ള ഇടങ്ങൾ എന്നിവ.'],['ഗാർഡൻ പരിപാലനം','ഗാർഡൻ വൃത്തിയായും ആരോഗ്യത്തോടെയും സൂക്ഷിക്കാൻ.'],['ടെറസ് ഗാർഡനിംഗ്','ടെറസിൽ ചെടികളും പോട്ടുകളും ക്രമീകരിക്കാം.'],['ഗാർഡൻ കൺസൾട്ടേഷൻ','ഗാർഡൻ തുടങ്ങുന്നതിന് ആവശ്യമായ നിർദേശങ്ങൾ.']],
    galleryLabel:'ഗാർഡൻ ആശയങ്ങൾ', galleryTitle:'നിങ്ങളുടെ ഗാർഡനുള്ള ചില ആശയങ്ങൾ.',
    gallerySub:'നിങ്ങളുടെ ഗാർഡനായി പരിഗണിക്കാവുന്ന ചില മാതൃകാ ചിത്രങ്ങളാണിവ.',
    processLabel:'എങ്ങനെ തുടങ്ങാം', processTitle:'മൂന്ന് ലളിതമായ ഘട്ടങ്ങൾ.',
    steps:[['01','ആവശ്യം അറിയിക്കുക','നിങ്ങളുടെ ആശയവും സ്ഥലവും കുറച്ച് ചിത്രങ്ങളും അയക്കുക.'],['02','പ്ലാനും എസ്റ്റിമേറ്റും','ജോലിയെക്കുറിച്ച് സംസാരിച്ച് ചെലവ് അറിയിക്കാം.'],['03','ജോലി തുടങ്ങാം','സ്ഥിരീകരിച്ച ശേഷം ചെടികളും മറ്റ് സാധനങ്ങളും ഒരുക്കി ജോലി തുടങ്ങാം.']],
    aboutLabel:'Vilayil Gardens', aboutTitle:'മൈനാഗപ്പള്ളിയിലെ ചെടികളും ഗാർഡൻ സേവനങ്ങളും.',
    aboutText:'കുറച്ച് ചെടികൾ വേണമെങ്കിലും നിലവിലുള്ള ഗാർഡൻ മെച്ചപ്പെടുത്തണമെങ്കിലും ഞങ്ങളെ ബന്ധപ്പെടാം. നിങ്ങളുടെ സ്ഥലത്തിനും ബജറ്റിനും അനുയോജ്യമായ കാര്യങ്ങൾ സംസാരിക്കാം.',
    area:'മൈനാഗപ്പള്ളി, കൊല്ലം', areaText:'നിങ്ങളുടെ സ്ഥലത്ത് സേവനം ലഭ്യമാണോ എന്ന് ചോദിക്കൂ.',
    cta:'ഒരു ഗാർഡൻ ഒരുക്കണോ?', ctaText:'നിങ്ങളുടെ സ്ഥലത്തെക്കുറിച്ചും ആവശ്യത്തെക്കുറിച്ചും പറയൂ. ഞങ്ങൾ ബന്ധപ്പെടാം.',
    formName:'പേര്', formPhone:'ഫോൺ നമ്പർ', formService:'ആവശ്യം', formLocation:'സ്ഥലം', formMessage:'കൂടുതൽ വിവരങ്ങൾ', send:'എൻക്വയറി തയ്യാറാക്കുക',
    footer:'ചെടികൾ · ഗാർഡൻ സെറ്റപ്പ് · ലാൻഡ്‌സ്‌കേപ്പിംഗ് · പരിപാലനം', rights:'പച്ചപ്പിന് പുതിയൊരു ഭംഗി.'
  }
};

const serviceIcons = [Sprout, Flower2, Trees, Scissors, Sun, Leaf];

const plants = [
  { name:'Areca Palm', category:'Indoor', note:'A leafy choice for bright corners', src:'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=700&q=85' },
  { name:'Snake Plant', category:'Indoor', note:'Easy to care for and compact', src:'https://images.unsplash.com/photo-1593482892290-f54927ae2b6b?auto=format&fit=crop&w=700&q=85' },
  { name:'Monstera', category:'Indoor', note:'Large leaves for a statement corner', src:'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=85' },
  { name:'Hibiscus', category:'Flowering', note:'A familiar flowering garden plant', src:'https://images.unsplash.com/photo-1597055181300-e3633a917c5b?auto=format&fit=crop&w=700&q=85' },
  { name:'Bougainvillea', category:'Flowering', note:'Colourful blooms for sunny spaces', src:'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=700&q=85' },
  { name:'Jade Plant', category:'Succulents', note:'A small succulent for pots', src:'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=700&q=85' },
  { name:'Aloe Vera', category:'Succulents', note:'A useful, low-care succulent', src:'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=700&q=85' },
  { name:'Tulsi', category:'Herbal', note:'A familiar plant for home gardens', src:'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=85' },
];

export default function Home() {
  const [lang,setLang] = useState<'en'|'ml'>('en');
  const [menuOpen,setMenuOpen] = useState(false);
  const [plantFilter,setPlantFilter] = useState('All');
  const [form,setForm] = useState({name:'',phone:'',service:'',location:'',message:''});
  const t = copy[lang];
  const labels = ['Plants','Garden setup','Landscaping','Maintenance','Terrace gardening','Consultation'];
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919072313280';
    const message = `Hello Vilayil Gardens, I would like to enquire.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nLocation: ${form.location}\nDetails: ${form.message}`;
    
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
  }
  return <main>
    <header className="sticky top-0 z-50 border-b border-[#183c2b]/10 bg-[#f5f2e8]/95 backdrop-blur">
      <div className="container flex h-[78px] items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="Vilayil Gardens home">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-cream"><Leaf size={22}/></span>
          <span><strong className="serif block text-[21px] leading-none text-forest">Vilayil Gardens</strong><small className="mt-1 block text-[9px] tracking-[.2em] text-leaf">GROW BEAUTIFUL SPACES</small></span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">{t.nav.map((n,i)=><a className="nav-link" key={n} href={['#home','#about','#services','#plants','#gallery','#contact'][i]}>{n}</a>)}</nav>
        <div className="flex items-center gap-3">
          <button onClick={()=>setLang(lang==='en'?'ml':'en')} className="rounded-full border border-forest/20 px-3 py-2 text-xs font-bold text-forest">{lang==='en'?'മലയാളം':'English'}</button>
          <a href="#contact" className="btn btn-dark hidden !px-5 !py-3 sm:inline-flex">{t.contact}<ArrowUpRight size={15}/></a>
          <button className="md:hidden" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
        </div>
      </div>
      {menuOpen && <nav className="container flex flex-col gap-4 pb-5 md:hidden">{t.nav.map((n,i)=><a key={n} href={['#home','#about','#services','#plants','#gallery','#contact'][i]} onClick={()=>setMenuOpen(false)}>{n}</a>)}</nav>}
    </header>

    <section id="home" className="relative overflow-hidden bg-[#183c2b] text-white">
      <div className="absolute inset-0"><img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=2200&q=90" alt="" className="h-full w-full object-cover opacity-25"/><div className="absolute inset-0 bg-gradient-to-r from-[#102b1e] via-[#183c2b]/85 to-[#183c2b]/30"/></div>
      <div className="container relative grid min-h-0 items-center gap-10 py-16 md:min-h-[650px] md:gap-12 md:py-20 md:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-[610px]"><p className="mb-6 text-[11px] font-bold uppercase tracking-[.2em] text-[#c7d9b8]">{t.tag}</p><h1 className="serif text-[clamp(46px,6vw,78px)] leading-[1.02] tracking-[-.04em]">{t.hero}</h1><p className="mt-7 max-w-[510px] text-[16px] leading-8 text-white/75">{t.sub}</p><div className="mt-9 flex flex-wrap gap-3"><a href="#services" className="btn bg-[#d7e5cb] text-forest">{t.view}<ArrowUpRight size={16}/></a><a href="#contact" className="btn border border-white/40 text-white">{t.contact}</a></div></div>
        <div className="relative mt-2 md:mt-0"><div className="absolute -left-4 -top-4 hidden h-20 w-20 rounded-full border border-white/30 md:block"/><img src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1100&q=90" alt="Green outdoor garden" className="h-[250px] w-full rounded-[120px_120px_14px_14px] object-cover md:h-[440px] md:rounded-[180px_180px_18px_18px]"/><div className="absolute -bottom-4 left-4 rounded-xl bg-[#f5f2e8] px-4 py-3 text-forest shadow-xl md:-bottom-6 md:-left-10 md:rounded-2xl md:px-6 md:py-5"><p className="serif text-xl md:text-2xl">Vilayil Gardens</p><p className="mt-1 text-[9px] uppercase tracking-[.16em] text-leaf">Mynagappally · Kollam</p></div></div>
      </div>
      <div className="absolute bottom-0 right-0 h-24 w-24 rounded-tl-full bg-[#34734a]/40"/>
    </section>

    <section id="about" className="section"><div className="container grid items-center gap-14 md:grid-cols-2">
      <div className="relative"><img className="h-[300px] w-full rounded-[100px_16px_16px_16px] object-cover md:h-[430px]" src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=85" alt="Garden pathway"/><img className="absolute -bottom-5 right-3 h-28 w-28 rounded-full border-[6px] border-[#f5f2e8] object-cover md:-right-5 md:h-40 md:w-40" src="https://images.unsplash.com/photo-1599685315640-6ec5d8c2d1a5?auto=format&fit=crop&w=500&q=85" alt="Plants in an outdoor garden"/></div>
      <div><p className="eyebrow">{t.aboutLabel}</p><h2 className="serif mt-5 text-4xl leading-tight text-forest md:text-5xl">{t.intro}</h2><p className="mt-6 text-[15px] leading-8 text-[#66736a]">{t.introText}</p><p className="mt-5 text-[15px] leading-8 text-[#66736a]">{t.aboutText}</p><a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-leaf">{t.contact}<ArrowUpRight size={16}/></a></div>
    </div></section>

    <section id="services" className="section bg-white"><div className="container"><div className="max-w-[620px]"><p className="eyebrow">{t.servicesLabel}</p><h2 className="serif mt-4 text-4xl leading-tight text-forest md:text-5xl">{t.servicesTitle}</h2><p className="mt-5 leading-7 text-[#66736a]">{t.servicesSub}</p></div><div className="mt-10 grid gap-x-12 md:grid-cols-2">{t.services.map((s,i)=>{const Icon=serviceIcons[i];return <article key={s[0]} className="service-row group flex items-start gap-4 border-b border-[#183c2b]/12 py-6 md:py-7"><span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage/70 text-forest"><Icon size={19}/></span><div className="min-w-0 flex-1"><div className="flex items-center justify-between gap-3"><h3 className="serif text-xl text-forest md:text-2xl">{s[0]}</h3><a href="#contact" aria-label={t.contact} className="shrink-0 text-leaf transition group-hover:translate-x-1"><ArrowUpRight size={18}/></a></div><p className="mt-2 max-w-[390px] text-sm leading-6 text-[#69766c]">{s[1]}</p></div></article>})}</div></div></section>


    <section id="plants" className="section bg-[#f8f7f1]"><div className="container">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div><p className="eyebrow">Plant collection</p><h2 className="serif mt-4 text-4xl text-forest md:text-5xl">Find plants for your space.</h2><p className="mt-4 max-w-[540px] text-sm leading-7 text-[#69766c]">Browse a few popular choices. Plant varieties and availability can change, so message us before placing an order.</p></div>
        <a href="https://wa.me/919072313280?text=Hello%20Vilayil%20Gardens%2C%20I%20would%20like%20to%20check%20plant%20availability." target="_blank" rel="noreferrer" className="btn btn-dark">Ask about plants <ArrowUpRight size={16}/></a>
      </div>
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">{['All','Indoor','Flowering','Succulents','Herbal'].map(c=><button key={c} onClick={()=>setPlantFilter(c)} className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${plantFilter===c?'border-forest bg-forest text-white':'border-forest/15 bg-transparent text-forest hover:border-leaf'}`}>{c}</button>)}</div>
      <div className="plant-rail mt-6 grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">{plants.filter(p=>plantFilter==='All'||p.category===plantFilter).map(p=><article key={p.name} className="plant-item min-w-0">
        <div className="relative h-[190px] overflow-hidden rounded-xl bg-sage sm:h-[250px]"><img src={p.src} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-[#f5f2e8]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-forest">{p.category}</span></div>
        <div className="pt-3"><h3 className="serif text-lg text-forest md:text-xl">{p.name}</h3><p className="mt-1 min-h-9 text-xs leading-5 text-[#69766c]">{p.note}</p><a className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-leaf" href={`https://wa.me/919072313280?text=${encodeURIComponent('Hello Vilayil Gardens, is '+p.name+' available?')}`} target="_blank" rel="noreferrer">Check availability <ArrowUpRight size={14}/></a></div>
      </article>)}</div>
      <p className="mt-6 text-[11px] leading-5 text-[#78847a]">Photos are illustrative stock images. The plant supplied may look different depending on its size, variety and season. Please confirm the actual plant and price with us.</p>
    </div></section>

    <section id="gallery" className="section"><div className="container"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow">{t.galleryLabel}</p><h2 className="serif mt-4 text-4xl text-forest md:text-5xl">{t.galleryTitle}</h2></div><p className="max-w-[390px] text-sm leading-7 text-[#69766c]">{t.gallerySub}</p></div><div className="gallery-rail mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{photos.map((p,i)=><article key={p.title} className="gallery-item min-w-0"><div className="card-image h-[260px] md:h-[300px]"><img src={p.src} alt={p.alt} loading="lazy"/></div><p className="mt-3 text-[10px] font-bold uppercase tracking-[.16em] text-leaf">{p.type}</p><h3 className="serif mt-1 text-xl text-forest">{p.title}</h3></article>)}</div><p className="mt-5 text-[11px] text-[#78847a]">Illustrative stock photos, not a record of completed Vilayil Gardens projects.</p></div></section>

    <section className="section bg-[#183c2b] text-white"><div className="container"><p className="eyebrow !text-[#c7d9b8]">{t.processLabel}</p><h2 className="serif mt-4 max-w-[600px] text-4xl leading-tight md:text-5xl">{t.processTitle}</h2><div className="mt-14 grid gap-10 md:grid-cols-3">{t.steps.map((s,i)=><div key={s[0]} className="border-t border-white/25 pt-6"><p className="serif text-4xl text-[#b8d1a9]">{s[0]}</p><h3 className="serif mt-5 text-2xl">{s[1]}</h3><p className="mt-3 max-w-[300px] text-sm leading-7 text-white/65">{s[2]}</p></div>)}</div></div></section>


    <section className="section bg-white"><div className="container grid gap-12 md:grid-cols-[.8fr_1.2fr]">
      <div><p className="eyebrow">FAQs</p><h2 className="serif mt-4 text-4xl leading-tight text-forest md:text-5xl">{lang==='en'?'A few things you may want to know.':'ചില സംശയങ്ങൾക്കുള്ള മറുപടി.'}</h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#69766c]">{lang==='en'?'Not sure where to start? Send us a message and tell us what you have in mind.':'എങ്ങനെ തുടങ്ങണമെന്ന് അറിയില്ലേ? നിങ്ങളുടെ ആവശ്യം ഞങ്ങളോട് പറയൂ.'}</p><a href="https://wa.me/919072313280?text=Hello%20Vilayil%20Gardens%2C%20I%20have%20a%20question." target="_blank" rel="noreferrer" className="btn btn-dark mt-7">Ask us on WhatsApp <ArrowUpRight size={16}/></a></div>
      <div className="divide-y divide-forest/10 border-y border-forest/10">
        {(lang==='en'?[
          ['Can I ask for a plant that is not shown here?','Yes. Send us the plant name or a photo. We can check availability with our suppliers.'],
          ['Do you take up complete garden setup work?','We can discuss garden setup, planting, lawn work and landscaping based on your space and requirements.'],
          ['How do I know the price?','Plant prices depend on the variety and size. Garden work depends on the site and materials. We will share a quote after discussing the details.'],
          ['Can you visit my property?','Share your location and a few photos first. We will confirm whether a visit can be arranged in your area.'],
          ['How do I place an order?','Message us on WhatsApp with the plants or service you need. We will confirm availability and the next steps.']
        ]:[
          ['ഇവിടെ കാണാത്ത ചെടികൾ ചോദിക്കാമോ?','ചെടിയുടെ പേരോ ചിത്രമോ അയക്കൂ. ലഭ്യത supplier-മാരോട് അന്വേഷിക്കാം.'],
          ['മുഴുവൻ ഗാർഡൻ സെറ്റപ്പ് ചെയ്യുമോ?','നിങ്ങളുടെ സ്ഥലവും ആവശ്യവും അനുസരിച്ച് ഗാർഡൻ സെറ്റപ്പ്, നടീൽ, ലോൺ വർക്ക്, ലാൻഡ്‌സ്‌കേപ്പിംഗ് എന്നിവ സംസാരിക്കാം.'],
          ['വില എങ്ങനെ അറിയാം?','ചെടിയുടെ ഇനവും വലുപ്പവും അനുസരിച്ച് വില മാറും. ഗാർഡൻ ജോലിക്ക് സ്ഥലവും materials-ഉം നോക്കി quotation നൽകാം.'],
          ['സ്ഥലം സന്ദർശിക്കാമോ?','ആദ്യം നിങ്ങളുടെ location-ഉം കുറച്ച് ചിത്രങ്ങളും അയക്കൂ. അവിടെ site visit ക്രമീകരിക്കാനാകുമോ എന്ന് അറിയിക്കാം.'],
          ['ഓർഡർ എങ്ങനെ നൽകാം?','വേണ്ട ചെടികളുടെയോ സേവനത്തിന്റെയോ വിവരങ്ങൾ WhatsApp-ൽ അയക്കൂ. ലഭ്യതയും അടുത്ത നടപടികളും അറിയിക്കാം.']
        ]).map(([q,a])=><details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold text-forest">{q}<span className="text-xl text-leaf transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-2xl text-sm leading-7 text-[#69766c]">{a}</p></details>)}
      </div>
    </div></section>

    <section className="section"><div className="container grid gap-12 md:grid-cols-[.9fr_1.1fr]"><div><p className="eyebrow">{t.area}</p><h2 className="serif mt-4 text-4xl leading-tight text-forest">{t.aboutTitle}</h2><p className="mt-5 leading-8 text-[#69766c]">{t.areaText}</p><div className="mt-8 flex items-center gap-3 text-sm text-forest"><MapPin size={18}/><span>Mynagappally, Kollam, Kerala</span></div><div className="mt-8 rounded-2xl bg-sage/60 p-6"><p className="serif text-2xl text-forest">{t.cta}</p><p className="mt-2 text-sm leading-7 text-[#58675c]">{t.ctaText}</p></div></div>
      <form id="contact" onSubmit={submit} className="rounded-3xl bg-white p-7 shadow-sm md:p-10"><p className="eyebrow">{t.contact}</p><h3 className="serif mt-3 text-3xl text-forest">{t.cta}</h3><div className="mt-7 grid gap-5 sm:grid-cols-2"><label className="text-xs font-bold text-forest">{t.formName}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="mt-2 w-full rounded-xl border border-forest/15 bg-[#fafaf6] px-4 py-3 text-sm font-normal outline-none focus:border-leaf"/></label><label className="text-xs font-bold text-forest">{t.formPhone}<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="mt-2 w-full rounded-xl border border-forest/15 bg-[#fafaf6] px-4 py-3 text-sm font-normal outline-none focus:border-leaf"/></label><label className="text-xs font-bold text-forest">{t.formService}<select required value={form.service} onChange={e=>setForm({...form,service:e.target.value})} className="mt-2 w-full rounded-xl border border-forest/15 bg-[#fafaf6] px-4 py-3 text-sm font-normal outline-none focus:border-leaf"><option value="">Select</option>{labels.map(x=><option key={x}>{x}</option>)}</select></label><label className="text-xs font-bold text-forest">{t.formLocation}<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} className="mt-2 w-full rounded-xl border border-forest/15 bg-[#fafaf6] px-4 py-3 text-sm font-normal outline-none focus:border-leaf"/></label></div><label className="mt-5 block text-xs font-bold text-forest">{t.formMessage}<textarea rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="mt-2 w-full resize-y rounded-xl border border-forest/15 bg-[#fafaf6] px-4 py-3 text-sm font-normal outline-none focus:border-leaf"/></label><button type="submit" className="btn btn-dark mt-6 w-full sm:w-auto">{t.send}<MessageCircle size={16}/></button><p className="mt-3 text-[11px] leading-5 text-[#78847a]">Your details will open in WhatsApp so you can review and send the enquiry.</p></form>
    </div></section>

    <a href="https://wa.me/919072313280?text=Hello%20Vilayil%20Gardens%2C%20I%20have%20an%20enquiry." target="_blank" rel="noreferrer" aria-label="Chat with Vilayil Gardens on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#247b48] text-white shadow-xl transition hover:-translate-y-1"><MessageCircle size={25}/></a>
    <footer className="bg-[#102b1e] py-10 text-white"><div className="container flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><p className="serif text-2xl">Vilayil Gardens</p><p className="mt-2 text-xs text-white/55">{t.footer}</p></div><div className="text-xs text-white/55"><p>{t.rights}</p><p className="mt-2">Mynagappally, Kollam, Kerala</p><a className="mt-2 inline-block text-[#d7e5cb]" href="tel:+919072313280">+91 90723 13280</a></div><a href="#home" className="text-xs text-[#d7e5cb]">Back to top ↑</a></div></footer>
  </main>;
}
