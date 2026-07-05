import React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  Search, Camera, Shirt, Gamepad2, Speaker, Projector, Hammer, Tent,
  Bike, MapPin, ShieldCheck, Lock, Handshake, Award, Leaf, Recycle,
  ArrowRight, CheckCircle2, Sparkles, Users, TrendingUp,
  Fingerprint, Instagram, Linkedin, Facebook, Twitter, Mail,
  Menu, X, Zap, Globe2, Star, Heart, ChevronDown, Upload,
  IndianRupee, SlidersHorizontal, Eye, Package, Phone, Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")(  {
  component: RentedLanding,
  head: () => ({
    meta: [
      { title: "Sangvastu — Don't Buy It. Rent It." },
      { name: "description", content: "Hyper-local peer-to-peer rentals in Prayagraj. Turn unused items into income, access what you need without buying it. Safe, verified, sustainable." },
    ],
  }),
});

/* ─── Sample Data ─────────────────────────────────────────────────────────── */

type Listing = {
  id: number;
  title: string;
  category: string;
  price: number;
  deposit: number;
  rating: number;
  reviews: number;
  owner: string;
  ownerTier: "Beginner" | "Trusted" | "Verified" | "Elite";
  location: string;
  available: boolean;
  icon: React.ElementType;
  tags: string[];
  liked: boolean;
};

const ALL_LISTINGS: Listing[] = [
  { id: 1, title: "Sony A7III DSLR Camera + 50mm Lens", category: "Electronics", price: 699, deposit: 8000, rating: 4.9, reviews: 34, owner: "Arjun S.", ownerTier: "Elite", location: "Civil Lines", available: true, icon: Camera, tags: ["camera", "photography", "dslr"], liked: false },
  { id: 2, title: "Royal Sherwani – Navy Blue (Size L)", category: "Fashion", price: 1500, deposit: 6000, rating: 4.8, reviews: 18, owner: "Priya M.", ownerTier: "Verified", location: "George Town", available: true, icon: Shirt, tags: ["sherwani", "wedding", "fashion"], liked: false },
  { id: 3, title: "PS5 Console + 2 Controllers", category: "Electronics", price: 399, deposit: 4500, rating: 4.7, reviews: 52, owner: "Rohit K.", ownerTier: "Verified", location: "Jhusi", available: true, icon: Gamepad2, tags: ["ps5", "gaming", "console"], liked: false },
  { id: 4, title: "JBL Party Box 310 Speaker", category: "Entertainment", price: 599, deposit: 3000, rating: 4.9, reviews: 29, owner: "Neha G.", ownerTier: "Elite", location: "Alopi Bagh", available: true, icon: Speaker, tags: ["speaker", "party", "music"], liked: false },
  { id: 5, title: "Epson 4K Projector + Screen", category: "Entertainment", price: 799, deposit: 5000, rating: 4.6, reviews: 14, owner: "Suresh P.", ownerTier: "Trusted", location: "Phulpur", available: false, icon: Projector, tags: ["projector", "movie", "presentation"], liked: false },
  { id: 6, title: "Bosch Power Drill Set", category: "Utility", price: 199, deposit: 1500, rating: 4.8, reviews: 41, owner: "Amit V.", ownerTier: "Verified", location: "Naini", available: true, icon: Hammer, tags: ["tools", "drill", "utility"], liked: false },
  { id: 7, title: "Quechua 4-Person Camping Tent", category: "Utility", price: 349, deposit: 2000, rating: 4.7, reviews: 22, owner: "Kavya R.", ownerTier: "Trusted", location: "Allahpur", available: true, icon: Tent, tags: ["tent", "camping", "outdoor"], liked: false },
  { id: 8, title: "GoPro Hero 12 + Mounts Kit", category: "Electronics", price: 499, deposit: 3500, rating: 4.9, reviews: 37, owner: "Dev T.", ownerTier: "Elite", location: "Civil Lines", available: true, icon: Camera, tags: ["gopro", "action camera", "adventure"], liked: false },
  { id: 9, title: "Wedding Lehenga – Crimson Red (Size M)", category: "Fashion", price: 2000, deposit: 12000, rating: 5.0, reviews: 11, owner: "Ritu A.", ownerTier: "Elite", location: "Lukerganj", available: true, icon: Shirt, tags: ["lehenga", "wedding", "fashion"], liked: false },
  { id: 10, title: "Srixon Golf Set (Full Kit)", category: "Utility", price: 449, deposit: 3000, rating: 4.5, reviews: 8, owner: "Manish B.", ownerTier: "Trusted", location: "Bamrauli", available: true, icon: Bike, tags: ["golf", "sports", "outdoor"], liked: false },
  { id: 11, title: "Formal Suit – Charcoal Grey (Size 40)", category: "Fashion", price: 800, deposit: 4000, rating: 4.6, reviews: 16, owner: "Aditya L.", ownerTier: "Verified", location: "Karchana", available: true, icon: Shirt, tags: ["suit", "formal", "interview"], liked: false },
  { id: 12, title: "Dyson Air Purifier + Cooler", category: "Utility", price: 299, deposit: 2500, rating: 4.8, reviews: 27, owner: "Seema C.", ownerTier: "Verified", location: "Allahpur", available: false, icon: Zap, tags: ["cooler", "air purifier", "summer"], liked: false },
];

const CATEGORIES_DATA = [
  { key: "All", icon: Package },
  { key: "Fashion", icon: Shirt },
  { key: "Electronics", icon: Camera },
  { key: "Utility", icon: Wrench },
  { key: "Entertainment", icon: Speaker },
];

const TIER_COLORS: Record<string, string> = {
  Beginner: "bg-gray-100 text-gray-600",
  Trusted: "bg-blue-50 text-blue-600",
  Verified: "bg-green-50 text-green-600",
  Elite: "bg-amber-50 text-amber-600",
};

/* ─── Utility ─────────────────────────────────────────────────────────────── */

function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, [threshold]);
  return scrolled;
}

function useIntersection(ref: React.RefObject<Element | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

/* ─── Scroll Reveal Components ───────────────────────────────────────────── */

/** Fade + slide-up. Default animation for most elements. */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`${visible ? "reveal-visible" : "reveal-hidden"} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/** Fade + subtle scale. Great for cards. */
function RevealScale({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`${visible ? "reveal-scale-visible" : "reveal-scale-hidden"} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}



