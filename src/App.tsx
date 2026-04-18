/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Activity, 
  Cpu, 
  Play, 
  SkipBack, 
  SkipForward, 
  Terminal, 
  Music, 
  Layers, 
  Gamepad2,
  Settings
} from "lucide-react";

export default function App() {
  return (
    <div className="h-screen w-full bg-bg text-text-main overflow-hidden flex flex-col">
      <div className="grid grid-cols-[280px_1fr_240px] grid-rows-[60px_1fr_100px] h-full gap-px bg-white/5">
        
        {/* Header */}
        <header className="col-start-1 col-end-4 bg-surface flex items-center justify-between px-6 border-b border-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.2)]">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-neon-blue" />
            <span className="font-bold text-lg tracking-[2px] text-neon-blue">
              GEOMETRIC_BALANCE // v2.0
            </span>
          </div>
          <div className="flex items-center gap-6 text-[0.8rem] text-neon-green">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              <span>CORE_TEMP: 42°C</span>
            </div>
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              <span>UPLINK: STABLE</span>
            </div>
          </div>
        </header>

        {/* Sidebar: Left */}
        <aside className="bg-surface p-5 flex flex-col gap-4 overflow-y-auto">
          <div className="text-[0.7rem] uppercase text-text-dim tracking-wider mb-2 flex items-center gap-2">
            <Music className="w-3 h-3" />
            <span>A.I. PLAYLIST</span>
          </div>
          
          <div className="flex flex-col gap-3">
            {[
              { name: "Digital Drift", artist: "Synthmind-01", active: false },
              { name: "Neon Horizon", artist: "Neural-Core", active: true },
              { name: "Cyber Glitch", artist: "Bit-Pulse", active: false },
              { name: "Logic Leak", artist: "Kernel-Error", active: false },
            ].map((track, i) => (
              <motion.div
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className={`p-3 border border-white/5 rounded cursor-pointer transition-colors ${
                  track.active 
                    ? "border-neon-pink bg-neon-pink/5" 
                    : "hover:bg-white/5"
                }`}
              >
                <div className="text-[0.9rem] mb-1">{track.name}</div>
                <div className="text-[0.7rem] text-text-dim">{track.artist}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-auto pt-4 border-t border-white/5">
            <div className="text-[0.7rem] uppercase text-text-dim tracking-wider mb-4">SYSTEM_TOOLS</div>
            <div className="flex flex-wrap gap-2">
              <button className="p-2 bg-white/5 rounded hover:bg-neon-blue/20 transition-colors">
                <Settings className="w-4 h-4 text-text-dim" />
              </button>
              <button className="p-2 bg-white/5 rounded hover:bg-neon-blue/20 transition-colors">
                <Layers className="w-4 h-4 text-text-dim" />
              </button>
              <button className="p-2 bg-white/5 rounded hover:bg-neon-blue/20 transition-colors">
                <Gamepad2 className="w-4 h-4 text-text-dim" />
              </button>
            </div>
          </div>
        </aside>

        {/* Main: Content Viewport */}
        <main className="bg-bg flex flex-col items-center justify-center relative p-8">
          <div className="mb-8 text-center">
            <div className="text-[0.7rem] uppercase text-text-dim tracking-widest mb-2">CURRENT SCORE</div>
            <div className="glitch-wrapper">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-6xl text-neon-blue neon-text-blue glitch"
                data-text="002,450"
              >
                002,450
              </motion.div>
            </div>
          </div>

          <div className="w-[400px] h-[400px] bg-black border-2 border-neon-blue shadow-[0_0_20px_rgba(0,243,255,0.1)] relative grid grid-cols-[repeat(20,1fr)] grid-rows-[repeat(20,1fr)] p-[2px]">
            {/* Mock Snake Game Elements */}
            <div className="bg-neon-green shadow-[0_0_5px_var(--color-neon-green)] rounded-sm" style={{ gridArea: '10 / 10' }}></div>
            <div className="bg-neon-green shadow-[0_0_5px_var(--color-neon-green)] rounded-sm" style={{ gridArea: '10 / 9' }}></div>
            <div className="bg-neon-green shadow-[0_0_5px_var(--color-neon-green)] rounded-sm" style={{ gridArea: '11 / 9' }}></div>
            <div className="bg-neon-green shadow-[0_0_5px_var(--color-neon-green)] rounded-sm" style={{ gridArea: '12 / 9' }}></div>
            <div className="bg-neon-green shadow-[0_0_5px_var(--color-neon-green)] rounded-sm" style={{ gridArea: '12 / 8' }}></div>
            <div className="bg-neon-green shadow-[0_0_5px_var(--color-neon-green)] rounded-sm" style={{ gridArea: '12 / 7' }}></div>
            
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="bg-neon-pink shadow-[0_0_8px_var(--color-neon-pink)] rounded-full" 
              style={{ gridArea: '5 / 15' }}
            ></motion.div>
          </div>

          <div className="absolute bottom-8 w-full flex justify-center gap-12 opacity-50">
            <div className="flex flex-col items-center gap-1">
              <div className="w-1 h-1 bg-neon-blue rounded-full"></div>
              <div className="text-[0.6rem]">V-SYNC</div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-1 h-1 bg-neon-pink rounded-full"></div>
              <div className="text-[0.6rem]">LATENCY</div>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-1 h-1 bg-neon-green rounded-full"></div>
              <div className="text-[0.6rem]">BUFFER</div>
            </div>
          </div>
        </main>

        {/* Sidebar: Right (Stats) */}
        <aside className="bg-surface p-5 flex flex-col gap-6">
          {[
            { label: "SESSION TIME", value: "00:14:22", color: "neon-pink" },
            { label: "HI-SCORE", value: "014,800", color: "neon-blue" },
            { label: "BEATS PER MIN", value: "128", color: "neon-green" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + (i * 0.1) }}
              className={`border-l-4 p-l-12 ${stat.color === 'neon-pink' ? 'border-neon-pink' : stat.color === 'neon-blue' ? 'border-neon-blue' : 'border-neon-green'} pl-3`}
            >
              <div className="text-[0.7rem] uppercase text-text-dim tracking-widest mb-1">{stat.label}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </motion.div>
          ))}
          
          <div className="mt-8">
            <div className="text-[0.7rem] uppercase text-text-dim tracking-widest mb-3">DATA FLOW</div>
            <div className="h-32 w-full bg-black/40 rounded p-2 flex items-end gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ height: [`${20 + Math.random() * 60}%`, `${20 + Math.random() * 60}%`] }}
                  transition={{ repeat: Infinity, duration: 0.5 + Math.random(), repeatType: "reverse" }}
                  className="flex-1 bg-neon-blue/30 border-t border-neon-blue/50"
                />
              ))}
            </div>
          </div>
        </aside>

        {/* Player Bar (Footer) */}
        <footer className="col-start-1 col-end-4 bg-surface border-t border-white/10 flex items-center px-10 gap-10">
          <div className="flex items-center gap-4 w-60">
            <div className="w-12 h-12 bg-gradient-to-br from-neon-blue to-neon-pink rounded shadow-lg"></div>
            <div>
              <div className="text-[0.9rem] truncate">Neon Horizon</div>
              <div className="text-[0.7rem] text-text-dim truncate">Neural-Core</div>
            </div>
          </div>

          <div className="flex items-center gap-6 grow justify-center">
            <button className="text-text-dim hover:text-white transition-colors cursor-pointer">
              <SkipBack className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full border border-neon-blue text-neon-blue flex items-center justify-center hover:bg-neon-blue/10 transition-colors shadow-[0_0_10px_rgba(0,243,255,0.2)] cursor-pointer">
              <Play className="w-6 h-6 fill-current" />
            </button>
            <button className="text-text-dim hover:text-white transition-colors cursor-pointer">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          <div className="w-60 flex flex-col gap-2">
            <div className="h-1 bg-white/10 rounded-full relative overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-[65%] bg-neon-blue shadow-[0_0_5px_var(--color-neon-blue)]"></div>
            </div>
            <div className="flex justify-between text-[0.6rem] text-text-dim font-mono">
              <span>02:14</span>
              <span>03:45</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
