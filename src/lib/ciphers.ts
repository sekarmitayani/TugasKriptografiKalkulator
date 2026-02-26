// Vigenere Cipher (standard 26 letters)
export function vigenereEncrypt(plaintext: string, key: string): string {
  if (!key) return plaintext;
  const k = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!k) return plaintext;
  let result = '';
  let ki = 0;
  for (const ch of plaintext) {
    if (/[a-zA-Z]/.test(ch)) {
      const base = ch === ch.toUpperCase() ? 65 : 97;
      const shift = k.charCodeAt(ki % k.length) - 65;
      result += String.fromCharCode(((ch.charCodeAt(0) - base + shift) % 26) + base);
      ki++;
    }
  }
  return result;
}

export function vigenereDecrypt(ciphertext: string, key: string): string {
  if (!key) return ciphertext;
  const k = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!k) return ciphertext;
  let result = '';
  let ki = 0;
  for (const ch of ciphertext) {
    if (/[a-zA-Z]/.test(ch)) {
      const base = ch === ch.toUpperCase() ? 65 : 97;
      const shift = k.charCodeAt(ki % k.length) - 65;
      result += String.fromCharCode(((ch.charCodeAt(0) - base - shift + 26) % 26) + base);
      ki++;
    }
  }
  return result;
}

// Affine Cipher: E(x) = (ax + b) mod 26, D(x) = a_inv * (x - b) mod 26
function modInverse(a: number, m: number): number | null {
  a = ((a % m) + m) % m;
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) return x;
  }
  return null;
}

export function affineEncrypt(plaintext: string, a: number, b: number): string {
  let result = '';
  for (const ch of plaintext) {
    if (/[a-zA-Z]/.test(ch)) {
      const base = ch === ch.toUpperCase() ? 65 : 97;
      const x = ch.charCodeAt(0) - base;
      result += String.fromCharCode(((a * x + b) % 26) + base);
    }
  }
  return result;
}

export function affineDecrypt(ciphertext: string, a: number, b: number): string {
  const aInv = modInverse(a, 26);
  if (aInv === null) return 'Error: a has no inverse mod 26. Choose a coprime to 26.';
  let result = '';
  for (const ch of ciphertext) {
    if (/[a-zA-Z]/.test(ch)) {
      const base = ch === ch.toUpperCase() ? 65 : 97;
      const x = ch.charCodeAt(0) - base;
      result += String.fromCharCode((((aInv * (x - b + 26)) % 26 + 26) % 26) + base);
    }
  }
  return result;
}

export function isAffinKeyValid(a: number): boolean {
  return modInverse(a, 26) !== null;
}

// Playfair Cipher
function generatePlayfairMatrix(key: string): string[][] {
  const k = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const seen = new Set<string>();
  const letters: string[] = [];
  for (const ch of k + 'ABCDEFGHIKLMNOPQRSTUVWXYZ') {
    if (!seen.has(ch)) {
      seen.add(ch);
      letters.push(ch);
    }
  }
  const matrix: string[][] = [];
  for (let i = 0; i < 5; i++) {
    matrix.push(letters.slice(i * 5, i * 5 + 5));
  }
  return matrix;
}

function findInMatrix(matrix: string[][], ch: string): [number, number] {
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 5; c++)
      if (matrix[r][c] === ch) return [r, c];
  return [0, 0];
}

function preparePairs(text: string): string[] {
  const clean = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
  const pairs: string[] = [];
  let i = 0;
  while (i < clean.length) {
    const a = clean[i];
    const b = i + 1 < clean.length ? clean[i + 1] : 'X';
    if (a === b) {
      pairs.push(a + 'X');
      i++;
    } else {
      pairs.push(a + b);
      i += 2;
    }
  }
  if (pairs.length > 0 && pairs[pairs.length - 1].length === 1) {
    pairs[pairs.length - 1] += 'X';
  }
  return pairs;
}

