import { useState } from 'react';
import { CipherPanel } from './CipherPanel';
import { playfairEncrypt, playfairDecrypt } from '@/lib/ciphers';

export function PlayfairCipherPanel() {
  const [key, setKey] = useState('');

  return (
    <CipherPanel
      title="Playfair Cipher"
      description="Digraph substitution cipher using 5×5 matrix. J replaced with I."
      keyInputs={
        <div>
          <label className="block text-sm font-black text-black mb-2 uppercase">Key</label>
          <input
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full bg-purple-100 border-2 border-black px-4 py-3 text-black text-sm focus:outline-none focus:ring-4 focus:ring-purple-400 uppercase rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)] rotate-0.5 transition-all"
            placeholder="ENTER KEY..."
          />
        </div>
      }
      onEncrypt={(text) => playfairEncrypt(text, key)}
      onDecrypt={(text) => playfairDecrypt(text, key)}
    />
  );
}
