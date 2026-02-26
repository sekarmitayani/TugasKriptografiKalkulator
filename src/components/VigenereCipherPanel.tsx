import { useState } from 'react';
import { CipherPanel } from './CipherPanel';
import { vigenereEncrypt, vigenereDecrypt } from '@/lib/ciphers';

export function VigenereCipherPanel() {
  const [key, setKey] = useState('');

  return (
    <CipherPanel
      title="Vigenère Cipher"
      description="Polyalphabetic substitution cipher using keyword. Only A-Z letters processed."
      keyInputs={
        <div>
          <label className="block text-sm font-black text-black mb-2 uppercase">Key</label>
          <input
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="w-full bg-blue-100 border-2 border-black px-4 py-3 text-black text-sm focus:outline-none focus:ring-4 focus:ring-purple-400 uppercase rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)] -rotate-0.5 transition-all"
            placeholder="ENTER KEY..."
          />
        </div>
      }
      onEncrypt={(text) => vigenereEncrypt(text, key)}
      onDecrypt={(text) => vigenereDecrypt(text, key)}
    />
  );
}
