import { useState } from 'react';
import { CipherPanel } from './CipherPanel';
import { enigmaEncryptDecrypt } from '@/lib/ciphers';

export function EnigmaCipherPanel() {
  const [rotorSettings, setRotorSettings] = useState('AAA');

  return (
    <CipherPanel
      title="Enigma Cipher"
      description="3-rotor Enigma machine simulation. Encryption = Decryption with same settings."
      keyInputs={
        <div>
          <label className="block text-sm font-black text-black mb-2 uppercase">Rotor Settings (3 letters)</label>
          <input
            type="text"
            value={rotorSettings}
            onChange={(e) => setRotorSettings(e.target.value.slice(0, 3))}
            maxLength={3}
            className="w-full bg-orange-100 border-2 border-black px-4 py-3 text-black font-mono text-sm focus:outline-none focus:ring-4 focus:ring-purple-400 uppercase rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)] -rotate-0.5 transition-all"
            placeholder="AAA"
          />
        </div>
      }
      onEncrypt={(text) => enigmaEncryptDecrypt(text, rotorSettings)}
      onDecrypt={(text) => enigmaEncryptDecrypt(text, rotorSettings)}
    />
  );
}
