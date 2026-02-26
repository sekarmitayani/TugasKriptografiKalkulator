import { useState } from 'react';
import { CipherPanel } from './CipherPanel';
import { affineEncrypt, affineDecrypt, isAffinKeyValid } from '@/lib/ciphers';

export function AffineCipherPanel() {
  const [a, setA] = useState('5');
  const [b, setB] = useState('8');

  const aNum = parseInt(a) || 0;
  const bNum = parseInt(b) || 0;
  const valid = isAffinKeyValid(aNum);

  return (
    <CipherPanel
      title="Affine Cipher"
      description="E(x) = (ax + b) mod 26. Value a must be coprime with 26."
      keyInputs={
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-black text-black mb-2 uppercase">a</label>
            <input
              type="number"
              value={a}
              onChange={(e) => setA(e.target.value)}
              className="w-full bg-green-100 border-2 border-black px-4 py-3 text-black text-sm focus:outline-none focus:ring-4 focus:ring-purple-400 rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)] rotate-0.5 transition-all"
              placeholder="e.g., 5"
            />
            {!valid && <p className="text-red-600 text-xs mt-2 font-black uppercase bg-red-100 border-2 border-red-600 p-1 rounded">Coprime with 26</p>}
          </div>
          <div>
            <label className="block text-sm font-black text-black mb-2 uppercase">b</label>
            <input
              type="number"
              value={b}
              onChange={(e) => setB(e.target.value)}
              className="w-full bg-pink-100 border-2 border-black px-4 py-3 text-black text-sm focus:outline-none focus:ring-4 focus:ring-purple-400 rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)] -rotate-0.5 transition-all"
              placeholder="e.g., 8"
            />
          </div>
        </div>
      }
      onEncrypt={(text) => affineEncrypt(text, aNum, bNum)}
      onDecrypt={(text) => affineDecrypt(text, aNum, bNum)}
    />
  );
}
