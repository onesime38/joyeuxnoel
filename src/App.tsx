import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Gift,
  Heart,
  Sparkles,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const gifts = [
  {
    id: "happiness",
    icon: Gift,
    title: "Gift of Happiness",
    label: "A LITTLE MORE JOY",
    message:
      "May your days be filled with the kind of laughter that makes your cheeks hurt and the little moments that make your heart feel full.",
  },
  {
    id: "love",
    icon: Heart,
    title: "Gift of Love",
    label: "A LITTLE MORE LOVE",
    message:
      "Here's to the people who make life softer, brighter, and more beautiful just by being in it. I'm so glad you're one of mine.",
  },
  {
    id: "success",
    icon: Sparkles,
    title: "Gift of Success",
    label: "A LITTLE MORE MAGIC",
    message:
      "May the new year bring you closer to every dream you've been quietly working toward. You have everything it takes to make them real.",
  },
] as const;

type AudioState = {
  context: AudioContext;
  oscillators: OscillatorNode[];
  interval: number;
};

const reducedTransition = { duration: 0.01 };

function playChime(context: AudioContext | null) {
  if (!context || context.state !== "running") return;

  [659.25, 830.61, 987.77].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + index * 0.085;
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.045, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.15);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 1.2);
  });
}

function makeSnowflakes(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: index,
    left: `${(index * 47.73 + 4) % 100}%`,
    delay: `${-((index * 1.83) % 18)}s`,
    duration: `${12 + ((index * 7) % 16)}s`,
    size: `${2 + ((index * 13) % 5)}px`,
    opacity: 0.2 + ((index * 19) % 6) * 0.1,
  }));
}

const snowflakes = makeSnowflakes(54);

