import { useState } from 'react';
import { CipherPanel } from './CipherPanel';
import { parseHillKey, hillEncrypt, hillDecrypt } from '@/lib/ciphers';

export function HillCipherPanel() {
  const [matrixSize, setMatrixSize] = useState<number>(2);
  const [keyStr, setKeyStr] = useState('3 3 2 5');

  const keyMatrix = parseHillKey(keyStr, matrixSize);
  const expectedNumbers = matrixSize * matrixSize;

  const getDefaultKey = (size: number) => {
    const defaults: { [key: number]: string } = {
      2: '3 3 2 5',
      3: '6 24 1 13 16 10 20 17 15',
      4: '5 17 4 15 7 8 11 19 12 3 6 21 14 18 1 20'
    };
    return defaults[size] || '';
  };

  const handleSizeChange = (size: number) => {
    setMatrixSize(size);
    setKeyStr(getDefaultKey(size));
  };

  const sizeColors = { 2: 'bg-cyan-300', 3: 'bg-green-300', 4: 'bg-rose-300' };

  return (
    <CipherPanel
      title="Hill Cipher"
      description={`Matrix ${matrixSize}×${matrixSize} encryption. Enter ${expectedNumbers} numbers separated by space/comma.`}
      keyInputs={
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-black text-black mb-2 uppercase">Matrix Size</label>
            <div className="flex gap-3">
              {[2, 3, 4].map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeChange(size)}
                  className={`px-4 py-2 border-2 border-black font-black text-sm uppercase rounded-lg transition-all ${
                    matrixSize === size
                      ? `${sizeColors[size as keyof typeof sizeColors]} text-black shadow-[4px_4px_0px_rgba(0,0,0,0.3)] -rotate-1`
                      : 'bg-white text-black hover:shadow-[3px_3px_0px_rgba(0,0,0,0.2)] rotate-0.5'
                  }`}
                >
                  {size}×{size}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-black text-black mb-2 uppercase">
              Key Matrix ({expectedNumbers} numbers)
            </label>
            <input
              type="text"
              value={keyStr}
              onChange={(e) => setKeyStr(e.target.value)}
              className="w-full bg-white border-2 border-black px-4 py-3 text-black font-mono text-sm focus:outline-none focus:ring-4 focus:ring-purple-400 rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)] rotate-0.5 transition-all"
              placeholder={`e.g., ${getDefaultKey(matrixSize)}`}
            />
            {keyMatrix && (
              <div className="mt-2 text-xs text-black font-mono bg-orange-100 border-3 border-black p-3 rounded-lg shadow-[3px_3px_0px_rgba(0,0,0,0.2)] -rotate-0.5">
                MATRIX: {keyMatrix.map((row, i) => `[${row.join(', ')}]`).join(' ')}
              </div>
            )}
            {!keyMatrix && keyStr && (
              <p className="text-red-600 text-xs mt-2 font-black uppercase bg-red-100 border-2 border-red-600 p-2 rounded-lg">ENTER {expectedNumbers} VALID NUMBERS</p>
            )}
          </div>
        </div>
      }
      onEncrypt={(text) => keyMatrix ? hillEncrypt(text, keyMatrix) : 'Error: Invalid key matrix'}
      onDecrypt={(text) => keyMatrix ? hillDecrypt(text, keyMatrix) : 'Error: Invalid key matrix'}
    />
  );
}
