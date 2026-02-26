import { useState } from 'react';
import { VigenereCipherPanel } from '@/components/VigenereCipherPanel';
import { AffineCipherPanel } from '@/components/AffineCipherPanel';
import { PlayfairCipherPanel } from '@/components/PlayfairCipherPanel';
import { HillCipherPanel } from '@/components/HillCipherPanel';
import { EnigmaCipherPanel } from '@/components/EnigmaCipherPanel';
import { KeyRound, Hash, Grid3X3, BarChart3, Cog, Menu, X } from 'lucide-react';

const ciphers = [
  { id: 'vigenere', label: 'Vigenère', icon: KeyRound, color: 'bg-blue-300' },
  { id: 'affine', label: 'Affine', icon: Hash, color: 'bg-green-300' },
  { id: 'playfair', label: 'Playfair', icon: Grid3X3, color: 'bg-purple-300' },
  { id: 'hill', label: 'Hill', icon: BarChart3, color: 'bg-pink-300' },
  { id: 'enigma', label: 'Enigma', icon: Cog, color: 'bg-yellow-300' },
] as const;

const Index = () => {
  const [active, setActive] = useState<string>('vigenere');
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeCipher = ciphers.find(c => c.id === active)!;

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-4 bg-purple-300 border-b-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2">
          <span className="font-black text-black text-2xl uppercase" style={{ fontFamily: 'Poppins, sans-serif' }}>Kriptografi</span>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 border-3 border-black bg-white hover:bg-yellow-100 transition-all rounded-lg font-black shadow-[2px_2px_0px_rgba(0,0,0,0.2)]">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${mobileOpen ? 'block' : 'hidden'} md:block
        w-full md:w-72 lg:w-80 bg-white border-r-4 border-black md:min-h-screen flex-shrink-0 shadow-[4px_0px_0px_rgba(0,0,0,0.2)]
      `}>
        <div className="p-6 hidden md:block border-b-4 border-black bg-yellow-200 -rotate-1">
          <h1 className="font-black text-black text-3xl uppercase" style={{ fontFamily: 'Poppins, sans-serif' }}>Kriptografi</h1>
          <p className="text-black text-sm mt-2 font-bold">Enkripsi & Dekripsi</p>
        </div>

        <nav className="p-4 space-y-3">
          <p className="px-2 pt-2 pb-2 text-xs font-black text-black uppercase tracking-wider">Algorithms</p>
          {ciphers.map((c) => {
            const Icon = c.icon;
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                onClick={() => { setActive(c.id); setMobileOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 border-2 border-black text-sm font-black uppercase rounded-lg transition-all ${
                  isActive
                    ? `${c.color} text-black shadow-[4px_4px_0px_rgba(0,0,0,0.3)] -rotate-1`
                    : 'bg-white text-black hover:shadow-[3px_3px_0px_rgba(0,0,0,0.2)] rotate-0.5'
                }`}
              >
                <Icon className="w-5 h-5" />
                {c.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-black text-black mb-8 uppercase border-2 border-black p-4 bg-cyan-300 rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,0.2)] rotate-0.5">
            <span>Ciphers</span>
            <span className="text-xl">/</span>
            <span className="text-base">{activeCipher.label}</span>
          </div>

          <div className="bg-white border-2 border-black p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,0.15)] -rotate-0.5">
            {active === 'vigenere' && <VigenereCipherPanel />}
            {active === 'affine' && <AffineCipherPanel />}
            {active === 'playfair' && <PlayfairCipherPanel />}
            {active === 'hill' && <HillCipherPanel />}
            {active === 'enigma' && <EnigmaCipherPanel />}
          </div>

          <footer className="mt-10 text-center text-xs text-black font-bold uppercase tracking-wide">
            Sekar Mitayani • 21120123120012 • Kriptografi 
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Index;