export function playfairEncrypt(plaintext: string, key: string): string {
  const matrix = generatePlayfairMatrix(key);
  const pairs = preparePairs(plaintext);
  let result = '';
  for (const pair of pairs) {
    const [r1, c1] = findInMatrix(matrix, pair[0]);
    const [r2, c2] = findInMatrix(matrix, pair[1]);
    if (r1 === r2) {
      result += matrix[r1][(c1 + 1) % 5] + matrix[r2][(c2 + 1) % 5];
    } else if (c1 === c2) {
      result += matrix[(r1 + 1) % 5][c1] + matrix[(r2 + 1) % 5][c2];
    } else {
      result += matrix[r1][c2] + matrix[r2][c1];
    }
  }
  return result;
}

export function playfairDecrypt(ciphertext: string, key: string): string {
  const matrix = generatePlayfairMatrix(key);
  const clean = ciphertext.toUpperCase().replace(/[^A-Z]/g, '');
  let result = '';
  for (let i = 0; i < clean.length; i += 2) {
    const a = clean[i];
    const b = clean[i + 1] || 'X';
    const [r1, c1] = findInMatrix(matrix, a);
    const [r2, c2] = findInMatrix(matrix, b);
    if (r1 === r2) {
      result += matrix[r1][(c1 + 4) % 5] + matrix[r2][(c2 + 4) % 5];
    } else if (c1 === c2) {
      result += matrix[(r1 + 4) % 5][c1] + matrix[(r2 + 4) % 5][c2];
    } else {
      result += matrix[r1][c2] + matrix[r2][c1];
    }
  }
  return result;
}

// Hill Cipher (supports 2x2, 3x3, 4x4, 5x5 matrices)
function matMod(mat: number[][], m: number): number[][] {
  return mat.map(row => row.map(v => ((v % m) + m) % m));
}

function det2x2(mat: number[][]): number {
  return mat[0][0] * mat[1][1] - mat[0][1] * mat[1][0];
}

function det3x3(mat: number[][]): number {
  return (
    mat[0][0] * (mat[1][1] * mat[2][2] - mat[1][2] * mat[2][1]) -
    mat[0][1] * (mat[1][0] * mat[2][2] - mat[1][2] * mat[2][0]) +
    mat[0][2] * (mat[1][0] * mat[2][1] - mat[1][1] * mat[2][0])
  );
}

function getMinor(mat: number[][], row: number, col: number): number[][] {
  return mat
    .filter((_, i) => i !== row)
    .map(r => r.filter((_, j) => j !== col));
}

function determinant(mat: number[][]): number {
  const n = mat.length;
  if (n === 1) return mat[0][0];
  if (n === 2) return det2x2(mat);
  if (n === 3) return det3x3(mat);
  
  let det = 0;
  for (let j = 0; j < n; j++) {
    det += Math.pow(-1, j) * mat[0][j] * determinant(getMinor(mat, 0, j));
  }
  return det;
}

function getCofactor(mat: number[][], row: number, col: number): number {
  return Math.pow(-1, row + col) * determinant(getMinor(mat, row, col));
}

function transpose(mat: number[][]): number[][] {
  const n = mat.length;
  const result: number[][] = [];
  for (let i = 0; i < n; i++) {
    result[i] = [];
    for (let j = 0; j < n; j++) {
      result[i][j] = mat[j][i];
    }
  }
  return result;
}

function inverseMatrix(mat: number[][]): number[][] | null {
  const n = mat.length;
  const d = ((determinant(mat) % 26) + 26) % 26;
  const dInv = modInverse(d, 26);
  if (dInv === null) return null;

  if (n === 2) {
    const adj = [
      [mat[1][1], -mat[0][1]],
      [-mat[1][0], mat[0][0]],
    ];
    return matMod(adj.map(row => row.map(v => v * dInv)), 26);
  }

  const cofactors: number[][] = [];
  for (let i = 0; i < n; i++) {
    cofactors[i] = [];
    for (let j = 0; j < n; j++) {
      cofactors[i][j] = getCofactor(mat, i, j);
    }
  }
  
  const adj = transpose(cofactors);
  return matMod(adj.map(row => row.map(v => v * dInv)), 26);
}