function ChristmasTree() {
  const lights = [
    [352, 238, 0],
    [322, 299, 1],
    [382, 312, 2],
    [281, 362, 3],
    [343, 381, 4],
    [414, 372, 5],
    [255, 438, 1],
    [315, 454, 2],
    [383, 448, 3],
    [448, 430, 4],
    [233, 520, 5],
    [292, 531, 2],
    [356, 547, 0],
    [418, 532, 3],
    [476, 509, 1],
    [272, 602, 4],
    [341, 616, 5],
    [409, 602, 2],
  ] as const;

  return (
    <svg
      className="tree-art"
      viewBox="0 0 700 760"
      role="img"
      aria-label="A glowing Christmas tree beneath a winter night sky"
    >
      <defs>
        <radialGradient id="treeHalo">
          <stop stopColor="#dfbb76" stopOpacity=".25" />
          <stop offset="1" stopColor="#dfbb76" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evergreen" x1=".1" y1=".1" x2=".9" y2="1">
          <stop stopColor="#2c6651" />
          <stop offset=".54" stopColor="#174532" />
          <stop offset="1" stopColor="#102c27" />
        </linearGradient>
        <linearGradient id="branchLight" x1=".2" y1="0" x2=".9" y2="1">
          <stop stopColor="#457a61" />
          <stop offset="1" stopColor="#1d4b39" />
        </linearGradient>
        <filter id="lightGlow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="350" cy="364" rx="310" ry="355" fill="url(#treeHalo)" />
      <g className="far-forest" opacity=".55">
        <path d="m22 660 73-146 76 146zm70 0 76-195 85 195zm420 0 88-193 87 193zm70 0 80-151 80 151z" fill="#102a29" />
      </g>
      <g className="tree-glow" filter="url(#lightGlow)">
        <path
          d="m350 91 15 35 38-8-20 32 34 17-41 5 14 40-34-21-25 34-3-43-42 6 28-30-32-27 42 4z"
          fill="#edd7a0"
          stroke="#ffedc5"
          strokeWidth="2"
        />
      </g>
      <path
        d="m350 146-83 134h48l-108 137h74L160 565h78l-130 117h484L462 565h78L419 417h74L385 280h48z"
        fill="url(#evergreen)"
        stroke="#478065"
        strokeOpacity=".44"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="m350 160-66 119h43l-95 130h66L195 560h72L151 663h393l-115-103h72L402 409h66l-96-130h43z"
        fill="url(#branchLight)"
        opacity=".65"
      />
      <path d="M338 573h24v115h-24z" fill="#795138" />
      <g className="tree-garland" fill="none" stroke="#efd08c" strokeWidth="2.5" opacity=".82">
        <path d="M310 271q41 38 82 0" />
        <path d="M270 361q80 54 161-1" />
        <path d="M231 457q119 69 238 0" />
        <path d="M192 553q159 84 315-1" />
        <path d="M158 643q190 81 384 0" />
      </g>
      {lights.map(([cx, cy, variant], index) => (
        <g key={index} className={`tree-light light-${variant}`}>
          <circle cx={cx} cy={cy} r="12" fill="#f0c976" opacity=".2" filter="url(#lightGlow)" />
          <circle cx={cx} cy={cy} r="4" fill={variant === 2 ? "#f5e3bb" : "#f0cf87"} />
        </g>
      ))}
      <g className="ornament">
        <circle cx="351" cy="353" r="11" fill="#9e4540" />
        <circle cx="347" cy="349" r="3" fill="#f3d9ba" opacity=".8" />
        <path d="M348 340v-5h6v5" fill="none" stroke="#e6c78d" strokeWidth="2" />
      </g>
      <g className="ornament">
        <circle cx="301" cy="512" r="12" fill="#a44e42" />
        <circle cx="297" cy="508" r="3" fill="#f3d9ba" opacity=".8" />
        <path d="M298 500v-5h6v5" fill="none" stroke="#e6c78d" strokeWidth="2" />
      </g>
      <g className="ornament">
        <circle cx="417" cy="584" r="11" fill="#a44e42" />
        <circle cx="413" cy="580" r="3" fill="#f3d9ba" opacity=".8" />
        <path d="M414 572v-5h6v5" fill="none" stroke="#e6c78d" strokeWidth="2" />
      </g>
      <path d="M0 682q112-28 230 0t235 2q111-18 235 4v72H0z" fill="#e6e8dc" opacity=".82" />
      <path d="M0 700q132-21 234 3t223-1q118-17 243 4v54H0z" fill="#f5f1e6" opacity=".9" />
      <g className="gift-boxes">
        <rect x="194" y="641" width="78" height="46" rx="3" fill="#a54f48" />
        <path d="M228 641v46m-34-32h78" stroke="#e9cd94" strokeWidth="5" />
        <path d="M232 638q-25-17-19-24 12-5 19 24 8-27 21-21 5 9-21 21" fill="none" stroke="#e9cd94" strokeWidth="4" />
        <rect x="431" y="638" width="92" height="50" rx="3" fill="#c4a167" />
        <path d="M470 638v50m-39-33h92" stroke="#f1e5cd" strokeWidth="5" />
        <path d="M474 636q-25-17-19-24 12-5 19 24 8-27 21-21 5 9-21 21" fill="none" stroke="#f1e5cd" strokeWidth="4" />
      </g>
    </svg>
  );
}

function useChristmasMusic() {
  const audio = useRef<AudioState | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    return () => {
      if (!audio.current) return;
      window.clearInterval(audio.current.interval);
      audio.current.oscillators.forEach((oscillator) => oscillator.stop());
      void audio.current.context.close();
    };
  }, []);

  async function toggleMusic() {
    if (audio.current) {
      window.clearInterval(audio.current.interval);
      audio.current.oscillators.forEach((oscillator) => oscillator.stop());
      await audio.current.context.close();
      audio.current = null;
      setEnabled(false);
      return;
    }

    try {
      const context = new AudioContext();
      await context.resume();
      const oscillators: OscillatorNode[] = [];
      const chords = [
        [261.63, 329.63, 392, 493.88],
        [220, 261.63, 329.63, 392],
        [174.61, 220, 261.63, 349.23],
        [196, 246.94, 293.66, 392],
      ];
      let chord = 0;
      let note = 0;

      const playNote = () => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const start = context.currentTime;
        oscillator.type = "sine";
        oscillator.frequency.value = chords[chord][note];
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.018, start + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.4);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.onended = () => {
          const activeIndex = oscillators.indexOf(oscillator);
          if (activeIndex !== -1) oscillators.splice(activeIndex, 1);
        };
        oscillator.start(start);
        oscillator.stop(start + 1.45);
        oscillators.push(oscillator);

        note += 1;
        if (note === chords[chord].length) {
          note = 0;
          chord = (chord + 1) % chords.length;
        }
      };

      playNote();
      const interval = window.setInterval(playNote, 420);
      audio.current = { context, oscillators, interval };
      setEnabled(true);
    } catch (error) {
      console.error("Could not start the Christmas music.", error);
      setEnabled(false);
    }
  }

  return { enabled, toggleMusic, context: audio.current?.context ?? null };
}

