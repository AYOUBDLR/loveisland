import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Download,
  Sparkles,
  Check,
  ShieldCheck,
  Clock,
  Lock,
  Star,
  Tv,
  Users,
  AlertCircle,
  Film,
  HardDrive,
  ExternalLink,
  Loader2
} from "lucide-react";

// Use direct absolute paths / URLs for assets
const beachHeart = "https://licc.org.uk/app/uploads/2022/08/Love-Island-web-700x540.jpg";
const villaNight = "https://i.postimg.cc/15bPYGn7/Capture-d-ecran-2026-06-09-020904.png";

const REDIRECT_URL = "https://saveapp.store/cl/i/34lgmv";

export default function App() {
  // --- STATE ---
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 2,
    minutes: 44,
    seconds: 35
  });
  
  const [activeUsers, setActiveUsers] = useState<number>(12782);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadStep, setDownloadStep] = useState<number>(0);
  const [shakeButton, setShakeButton] = useState<boolean>(false);

  // --- COUNTDOWN TIMER EFFECT ---
  useEffect(() => {
    // We aim to have a stable countdown. We use localStorage so it acts like a real session.
    const storageKey = "love_island_timer_expiry";
    let expiryTimeStr = localStorage.getItem(storageKey);
    let expiryTime: number;

    const generateNewExpiry = () => {
      // 2 hours, 44 minutes, 35 seconds from now = 9875 seconds
      const future = Date.now() + 9875 * 1000;
      localStorage.setItem(storageKey, future.toString());
      return future;
    };

    if (expiryTimeStr) {
      expiryTime = parseInt(expiryTimeStr, 10);
      // If it already expired, let's reset to create a fresh realistic counter 
      if (expiryTime <= Date.now()) {
        expiryTime = generateNewExpiry();
      }
    } else {
      expiryTime = generateNewExpiry();
    }

    const interval = setInterval(() => {
      const now = Date.now();
      const difference = expiryTime - now;

      if (difference <= 0) {
        // Reset timer if expired
        expiryTime = generateNewExpiry();
      } else {
        const totalSeconds = Math.floor(difference / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        setTimeLeft({ hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // --- LIVESTREAM FLUCUATION EFFECT ---
  useEffect(() => {
    const interval = setInterval(() => {
      // Slightly fluctuate user count (+2 to -2) to make it look exceptionally alive
      setActiveUsers((prev) => {
        const change = Math.floor(Math.random() * 5) - 2;
        const next = prev + change;
        return next < 12400 ? 12782 : next; // safeguard bounds
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // --- BUTTON SHAKE ANNOUNCEMENT EFFECT ---
  useEffect(() => {
    const interval = setInterval(() => {
      setShakeButton(true);
      const timer = setTimeout(() => setShakeButton(false), 800);
      return () => clearTimeout(timer);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  // --- REDIRECT FLOW HANDLER ---
  const handleDownloadClick = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsDownloading(true);
    setDownloadStep(1);

    // Dynamic stepping simulation for ultra-quality realistic feels
    setTimeout(() => {
      setDownloadStep(2);
    }, 600);

    setTimeout(() => {
      setDownloadStep(3);
    }, 1200);

    setTimeout(() => {
      // Final execution of redirect
      window.location.href = REDIRECT_URL;
    }, 1800);
  };

  return (
    <div id="lander-root" className="min-h-screen bg-[#070b13] flex flex-col items-center justify-start text-white selection:bg-pink-500/30 selection:text-pink-200 px-4 py-6 sm:py-10">
      
      {/* Outer Card Container styled exactly like screenshots */}
      <div id="main-portal-card" className="w-full max-w-lg bg-[#0c1221] rounded-3xl border border-white/5 shadow-[0_0_50px_rgba(236,72,153,0.15)] overflow-hidden flex flex-col items-center relative pb-8">
        
        {/* Top Header Warning Bar */}
        <div id="header-topbar" className="w-full bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 text-white py-3.5 px-4 text-center font-semibold text-xs tracking-wider flex items-center justify-center gap-1.5 uppercase font-sans shadow-md">
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse fill-amber-200" id="sparkle-icon" />
          <span>EXCLUSIVE S8 REUNION DOWNLOAD PORTAL</span>
        </div>

        {/* Profile / Avatar Center Block */}
        <div id="avatar-section" className="flex flex-col items-center mt-8 relative">
          
          {/* Circular Gold Heart Avatar (1:1 Aspect Ratio) */}
          <div id="avatar-ring-outer" className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-pink-500 to-amber-400 shadow-[0_0_25px_rgba(236,72,153,0.4)] relative">
            <div id="avatar-ring-inner" className="w-full h-full rounded-full overflow-hidden bg-slate-950 border-[3px] border-[#0c1221]">
              <img
                src={beachHeart}
                alt="Love Island S8 Reunion"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover select-none scale-105 transition-transform duration-700 hover:scale-115"
                id="beach-heart-img"
              />
            </div>

            {/* Glowing Verified Badge */}
            <div 
              id="verified-badge" 
              className="absolute bottom-1 right-1 sm:bottom-1.5 sm:right-1.5 bg-pink-500 rounded-full p-1.5 border-2 border-[#0c1221] shadow-lg flex items-center justify-center text-white"
            >
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
          </div>

          {/* Elegant Display Title */}
          <h1 
            id="island-title" 
            className="text-3xl sm:text-4xl font-serif font-black uppercase text-center mt-5 mb-2 tracking-tight bg-gradient-to-b from-white via-slate-100 to-slate-300 bg-clip-text text-transparent drop-shadow-sm px-2"
          >
            LOVE ISLAND S8 EPISODE REUNION
          </h1>

          {/* Status Badge */}
          <div 
            id="status-capsule" 
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#00e699] bg-[#00e699]/10 border border-[#00e699]/25 shadow-[0_2px_10px_rgba(0,230,153,0.05)] animate-fade-in"
          >
            <span className="w-2 h-2 rounded-full bg-[#00e699] animate-ping" />
            <span>Fast Offline Mirror • Available Now</span>
          </div>
        </div>

        {/* Expiry / Countdown Box */}
        <div id="timer-box-outer" className="w-[90%] bg-[#080c16]/80 rounded-2xl border border-white/5 p-4 mt-6 flex flex-col items-center text-center">
          <div id="timer-label" className="flex items-center gap-1.5 text-rose-500 font-mono font-bold tracking-wider text-[11px] sm:text-xs uppercase mb-2">
            <Clock className="w-3.5 h-3.5 animate-spin-slow" />
            <span>DIRECT MIRROR LINK SLOT EXPIRES IN:</span>
          </div>

          <div id="timer-numbers" className="flex items-center gap-2 font-mono text-xl sm:text-2xl font-bold">
            <div id="hour-block" className="flex items-center justify-center bg-[#131b2e] border border-white/5 text-pink-500 px-3 py-1.5 rounded-lg w-12 sm:w-14">
              {timeLeft.hours.toString().padStart(2, "0")}
            </div>
            <span className="text-pink-500/60 animate-pulse">:</span>
            <div id="minute-block" className="flex items-center justify-center bg-[#131b2e] border border-white/5 text-pink-500 px-3 py-1.5 rounded-lg w-12 sm:w-14">
              {timeLeft.minutes.toString().padStart(2, "0")}
            </div>
            <span className="text-pink-500/60 animate-pulse">:</span>
            <div id="second-block" className="flex items-center justify-center bg-[#131b2e] border border-white/5 text-pink-500 px-3 py-1.5 rounded-lg w-12 sm:w-14">
              {timeLeft.seconds.toString().padStart(2, "0")}
            </div>
          </div>
        </div>

        {/* Featured Video Box with interactive lock/play */}
        <div id="media-preview-container" className="w-[90%] mt-6 relative rounded-2xl overflow-hidden border border-white/10 group shadow-lg">
          <div id="media-aspect-ratio" className="aspect-video w-full relative">
            <img
              src={villaNight}
              alt="Love Island S8 Reunion"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              id="villa-night-img"
            />
            {/* Dark tint overlay */}
            <div className="absolute inset-0 bg-slate-950/45 group-hover:bg-slate-950/30 transition-colors" />

            {/* Glowing lock / download emblem */}
            <div id="ambient-play-circ" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/20 hover:scale-110 active:scale-95 transition-all cursor-pointer" onClick={() => handleDownloadClick()}>
              <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-pink-500 hover:text-rose-600 transition-colors">
                <Lock className="w-5 h-5 fill-pink-500/20" />
              </div>
            </div>

            {/* Center Pill Button - 'CLICK TO DOWNLOAD REUNION' */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-4/5 text-center">
              <button 
                id="overlay-banner-button"
                onClick={() => handleDownloadClick()}
                className="bg-white text-pink-600 hover:text-rose-700 font-sans font-black text-[11px] sm:text-xs py-2.5 px-4 rounded-full tracking-widest shadow-xl flex items-center justify-center gap-1.5 w-full uppercase transition-all transform hover:scale-102 active:scale-98 select-none border border-pink-100"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CLICK TO DOWNLOAD REUNION EPISODE</span>
              </button>
            </div>

            {/* HD Tag */}
            <span id="quality-tag-pill" className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-[10px] font-bold tracking-widest font-mono text-white py-1.5 px-3 rounded border border-white/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>FULL HD 1080P</span>
            </span>
          </div>
        </div>

        {/* Download Headings and Primary Button area */}
        <div id="action-heading-group" className="w-[90%] text-center mt-6">
          <h2 id="download-title" className="font-serif font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
            Download Love Island S8 Reunion Episode in Full HD
          </h2>
          <p id="download-description" className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed font-sans px-1">
            Get instant download access to the complete Season 8 Reunion special, uncut moments, and Aftersun clips. <span className="text-pink-400 font-bold uppercase">100% Free</span>. Takes less than 60 seconds.
          </p>

          {/* Core Master Gradient Button - 'DOWNLOAD REUNION EPISODE' */}
          <div id="cta-button-container" className="mt-5">
            <button
              id="main-download-button"
              onClick={() => handleDownloadClick()}
              className={`w-full bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white font-sans font-black text-sm sm:text-base py-4 px-6 rounded-2xl shadow-xl shadow-pink-500/20 active:scale-98 transition-all flex items-center justify-center gap-2.5 uppercase tracking-wide cursor-pointer ${
                shakeButton ? "animate-bounce" : ""
              }`}
            >
              <Download className="w-5 h-5 stroke-[2.5] animate-bounce" />
              <span>DOWNLOAD REUNION EPISODE</span>
            </button>
          </div>

          {/* Subtitle timer action note */}
          <div id="cta-footer-note" className="mt-3 flex items-center justify-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-wider text-pink-500/90 font-mono uppercase animate-pulse">
            <Clock className="w-3.5 h-3.5" />
            <span>START HIGH-SPEED MIRRORS DOWNLOAD IMMEDIATELY</span>
          </div>
        </div>

        {/* EASY 3-STEP DIRECT ACCESS instructions in a dark card */}
        <div id="steps-card-container" className="w-[90%] mt-8 flex flex-col">
          <span id="steps-card-eyebrow" className="text-pink-500 font-mono font-black tracking-widest text-[10px] text-center mb-3.5 uppercase">
            EASY 3-STEP DIRECT ACCESS
          </span>

          <div id="steps-inner-card" className="bg-[#080c16]/90 rounded-2xl border border-white/5 p-5 space-y-4">
            
            {/* Step 1 */}
            <div id="step-row-1" className="flex items-start gap-4">
              <div id="step-num-1" className="w-6 h-6 rounded-full bg-pink-500/10 border border-pink-500/30 font-mono text-xs font-bold text-pink-400 flex items-center justify-center shrink-0 mt-0.5">
                1
              </div>
              <div id="step-desc-1" className="flex flex-col text-left">
                <span className="text-xs sm:text-xs font-black text-white uppercase tracking-wider">
                  CLICK DOWNLOAD REUNION BUTTON
                </span>
                <span className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Press the pink CTA button above to load active cloud mirrors.
                </span>
              </div>
            </div>

            {/* Divider */}
            <hr className="border-white/5" />

            {/* Step 2 */}
            <div id="step-row-2" className="flex items-start gap-4">
              <div id="step-num-2" className="w-6 h-6 rounded-full bg-pink-500/10 border border-pink-500/30 font-mono text-xs font-bold text-pink-400 flex items-center justify-center shrink-0 mt-0.5">
                2
              </div>
              <div id="step-desc-2" className="flex flex-col text-left">
                <span className="text-xs sm:text-xs font-black text-white uppercase tracking-wider">
                  HIGH SPEED NETWORK ALLOCATION
                </span>
                <span className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Automatically connects to the multi-gigabit routing servers closest to your location.
                </span>
              </div>
            </div>

            {/* Divider */}
            <hr className="border-white/5" />

            {/* Step 3 */}
            <div id="step-row-3" className="flex items-start gap-4">
              <div id="step-num-3" className="w-6 h-6 rounded-full bg-pink-500/10 border border-pink-500/30 font-mono text-xs font-bold text-pink-400 flex items-center justify-center shrink-0 mt-0.5">
                3
              </div>
              <div id="step-desc-3" className="flex flex-col text-left">
                <span className="text-xs sm:text-xs font-black text-white uppercase tracking-wider">
                  DOWNLOAD BEAUTIFUL FULL HD
                </span>
                <span className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Your browser will instantly retrieve the high-quality zip packages or individual files.
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Multi-column stats */}
        <div id="stats-container" className="w-[90%] grid grid-cols-2 gap-3 mt-4">
          
          {/* Active streams card */}
          <div id="stat-active-streams" className="bg-[#080c16]/50 rounded-2xl border border-white/5 p-4 flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-1 text-slate-400 mb-1">
              <Users className="w-4 h-4 text-pink-500" />
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">STREAMS</span>
            </div>
            <span id="stat-active-count" className="text-lg sm:text-xl font-mono font-black text-white flex items-center gap-1.5 justify-center">
              {activeUsers.toLocaleString()}
              <span className="w-2 h-2 rounded-full bg-[#00e699] animate-pulse inline-block shrink-0 mt-0.5" />
            </span>
            <span className="text-[9px] text-slate-500 font-semibold tracking-wider uppercase mt-1">
              ACTIVE MIRRORS TODAY
            </span>
          </div>

          {/* Rating card */}
          <div id="stat-ratings" className="bg-[#080c16]/50 rounded-2xl border border-white/5 p-4 flex flex-col items-center justify-center text-center">
            <div className="flex items-center gap-1 text-slate-400 mb-1">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">RATING</span>
            </div>
            <span id="stat-rating-val" className="text-lg sm:text-xl font-mono font-black text-white">
              4.9/5
            </span>
            <span className="text-[9px] text-slate-500 font-semibold tracking-wider uppercase mt-1">
              USER SATISFACTION
            </span>
          </div>

        </div>

        {/* Footer Trust badging bar */}
        <div id="portal-trust-bar" className="w-[90%] flex items-center justify-between gap-2 mt-6 pt-4 border-t border-white/5 text-[9px] sm:text-[10px] text-slate-400 select-none">
          <div className="flex items-center gap-1" id="badge-ssl">
            <ShieldCheck className="w-4 h-4 text-[#00e699]" />
            <span className="font-bold tracking-wider uppercase">SSL SECURE</span>
          </div>
          <span className="text-slate-700 font-mono">•</span>
          <div className="flex items-center gap-1" id="badge-verified">
            <Check className="w-4 h-4 text-pink-500 rounded-full border border-pink-500/20 p-0.5" />
            <span className="font-bold tracking-wider uppercase">MIRROR VERIFIED</span>
          </div>
          <span className="text-slate-705 font-mono">•</span>
          <div className="flex items-center gap-1" id="badge-virus">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span className="font-bold tracking-wider uppercase">NO VIRUS</span>
          </div>
        </div>

      </div>

      {/* Dynamic Animated Download/Redirection Loading Overlay (AnimatePresence of motion) */}
      <AnimatePresence>
        {isDownloading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="download-loader-overlay"
            className="fixed inset-0 z-50 bg-[#070b13]/95 backdrop-blur-md flex flex-col items-center justify-center px-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              id="loader-card"
              className="w-full max-w-sm bg-[#0c1221] p-6 rounded-2xl border border-pink-500/20 text-center shadow-2xl relative overflow-hidden"
            >
              {/* Pulsing light background bubble */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-pink-500/10 blur-3xl -z-10" />

              {/* Status Loader wheel */}
              <div className="flex justify-center mb-6">
                <Loader2 className="w-12 h-12 text-pink-500 animate-spin" />
              </div>

              {/* Step Title tracking */}
              <h3 className="text-lg font-bold font-serif text-white mb-2 uppercase tracking-wide">
                {downloadStep === 1 && "Connecting..."}
                {downloadStep === 2 && "Syncing Files..."}
                {downloadStep === 3 && "Secure Link Ready!"}
              </h3>

              {/* Description information progress box */}
              <div id="loading-progress-info" className="p-4 rounded-xl bg-slate-950/40 text-left border border-white/5 mb-4">
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <span className="shrink-0 flex items-center justify-center w-4 h-4 rounded-full bg-pink-500 text-white font-mono text-[9px] font-bold">1</span>
                    <span className={downloadStep >= 1 ? "text-pink-400 font-semibold" : "text-slate-500"}>
                      Establishing secure TLS mirror allocation...
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="shrink-0 flex items-center justify-center w-4 h-4 rounded-full bg-pink-500 text-white font-mono text-[9px] font-bold">2</span>
                    <span className={downloadStep >= 2 ? "text-pink-400 font-semibold" : "text-slate-500"}>
                      Caching media packages and specials...
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="shrink-0 flex items-center justify-center w-4 h-4 rounded-full bg-pink-500 text-white font-mono text-[9px] font-bold">3</span>
                    <span className={downloadStep >= 3 ? "text-pink-400 font-semibold" : "text-slate-500"}>
                      Generating secure routing tunnel...
                    </span>
                  </li>
                </ul>
              </div>

              {/* Interactive Loading micro-bar */}
              <div className="w-full bg-slate-950/60 rounded-full h-2 mb-4 overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ 
                    width: downloadStep === 1 ? "30%" : downloadStep === 2 ? "70%" : "100%" 
                  }}
                  className="h-full bg-gradient-to-r from-pink-500 to-orange-500"
                />
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-pink-400 inline" />
                <span>Redirecting to download mirror node securely...</span>
              </div>

              {/* Direct Link bypass fallback safety */}
              <div className="mt-5 border-t border-white/5 pt-3">
                <a
                  href={REDIRECT_URL}
                  className="inline-flex items-center gap-1.5 text-[11px] text-pink-400 hover:text-pink-300 underline font-semibold cursor-pointer"
                  id="direct-redirection-link"
                >
                  <span>Click here if you are not automatically redirected</span>
                  <ExternalLink className="w-3 h-3 text-pink-400" />
                </a>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tiny clean copyright footer page credit for neat visual style */}
      <footer id="page-footer" className="mt-8 text-[11px] text-slate-500 tracking-wider flex flex-col items-center gap-1 select-none">
        <span>© 2026 LOVE ISLAND PORTAL HUB • ALL RIGHTS RESERVED</span>
        <span className="text-[10px] text-slate-600 font-mono">ENCRYPTED CONNECT: SSL-256 BIT / AES SECURE MIRROR</span>
      </footer>

    </div>
  );
}
