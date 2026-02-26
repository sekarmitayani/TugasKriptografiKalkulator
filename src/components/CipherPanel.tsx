import { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';

interface CipherPanelProps {
  title: string;
  description: string;
  keyInputs: React.ReactNode;
  onEncrypt: (text: string) => string;
  onDecrypt: (text: string) => string;
}

export function CipherPanel({ title, description, keyInputs, onEncrypt, onDecrypt }: CipherPanelProps) {
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  // Real-time encryption/decryption
  useEffect(() => {
    if (input) {
      const result = mode === 'encrypt' ? onEncrypt(input) : onDecrypt(input);
      setOutput(result);
    } else {
      setOutput('');
    }
  }, [input, mode, onEncrypt, onDecrypt]);

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="border-2 border-black p-4 bg-pink-400 rounded-xl -rotate-1 shadow-[6px_6px_0px_rgba(0,0,0,0.3)]">
        <h2 className="text-3xl font-black text-black uppercase tracking-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {title}
        </h2>
        <p className="text-black text-sm mt-2 font-bold">{description}</p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-3">
        <button
          onClick={() => setMode('encrypt')}
          className={`px-6 py-3 border-2 border-black font-black text-sm uppercase tracking-wide rounded-lg transition-all ${
            mode === 'encrypt'
              ? 'bg-blue-400 text-black shadow-[4px_4px_0px_rgba(0,0,0,0.3)] -rotate-1'
              : 'bg-white text-black border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,0.2)] rotate-0.5'
          }`}
        >
          ENCRYPT
        </button>
        <button
          onClick={() => setMode('decrypt')}
          className={`px-6 py-3 border-2 border-black font-black text-sm uppercase tracking-wide rounded-lg transition-all ${
            mode === 'decrypt'
              ? 'bg-orange-300 text-black shadow-[4px_4px_0px_rgba(0,0,0,0.3)] rotate-1'
              : 'bg-white text-black border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,0.2)] -rotate-0.5'
          }`}
        >
          DECRYPT
        </button>
      </div>

      {/* Input */}
      <div>
        <label className="block text-sm font-black text-black mb-2 uppercase">
          {mode === 'encrypt' ? 'Plaintext' : 'Ciphertext'}
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full h-32 bg-yellow-200 border-2 border-black p-4 text-black text-sm resize-none focus:outline-none focus:ring-4 focus:ring-purple-400 rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,0.2)] -rotate-0.5 transition-all"
          placeholder={mode === 'encrypt' ? 'TYPE PLAINTEXT HERE...' : 'TYPE CIPHERTEXT HERE...'}
        />
      </div>

      {/* Key Inputs */}
      <div className="space-y-4">
        {keyInputs}
      </div>

      {/* Output */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-black text-black uppercase">
            {mode === 'encrypt' ? 'Ciphertext' : 'Plaintext'}
          </label>
          {output && (
            <button onClick={handleCopy} className="text-xs font-black text-black hover:bg-pink-300 bg-pink-200 border-2 border-black px-3 py-1 flex items-center gap-1 transition-all uppercase rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)]">
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copied ? 'COPIED!' : 'COPY'}
            </button>
          )}
        </div>
        <textarea
          value={output}
          readOnly
          className="w-full h-32 bg-lime-100 border-2 border-black p-4 text-black font-mono text-sm resize-none rounded-lg shadow-[4px_4px_0px_rgba(0,0,0,0.2)] rotate-0.5 transition-all"
          placeholder="RESULT WILL APPEAR HERE..."
        />
      </div>
    </div>
  );
}
