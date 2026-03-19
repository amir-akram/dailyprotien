"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { GiBroccoli, GiBowlOfRice, GiFruitBowl, GiCorn, GiAvocado } from "react-icons/gi";
import { MdLocationOn, MdAccessTime, MdPhone, MdEmail, MdDeliveryDining } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaLeaf, FaStar, FaFire, FaBolt, FaHeart, FaCheck, FaPlus, FaShoppingCart, FaArrowRight } from "react-icons/fa";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { IoNutrition, IoSparkles } from "react-icons/io5";
import { BsQuote } from "react-icons/bs";
import { TbSalad, TbMeat, TbChartBar } from "react-icons/tb";
import { PiPlantFill } from "react-icons/pi";

gsap.registerPlugin(ScrollTrigger);

interface MenuItem { id: number; name: string; category: string; desc: string; price: number; protein: number; cal: number; tag?: string; tagColor?: string; gradient: string; icon: React.ReactNode; }
interface CartItem { name: string; price: number; }

const MENU: MenuItem[] = [
  { id: 1, name: "Power Protein Bowl", category: "Bowls", desc: "Sprouts, boiled chana, sweet corn, cucumber, tomato, lemon dressing.", price: 120, protein: 22, cal: 310, tag: "Bestseller", tagColor: "bg-[#f5c518] text-[#0a5c1e]", gradient: "from-[#1a7a32] to-[#5cb85c]", icon: <GiBowlOfRice size={44} className="text-white/75" /> },
  { id: 2, name: "Green Goddess Salad", category: "Salads", desc: "Mixed greens, avocado, chickpeas, seeds, tangy green chutney dressing.", price: 110, protein: 18, cal: 270, tag: "New", tagColor: "bg-[#7ed957] text-[#0a5c1e]", gradient: "from-[#2d7a1a] to-[#7ed957]", icon: <GiBroccoli size={44} className="text-white/75" /> },
  { id: 3, name: "Masala Soya Wrap", category: "Wraps", desc: "Whole wheat wrap stuffed with spiced soya chunks, onion, mint chutney.", price: 90, protein: 26, cal: 340, gradient: "from-[#b85c0a] to-[#f5a623]", icon: <TbSalad size={44} className="text-white/75" /> },
  { id: 4, name: "Fruit Power Bowl", category: "Bowls", desc: "Seasonal fruits, seeds, honey drizzle, protein-boosted yoghurt base.", price: 130, protein: 14, cal: 290, tag: "Summer Special", tagColor: "bg-[#f5c518] text-[#0a5c1e]", gradient: "from-[#c9421e] to-[#f5a623]", icon: <GiFruitBowl size={44} className="text-white/75" /> },
  { id: 5, name: "Corn Chaat Crunch", category: "Chaat", desc: "Sweet corn, puffed rice, bell peppers, spices, tamarind glaze.", price: 70, protein: 9, cal: 210, gradient: "from-[#8a7a0a] to-[#f5c518]", icon: <GiCorn size={44} className="text-[#0a5c1e]/75" /> },
  { id: 6, name: "Avocado Toast Bowl", category: "Bowls", desc: "Mashed avocado, multigrain base, cherry tomatoes, micro greens, seeds.", price: 150, protein: 16, cal: 355, tag: "Premium", tagColor: "bg-[#0a5c1e] text-white", gradient: "from-[#2d5c0a] to-[#7ed957]", icon: <GiAvocado size={44} className="text-white/75" /> },
  { id: 7, name: "Paneer Protein Platter", category: "Platters", desc: "Grilled paneer, quinoa, roasted veggies, green chutney, sprout salad.", price: 160, protein: 32, cal: 420, gradient: "from-[#5c1a1a] to-[#c9562a]", icon: <IoNutrition size={44} className="text-white/75" /> },
  { id: 8, name: "Daily Detox Juice", category: "Drinks", desc: "Wheatgrass, cucumber, ginger, lemon, mint — freshly cold-pressed.", price: 60, protein: 4, cal: 90, tag: "Cleanse", tagColor: "bg-[#5cb85c] text-white", gradient: "from-[#0a5c1e] to-[#5cb85c]", icon: <IoNutrition size={44} className="text-white/75" /> },
];

const GALLERY = [
  { label: "Power Bowl", gradient: "from-[#1a7a32] to-[#5cb85c]", mdSpan: "md:row-span-2 md:col-start-1", icon: <GiBowlOfRice size={56} className="text-white/55" /> },
  { label: "Fresh Salads", gradient: "from-[#2d7a1a] to-[#7ed957]", mdSpan: "md:col-start-2 md:row-start-1", icon: <GiBroccoli size={44} className="text-white/55" /> },
  { label: "Our Cart", gradient: "from-[#8a7a0a] to-[#f5c518]", mdSpan: "md:col-span-2 md:col-start-3 md:row-start-1", icon: <MdDeliveryDining size={52} className="text-[#0a5c1e]/65" /> },
  { label: "Fruit Bowls", gradient: "from-[#c9421e] to-[#f5a623]", mdSpan: "md:col-start-2 md:row-start-2", icon: <GiFruitBowl size={44} className="text-white/55" /> },
  { label: "Corn Chaat", gradient: "from-[#b87a0a] to-[#f5c518]", mdSpan: "md:col-start-3 md:row-start-2", icon: <GiCorn size={44} className="text-[#0a5c1e]/65" /> },
  { label: "Wraps & More", gradient: "from-[#1a5c3a] to-[#5cb85c]", mdSpan: "md:col-start-4 md:row-start-2", icon: <TbSalad size={44} className="text-white/55" /> },
];