function Modal({ open, onClose, children, wide = false }: { open: boolean; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative z-10 bg-white rounded-3xl shadow-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto ${wide ? "max-w-3xl" : "max-w-lg"}`}>
        {children}
      </div>
    </div>
  );
}

function SignInModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"form" | "otp" | "done">("form");

  const handleSend = () => {
    if (phone.length >= 10 || (tab === "signup" && name)) setStep("otp");
  };
  const handleVerify = () => {
    if (otp.length === 6) setStep("done");
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl grid place-items-center" style={{ background: "var(--gradient-primary)" }}>
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl">Sangvastu</span>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full grid place-items-center hover:bg-gray-100 transition"><X className="w-4 h-4" /></button>
        </div>

        {step === "done" ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-green-50 grid place-items-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-500" />
            </div>
            <h3 className="font-display text-2xl mb-2">Welcome to Sangvastu!</h3>
            <p className="text-muted-foreground text-sm mb-6">You're now part of Prayagraj's rental community.</p>
            <Button className="rounded-full px-8 text-white w-full" style={{ background: "var(--gradient-primary)" }} onClick={onClose}>
              Start Exploring
            </Button>
          </div>
        ) : (
          <>
            <div className="flex rounded-2xl bg-gray-100 p-1 mb-6">
              {(["signin", "signup"] as const).map(t => (
                <button key={t} onClick={() => { setTab(t); setStep("form"); }}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${tab === t ? "bg-white shadow text-foreground" : "text-muted-foreground"}`}>
                  {t === "signin" ? "Sign In" : "Create Account"}
                </button>
              ))}
            </div>

            {step === "form" ? (
              <div className="space-y-4">
                {tab === "signup" && (
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Full Name</label>
                    <input value={name} onChange={e => setName(e.target.value)}
                      className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary transition"
                      placeholder="Arjun Sharma" />
                  </div>
                )}
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Mobile Number</label>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1.5 border border-gray-200 rounded-2xl px-3 py-3 text-sm shrink-0">
                      <Phone className="w-3.5 h-3.5 text-muted-foreground" /><span>+91</span>
                    </div>
                    <input value={phone} onChange={e => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="flex-1 border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary transition"
                      placeholder="98765 43210" />
                  </div>
                </div>
                <Button onClick={handleSend} className="w-full rounded-full py-6 text-white" style={{ background: "var(--gradient-primary)" }}>
                  Send OTP
                </Button>
                <p className="text-xs text-center text-muted-foreground">By continuing you agree to our Terms & Privacy Policy</p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground text-center">OTP sent to +91 {phone}</p>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Enter 6-digit OTP</label>
                  <input value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary transition text-center tracking-[0.5em] text-xl font-semibold"
                    placeholder="••••••" maxLength={6} />
                  <p className="text-xs text-center text-muted-foreground mt-2">Demo: use any 6 digits</p>
                </div>
                <Button onClick={handleVerify} disabled={otp.length < 6}
                  className="w-full rounded-full py-6 text-white disabled:opacity-50" style={{ background: "var(--gradient-primary)" }}>
                  Verify & Continue
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}

function ListItemModal({ open, onClose, onSignIn }: { open: boolean; onClose: () => void; onSignIn: () => void }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ title: "", category: "Electronics", price: "", deposit: "", desc: "" });
  const steps = ["Item Details", "Pricing", "Review"];

  return (
    <Modal open={open} onClose={onClose} wide>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl">List an Item</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full grid place-items-center hover:bg-gray-100 transition"><X className="w-4 h-4" /></button>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-7 h-7 rounded-full grid place-items-center text-xs font-semibold transition-all ${i <= step ? "text-white" : "bg-gray-100 text-gray-400"}`}
                style={i <= step ? { background: "var(--gradient-primary)" } : {}}>
                {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs ${i === step ? "font-medium" : "text-muted-foreground"}`}>{s}</span>
              {i < steps.length - 1 && <div className={`flex-1 h-px ${i < step ? "bg-primary" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        {step === 0 && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Item Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary transition"
                placeholder="e.g. Sony A7III Camera with 50mm lens" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {["Fashion", "Electronics", "Utility", "Entertainment"].map(c => (
                  <button key={c} onClick={() => setForm({ ...form, category: c })}
                    className={`py-2.5 rounded-2xl text-sm font-medium border transition-all ${form.category === c ? "border-primary text-primary bg-primary/5" : "border-gray-200 text-muted-foreground hover:border-gray-300"}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Description</label>
              <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })}
                className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-primary transition resize-none"
                rows={3} placeholder="Describe condition, included accessories, usage instructions..." />
            </div>
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-primary/40 transition cursor-pointer">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm font-medium">Upload Photos</p>
              <p className="text-xs text-muted-foreground mt-1">Add up to 5 high-quality photos</p>
            </div>
            <Button onClick={() => setStep(1)} disabled={!form.title}
              className="w-full rounded-full py-6 text-white disabled:opacity-50" style={{ background: "var(--gradient-primary)" }}>
              Next: Set Pricing <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Daily Rental Price (₹)</label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                    className="w-full border border-gray-200 rounded-2xl pl-9 pr-4 py-3 text-sm outline-none focus:border-primary transition"
                    placeholder="499" type="number" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Security Deposit (₹)</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={form.deposit} onChange={e => setForm({ ...form, deposit: e.target.value })}
                    className="w-full border border-gray-200 rounded-2xl pl-9 pr-4 py-3 text-sm outline-none focus:border-primary transition"
                    placeholder="3000" type="number" />
                </div>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-4 space-y-2">
              <p className="text-xs font-semibold text-primary">How deposits work</p>
              <p className="text-xs text-muted-foreground">The deposit is locked in the renter's UPI account — it never leaves their bank until the item is safely returned. Sangvastu charges 15% platform fee on the rental price only.</p>
            </div>
            {form.price && (
              <div className="rounded-2xl bg-primary/5 p-4 text-sm space-y-1">
                <div className="flex justify-between"><span className="text-muted-foreground">Your earnings per day</span><span className="font-semibold text-green-600">₹{Math.floor(Number(form.price) * 0.85)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Platform fee (15%)</span><span>₹{Math.ceil(Number(form.price) * 0.15)}</span></div>
              </div>
            )}
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(0)} className="flex-1 rounded-full py-6">Back</Button>
              <Button onClick={() => setStep(2)} disabled={!form.price || !form.deposit}
                className="flex-1 rounded-full py-6 text-white disabled:opacity-50" style={{ background: "var(--gradient-primary)" }}>
                Review Listing
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-5 space-y-3">
              <div className="font-semibold">{form.title || "Your Item"}</div>
              <div className="flex gap-2 flex-wrap">
                <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary">{form.category}</span>
              </div>
              <div className="flex gap-6 text-sm">
                <div><span className="text-muted-foreground">Daily</span> <span className="font-semibold text-primary">₹{form.price}</span></div>
                <div><span className="text-muted-foreground">Deposit</span> <span className="font-semibold">₹{form.deposit}</span></div>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-4 flex items-center gap-3 border border-amber-200 bg-amber-50/50">
              <ShieldCheck className="w-5 h-5 text-amber-500 shrink-0" />
              <p className="text-xs text-amber-700">You'll need to complete ID verification before your listing goes live. This takes under 2 minutes via DigiLocker.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-full py-6">Back</Button>
              <Button onClick={() => { onClose(); onSignIn(); }}
                className="flex-1 rounded-full py-6 text-white" style={{ background: "var(--gradient-primary)" }}>
                Publish Listing 🎉
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

