import { motion } from 'framer-motion'
import './App.css'

const navItems = ['Home', 'Private Key', 'Product', 'Solution', 'Pricing', 'Community']
const labels = ['Zero trust RPC', 'Private relay', 'Validator mesh', 'IBC route', 'Local hub']
const cards = [
  { value: '99.99%', label: 'network uptime' },
  { value: '12ms', label: 'edge response' },
  { value: '24/7', label: 'validator guard' },
]

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      <div className="noise-layer" />
      <div className="grid-layer" />

      <motion.div
        className="absolute -top-24 left-1/2 h-80 w-[52rem] -translate-x-1/2 rounded-full bg-[#ff6a00]/25 blur-[110px]"
        animate={{ opacity: [0.32, 0.62, 0.32], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-18rem] left-1/2 h-[36rem] w-[58rem] -translate-x-1/2 rounded-full bg-[#ff6a00]/40 blur-[120px]"
        animate={{ opacity: [0.38, 0.72, 0.38], x: ['-50%', '-47%', '-50%'] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between gap-4">
          <motion.a
            href="#"
            className="group flex items-center gap-3"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-orange-300/20 bg-white/[0.04] shadow-[0_0_28px_rgba(255,106,0,0.42)] backdrop-blur-xl">
              <span className="h-4 w-4 rounded-full bg-[conic-gradient(from_220deg,#ff6a00,#ffbd69,#fff1c7,#ff6a00)] shadow-[0_0_18px_rgba(255,157,47,0.8)]" />
            </span>
            <span className="text-sm font-semibold tracking-wide text-white/72 transition group-hover:text-white">
              Recognito.
            </span>
          </motion.a>

          <motion.nav
            className="hidden rounded-full border border-white/10 bg-white/[0.045] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:flex"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <a
                className="rounded-full px-4 py-2 text-xs font-medium text-white/48 transition hover:bg-white/10 hover:text-white"
                href="#"
                key={item}
              >
                {item}
              </a>
            ))}
          </motion.nav>

          <motion.a
            href="#"
            className="rounded-full border border-white/20 bg-white px-5 py-2.5 text-xs font-bold text-black shadow-[0_0_34px_rgba(255,255,255,0.18)] transition hover:scale-105 hover:shadow-[0_0_42px_rgba(255,157,47,0.34)]"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
          >
            Join Beta
          </motion.a>
        </header>

        <div className="relative flex flex-1 items-center justify-center py-16">
          <div className="beam-field" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, index) => (
              <span key={index} />
            ))}
          </div>

          {labels.map((label, index) => (
            <motion.span
              className={`floating-label floating-label-${index + 1}`}
              key={label}
              animate={{ y: [0, -10, 0], opacity: [0.42, 0.86, 0.42] }}
              transition={{ duration: 5 + index, repeat: Infinity, delay: index * 0.35 }}
            >
              {label}
            </motion.span>
          ))}

          <motion.div
            className="relative z-10 mx-auto max-w-5xl text-center"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <div className="mb-7 inline-flex rounded-full border border-white/10 bg-black/40 p-1 text-[11px] font-semibold text-white/52 shadow-[0_0_40px_rgba(255,106,0,0.16)] backdrop-blur-xl">
              <span className="rounded-full bg-gradient-to-r from-[#ff6a00] to-[#ff9d2f] px-3 py-1 text-black">
                Get early access
              </span>
              <span className="px-3 py-1">web3.0 beta</span>
            </div>

            <h1 className="mx-auto max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-normal text-white sm:text-7xl lg:text-[6.8rem]">
              Built for a Secure Web3 Future
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-balance text-sm leading-7 text-white/56 sm:text-base">
              A cinematic infrastructure layer for validators, private RPC, and
              intelligent relayers engineered for decentralized scale.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                className="group rounded-full bg-gradient-to-r from-[#ff6a00] via-[#ff8a1f] to-[#ffbd69] px-7 py-3 text-sm font-bold text-black shadow-[0_0_46px_rgba(255,106,0,0.42)] transition hover:scale-105 hover:shadow-[0_0_70px_rgba(255,106,0,0.62)]"
                href="#"
              >
                Apply for Beta
              </a>
              <a
                className="rounded-full border border-white/12 bg-white/[0.055] px-7 py-3 text-sm font-semibold text-white/72 backdrop-blur-xl transition hover:border-orange-300/40 hover:bg-white/[0.09] hover:text-white"
                href="#"
              >
                Learn more
              </a>
            </div>
          </motion.div>

          <motion.div
            className="orb"
            animate={{ y: [0, -16, 0], scale: [1, 1.035, 1] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            <span />
          </motion.div>
        </div>

        <motion.div
          className="relative z-20 grid gap-4 pb-7 md:grid-cols-3"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          {cards.map((card) => (
            <div
              className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_22px_80px_rgba(0,0,0,0.26)] backdrop-blur-2xl transition hover:-translate-y-1 hover:border-orange-300/30 hover:bg-white/[0.07]"
              key={card.label}
            >
              <div className="text-2xl font-semibold text-white">{card.value}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.24em] text-white/38">{card.label}</div>
            </div>
          ))}
        </motion.div>
      </section>
    </main>
  )
}

export default App