const REVIEWS = [
  { initials: "RS", name: "Rahul S.", src: "Google", text: "Best healthy food in Prayagraj honestly. The Power Protein Bowl keeps me full till evening and it tastes incredible. Been coming every morning!" },
  { initials: "PA", name: "Priyanka A.", src: "Instagram", text: "Finally a place that takes nutrition seriously without being boring. The Avocado Bowl is my absolute favourite. The cart looks so cute too 🌿" },
  { initials: "AK", name: "Aditya K.", src: "Zomato", text: "Perfect post-workout meal. High protein, fresh ingredients, very affordable. You can taste the passion — absolutely love this place!" },
];

const TICKER = ["🥗 Power Protein Bowls", "💪 26g Protein Wraps", "🌿 100% Fresh Daily", "⚡ Open 7AM – 10PM", "📍 Company Garden Gate 1", "🥑 Avocado Toast Bowl", "🌽 Corn Chaat Crunch", "🥤 Cold-Pressed Juices"];

export default function DailyProteinPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [orderMsg, setOrderMsg] = useState("");
  const [email, setEmail] = useState("");
  const [subMsg, setSubMsg] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const navRef    = useRef<HTMLElement>(null);
  const heroRef   = useRef<HTMLDivElement>(null);
  const h1Ref     = useRef<HTMLHeadingElement>(null);
  const subRef    = useRef<HTMLParagraphElement>(null);
  const descRef   = useRef<HTMLParagraphElement>(null);
  const ctaRef    = useRef<HTMLDivElement>(null);
  const statsRef  = useRef<HTMLDivElement>(null);
  const visRef    = useRef<HTMLDivElement>(null);

  const menuRef       = useRef<HTMLElement>(null);
  const storyRef      = useRef<HTMLElement>(null);
  const galleryRef    = useRef<HTMLElement>(null);
  const reviewsRef    = useRef<HTMLElement>(null);
  const orderRef      = useRef<HTMLElement>(null);
  const locationRef   = useRef<HTMLElement>(null);
  const newsletterRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(h1Ref.current,   { y: 70, opacity: 0, duration: 1 })
        .from(subRef.current,  { y: 40, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(descRef.current, { y: 30, opacity: 0, duration: 0.7 }, "-=0.5")
        .from(ctaRef.current,  { y: 30, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(statsRef.current,{ y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(visRef.current,  { scale: 0.65, opacity: 0, duration: 1.3, ease: "back.out(1.5)" }, 0.15);
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const secs = [menuRef, storyRef, galleryRef, reviewsRef, orderRef, locationRef, newsletterRef];
    const ctx = gsap.context(() => {
      secs.forEach(r => {
        if (!r.current) return;
        gsap.from(r.current.querySelectorAll<HTMLElement>(".ri"), {
          scrollTrigger: { trigger: r.current, start: "top 82%", toggleActions: "play none none none" },
          y: 52, opacity: 0, duration: 0.72, stagger: 0.1, ease: "power3.out",
        });
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const fn = () => {
      if (!navRef.current) return;
      navRef.current.style.background = window.scrollY > 60 ? "rgba(7,19,9,0.97)" : "rgba(10,92,30,0.96)";
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart(p => [...p, { name: item.name, price: item.price }]);
    setAddedIds(p => new Set(p).add(item.id));
    setTimeout(() => setAddedIds(p => { const n = new Set(p); n.delete(item.id); return n; }), 1600);
  };
  const cartTotal = cart.reduce((s, i) => s + i.price, 0);
  const categories = ["All", ...Array.from(new Set(MENU.map(m => m.category)))];
  const filtered = activeFilter === "All" ? MENU : MENU.filter(m => m.category === activeFilter);

  return (
    <>
      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <nav ref={navRef} className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-[5%] h-[68px] transition-colors duration-300"
        style={{ background: "rgba(10,92,30,0.96)", backdropFilter: "blur(14px)", borderBottom: "1px solid rgba(92,184,92,0.2)" }}>
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 border-[#5cb85c]">
            <GiBroccoli size={20} className="text-[#0a5c1e]" />
          </div>
          <div>
            <span className="font-display font-extrabold text-white text-[1.1rem] leading-none tracking-tight">DailyProtein</span>
            <span className="block text-[#7ed957] text-[0.55rem] font-bold tracking-[0.18em] uppercase">Est. 2025</span>
          </div>
        </Link>
        <ul className="hidden md:flex items-center gap-7 list-none">
          {["menu", "story", "gallery", "location"].map(id => (
            <li key={id}>
              <Link href={`#${id}`} className="text-white/80 no-underline text-[0.8rem] font-semibold tracking-wider uppercase transition-colors hover:text-[#7ed957]">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </Link>
            </li>
          ))}
          <li>
            <Link href="#order" className="bg-[#f5c518] text-[#0a5c1e] px-5 py-2 rounded-full text-[0.8rem] font-bold no-underline transition-all hover:bg-[#ffd93d] hover:shadow-[0_0_16px_rgba(245,197,24,0.4)]">
              Order Now
            </Link>
          </li>
        </ul>
        <button className="md:hidden text-[#7ed957] p-1" onClick={() => setMobileOpen(v => !v)}>
          {mobileOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>
        {mobileOpen && (
          <div className="absolute top-[68px] inset-x-0 flex flex-col gap-4 px-[5%] py-5 z-40"
            style={{ background: "rgba(7,19,9,0.98)", borderBottom: "1px solid rgba(92,184,92,0.2)" }}>
            {["menu", "story", "gallery", "location", "order"].map(id => (
              <Link key={id} href={`#${id}`} onClick={() => setMobileOpen(false)}
                className="text-white/80 text-sm font-semibold tracking-widest uppercase no-underline hover:text-[#7ed957]">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ────────────────────────────────────────────────────────── */}
      <section ref={heroRef} id="home" className="relative min-h-screen bg-[#0a5c1e] flex items-center overflow-hidden leaf-bg">
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 55% 55% at 70% 50%, rgba(126,217,87,0.14) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full opacity-[0.07]" style={{ background: "#f5c518" }} />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-[5%] pt-[110px] pb-[70px] grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="section-pill mb-6"><PiPlantFill size={11} /> Healthy · Fresh · Protein-Rich</div>

            <h1 ref={h1Ref} className="font-display text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.02] text-white mb-2 tracking-tight">
              Roz ka{" "}
              <span className="relative inline-block">
                <span className="text-[#f5c518]">Protein</span>
                <span className="absolute -bottom-1 left-0 right-0 h-1 bg-[#f5c518] rounded-full opacity-40" />
              </span>
              <br /><span className="text-[#7ed957]">Roj ki Sehat</span>
            </h1>

            <p ref={subRef} className="text-white/60 text-[1rem] italic mb-2 font-medium">Daily Protein, Daily Health — est. 2025</p>
            <p ref={descRef} className="text-white/55 text-[0.92rem] leading-[1.88] max-w-[480px] mb-10">
              Prayagraj's favourite healthy food cart serving fresh protein bowls, power salads, wraps and cold-pressed juices — made to fuel your day the right way.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4 mb-12">
              <Link href="#menu" className="flex items-center gap-2 bg-[#f5c518] text-[#0a5c1e] px-7 py-3.5 rounded-full font-bold text-[0.9rem] no-underline transition-all hover:bg-[#ffd93d] hover:shadow-[0_6px_20px_rgba(245,197,24,0.4)] hover:-translate-y-0.5">
                See Menu <FaArrowRight size={12} />
              </Link>
              <a href="https://wa.me/918546013060" target="_blank" rel="noreferrer"
                className="flex items-center gap-2 border-2 border-[#5cb85c]/50 text-[#7ed957] px-7 py-3.5 rounded-full font-bold text-[0.9rem] no-underline transition-all hover:border-[#5cb85c] hover:bg-[#5cb85c]/10">
                <FaWhatsapp size={15} /> WhatsApp Order
              </a>
            </div>

            <div ref={statsRef} className="flex flex-wrap gap-8 pt-8 border-t border-[#5cb85c]/20">
              {[{ n: "500+", l: "Happy Customers" }, { n: "20+", l: "Menu Items" }, { n: "7AM", l: "Opens Daily" }].map(s => (
                <div key={s.l}>
                  <div className="font-display font-extrabold text-[2rem] leading-none text-[#f5c518]">{s.n}</div>
                  <div className="text-[0.7rem] text-white/45 uppercase tracking-[0.1em] mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Logo visual */}
          <div ref={visRef} className="flex items-center justify-center order-first md:order-last">
            <div className="relative w-[270px] h-[270px] md:w-[320px] md:h-[320px]">
              <div className="absolute inset-[-30px] rounded-full border border-dashed border-[#5cb85c]/22 animate-spin-slow" />
              <div className="absolute inset-[-54px] rounded-full border border-dashed border-[#5cb85c]/12 animate-spin-reverse" />
              <div className="absolute inset-0 rounded-full border-2 border-[#7ed957]/40 animate-pulse-ring" />
              <div className="w-full h-full rounded-full flex items-center justify-center animate-float"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(92,184,92,0.25)" }}>
                <div className="w-[84%] h-[84%] rounded-full bg-white flex flex-col items-center justify-center gap-2"
                  style={{ border: "4px solid #5cb85c", boxShadow: "0 0 56px rgba(92,184,92,0.28)" }}>
                  <div className="w-20 h-20 rounded-full bg-[#0a5c1e] flex items-center justify-center">
                    <GiBroccoli size={40} className="text-[#7ed957]" />
                  </div>
                  <span className="font-display font-extrabold text-[#0a5c1e] text-[1rem] tracking-tight leading-none">DAILY PROTEIN</span>
                  <span className="text-[0.55rem] font-bold tracking-[0.22em] uppercase text-[#0a5c1e]/50">Fresh · Healthy · Protein</span>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 w-14 h-14 rounded-full bg-[#f5c518] flex items-center justify-center border-2 border-white shadow-lg">
                <FaBolt size={18} className="text-[#0a5c1e]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ──────────────────────────────────────────────────────── */}
      <div className="overflow-hidden bg-[#f5c518] py-3 border-y-2 border-[#0a5c1e]">
        <div className="flex gap-10 animate-ticker whitespace-nowrap" style={{ width: "max-content" }}>
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="font-display font-bold text-[0.82rem] tracking-wide text-[#0a5c1e] uppercase flex items-center gap-2">
              {t}<span className="w-1.5 h-1.5 rounded-full bg-[#0a5c1e] inline-block ml-4" />
            </span>
          ))}
        </div>
      </div>

      {/* ── MENU ────────────────────────────────────────────────────────── */}
      <section id="menu" ref={menuRef} className="py-[90px] px-[5%] bg-[#f7faf2]">
        <div className="text-center mb-10 ri">
          <span className="section-pill mb-4 inline-flex"><FaBolt size={10} /> Our Menu</span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-[#0a5c1e] mt-3 leading-tight">Fuel Your Day Right</h2>
          <p className="text-[#4a6e52] text-[0.92rem] leading-[1.85] max-w-xl mx-auto mt-3">Every item crafted to be high in protein, low in guilt. Fresh ingredients, big flavours.</p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10 ri">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-[0.78rem] font-bold tracking-wide transition-all border ${activeFilter === cat ? "bg-[#0a5c1e] text-white border-[#0a5c1e]" : "bg-white text-[#4a6e52] border-[#5cb85c]/30 hover:border-[#5cb85c] hover:text-[#0a5c1e]"}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-[1200px] mx-auto">
          {filtered.map(item => (
            <div key={item.id} className="ri bg-white rounded-xl overflow-hidden border border-[#5cb85c]/15 card-lift">
              <div className={`relative w-full h-[140px] md:h-[160px] bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                {item.tag && <span className={`absolute top-2.5 left-2.5 text-[0.62rem] font-bold px-2 py-0.5 rounded-full ${item.tagColor}`}>{item.tag}</span>}
                <div className="absolute top-2.5 right-2.5"><div className="veg-dot" /></div>
                {item.icon}
              </div>
              <div className="p-3.5 md:p-4">
                <p className="text-[0.64rem] font-bold tracking-[0.14em] uppercase text-[#5cb85c] mb-1">{item.category}</p>
                <h3 className="font-display font-bold text-[0.95rem] md:text-[1.05rem] text-[#0a5c1e] leading-snug mb-1.5">{item.name}</h3>
                <p className="text-[0.76rem] text-[#4a6e52] leading-[1.6] mb-3">{item.desc}</p>
                <div className="flex gap-2 mb-3">
                  <span className="flex items-center gap-1 text-[0.65rem] font-bold text-[#0a5c1e] bg-[#edf5e1] px-2 py-0.5 rounded-full"><TbMeat size={10} />{item.protein}g</span>
                  <span className="flex items-center gap-1 text-[0.65rem] font-bold text-[#8a5c0a] bg-[#fef9e6] px-2 py-0.5 rounded-full"><FaFire size={9} />{item.cal} cal</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-display font-extrabold text-[1.2rem] text-[#0a5c1e]">₹{item.price}</span>
                  <button onClick={() => addToCart(item)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-[0.75rem] font-bold transition-all ${addedIds.has(item.id) ? "bg-[#5cb85c] text-white" : "bg-[#0a5c1e] text-[#f5c518] hover:bg-[#1a7a32]"}`}>
                    {addedIds.has(item.id) ? <><FaCheck size={9} /> Added</> : <><FaPlus size={9} /> Add</>}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── NUTRITION STRIP ─────────────────────────────────────────────── */}
      <div className="bg-[#0a5c1e] py-10 px-[5%] dot-bg">
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: <TbMeat size={28} className="text-[#f5c518]" />, val: "20–32g", label: "Protein per bowl" },
            { icon: <FaLeaf size={24} className="text-[#7ed957]" />, val: "100%", label: "Fresh ingredients" },
            { icon: <FaBolt size={24} className="text-[#f5c518]" />, val: "Zero", label: "Artificial additives" },
            { icon: <FaHeart size={22} className="text-[#ff7e7e]" />, val: "500+", label: "Happy customers" },
          ].map(s => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              {s.icon}
              <span className="font-display font-extrabold text-[1.8rem] text-white leading-none">{s.val}</span>
              <span className="text-[0.72rem] text-white/50 uppercase tracking-[0.1em]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── STORY ───────────────────────────────────────────────────────── */}
      <section id="story" ref={storyRef} className="py-[90px] px-[5%] bg-[#edf5e1]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="ri relative">
            <div className="w-full h-[380px] rounded-2xl bg-gradient-to-br from-[#0a5c1e] to-[#5cb85c] flex items-center justify-center overflow-hidden relative">
              <GiBroccoli size={110} className="text-white/22" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,92,30,0.6) 0%, transparent 65%)" }} />
              <div className="absolute bottom-6 left-6 bg-[#f5c518] rounded-xl px-4 py-3 flex items-center gap-3">
                <MdDeliveryDining size={28} className="text-[#0a5c1e]" />
                <div>
                  <p className="font-display font-extrabold text-[#0a5c1e] text-[0.85rem] leading-none">Food Cart</p>
                  <p className="text-[#0a5c1e]/70 text-[0.65rem] font-semibold">Gate No. 1, Company Garden</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-5 -right-5 w-[130px] h-[130px] rounded-xl flex flex-col items-center justify-center text-center"
              style={{ background: "#0a5c1e", boxShadow: "0 12px 36px rgba(10,92,30,0.3)" }}>
              <span className="font-display font-extrabold text-[2.6rem] text-[#f5c518] leading-none">Est.</span>
              <span className="font-display font-extrabold text-[1.5rem] text-[#7ed957] leading-tight">2025</span>
            </div>
          </div>

          <div className="ri">
            <span className="section-pill mb-5 inline-flex"><FaLeaf size={10} /> Our Story</span>
            <h2 className="font-display text-[clamp(1.9rem,3.5vw,3rem)] font-extrabold text-[#0a5c1e] mt-2 mb-5 leading-tight">
              Born from a Passion for<br /><span className="text-[#1a7a32]">Health & Flavour</span>
            </h2>
            <p className="text-[#3d5a42] text-[0.93rem] leading-[1.9] mb-7">
              DailyProtein started with a simple question — why does healthy food have to be boring or expensive? In 2025, we rolled out our iconic yellow food cart at Company Garden, Civil Lines, Prayagraj, with a mission to make protein-rich, nutritious food accessible to everyone.
              <br /><br />
              From morning gym-goers to students to working professionals — our bowls, salads and wraps are crafted to power your day without breaking the bank.
            </p>
            <div className="flex flex-col gap-4 mb-8">
              {[
                { icon: <FaLeaf size={14} className="text-[#5cb85c]" />, title: "Zero Compromise on Freshness", desc: "Every ingredient sourced fresh daily. No frozen, no processed." },
                { icon: <TbChartBar size={16} className="text-[#5cb85c]" />, title: "Macro-Tracked Recipes", desc: "Protein, calories and nutrients calculated for every menu item." },
                { icon: <FaBolt size={14} className="text-[#f5c518]" />, title: "Quick & Affordable", desc: "Packed and ready in under 5 minutes. Starting at just ₹60." },
              ].map(v => (
                <div key={v.title} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#0a5c1e]/10 border border-[#5cb85c]/25">{v.icon}</div>
                  <div>
                    <p className="font-semibold text-[0.88rem] text-[#0a5c1e] mb-0.5">{v.title}</p>
                    <p className="text-[0.8rem] text-[#4a6e52] leading-[1.65]">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="#order" className="inline-flex items-center gap-2 bg-[#0a5c1e] text-[#f5c518] px-7 py-3.5 rounded-full font-bold text-[0.9rem] no-underline transition-all hover:bg-[#1a7a32] hover:-translate-y-0.5">
              Order Now <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── GALLERY ─────────────────────────────────────────────────────── */}
      <section id="gallery" ref={galleryRef} className="py-[90px] px-[5%] bg-[#f7faf2]">
        <div className="text-center mb-12 ri">
          <span className="section-pill mb-4 inline-flex"><IoSparkles size={10} /> Gallery</span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-[#0a5c1e] mt-3">Fresh from the Cart</h2>
          <p className="text-[#4a6e52] text-[0.92rem] max-w-xl mx-auto mt-3 leading-[1.85]">Every bowl is a work of art. Here's a peek at what we serve.</p>
        </div>
        <div className="max-w-[1200px] mx-auto ri grid grid-cols-2 auto-rows-[160px] gap-3 sm:auto-rows-[185px] sm:gap-4 md:grid-cols-4 md:grid-rows-[240px_240px] md:auto-rows-[unset] md:gap-4">
          {GALLERY.map((g, i) => (
            <div key={i} className={`gallery-item group relative overflow-hidden rounded-xl cursor-pointer h-[160px] sm:h-[190px] md:h-auto ${g.mdSpan}`}>
              <div className={`g-bg absolute inset-0 bg-gradient-to-br ${g.gradient} flex items-center justify-center`}>
                <div className="opacity-55">{g.icon}</div>
              </div>
              <div className="g-overlay absolute inset-0 flex items-end p-4" style={{ background: "linear-gradient(to top, rgba(10,92,30,0.78) 0%, transparent 55%)" }}>
                <span className="font-display font-bold text-[0.9rem] text-white">{g.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ─────────────────────────────────────────────────────── */}
      <section id="reviews" ref={reviewsRef} className="py-[90px] px-[5%] bg-[#0a5c1e] dot-bg">
        <div className="text-center mb-12 ri">
          <span className="inline-flex items-center gap-1.5 bg-[#f5c518]/15 border border-[#f5c518]/35 text-[#f5c518] text-[0.68rem] font-bold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full mb-4">
            <FaStar size={10} /> Reviews
          </span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-white mt-3">What Our Customers Say</h2>
          <p className="text-white/50 text-[0.92rem] max-w-xl mx-auto mt-3 leading-[1.85]">Real people, real results. Prayagraj's healthy food community loves us.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-[1100px] mx-auto">
          {REVIEWS.map(r => (
            <div key={r.name} className="ri relative rounded-2xl p-7" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(92,184,92,0.2)" }}>
              <BsQuote size={38} className="text-[#5cb85c]/28 absolute top-4 left-5" />
              <div className="flex gap-1 mb-4">{[...Array(5)].map((_, i) => <FaStar key={i} size={12} className="text-[#f5c518]" />)}</div>
              <p className="text-white/75 text-[0.88rem] leading-[1.88] italic mb-6">{r.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#5cb85c] flex items-center justify-center text-[#0a5c1e] font-extrabold text-[0.82rem]">{r.initials}</div>
                <div>
                  <p className="text-white font-bold text-[0.86rem]">{r.name}</p>
                  <p className="text-white/40 text-[0.72rem]">{r.src}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ORDER ───────────────────────────────────────────────────────── */}
      <section id="order" ref={orderRef} className="py-[90px] px-[5%] bg-[#edf5e1]">
        <div className="max-w-[860px] mx-auto">
          <div className="text-center mb-10 ri">
            <span className="section-pill mb-4 inline-flex"><FaShoppingCart size={10} /> Pre-Order</span>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-extrabold text-[#0a5c1e] mt-3 leading-tight">
              Order Your <span className="text-[#1a7a32]">Protein Meal</span>
            </h2>
            <p className="text-[#4a6e52] text-[0.92rem] max-w-xl mx-auto mt-3 leading-[1.85]">WhatsApp us or fill the form — we'll confirm your order.</p>
            <a href="https://wa.me/918546013060" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25d366] text-white px-7 py-3 rounded-full font-bold text-[0.9rem] no-underline mt-5 transition-all hover:bg-[#1ebe5d] hover:shadow-[0_6px_20px_rgba(37,211,102,0.35)]">
              <FaWhatsapp size={16} /> WhatsApp: 8546013060
            </a>
          </div>

          <form onSubmit={e => { e.preventDefault(); setOrderMsg("✅ Thanks! We'll confirm on WhatsApp shortly."); setTimeout(() => setOrderMsg(""), 5000); }}
            className="ri rounded-2xl p-7 md:p-10"
            style={{ background: "white", border: "1.5px solid rgba(92,184,92,0.2)", boxShadow: "0 8px 40px rgba(10,92,30,0.08)" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {[{ label: "Name", type: "text", ph: "Your name" }, { label: "Phone / WhatsApp", type: "tel", ph: "+91 XXXXX XXXXX" }, { label: "Pickup Time", type: "time", ph: "" }, { label: "No. of Portions", type: "number", ph: "e.g. 2" }].map(f => (
                <div key={f.label} className="flex flex-col gap-1.5">
                  <label className="text-[0.72rem] font-bold tracking-[0.12em] uppercase text-[#0a5c1e]">{f.label}</label>
                  <input type={f.type} placeholder={f.ph} required className="bg-[#f7faf2] border border-[#5cb85c]/25 rounded-lg px-4 py-3 text-[#1c3522] text-[0.9rem] outline-none focus:border-[#5cb85c] transition-colors" style={{ colorScheme: f.type === "time" ? "light" : undefined }} />
                </div>
              ))}
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.72rem] font-bold tracking-[0.12em] uppercase text-[#0a5c1e]">Item</label>
                <select className="bg-[#f7faf2] border border-[#5cb85c]/25 rounded-lg px-4 py-3 text-[#1c3522] text-[0.9rem] outline-none focus:border-[#5cb85c] transition-colors">
                  {MENU.map(m => <option key={m.id}>{m.name} — ₹{m.price}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.72rem] font-bold tracking-[0.12em] uppercase text-[#0a5c1e]">Special Notes</label>
                <input type="text" placeholder="Extra spicy, no onion, etc." className="bg-[#f7faf2] border border-[#5cb85c]/25 rounded-lg px-4 py-3 text-[#1c3522] text-[0.9rem] outline-none focus:border-[#5cb85c] transition-colors" />
              </div>
            </div>
            <div className="text-center mt-2">
              <button type="submit" className="bg-[#0a5c1e] text-[#f5c518] px-12 py-4 rounded-full font-bold text-[0.95rem] transition-all hover:bg-[#1a7a32] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(10,92,30,0.25)]">
                Place Order →
              </button>
              {orderMsg && <p className="mt-4 text-[#0a5c1e] font-semibold text-sm">{orderMsg}</p>}
            </div>
          </form>
        </div>
      </section>

      {/* ── LOCATION ────────────────────────────────────────────────────── */}
      <section id="location" ref={locationRef} className="py-[90px] px-[5%] bg-[#f7faf2]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div className="ri">
            <span className="section-pill mb-5 inline-flex"><MdLocationOn size={11} /> Find Us</span>
            <h2 className="font-display text-[clamp(1.9rem,3.5vw,3rem)] font-extrabold text-[#0a5c1e] mt-2 mb-8 leading-tight">Visit Our Cart</h2>
            {[
              { icon: <MdLocationOn size={19} className="text-[#5cb85c]" />, title: "Address", text: "Gate No. 1, Company Garden\nCivil Lines, Prayagraj, UP" },
              { icon: <MdAccessTime size={19} className="text-[#5cb85c]" />, title: "Timing", text: "Morning 7:00 AM – 10:00 PM\nOpen 7 days a week" },
              { icon: <MdPhone size={19} className="text-[#5cb85c]" />, title: "Call / WhatsApp", text: "+91 8546013060" },
              { icon: <FaInstagram size={17} className="text-[#5cb85c]" />, title: "Instagram", text: "@dailyprotein2025" },
            ].map(d => (
              <div key={d.title} className="flex gap-4 items-start mb-6">
                <div className="w-10 h-10 bg-[#5cb85c]/12 border border-[#5cb85c]/25 rounded-lg flex items-center justify-center flex-shrink-0">{d.icon}</div>
                <div>
                  <p className="font-bold text-[0.8rem] uppercase tracking-wide text-[#0a5c1e] mb-1">{d.title}</p>
                  <p className="text-[0.88rem] text-[#3d5a42] leading-[1.65] whitespace-pre-line">{d.text}</p>
                </div>
              </div>
            ))}
            <Link href="#order" className="inline-flex items-center gap-2 bg-[#0a5c1e] text-[#f5c518] px-7 py-3.5 rounded-full font-bold text-[0.88rem] no-underline mt-2 transition-all hover:bg-[#1a7a32] hover:-translate-y-0.5">
              Pre-Order <FaArrowRight size={11} />
            </Link>
          </div>
          <div className="ri rounded-2xl overflow-hidden h-[400px]" style={{ border: "2px solid rgba(92,184,92,0.25)" }}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3602.5!2d81.847!3d25.450!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399acb4b5555!2sCompany+Garden+Prayagraj!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="DailyProtein Location" />
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ──────────────────────────────────────────────────── */}
      <section ref={newsletterRef} className="py-16 px-[5%] bg-[#0a5c1e] relative overflow-hidden">
        <div className="leaf-bg absolute inset-0 opacity-40" />
        <div className="relative z-10 max-w-[640px] mx-auto text-center ri">
          <span className="inline-flex items-center gap-1.5 bg-[#f5c518]/15 border border-[#f5c518]/35 text-[#f5c518] text-[0.68rem] font-bold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full mb-5">
            <IoSparkles size={9} /> Stay Updated
          </span>
          <h2 className="font-display font-extrabold text-[clamp(1.7rem,3.5vw,2.5rem)] text-white mb-3 leading-tight">
            Get New Menu Alerts & <span className="text-[#f5c518]">Offers</span>
          </h2>
          <p className="text-white/55 text-[0.9rem] mb-8 leading-[1.8]">Subscribe and be first to know about seasonal specials, new bowls, and exclusive deals.</p>
          <form onSubmit={e => { e.preventDefault(); setSubMsg("🌿 You're subscribed! Watch out for updates."); setEmail(""); setTimeout(() => setSubMsg(""), 5000); }}
            className="flex flex-col sm:flex-row gap-3 max-w-[480px] mx-auto">
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" required
              className="flex-1 bg-white/10 border border-[#5cb85c]/35 rounded-full px-5 py-3 text-white text-[0.88rem] outline-none focus:border-[#5cb85c] placeholder-white/35 transition-colors" />
            <button type="submit" className="bg-[#f5c518] text-[#0a5c1e] px-6 py-3 rounded-full font-bold text-[0.88rem] transition-all hover:bg-[#ffd93d] hover:shadow-[0_4px_16px_rgba(245,197,24,0.35)] flex-shrink-0">
              Subscribe
            </button>
          </form>
          {subMsg && <p className="mt-4 text-[#7ed957] font-semibold text-sm">{subMsg}</p>}
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────────────────── */}
      <div className="bg-[#f5c518] py-14 px-[5%] text-center relative overflow-hidden">
        <div className="dot-bg absolute inset-0 opacity-25" />
        <div className="relative z-10 max-w-[680px] mx-auto">
          <h2 className="font-display font-extrabold text-[clamp(1.8rem,4vw,2.8rem)] text-[#0a5c1e] mb-4 leading-tight">
            Your Healthiest Meal is<br />Just One Order Away
          </h2>
          <p className="text-[#0a5c1e]/70 text-[0.95rem] leading-[1.75] mb-8">Walk up to our yellow cart at Company Garden — or pre-order on WhatsApp.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/918546013060" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 bg-[#0a5c1e] text-[#f5c518] px-8 py-3.5 rounded-full font-bold text-[0.92rem] no-underline transition-all hover:bg-[#1a7a32] hover:-translate-y-0.5">
              <FaWhatsapp size={16} /> Order on WhatsApp
            </a>
            <Link href="#menu" className="flex items-center gap-2 border-2 border-[#0a5c1e] text-[#0a5c1e] px-8 py-3.5 rounded-full font-bold text-[0.92rem] no-underline transition-all hover:bg-[#0a5c1e]/10">
              View Full Menu <FaArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="bg-[#071309] pt-14 pb-7 px-[5%]" style={{ borderTop: "1px solid rgba(92,184,92,0.15)" }}>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#5cb85c] flex items-center justify-center"><GiBroccoli size={18} className="text-[#0a5c1e]" /></div>
              <div>
                <p className="font-display font-extrabold text-white text-[1.1rem] leading-none">DailyProtein</p>
                <p className="text-[#5cb85c] text-[0.55rem] font-bold tracking-[0.18em] uppercase">Est. 2025</p>
              </div>
            </div>
            <p className="text-[0.82rem] text-white/40 leading-[1.85] mb-5">Roz ka Protein, Roj ki Sehat. Fresh protein-rich food cart at Company Garden, Civil Lines, Prayagraj.</p>
            <div className="flex gap-3">
              {[{ icon: <FaInstagram size={14} />, l: "Instagram" }, { icon: <FaFacebookF size={13} />, l: "Facebook" }, { icon: <FaWhatsapp size={14} />, l: "WhatsApp" }].map(s => (
                <Link key={s.l} href="#" aria-label={s.l} className="w-8 h-8 rounded-lg flex items-center justify-center text-white/45 no-underline transition-all hover:text-[#5cb85c]" style={{ border: "1px solid rgba(92,184,92,0.2)" }}>{s.icon}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[0.72rem] font-bold tracking-[0.18em] uppercase text-[#5cb85c] mb-4">Quick Links</p>
            <div className="flex flex-col gap-2.5">{["Home", "Menu", "Our Story", "Gallery", "Order"].map(l => <Link key={l} href={`#${l.toLowerCase().replace(" ", "")}`} className="text-[0.83rem] text-white/40 no-underline hover:text-white/75 transition-colors">{l}</Link>)}</div>
          </div>
          <div>
            <p className="text-[0.72rem] font-bold tracking-[0.18em] uppercase text-[#5cb85c] mb-4">Menu</p>
            <div className="flex flex-col gap-2.5">{["Bowls", "Salads", "Wraps", "Chaats", "Platters", "Drinks"].map(l => <Link key={l} href="#menu" className="text-[0.83rem] text-white/40 no-underline hover:text-white/75 transition-colors">{l}</Link>)}</div>
          </div>
          <div>
            <p className="text-[0.72rem] font-bold tracking-[0.18em] uppercase text-[#5cb85c] mb-4">Contact</p>
            <div className="flex flex-col gap-2.5">{["Gate No. 1, Company Garden", "Civil Lines, Prayagraj", "+91 8546013060", "@dailyprotein2025", "7AM – 10PM Daily"].map(l => <p key={l} className="text-[0.83rem] text-white/40">{l}</p>)}</div>
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto pt-5 flex flex-col sm:flex-row justify-between items-center gap-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-[0.76rem] text-white/25">© 2025 DailyProtein. All rights reserved.</p>
          <div className="flex gap-5">{["Privacy Policy", "Terms", "FSSAI Licensed"].map(l => <Link key={l} href="#" className="text-[0.73rem] text-white/25 no-underline hover:text-white/50 transition-colors">{l}</Link>)}</div>
        </div>
      </footer>

      {/* ── FLOATING CART ───────────────────────────────────────────────── */}
      {cart.length > 0 && (
        <Link href="#order" className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-full no-underline transition-all hover:-translate-y-1"
          style={{ background: "#0a5c1e", color: "#f5c518", border: "2px solid #5cb85c", boxShadow: "0 8px 28px rgba(10,92,30,0.45)", fontWeight: 700, fontSize: "0.86rem" }}>
          <FaShoppingCart size={15} />
          <span>View Order</span>
          <span className="w-5 h-5 rounded-full flex items-center justify-center text-[0.7rem] font-extrabold" style={{ background: "#f5c518", color: "#0a5c1e" }}>{cart.length}</span>
          <span>₹{cartTotal}</span>
        </Link>
      )}
    </>
  );
}