async function copyCurrentLink() {
  const link = window.location.href;
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(link);
    return;
  }

  const input = document.createElement("textarea");
  input.value = link;
  input.setAttribute("readonly", "");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.append(input);
  input.select();
  const copied = document.execCommand("copy");
  input.remove();
  if (!copied) throw new Error("This browser could not copy the link.");
}

function App() {
  const reduceMotion = useReducedMotion() ?? false;
  const { enabled: musicEnabled, toggleMusic, context } = useChristmasMusic();
  const [openingGift, setOpeningGift] = useState(false);
  const [opened, setOpened] = useState(false);
  const [activeGift, setActiveGift] = useState<string | null>(null);
  const [shareMessage, setShareMessage] = useState("");
  const openingTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openingTimer.current !== null) window.clearTimeout(openingTimer.current);
    };
  }, []);

  const openGift = () => {
    if (openingGift || opened) return;
    playChime(context);
    setOpeningGift(true);
    openingTimer.current = window.setTimeout(() => {
      setOpeningGift(false);
      setOpened(true);
      document.getElementById("greeting")?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    }, reduceMotion ? 40 : 1350);
  };

  const shareGift = async () => {
    setShareMessage("");
    if (navigator.share) {
      try {
        await navigator.share({
          title: "CHRISTMAS MAGIC — A Gift of Happiness",
          text: "Christmas is more magical when shared. Here's a little Christmas gift for you:",
          url: window.location.href,
        });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }

    try {
      await copyCurrentLink();
      setShareMessage("The magic link is copied and ready to share. ❤️");
    } catch (error) {
      console.error("Could not copy the Christmas gift link.", error);
      setShareMessage("We couldn't copy the link this time. Please copy it from your browser's address bar.");
    }
  };

  return (
    <main>
      <button
        className="sound-toggle"
        type="button"
        onClick={() => void toggleMusic()}
        aria-label={musicEnabled ? "Turn off Christmas music" : "Turn on Christmas music"}
        aria-pressed={musicEnabled}
      >
        {musicEnabled ? <AudioLines size={15} /> : <VolumeX size={15} />}
        <span>{musicEnabled ? "SOUND ON" : "SOUND OFF"}</span>
        <span className={`sound-indicator${musicEnabled ? " is-playing" : ""}`} />
      </button>

      <section className="hero" aria-labelledby="hero-title">
        <div className="sky-glow" aria-hidden="true" />
        <div className="moon" aria-hidden="true" />
        <div className="stars" aria-hidden="true" />
        <div className={`snow${reduceMotion ? " snow-static" : ""}`} aria-hidden="true">
          {snowflakes.map((flake) => (
            <i
              key={flake.id}
              className="snowflake"
              style={{
                left: flake.left,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
                width: flake.size,
                height: flake.size,
                opacity: flake.opacity,
              }}
            />
          ))}
        </div>
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Christmas Magic home">
            <span className="wordmark-star">✳</span>
            <span>CHRISTMAS <span className="wordmark-light">MAGIC</span></span>
          </a>
          <span className="header-note">A LITTLE GIFT FOR YOU</span>
        </header>

        <div className="hero-layout" id="home">
          <div className="hero-copy">
            <motion.span
              className="eyebrow hero-eyebrow"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.18 }}
            >
              <span className="eyebrow-star">✳</span> DECEMBER, WITH LOVE
            </motion.span>
            <motion.h1
              id="hero-title"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.95, delay: 0.32 }}
            >
              Christmas is
              <br />
              more magical
              <br />
              when <span>shared.</span>
            </motion.h1>
            <motion.p
              className="hero-description"
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.56 }}
            >
              A little something to make your season
              <br className="desktop-break" /> brighter. Open it when you're ready.
            </motion.p>
            <motion.button
              className="open-button"
              type="button"
              onClick={openGift}
              disabled={openingGift || opened}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.76 }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              <Gift size={17} strokeWidth={1.7} />
              <span>{opened ? "YOUR GIFT IS OPEN" : "OPEN YOUR CHRISTMAS GIFT 🎁"}</span>
              <ArrowRight size={15} strokeWidth={1.8} className="open-arrow" />
            </motion.button>
            <motion.p
              className="hero-footnote"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.95 }}
            >
              MADE WITH LOVE, JUST FOR YOU <span>·</span> ONESIME
            </motion.p>
          </div>

          <motion.div
            className="tree-stage"
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1.15, delay: 0.24 }}
          >
            <div className="tree-orbit orbit-one" aria-hidden="true" />
            <div className="tree-orbit orbit-two" aria-hidden="true" />
            <ChristmasTree />
            <div className="tree-caption">
              <span>01</span>
              <span>A QUIET LITTLE CHRISTMAS EVE</span>
              <span>✳</span>
            </div>
          </motion.div>
        </div>

        <button
          className="scroll-cue"
          type="button"
          onClick={openGift}
          aria-label="Open your Christmas gift"
          disabled={openingGift}
        >
          <span>THERE'S SOMETHING FOR YOU</span>
          <ArrowDown size={15} />
        </button>
        <span className="hero-index">24 <span>/</span> XII</span>

        <AnimatePresence>
          {openingGift && (
            <motion.div
              className="opening-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reducedTransition}
              aria-live="polite"
              aria-label="Your Christmas gift is opening"
            >
              <motion.div
                className="opening-halo"
                initial={{ scale: 0.05, opacity: 0.7 }}
                animate={{ scale: reduceMotion ? 1 : 13, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.04 : 1.15, ease: "easeIn" }}
              />
              <motion.div
                className="opening-box"
                initial={{ opacity: 0, y: 28, scale: 0.72 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 1.14 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.46 }}
              >
                <motion.div
                  className="gift-lid"
                  animate={{ rotate: reduceMotion ? 0 : -30, y: reduceMotion ? 0 : -38 }}
                  transition={{ delay: reduceMotion ? 0 : 0.42, duration: 0.42 }}
                />
                <div className="gift-body">
                  <span className="gift-ribbon" />
                  <span className="gift-bow" />
                </div>
                <motion.div
                  className="opening-sparkle sparkle-one"
                  animate={{ opacity: [0, 1, 0], scale: [0.3, 1.3, 0.6] }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >✳</motion.div>
                <motion.div
                  className="opening-sparkle sparkle-two"
                  animate={{ opacity: [0, 1, 0], scale: [0.3, 1.2, 0.5] }}
                  transition={{ delay: 0.45, duration: 0.85 }}
                >✧</motion.div>
              </motion.div>
              <p className="opening-caption">A LITTLE MAGIC, JUST FOR YOU</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <section id="greeting" className="greeting-section" aria-labelledby="greeting-title">
        <div className="section-sparkle sparkle-left" aria-hidden="true">✳</div>
        <div className="section-sparkle sparkle-right" aria-hidden="true">✧</div>
        <motion.div
          className="greeting-card"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        >
          <span className="section-overline"><span /> A NOTE FROM THE HEART <span /></span>
          <div className="greeting-ornament" aria-hidden="true"><span>✳</span></div>
          <h2 id="greeting-title">MERRY CHRISTMAS! <span className="greeting-tree-emoji">🎄</span></h2>
          <p className="greeting-message" lang="fr">
            En cette période magique, je voulais prendre un instant pour te souhaiter beaucoup de bonheur, de paix,
            d'amour et de réussite. Que cette fête remplisse ton cœur de joie et que la nouvelle année t'apporte de
            merveilleuses opportunités. Tu mérites le meilleur !
          </p>
          <div className="signature">
            <span>With love,</span>
            <span className="signature-name">Onesime <Heart size={15} fill="currentColor" strokeWidth={0} /></span>
          </div>
          <span className="card-flourish" aria-hidden="true">✳</span>
        </motion.div>
        <span className="greeting-side-note">A WISH FOR YOUR MOST BEAUTIFUL SEASON</span>
      </section>

      <section className="surprise-section" aria-labelledby="surprise-title">
        <div className="section-heading">
          <span className="section-overline"><span /> THREE LITTLE WISHES <span /></span>
          <h2 id="surprise-title">A little Christmas <em>surprise.</em></h2>
          <p>Some things are even better when you unwrap them.</p>
        </div>
        <div className="gifts-grid">
          {gifts.map(({ id, icon: Icon, title, label, message }, index) => {
            const isOpen = activeGift === id;
            return (
              <motion.button
                className={`gift-card${isOpen ? " gift-card-open" : ""}`}
                key={id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  setActiveGift(isOpen ? null : id);
                  if (!isOpen) playChime(context);
                }}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.12 }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
              >
                <span className="gift-card-top">
                  <span>{label}</span>
                  <span>0{index + 1}</span>
                </span>
                <motion.span
                  className={`gift-icon gift-icon-${id}`}
                  animate={
                    isOpen && !reduceMotion
                      ? id === "love"
                        ? { scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }
                        : id === "success"
                          ? { rotate: [0, 16, -12, 8, 0], scale: [1, 1.1, 1] }
                          : { rotate: [0, -9, 9, 0], y: [0, -5, 0] }
                      : {}
                  }
                  transition={{ duration: 0.7 }}
                >
                  <Icon size={25} strokeWidth={1.4} />
                </motion.span>
                <span className="gift-card-title">{title}</span>
                <span className="gift-card-action">
                  {isOpen ? "A WISH FOR YOU" : "TAP TO UNWRAP"}
                  <span>{isOpen ? "−" : "+"}</span>
                </span>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.span
                      className="gift-reveal"
                      initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.38 }}
                    >
                      <span className="gift-reveal-divider" />
                      <span className="gift-message">{message}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
        <p className="gift-footnote"><Sparkles size={13} /> MADE OF THE THINGS THAT MATTER MOST</p>
      </section>

      <section className="share-section" aria-labelledby="share-title">
        <div className="share-sparkle share-sparkle-one" aria-hidden="true">✧</div>
        <div className="share-sparkle share-sparkle-two" aria-hidden="true">✳</div>
        <span className="section-overline"><span /> THE MAGIC IS BETTER TOGETHER <span /></span>
        <h2 id="share-title">Spread the Christmas <em>magic.</em></h2>
        <p>Don't keep the magic to yourself. Share it with someone special!</p>
        <motion.button
          className="share-button"
          type="button"
          onClick={() => void shareGift()}
          whileHover={reduceMotion ? undefined : { y: -3 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          <Heart size={15} />
          <span>SHARE THIS GIFT</span>
          <ArrowRight size={15} />
        </motion.button>
        <p className="share-status" aria-live="polite">{shareMessage}</p>
        <span className="share-signoff">MADE WITH LOVE <span>✳</span> ONESIME</span>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-star">✳</span>
          <span>CHRISTMAS <span className="wordmark-light">MAGIC</span></span>
        </a>
        <span>A LITTLE JOY, FROM ME TO YOU.</span>
        <span className="footer-year">DECEMBER <span>·</span> FOREVER</span>
      </footer>

    </main>
  );
}

export default App;