function BrowseModal({ open, onClose, onSignIn, initialQuery = "", initialCategory = "All" }: { open: boolean; onClose: () => void; onSignIn: () => void; initialQuery?: string; initialCategory?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [listings, setListings] = useState(ALL_LISTINGS);
  const [sortBy, setSortBy] = useState<"price" | "rating" | "reviews">("rating");

  useEffect(() => { setQuery(initialQuery); }, [initialQuery]);
  useEffect(() => { setActiveCategory(initialCategory); }, [initialCategory]);

  const filtered = listings
    .filter(l =>
      (activeCategory === "All" || l.category === activeCategory) &&
      (query === "" || l.title.toLowerCase().includes(query.toLowerCase()) || l.tags.some(t => t.includes(query.toLowerCase())))
    )
    .sort((a, b) => sortBy === "price" ? a.price - b.price : sortBy === "rating" ? b.rating - a.rating : b.reviews - a.reviews);

  const toggleLike = (id: number) => setListings(prev => prev.map(l => l.id === id ? { ...l, liked: !l.liked } : l));

  return (
    <Modal open={open} onClose={onClose} wide>
      <div className="sticky top-0 bg-white/90 backdrop-blur-xl border-b border-gray-100 p-5 z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-2xl px-4 py-2.5">
            <Search className="w-4 h-4 text-muted-foreground shrink-0" />
            <input value={query} onChange={e => setQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-sm"
              placeholder="Search cameras, sherwani, PS5..." autoFocus />
            {query && <button onClick={() => setQuery("")}><X className="w-4 h-4 text-muted-foreground" /></button>}
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-2xl grid place-items-center hover:bg-gray-100 transition shrink-0"><X className="w-4 h-4" /></button>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {CATEGORIES_DATA.map(({ key, icon: Icon }) => (
            <button key={key} onClick={() => setActiveCategory(key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${activeCategory === key ? "text-white" : "bg-gray-100 text-muted-foreground hover:bg-gray-200"}`}
              style={activeCategory === key ? { background: "var(--gradient-primary)" } : {}}>
              <Icon className="w-3.5 h-3.5" />{key}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
            <select value={sortBy} onChange={e => setSortBy(e.target.value as typeof sortBy)}
              className="text-xs text-muted-foreground bg-transparent outline-none cursor-pointer">
              <option value="rating">Top Rated</option>
              <option value="price">Lowest Price</option>
              <option value="reviews">Most Reviews</option>
            </select>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="text-xs text-muted-foreground mb-4">{filtered.length} items available near Prayagraj</div>
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <Search className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="font-medium text-muted-foreground">No items found</p>
            <p className="text-xs text-muted-foreground mt-1">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map(l => (
              <div key={l.id} className={`relative border rounded-2xl p-4 hover:shadow-md transition-all group ${!l.available ? "opacity-60" : "hover:-translate-y-0.5"}`}>
                {!l.available && <div className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">Unavailable</div>}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl grid place-items-center bg-primary/10 text-primary shrink-0">
                    <l.icon className="w-5 h-5" />
                  </div>
                  <button onClick={() => toggleLike(l.id)} className="ml-auto w-8 h-8 rounded-full grid place-items-center hover:bg-gray-100 transition">
                    <Heart className={`w-4 h-4 transition-all ${l.liked ? "fill-red-500 text-red-500" : "text-gray-300"}`} />
                  </button>
                </div>
                <div className="font-semibold text-sm leading-snug mb-1">{l.title}</div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <MapPin className="w-3 h-3" />{l.location}
                  <span className="text-gray-300">•</span>
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />{l.rating} ({l.reviews})
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-bold text-primary">₹{l.price}<span className="text-xs font-normal text-muted-foreground">/day</span></div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1"><Lock className="w-3 h-3" />₹{l.deposit.toLocaleString()} deposit</div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${TIER_COLORS[l.ownerTier]}`}>{l.ownerTier}</span>
                    <Button size="sm" disabled={!l.available} onClick={onSignIn}
                      className="rounded-full text-xs h-8 px-3 text-white disabled:opacity-40" style={{ background: "var(--gradient-primary)" }}>
                      {l.available ? "Reserve" : "Notify Me"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}

/* ─── Navigation ─────────────────────────────────────────────────────────── */

function Nav({ onSignIn, onBrowse, onListItem }: { onSignIn: () => void; onBrowse: () => void; onListItem: () => void }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const links: [string, string][] = [
    ["How it Works", "#how"],
    ["Categories", "#categories"],
    ["Trust", "#trust"],
    ["Vision", "#vision"],
    ["FAQ", "#faq"],
  ];
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-card rounded-2xl px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-xl grid place-items-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
              <Leaf className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-2xl">Sangvastu</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map(([l, h]) => (
              <a key={l} href={h} className="hover:text-foreground transition-colors">{l}</a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onSignIn}>Sign in</Button>
            <Button size="sm" className="rounded-full text-white" style={{ background: "var(--gradient-primary)" }} onClick={onListItem}>
              List an Item
            </Button>
          </div>
          <button className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition" onClick={() => setOpen(!open)} aria-label="menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {open && (
          <div className="md:hidden glass-card mt-2 rounded-2xl p-4 flex flex-col gap-2">
            {links.map(([l, h]) => (
              <a key={l} href={h} onClick={() => setOpen(false)} className="py-2 text-sm font-medium hover:text-primary transition-colors">{l}</a>
            ))}
            <div className="flex gap-2 mt-2">
              <Button variant="outline" className="flex-1 rounded-full" onClick={() => { setOpen(false); onSignIn(); }}>Sign in</Button>
              <Button className="flex-1 rounded-full text-white" style={{ background: "var(--gradient-primary)" }} onClick={() => { setOpen(false); onListItem(); }}>List Item</Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

/* ─── Hero ────────────────────────────────────────────────────────────────── */

const floatingItems = [
  { icon: Camera, label: "DSLR Camera", price: "₹699/day", pos: "top-[8%] left-[4%]" },
  { icon: Shirt, label: "Designer Sherwani", price: "₹1,500/day", pos: "top-[18%] right-[6%]" },
  { icon: Gamepad2, label: "PS5 Console", price: "₹399/day", pos: "top-[55%] left-[2%]" },
  { icon: Projector, label: "4K Projector", price: "₹799/day", pos: "top-[62%] right-[4%]" },
  { icon: Speaker, label: "Party Speaker", price: "₹599/day", pos: "top-[76%] left-[12%]" },
  { icon: Tent, label: "Camping Tent", price: "₹349/day", pos: "top-[80%] right-[24%]" },
];

function Hero({ onBrowse, onListItem, onSignIn }: { onBrowse: (q?: string, category?: string) => void; onListItem: () => void; onSignIn: () => void }) {
  const [searchVal, setSearchVal] = useState("");
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onBrowse(searchVal);
  };
  return (
    <section id="top" className="relative pt-36 sm:pt-44 pb-24 overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {floatingItems.map((it, i) => (
          <div key={i} className={`absolute ${it.pos} animate-float`} style={{ animationDelay: `${i * 0.6}s` }}>
            <div className="glass-card rounded-2xl px-3 py-2 flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl grid place-items-center bg-primary/10 text-primary">
                <it.icon className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <div className="font-semibold">{it.label}</div>
                <div className="text-muted-foreground">{it.price}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-xs sm:text-sm mb-6">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          <span>Now live in Prayagraj, Uttar Pradesh</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        </div>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95] mb-6">
          Don't Buy It. <br />
          <span className="gradient-text italic">Rent It.</span>
        </h1>
        <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Turn unused household items into income while helping your local community access what
          they need—safely, affordably, and sustainably.
        </p>

        <form onSubmit={handleSearch} className="glass-card rounded-full p-2 flex items-center gap-2 max-w-xl mx-auto mb-6" style={{ boxShadow: "var(--shadow-elegant)" }}>
          <div className="pl-4 text-muted-foreground"><Search className="w-5 h-5" /></div>
          <input
            className="flex-1 bg-transparent outline-none py-3 text-sm sm:text-base placeholder:text-muted-foreground min-w-0"
            placeholder="What do you need today?"
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
          />
          <Button type="submit" className="rounded-full h-11 px-5 text-white shrink-0" style={{ background: "var(--gradient-primary)" }}>
            Search
          </Button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="rounded-full h-12 px-7 text-white" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }} onClick={() => onBrowse()}>
            Start Renting <ArrowRight className="ml-1 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full h-12 px-7 bg-white/60 backdrop-blur" onClick={onListItem}>
            List an Item
          </Button>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-primary" /> ID verified users</span>
          <span className="flex items-center gap-1.5"><Lock className="w-4 h-4 text-primary" /> UPI security deposit</span>
          <span className="flex items-center gap-1.5"><Handshake className="w-4 h-4 text-primary" /> Digital handshake</span>
        </div>

        {/* Live listings ticker */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {ALL_LISTINGS.slice(0, 5).map(l => (
            <button key={l.id} onClick={() => onBrowse(l.title.split(" ")[0])}
              className="flex items-center gap-1.5 glass-card rounded-full px-3 py-1.5 text-xs hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
              <l.icon className="w-3 h-3 text-primary" />
              <span className="font-medium">{l.title.split(" ").slice(0, 3).join(" ")}</span>
              <span className="text-primary font-semibold">₹{l.price}/day</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Section Head ────────────────────────────────────────────────────────── */

function SectionHead({ eyebrow, title, sub, className = "" }: { eyebrow?: string; title: React.ReactNode; sub?: string; className?: string }) {
  return (
    <Reveal className={`max-w-3xl mx-auto text-center mb-14 ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium mb-4 uppercase tracking-wider">
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-4">{title}</h2>
      {sub && <p className="text-muted-foreground text-lg">{sub}</p>}
    </Reveal>
  );
}

/* ─── Problem ─────────────────────────────────────────────────────────────── */

function Problem() {
  const stats = [
    { v: "90%", l: "of lifetime household items sit unused" },
    { v: "₹47k", l: "average value of idle items per home" },
    { v: "3.2×", l: "more products manufactured than needed" },
  ];
  const idle = [
    { icon: Shirt, label: "Clothes worn once" },
    { icon: Camera, label: "Vacation cameras" },
    { icon: Speaker, label: "Birthday speakers" },
    { icon: Bike, label: "Two-week fitness gear" },
    { icon: Hammer, label: "One-repair tools" },
    { icon: Projector, label: "Occasional projectors" },
  ];
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          eyebrow="The Problem"
          title={<>We don't have a product shortage. <br /><span className="gradient-text italic">We have an access shortage.</span></>}
          sub="People own thousands of expensive products that remain unused nearly 90% of their lifetime — while others can't afford temporary access to those same products."
        />
        <div className="grid sm:grid-cols-3 gap-4 mb-14">
          {stats.map((s, i) => (
            <RevealScale key={i} delay={i * 80}>
              <div className="glass-card rounded-3xl p-8 text-center hover:-translate-y-1 transition-transform">
                <div className="font-display text-5xl gradient-text mb-2">{s.v}</div>
                <div className="text-sm text-muted-foreground">{s.l}</div>
              </div>
            </RevealScale>
          ))}
        </div>
        <Reveal>
          <div className="glass-card rounded-3xl p-8 sm:p-10">
            <div className="text-sm text-muted-foreground mb-6 text-center">What's sitting idle in your home right now?</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {idle.map((it) => (
                <div key={it.label} className="flex flex-col items-center text-center gap-2 p-3 rounded-2xl hover:bg-primary/5 transition-colors cursor-default">
                  <div className="w-12 h-12 rounded-2xl grid place-items-center bg-primary/10 text-primary">
                    <it.icon className="w-5 h-5" />
                  </div>
                  <div className="text-xs text-muted-foreground">{it.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Circular Economy ────────────────────────────────────────────────────── */

function Circular() {
  const steps = ["Buy Once", "Share", "Rent", "Reuse", "Earn", "Repeat"];
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden" style={{ background: "linear-gradient(180deg, oklch(0.97 0.02 150), oklch(0.94 0.05 145 / 0.4))" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead
          eyebrow="Circular Economy"
          title={<>From Discarded to <span className="gradient-text italic">Desired</span></>}
          sub="A circular economy keeps products valuable for as long as possible instead of turning them into waste."
        />
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="glass-card rounded-3xl p-6">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Traditional economy</div>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {["Buy", "Use", "Throw Away", "Replace"].map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-full bg-destructive/10 text-destructive/80">{s}</span>
                    {i < 3 && <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-3xl p-6" style={{ boxShadow: "var(--shadow-elegant)" }}>
              <div className="text-xs uppercase tracking-wider text-primary mb-3">The Rented model</div>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {steps.map((s, i) => (
                  <div key={s} className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-full text-white" style={{ background: "var(--gradient-primary)" }}>{s}</span>
                    {i < steps.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-primary" />}
                  </div>
                ))}
              </div>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Reduced manufacturing", "Less packaging waste", "Lower carbon footprint", "Less environmental pressure"].map(x => (
                <li key={x} className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" />{x}</li>
              ))}
            </ul>
          </div>

          {/* Interactive circular diagram */}
          <div className="relative aspect-square max-w-md mx-auto w-full">
            <div className="absolute inset-0 rounded-full animate-spin-slow" style={{ background: "conic-gradient(from 0deg, oklch(0.72 0.19 145 / 0.15), oklch(0.85 0.18 145 / 0.4), oklch(0.72 0.19 145 / 0.15))" }} />
            <div className="absolute inset-8 rounded-full bg-background glass-card grid place-items-center">
              <div className="text-center">
                <Recycle className="w-14 h-14 mx-auto text-primary mb-3" />
                <div className="font-display text-3xl">Circular</div>
                <div className="text-xs text-muted-foreground mt-1">{active || "by design"}</div>
              </div>
            </div>
            {steps.map((s, i) => {
              const angle = (i / steps.length) * 2 * Math.PI - Math.PI / 2;
              const r = 46;
              const x = 50 + r * Math.cos(angle);
              const y = 50 + r * Math.sin(angle);
              return (
                <div key={s} className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer" style={{ left: `${x}%`, top: `${y}%` }}
                  onMouseEnter={() => setActive(s)} onMouseLeave={() => setActive(null)}>
                  <div className={`glass-card rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all ${active === s ? "shadow-lg scale-110" : ""}`}
                    style={active === s ? { background: "var(--gradient-primary)", color: "white" } : {}}>
                    {s}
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

/* ─── Why ─────────────────────────────────────────────────────────────────── */

function Why() {
  const items = ["Verification", "Trust", "Financial Security", "Local Discovery", "Secure Payments"];
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium mb-4 uppercase tracking-wider">Why Sangvastu</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
            India already has a <span className="gradient-text italic">borrowing culture.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            Neighbors borrow tools. Friends share books. Cousins exchange wedding outfits.
            Sangvastu simply digitizes this behavior — and adds the safety net that makes it work at scale.
          </p>
          <div className="grid sm:grid-cols-2 gap-2">
            {items.map(i => (
              <div key={i} className="flex items-center gap-2 glass-card rounded-2xl px-4 py-3 hover:shadow-md transition-all hover:-translate-y-0.5">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm font-medium">{i}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scenario card */}
        <div className="glass-card rounded-3xl p-8 relative overflow-hidden" style={{ boxShadow: "var(--shadow-elegant)" }}>
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-30" style={{ background: "var(--gradient-glow)" }} />
          <div className="relative">
            <div className="text-xs uppercase tracking-wider text-primary mb-3">A real scenario</div>
            <p className="text-lg leading-relaxed">
              A young man needs a <b>Royal Ethnic sherwani</b> for his cousin's wedding tomorrow. Buying one costs <b>₹8,000</b> — he'll wear it for just 3 hours.
            </p>
            <p className="text-lg leading-relaxed mt-3 text-muted-foreground">
              His friend owns a ₹15,000 designer sherwani sitting unused. Normally he wouldn't lend it.
            </p>
            <div className="my-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl p-4 bg-primary/5">
                <div className="text-xs text-muted-foreground">Rental for 1 day</div>
                <div className="font-display text-2xl text-primary">₹1,500</div>
              </div>
              <div className="rounded-2xl p-4 bg-primary/5">
                <div className="text-xs text-muted-foreground">Refundable deposit</div>
                <div className="font-display text-2xl">Locked via UPI</div>
              </div>
            </div>
            <p className="font-display text-3xl">That's the power of <span className="gradient-text italic">Sangvastu.</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Categories ──────────────────────────────────────────────────────────── */

function Categories({ onBrowse }: { onBrowse: (q?: string, category?: string) => void }) {
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const cats = [
    { title: "Fashion", icon: Shirt, items: ["Sherwanis", "Suits", "Wedding Dresses", "Interview Clothing"], count: 24 },
    { title: "Electronics", icon: Camera, items: ["DSLR Cameras", "GoPros", "Projectors", "Speakers", "Gaming Consoles", "PS5"], count: 47 },
    { title: "Utility", icon: Hammer, items: ["Ladders", "Power Tools", "Air Coolers", "Camping Gear", "Sports Equipment"], count: 33 },
    { title: "Entertainment", icon: Speaker, items: ["Party Speakers", "Projectors", "Gaming Accessories"], count: 18 },
  ];
  return (
    <section id="categories" className="py-24 sm:py-32" style={{ background: "linear-gradient(180deg, oklch(0.99 0.005 150), oklch(0.96 0.02 150))" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow="Categories" title={<>Rent almost <span className="gradient-text italic">anything</span></>} sub="From wedding attire to power tools — discover what your neighbors are sharing." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cats.map((c, i) => (
            <RevealScale key={c.title} delay={i * 80}>
              <div
                className="group glass-card rounded-3xl p-6 hover:-translate-y-2 transition-all cursor-pointer h-full"
                onMouseEnter={() => setHoveredCat(c.title)}
                onMouseLeave={() => setHoveredCat(null)}
                onClick={() => onBrowse(undefined, c.title)}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl grid place-items-center text-white transition-transform group-hover:scale-110" style={{ background: "var(--gradient-primary)" }}>
                    <c.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">{c.count} items</span>
                </div>
                <div className="font-display text-2xl mb-3">{c.title}</div>
                <ul className="space-y-1.5 text-sm text-muted-foreground">
                  {c.items.map(i => <li key={i} className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-primary" />{i}</li>)}
                </ul>
                <div className={`mt-5 flex items-center gap-1 text-sm text-primary transition-all ${hoveredCat === c.title ? "opacity-100 translate-x-1" : "opacity-0"}`}>
                  Browse {c.title} <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </RevealScale>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Trust ───────────────────────────────────────────────────────────────── */

function Trust() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const cards = [
    { icon: Fingerprint, title: "Digital Verification", body: "Every user completes Government ID + DigiLocker verification. No anonymous accounts — every user is legally traceable.", chip: "KYC · DigiLocker", detail: "Aadhaar, PAN, and Voter ID accepted via DigiLocker's secure API. Verification takes under 2 minutes." },
    { icon: Lock, title: "UPI Security Lock", body: "Instead of paying the full product value, a refundable security amount is locked via UPI AutoPay. Money stays in the renter's account until safe return.", chip: "UPI AutoPay", detail: "The hold is authorised via e-NACH. No money moves unless there's a confirmed damage claim." },
    { icon: Handshake, title: "Digital Handshake", body: "At pickup and return, both users take live, GPS-stamped, watermarked photos. OTP confirms handover. Before/after images resolve disputes fairly.", chip: "GPS · OTP · Photos", detail: "Images are timestamped and hashed on our servers. They serve as legal evidence in dispute proceedings." },
    { icon: Award, title: "Tiered Trust Scores", body: "New users start as Beginner and unlock premium items as they build successful rentals. Damage or late returns lose trust and visibility.", chip: "Beginner → Elite", detail: "Score is based on rental history, return rate, response time and community reviews." },
  ];
  const tiers = [
    { name: "Beginner", pct: 25, desc: "Access items up to ₹2k value" },
    { name: "Trusted", pct: 50, desc: "Access items up to ₹10k value" },
    { name: "Verified", pct: 75, desc: "Access items up to ₹30k value" },
    { name: "Elite", pct: 100, desc: "Unlimited access + priority listing" },
  ];
  return (
    <section id="trust" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow="Trust Infrastructure" title={<>Built around <span className="gradient-text italic">trust.</span></>} sub="Four systems working together so both sides can transact with complete confidence." />

        <div className="grid md:grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <RevealScale key={c.title} delay={i * 70}>
              <div
                className={`glass-card rounded-3xl p-8 cursor-pointer transition-all h-full ${activeCard === i ? "shadow-[var(--shadow-elegant)] -translate-y-1" : "hover:shadow-md hover:-translate-y-0.5"}`}
                onClick={() => setActiveCard(activeCard === i ? null : i)}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl grid place-items-center text-white shrink-0" style={{ background: "var(--gradient-primary)" }}>
                    <c.icon className="w-5 h-5" />
                  </div>
                  <div className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{c.chip}</div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground ml-auto transition-transform ${activeCard === i ? "rotate-180" : ""}`} />
                </div>
                <div className="font-display text-3xl mb-2">{c.title}</div>
                <p className="text-muted-foreground">{c.body}</p>
                {activeCard === i && (
                  <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-primary/80 bg-primary/5 rounded-2xl p-3">
                    💡 {c.detail}
                  </div>
                )}
              </div>
            </RevealScale>
          ))}
        </div>

        {/* Trust Ladder */}
        <div className="glass-card rounded-3xl p-8 mt-8">
          <div className="text-sm text-muted-foreground mb-6 text-center">Trust ladder — unlock more as you build reputation</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {tiers.map((t, i) => (
              <div key={t.name} className="text-center group cursor-default">
                <div className="h-2 rounded-full bg-muted overflow-hidden mb-3">
                  <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${t.pct}%`, background: "var(--gradient-primary)" }} />
                </div>
                <div className="font-semibold text-sm mb-1">{t.name}</div>
                <div className="text-[11px] text-muted-foreground">Tier {i + 1}</div>
                <div className="text-[10px] text-primary mt-1 opacity-0 group-hover:opacity-100 transition-opacity">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Business ────────────────────────────────────────────────────────────── */

function Business() {
  const rev = [
    { icon: TrendingUp, t: "15% commission", d: "On every successful rental transaction" },
    { icon: Sparkles, t: "Premium listings", d: "Boosted visibility for power lenders" },
    { icon: Zap, t: "Featured ads", d: "Category-level sponsored placements" },
    { icon: Users, t: "Power-lender subs", d: "Advanced tools for high-volume owners" },
    { icon: ShieldCheck, t: "Insurance partners", d: "Future protection add-ons" },
  ];
  return (
    <section className="py-24 sm:py-32" style={{ background: "linear-gradient(180deg, oklch(0.96 0.02 150), oklch(0.99 0.005 150))" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow="Business Model" title={<>A lean marketplace, <span className="gradient-text italic">built to scale.</span></>} sub="Cloud-native. No warehouses. No inventory. Low operational cost — high unit economics." />
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <div className="text-xs uppercase tracking-wider text-primary mb-4">Revenue Sources</div>
            <div className="space-y-3">
              {rev.map((r, i) => (
                <Reveal key={r.t} delay={i * 60}>
                  <div className="glass-card rounded-2xl p-4 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-xl grid place-items-center bg-primary/10 text-primary shrink-0">
                    <r.icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold">{r.t}</div>
                    <div className="text-sm text-muted-foreground truncate">{r.d}</div>
                  </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-wider text-primary mb-1">Operations</div>
            <div className="glass-card rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-6 text-center">
                {[{ v: "0", l: "warehouses" }, { v: "0", l: "inventory owned" }, { v: "☁︎", l: "cloud-native backend" }, { v: "∞", l: "scale ceiling" }].map(x => (
                  <div key={x.l}>
                    <div className="font-display text-4xl gradient-text">{x.v}</div>
                    <div className="text-xs text-muted-foreground mt-1">{x.l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-3xl p-8">
              <div className="text-xs uppercase tracking-wider text-primary mb-3">Challenges & Solutions</div>
              <div className="space-y-4 text-sm">
                <div>
                  <div className="font-semibold">Logistics</div>
                  <div className="text-muted-foreground">Hyper-local neighborhoods, apartment societies, campuses, tech parks. Self pickup/drop initially — smart lockers & delivery partners next.</div>
                </div>
                <div>
                  <div className="font-semibold">Product quality</div>
                  <div className="text-muted-foreground">Ratings, reviews, verified users. Poor listings automatically get less visibility.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Animated Counter ────────────────────────────────────────────────────── */

function Counter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useIntersection(ref as React.RefObject<Element>);
  useEffect(() => {
    if (!visible) return;
    const dur = 1800;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.floor(end * (0.5 - Math.cos(Math.PI * p) / 2)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [visible, end]);
  return (
    <div ref={ref} className="glass-card rounded-3xl p-8 text-center hover:-translate-y-1 transition-transform">
      <div className="font-display text-5xl sm:text-6xl gradient-text">{n.toLocaleString()}{suffix}</div>
      <div className="text-sm text-muted-foreground mt-2">{label}</div>
    </div>
  );
}

function Sustain() {
  return (
    <section className="py-24 sm:py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 opacity-40 pointer-events-none" style={{ background: "radial-gradient(600px 300px at 80% 20%, oklch(0.85 0.18 145 / 0.4), transparent 60%)" }} />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow="Sustainability" title={<>Every rental is a <span className="gradient-text italic">small act</span> for the planet.</>} sub="Reuse instead of repurchase. Less manufacturing, less packaging, less carbon." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Counter end={12480} suffix=" kg" label="CO₂e saved (projected)" />
          <Counter end={3200} label="Items kept in circulation" />
          <Counter end={870} label="Kilos of packaging avoided" />
          <Counter end={95} suffix="%" label="Products reused vs. re-made" />
        </div>
      </div>
    </section>
  );
}

/* ─── Vision ──────────────────────────────────────────────────────────────── */

function Vision() {
  const rows = [
    { brand: "Uber", line: "People don't need to own cars." },
    { brand: "Airbnb", line: "People don't need vacation homes." },
    { brand: "Sangvastu", line: "People don't need to buy what they occasionally use.", highlight: true },
  ];
  return (
    <section id="vision" className="py-24 sm:py-32" style={{ background: "linear-gradient(180deg, oklch(0.99 0.005 150), oklch(0.94 0.05 145 / 0.4))" }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHead eyebrow="Vision" title={<>The future is <span className="gradient-text italic">access</span>, not ownership.</>} sub="Inflation, limited storage and consumerism are making ownership more expensive. Access is smarter." />
        <div className="glass-card rounded-3xl p-6 sm:p-10 divide-y divide-border">
          {rows.map((r) => (
            <div key={r.brand} className={`flex items-center justify-between gap-6 py-6 transition-all hover:px-2 ${r.highlight ? "font-semibold" : ""}`}>
              <div className={`font-display text-2xl sm:text-3xl w-32 sm:w-40 shrink-0 ${r.highlight ? "gradient-text" : ""}`}>{r.brand}</div>
              <div className={`text-base sm:text-lg text-right ${r.highlight ? "text-foreground" : "text-muted-foreground"}`}>{r.line}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-24">
          <div className="text-xs uppercase tracking-wider text-primary mb-4">Our Mission</div>
          <h3 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.95]">
            Own <span className="gradient-text italic">Less.</span> <br />
            Earn <span className="gradient-text italic">More.</span> <br />
            Experience <span className="gradient-text italic">Everything.</span>
          </h3>
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ────────────────────────────────────────────────────────── */

function How() {
  const steps = [
    { label: "Browse items nearby", icon: Search },
    { label: "Verify your identity", icon: Fingerprint },
    { label: "Reserve the item", icon: Eye },
    { label: "Security deposit gets locked", icon: Lock },
    { label: "Meet locally", icon: MapPin },
    { label: "Take Digital Handshake photos", icon: Camera },
    { label: "Enjoy the item", icon: Sparkles },
    { label: "Return it", icon: Package },
    { label: "Deposit released instantly", icon: CheckCircle2 },
  ];
  const [activeStep, setActiveStep] = useState<number | null>(null);
  return (
    <section id="how" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHead eyebrow="How it Works" title={<>Rent in <span className="gradient-text italic">nine simple steps.</span></>} />
        <div className="relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-border sm:-translate-x-px" />
          <div className="space-y-6">
            {steps.map((s, i) => (
              <div key={s.label}
                className={`relative grid grid-cols-1 sm:grid-cols-2 gap-4 items-center ${i % 2 ? "sm:[&>*:first-child]:col-start-2" : ""}`}
                onMouseEnter={() => setActiveStep(i)} onMouseLeave={() => setActiveStep(null)}>
                <div className={`glass-card rounded-2xl p-5 ml-10 sm:ml-0 cursor-default transition-all ${i % 2 ? "sm:mr-8" : "sm:ml-8"} ${activeStep === i ? "shadow-lg -translate-y-0.5" : ""}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <s.icon className="w-4 h-4 text-primary" />
                    <div className="text-xs text-primary font-semibold">Step {i + 1}</div>
                  </div>
                  <div className="font-medium">{s.label}</div>
                </div>
                <div className={`absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full grid place-items-center text-white text-xs font-semibold transition-all ${activeStep === i ? "scale-125" : ""}`}
                  style={{ background: "var(--gradient-primary)", boxShadow: "0 0 0 4px var(--background)" }}>
                  {i + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Location ────────────────────────────────────────────────────────────── */

function Location() {
  return (
    <section className="py-24 sm:py-32" style={{ background: "linear-gradient(180deg, oklch(0.96 0.02 150), oklch(0.99 0.005 150))" }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium mb-4 uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> Launch City
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl mb-4">
            Starting in <span className="gradient-text italic">Prayagraj.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            Sangvastu is launching as a hyper-local platform beginning in Prayagraj, Uttar Pradesh — with plans to expand city by city across India.
          </p>
          <div className="space-y-3">
            {["Civil Lines", "George Town", "Allahpur", "Naini", "Jhusi", "Phulpur"].map(area => (
              <div key={area} className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>{area}</span>
                <span className="text-muted-foreground ml-auto text-xs">Active zone</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
            <Globe2 className="w-4 h-4 text-primary" /> India-first. Community-first. Sustainability-first.
          </div>
        </div>
        <div className="glass-card rounded-3xl overflow-hidden aspect-[4/3] relative" style={{ boxShadow: "var(--shadow-elegant)" }}>
          <iframe
            title="Prayagraj map"
            className="w-full h-full border-0"
            src="https://www.openstreetmap.org/export/embed.html?bbox=81.75%2C25.36%2C81.97%2C25.51&layer=mapnik&marker=25.4358%2C81.8463"
            loading="lazy"
          />
          <div className="absolute bottom-3 left-3 glass-card rounded-full px-3 py-1.5 text-xs flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-primary" /> Prayagraj, Uttar Pradesh
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─────────────────────────────────────────────────────────────────── */

function FAQ() {
  const items: [string, string][] = [
    ["How does renting work?", "Browse listings near you, reserve the item, verify your ID, and the app locks a refundable security deposit via UPI. Meet locally, do a Digital Handshake, enjoy the item, return it, and the deposit is released instantly."],
    ["Is my money safe?", "Yes. The security deposit is temporarily locked in your own bank account via UPI AutoPay — it never leaves you until the item is returned or a valid claim is settled."],
    ["What if an item is damaged?", "The before/after Digital Handshake photos are used for review. Depending on the outcome, part or all of the deposit is transferred to the owner to cover damage."],
    ["How is identity verified?", "Every user completes government ID verification with DigiLocker integration. No anonymous accounts. Aadhaar, PAN, and Voter ID are accepted."],
    ["How does the security deposit work?", "It's a UPI AutoPay hold, not a charge. The money stays in your account and cannot be spent. It is released instantly on successful return."],
    ["Can businesses also rent products?", "Yes — small businesses, shops and rental studios can list inventory and unlock power-lender tools with advanced analytics."],
    ["What happens if someone doesn't return an item?", "Late fees kick in automatically and the system can escalate to claim the deposit. Legal recourse is available because every user is KYC-verified."],
    ["How are disputes resolved?", "Our review team compares Digital Handshake evidence, ratings and rental history to make a fair decision — typically within 48 hours."],
    ["Can I earn money by listing my unused items?", "Absolutely. Most lenders start earning within the first week. Payouts are instant to your UPI or bank account after each rental."],
  ];
  return (
    <section id="faq" className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHead eyebrow="FAQ" title={<>Questions, <span className="gradient-text italic">answered.</span></>} />
        <Accordion type="single" collapsible className="w-full space-y-3">
          {items.map(([q, a], i) => (
            <AccordionItem key={i} value={`i${i}`} className="glass-card rounded-2xl px-5 border-0">
              <AccordionTrigger className="text-left hover:no-underline py-5">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ─── CTA ─────────────────────────────────────────────────────────────────── */

function CTA({ onBrowse, onListItem }: { onBrowse: () => void; onListItem: () => void }) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] p-10 sm:p-16 text-center text-white" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-elegant)" }}>
            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-30" style={{ background: "radial-gradient(circle, white, transparent 60%)" }} />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-20" style={{ background: "radial-gradient(circle, white, transparent 60%)" }} />
            <h3 className="font-display text-4xl sm:text-6xl leading-tight mb-4 relative">Join the rental revolution.</h3>
            <p className="max-w-xl mx-auto opacity-90 mb-8 relative">Be among the first in Prayagraj to earn from what you own and access what you need.</p>
            <div className="relative flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" variant="secondary" className="rounded-full h-12 px-7" onClick={onBrowse}>
                Start Renting <ArrowRight className="ml-1 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full h-12 px-7 bg-transparent border-white/60 text-white hover:bg-white/10 hover:text-white" onClick={onListItem}>
                List an Item
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */

function Footer({ onSignIn }: { onSignIn: () => void }) {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl grid place-items-center" style={{ background: "var(--gradient-primary)" }}>
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-2xl">Sangvastu</span>
          </div>
          <div className="font-display text-2xl mb-2">Don't Buy It. <span className="gradient-text italic">Rent It.</span></div>
          <div className="text-sm text-muted-foreground">Prayagraj, Uttar Pradesh, India</div>
          <div className="flex items-center gap-3 mt-4">
            {[Instagram, Linkedin, Facebook, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full grid place-items-center glass-card hover:bg-primary/10 hover:text-primary transition-all hover:-translate-y-0.5">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold mb-3">Explore</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[["Home", "#top"], ["Browse", "#categories"], ["Categories", "#categories"], ["How It Works", "#how"]].map(([x, h]) => (
              <li key={x}><a href={h} className="hover:text-foreground transition-colors">{x}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold mb-3">Company</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {["Trust & Safety", "FAQ", "Contact", "Privacy"].map(x => (
              <li key={x}><a href={x === "FAQ" ? "#faq" : "#"} className="hover:text-foreground transition-colors">{x}</a></li>
            ))}
            <li><button onClick={onSignIn} className="hover:text-foreground transition-colors text-left">Sign In</button></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Sangvastu. Built for a circular India. 🌿
      </div>
    </footer>
  );
}

/* ─── Root Component ──────────────────────────────────────────────────────── */

function RentedLanding() {
  const [signInOpen, setSignInOpen] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [browseQuery, setBrowseQuery] = useState("");
  const [browseCategory, setBrowseCategory] = useState("All");

  const openBrowse = useCallback((q?: string, category?: string) => {
    setBrowseQuery(q || "");
    setBrowseCategory(category || "All");
    setBrowseOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav onSignIn={() => setSignInOpen(true)} onBrowse={() => openBrowse()} onListItem={() => setListOpen(true)} />
      <main>
        <Hero onBrowse={openBrowse} onListItem={() => setListOpen(true)} onSignIn={() => setSignInOpen(true)} />
        <Problem />
        <Circular />
        <Why />
        <Categories onBrowse={(q, cat) => openBrowse(q, cat)} />
        <Trust />
        <Business />
        <Sustain />
        <Vision />
        <How />
        <Location />
        <FAQ />
        <CTA onBrowse={() => openBrowse()} onListItem={() => setListOpen(true)} />
      </main>
      <Footer onSignIn={() => setSignInOpen(true)} />

      {/* Modals */}
      <SignInModal open={signInOpen} onClose={() => setSignInOpen(false)} />
      <ListItemModal open={listOpen} onClose={() => setListOpen(false)} onSignIn={() => { setListOpen(false); setSignInOpen(true); }} />
      <BrowseModal open={browseOpen} onClose={() => setBrowseOpen(false)} onSignIn={() => { setBrowseOpen(false); setSignInOpen(true); }} initialQuery={browseQuery} initialCategory={browseCategory} />
    </div>
  );
}