export function parseHillKey(keyStr: string, size: number): number[][] | null {
  const nums = keyStr.split(/[\s,]+/).map(Number);
  const expected = size * size;
  if (nums.length !== expected || nums.some(isNaN)) return null;
  
  const matrix: number[][] = [];
  for (let i = 0; i < size; i++) {
    matrix[i] = [];
    for (let j = 0; j < size; j++) {
      matrix[i][j] = nums[i * size + j];
    }
  }
  return matrix;
}

export function hillEncrypt(plaintext: string, keyMatrix: number[][]): string {
  const n = keyMatrix.length;
  const clean = plaintext.toUpperCase().replace(/[^A-Z]/g, '');
  let padded = clean;
  while (padded.length % n !== 0) padded += 'X';
  
  let result = '';
  for (let i = 0; i < padded.length; i += n) {
    const v: number[] = [];
    for (let j = 0; j < n; j++) {
      v[j] = padded.charCodeAt(i + j) - 65;
    }
    
    for (let row = 0; row < n; row++) {
      let sum = 0;
      for (let col = 0; col < n; col++) {
        sum += keyMatrix[row][col] * v[col];
      }
      result += String.fromCharCode(((sum % 26) + 26) % 26 + 65);
    }
  }
  return result;
}

export function hillDecrypt(ciphertext: string, keyMatrix: number[][]): string {
  const inv = inverseMatrix(keyMatrix);
  if (!inv) return 'Error: Key matrix is not invertible mod 26.';
  return hillEncrypt(ciphertext, inv);
}

// Enigma Cipher (simplified 3-rotor)
const ENIGMA_ROTORS = [
  'EKMFLGDQVZNTOWYHXUSPAIBRCJ', // Rotor I
  'AJDKSIRUXBLHWTMCQGZNPYFVOE', // Rotor II
  'BDFHJLCPRTXVZNYEIWGAKMUSQO', // Rotor III
];
const ENIGMA_REFLECTOR = 'YRUHQSLDPXNGOKMIEBFZCWVJAT'; // Reflector B

function enigmaProcess(ch: string, rotorPositions: number[]): string {
  if (!/[A-Z]/.test(ch)) return ch;
  let idx = ch.charCodeAt(0) - 65;
  // Forward through rotors
  for (let r = 2; r >= 0; r--) {
    idx = (ENIGMA_ROTORS[r].charCodeAt((idx + rotorPositions[r]) % 26) - 65 - rotorPositions[r] + 26) % 26;
  }
  // Reflector
  idx = ENIGMA_REFLECTOR.charCodeAt(idx) - 65;
  // Backward through rotors
  for (let r = 0; r < 3; r++) {
    const rotor = ENIGMA_ROTORS[r];
    let found = 0;
    for (let j = 0; j < 26; j++) {
      if ((rotor.charCodeAt((j + rotorPositions[r]) % 26) - 65 - rotorPositions[r] + 260) % 26 === idx) {
        found = j;
        break;
      }
    }
    idx = found;
  }
  return String.fromCharCode(idx + 65);
}

function stepRotors(positions: number[]): void {
  positions[2] = (positions[2] + 1) % 26;
  if (positions[2] === 0) {
    positions[1] = (positions[1] + 1) % 26;
    if (positions[1] === 0) {
      positions[0] = (positions[0] + 1) % 26;
    }
  }
}

export function enigmaEncryptDecrypt(text: string, rotorSettings: string): string {
  const settings = rotorSettings.toUpperCase().replace(/[^A-Z]/g, '').padEnd(3, 'A');
  const positions = [
    settings.charCodeAt(0) - 65,
    settings.charCodeAt(1) - 65,
    settings.charCodeAt(2) - 65,
  ];
  const upper = text.toUpperCase();
  let result = '';
  for (const ch of upper) {
    if (/[A-Z]/.test(ch)) {
      stepRotors(positions);
      result += enigmaProcess(ch, positions);
    }
  }
  return result;
}
