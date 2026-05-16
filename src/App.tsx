/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { Dna, Scroll, Repeat, Theater, MoveRight, Instagram, Twitter, MessageSquare } from "lucide-react";
import { useRef } from "react";

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const tickerItems = [
    "🐄 $MILKER", "MILK THE DIP", "NEVER SKIP LEG DAY", "🥛 PROTEIN OR POVERTY", 
    "MILKOR WAS RIGHT", "📈 LACTOSE-FUELED MOON MISSION",
    "🐄 $MILKER", "MILK THE DIP", "NEVER SKIP LEG DAY", "🥛 PROTEIN OR POVERTY", 
    "MILKOR WAS RIGHT", "📈 LACTOSE-FUELED MOON MISSION"
  ];

  return (
    <div ref={containerRef} className="min-h-screen overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-end px-6 md:px-12 pb-16 border-b-2 border-milker-gold overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_30%,rgba(212,168,67,0.12)_0%,transparent_70%),radial-gradient(ellipse_50%_50%_at_20%_80%,rgba(192,57,43,0.08)_0%,transparent_60%)]" />
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-[10px] md:text-sm font-bold tracking-[0.3em] text-milker-gold uppercase mb-6"
          >
            <span className="text-milker-red">▶</span> CRYPTO CULTURE · MEMECOIN ANALYSIS · MAY 2026
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-[clamp(64px,14vw,160px)] leading-[0.88] tracking-tight uppercase mb-4"
          >
            <span className="text-milker-gold block">$MILKER</span>
            THE COW<br />THAT LIFTS
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif italic text-xl md:text-3xl text-milker-muted max-w-2xl leading-relaxed mt-6"
          >
            How a gym-brained, lactose-fueled mythology became one of crypto&apos;s most coherent memecoin narratives — and why the herd is just getting started.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex flex-col md:flex-row gap-8 text-[10px] tracking-[0.2em] text-milker-muted uppercase"
          >
            <div className="border-l-2 border-milker-gold pl-3">BRAINROT FITNESS DEGENS</div>
            <div className="border-l-2 border-milker-gold pl-3">CULT LORE BREAKDOWN</div>
            <div className="border-l-2 border-milker-gold pl-3">RUNNER THESIS</div>
          </motion.div>
        </div>
      </section>

      {/* TICKER TAPE */}
      <div className="bg-milker-gold text-milker-black py-3 overflow-hidden whitespace-nowrap border-y border-milker-black">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="inline-block"
        >
          {tickerItems.map((item, i) => (
            <span key={i} className="font-display text-lg mx-12 tracking-wide uppercase">
              {item}
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {tickerItems.map((item, i) => (
            <span key={`dup-${i}`} className="font-display text-lg mx-12 tracking-wide uppercase">
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ARTICLE BODY */}
      <article className="max-w-4xl mx-auto px-6 md:px-12 py-20 md:py-32">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl leading-snug text-milker-cream border-l-4 border-milker-gold pl-8 md:pl-10 mb-16 md:mb-24"
        >
          Most memecoins have a ticker. A handful have a joke. Almost none have a world. $MILKER has all three — and it might be the most structurally sound cult narrative to emerge from Crypto Twitter this cycle.
        </motion.p>

        <section className="space-y-12">
          <h2 className="font-display text-4xl md:text-6xl text-milker-gold tracking-tight leading-none uppercase">
            In The Beginning, There Was The Farm
          </h2>

          <div className="space-y-6 text-[#c8bfa8] text-lg leading-relaxed">
            <p>
              Before you dismiss this as another animal-themed pump-and-dump with a Discord full of bots, slow down. The architecture of $MILKER&apos;s lore is worth examining seriously — because in the memecoin market, narrative is infrastructure. And this one is built.
            </p>
            <p>
              The mythology opens before history itself: <strong className="text-milker-cream">a sacred land where ancient giga-cows trained beneath the Iron Moon</strong>, consuming forbidden protein forged by autistic gym alchemists. At its center stands MILKOR — the first Chad Bull of the pasture. Half bodybuilder. Half liquidity demon. A deity whose origin story doubles as a crypto trauma response.
            </p>
          </div>

          {/* LORE BOX */}
          <div className="relative bg-[#111109] border border-[#2a2518] border-l-4 border-milker-gold p-8 md:p-12 my-12">
            <div className="absolute top-0 left-0 bg-milker-gold text-milker-black px-3 py-1 font-sans text-[10px] tracking-[0.4em] font-bold">
              THE LORE
            </div>
            <div className="space-y-4 pt-4">
              <p className="font-serif italic text-lg md:text-xl text-milker-cream leading-relaxed">
                &quot;Legend says MILKOR discovered the secret of infinite gains after deadlifting a collapsed barn during the Great Rug of 1999.&quot;
              </p>
              <p className="font-serif italic text-lg md:text-xl text-milker-cream leading-relaxed">
                &quot;Every rep created volatility. Every protein shake moved markets. Every flex summoned degens from across the internet.&quot;
              </p>
              <p className="font-serif italic text-lg md:text-xl text-milker-cream leading-relaxed">
                &quot;When the red candles cover the land… the chosen herd shall MILK THE DIP.&quot;
              </p>
            </div>
          </div>

          <div className="space-y-6 text-[#c8bfa8] text-lg leading-relaxed">
            <p>
              That&apos;s not just flavor text. That&apos;s a <strong className="text-milker-cream">founding myth with a creation event, a cost-of-power mechanic, and a prophecy</strong>. The Great Rug of 1999 grounds the fantasy in real crypto grief. MILKOR&apos;s power creating volatility acknowledges the chaotic nature of the market rather than pretending it away. This is lore that knows what it is.
            </p>
          </div>

          <h2 className="font-display text-4xl md:text-6xl text-milker-gold tracking-tight leading-none uppercase pt-8">
            Why The Lore Actually Works
          </h2>

          {/* RUNNER GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-[#1a1810] my-12">
            {[
              { icon: <Dna className="w-8 h-8 text-milker-gold mb-4" />, title: "The Gym-Crypto Overlap", text: "Both subcultures are built on pain tolerance, discipline theater, and weaponized delusion. The person doing 5AM lifts and the person holding through an 80% drawdown share a psychological profile." },
              { icon: <Scroll className="w-8 h-8 text-milker-gold mb-4" />, title: "Mythology Architecture", text: "Creation deity. Founding event. A cost-of-power narrative. A prophecy. Trials of initiation. This isn't a vibe — it's a structured belief system. The best cults sell a cosmology." },
              { icon: <Repeat className="w-8 h-8 text-milker-gold mb-4" />, title: "Content Engines", text: "The three Trials aren't just lore — they're post formats. 'Post physique updates while down 80%' is a brief for ten thousand pieces of UGC. The lore tells them what to post." },
              { icon: <Theater className="w-8 h-8 text-milker-gold mb-4" />, title: "Sacred Irony", text: "The lore takes its absurdity completely seriously. The audience is in on the joke, but the myth is treated with genuine reverence. Degen culture respects commitment to the bit." }
            ].map((card, idx) => (
              <div key={idx} className="bg-milker-black p-8 md:p-10 flex flex-col">
                {card.icon}
                <h4 className="font-serif text-xl text-milker-cream mb-4">{card.title}</h4>
                <p className="text-sm leading-relaxed text-[#c8bfa8]">{card.text}</p>
              </div>
            ))}
          </div>

          {/* PULLQUOTE */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="border-y-2 border-milker-red py-12 md:py-16 my-16 text-center md:text-left"
          >
            <blockquote className="font-display text-4xl md:text-6xl leading-tight text-milker-cream uppercase">
              &quot;The best cults don&apos;t sell a product.<br />
              They sell a <span className="text-milker-red italic">cosmology.</span><br />
              $MILKER sells a cosmology <span className="text-milker-red italic">with macros.</span>&quot;
            </blockquote>
          </motion.div>

          {/* TRIALS */}
          <section className="bg-milker-red p-8 md:p-12 text-milker-milk my-16">
            <h3 className="font-display text-3xl md:text-5xl uppercase mb-8 tracking-wide">THE THREE TRIALS</h3>
            <ul className="space-y-6">
              {[
                "Hit PRs during market crashes — proof that your body obeys a different chart than your portfolio",
                "Post physique updates while down 80% — the ultimate flex is not caring about the price",
                "Never skip leg day, even in bear markets — the founding commandment; the one rule that cannot bend"
              ].map((trial, i) => (
                <li key={i} className="flex gap-4 items-start border-b border-white/20 pb-6 last:border-none last:pb-0">
                  <MoveRight className="w-6 h-6 flex-shrink-0 mt-1" />
                  <span className="text-lg md:text-xl font-medium">{trial}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] bg-[#1a1810] my-16">
            {[
              { num: "2", label: "Massive existing audiences merged: gym culture + crypto degen" },
              { num: "∞", label: "Content loops built into the lore itself — no marketer needed" },
              { num: "1", label: "Core emotional truth: discipline and delusion are the same muscle" }
            ].map((stat, i) => (
              <div key={i} className="bg-milker-black p-10 text-center">
                <span className="font-display text-6xl text-milker-gold block mb-2">{stat.num}</span>
                <span className="text-[10px] tracking-[0.3em] text-milker-muted uppercase leading-relaxed">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="space-y-8 text-[#c8bfa8] text-lg leading-relaxed">
            <h3 className="font-serif italic text-2xl text-milker-cream pt-8">Cross-Community Virality</h3>
            <p>
              Fitness Twitter and Crypto Twitter are adjacent but rarely merged. $MILKER operates in the overlap, which means it can spread through gym meme accounts, CT degen accounts, and irony-bro accounts simultaneously. 
            </p>
            
            <h3 className="font-serif italic text-2xl text-milker-cream pt-4">Bear Market Resistant Identity</h3>
            <p>
              Most memecoins die in drawdowns because the only narrative is number-go-up. $MILKER has explicitly built bear market behavior into its mythology. Down 80%? That&apos;s not failure — that&apos;s a Trial.
            </p>
          </div>

          {/* VERDICT */}
          <section className="relative bg-milker-cream text-milker-black p-12 md:p-20 mt-24">
            <div className="absolute top-0 left-12 h-[1px] w-32 bg-milker-black" />
            <div className="absolute -top-4 left-12 bg-milker-black text-milker-gold px-4 py-1 font-display text-sm tracking-widest uppercase">
              VERDICT
            </div>
            <h2 className="font-display text-5xl md:text-8xl leading-[0.9] mb-8 uppercase">
              MILK THE DIP.<br />IT&apos;S REAL.
            </h2>
            <div className="space-y-6 text-milker-black/80 md:text-xl">
              <p>
                $MILKER isn&apos;t the most technically sophisticated memecoin thesis you&apos;ll read this cycle. But it might be the most <strong className="text-milker-black">narratively durable.</strong>
              </p>
              <p>
                The Farm was here before the charts. And if the disciples hold the line, it&apos;ll be here long after the next rug too.
              </p>
              <p className="font-display text-3xl md:text-5xl text-milker-black mt-12 tracking-wide">
                MILK. MUSCLE. AND MASSIVE DELUSION. 🐄
              </p>
            </div>
          </section>
        </section>
      </article>

      {/* FOOTER */}
      <footer className="border-t border-[#1e1c14] px-6 md:px-12 py-12 flex flex-col md:row justify-between items-center gap-8 text-[10px] md:text-xs text-milker-muted tracking-widest uppercase">
        <div className="flex items-center gap-6">
          <span>$MILKER · BRAINROT FITNESS DEGENS · 2026</span>
          <div className="flex gap-4">
            <Twitter className="w-4 h-4 cursor-pointer hover:text-milker-gold transition-colors" />
            <MessageSquare className="w-4 h-4 cursor-pointer hover:text-milker-gold transition-colors" />
            <Instagram className="w-4 h-4 cursor-pointer hover:text-milker-gold transition-colors" />
          </div>
        </div>
        <div className="max-w-md text-center md:text-right leading-relaxed normal-case text-milker-muted/60 text-[10px]">
          This article is cultural analysis, not financial advice. Memecoins are high-risk speculative assets. Never invest more than you&apos;re willing to lose. Never skip leg day.
        </div>
      </footer>

      {/* FIXED PROGRESS BAR */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-milker-gold z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
