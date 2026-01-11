"use client";

import { useState } from "react";

const KEY = "thisisnotsecurebutpeopleaskedforit";

function decrypt(encryptedHex: string): string {
  const keyBytes = new TextEncoder().encode(KEY);
  const outBytes: number[] = [];
  let p = 0;

  for (let i = 0; i < encryptedHex.length / 2; i++) {
    const xor = keyBytes[p++ % keyBytes.length] & 0xff;
    const phase = keyBytes[p++ % keyBytes.length] & 0xff;
    const highNibble = parseInt(encryptedHex.substring(i * 2, i * 2 + 1), 16);
    const lowNibble = parseInt(encryptedHex.substring(i * 2 + 1, i * 2 + 2), 16);
    const obfuscated = (highNibble << 4) | lowNibble;
    outBytes.push(((obfuscated - phase) & 0xff) ^ xor);
  }

  return new TextDecoder().decode(new Uint8Array(outBytes));
}

export default function Home() {
  const [hash, setHash] = useState("");
  const [result, setResult] = useState("");
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  const handleDecrypt = () => {
    if (!hash.trim()) {
      setResult("");
      return;
    }
    try {
      const decrypted = decrypt(hash.trim());
      setResult(decrypted);
    } catch {
      setResult("Invalid hash format");
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0c0c] text-[#e8e6e3] flex flex-col items-center justify-center p-4 gap-6">
      {/* Main Decryptor */}
      <main className="w-full max-w-xl">
        <div className="border border-[#2a2a2a] bg-[#111111] rounded-sm overflow-hidden">
          {/* Header */}
          <div className="border-b border-[#2a2a2a] px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-mono tracking-tight text-[#c9a227]">
                  WURM DECRYPTOR
                </h1>
                <p className="text-xs text-[#666] font-mono mt-1">
                  password.txt → plaintext
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#4ade80] bg-[#4ade80]/10 px-2 py-1 rounded-sm border border-[#4ade80]/20">
                  OPEN SOURCE
                </span>
              </div>
            </div>
          </div>

          {/* Credits Banner */}
          <div className="bg-[#1a1a1a] border-b border-[#2a2a2a] px-6 py-3">
            <div className="flex items-start gap-3">
              <svg className="w-4 h-4 text-[#c9a227] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <p className="text-xs text-[#888] font-mono">
                Credits to <a href="https://tyrone.zone/" target="_blank" rel="noopener noreferrer" className="text-[#c9a227] hover:underline">tyrone.zone</a> — Rebuilt on Vercel to ensure longevity.
              </p>
            </div>
          </div>

          {/* Input Section */}
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-mono text-[#888] mb-2 uppercase tracking-wider">
                Encrypted Hash
              </label>
              <input
                type="text"
                value={hash}
                onChange={(e) => setHash(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleDecrypt()}
                placeholder="687f778d77677878b8a7cc..."
                className="w-full bg-[#0a0a0a] border border-[#333] rounded-sm px-4 py-3 font-mono text-sm text-[#e8e6e3] placeholder-[#444] focus:outline-none focus:border-[#c9a227] transition-colors"
                spellCheck={false}
              />
              <p className="text-[10px] font-mono text-[#555] mt-2">
                Find your hash at: C:\Users\...\wurm\players\CharacterName\password.txt
              </p>
            </div>

            <button
              onClick={handleDecrypt}
              className="w-full bg-[#c9a227] hover:bg-[#d4af37] text-[#0c0c0c] font-mono text-sm font-semibold py-3 rounded-sm transition-colors uppercase tracking-wider"
            >
              Decrypt
            </button>

            {/* Result */}
            {result && (
              <div className="mt-4 border border-[#2a2a2a] bg-[#0a0a0a] rounded-sm p-4">
                <label className="block text-xs font-mono text-[#888] mb-2 uppercase tracking-wider">
                  Your Password
                </label>
                <div className="font-mono text-lg text-[#4ade80] break-all select-all">
                  {result}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* How It Works Section */}
      <section className="w-full max-w-xl">
        <div className="border border-[#2a2a2a] bg-[#111111] rounded-sm overflow-hidden">
          <button
            onClick={() => setShowHowItWorks(!showHowItWorks)}
            className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#1a1a1a] transition-colors"
          >
            <div className="flex items-center gap-3">
              <svg className="w-4 h-4 text-[#c9a227]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-mono text-sm text-[#e8e6e3]">How does this work?</span>
            </div>
            <svg 
              className={`w-4 h-4 text-[#666] transition-transform ${showHowItWorks ? 'rotate-180' : ''}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showHowItWorks && (
            <div className="border-t border-[#2a2a2a] px-6 py-5 space-y-5">
              {/* The Key */}
              <div>
                <h3 className="font-mono text-xs text-[#c9a227] uppercase tracking-wider mb-2">The Encryption Key</h3>
                <p className="text-sm text-[#888] leading-relaxed mb-3">
                  Wurm Online stores passwords locally using a simple obfuscation scheme. The key used is hardcoded:
                </p>
                <code className="block bg-[#0a0a0a] border border-[#2a2a2a] rounded-sm px-4 py-3 font-mono text-xs text-[#4ade80] break-all">
                  &quot;thisisnotsecurebutpeopleaskedforit&quot;
                </code>
                <p className="text-xs text-[#666] mt-2 italic">
                  Yes, that&apos;s the actual key. The developers knew it wasn&apos;t secure—they even named it that way!
                </p>
              </div>

              {/* The Algorithm */}
              <div>
                <h3 className="font-mono text-xs text-[#c9a227] uppercase tracking-wider mb-2">The Algorithm</h3>
                <p className="text-sm text-[#888] leading-relaxed mb-3">
                  For each character in your password, the encryption uses <span className="text-[#e8e6e3]">two bytes</span> from the key:
                </p>
                <ol className="text-sm text-[#888] space-y-2 ml-4">
                  <li className="flex gap-2">
                    <span className="text-[#c9a227] font-mono">1.</span>
                    <span>Take your password character (e.g., &apos;A&apos; = 65)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#c9a227] font-mono">2.</span>
                    <span><span className="text-[#e8e6e3]">XOR</span> it with the first key byte</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#c9a227] font-mono">3.</span>
                    <span><span className="text-[#e8e6e3]">ADD</span> the second key byte (phase shift)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#c9a227] font-mono">4.</span>
                    <span>Store as hexadecimal</span>
                  </li>
                </ol>
                <p className="text-sm text-[#888] leading-relaxed mt-3">
                  To decrypt, we simply reverse it: <span className="text-[#e8e6e3]">subtract</span> the phase, then <span className="text-[#e8e6e3]">XOR</span> again.
                </p>
              </div>

              {/* Why It's Safe */}
              <div>
                <h3 className="font-mono text-xs text-[#c9a227] uppercase tracking-wider mb-2">Why This Tool Is Safe</h3>
                <ul className="text-sm text-[#888] space-y-2">
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#4ade80] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span><span className="text-[#e8e6e3]">No server requests</span> — everything runs in your browser</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#4ade80] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span><span className="text-[#e8e6e3]">No data storage</span> — nothing is saved or logged</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#4ade80] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span><span className="text-[#e8e6e3]">Open source</span> — inspect every line of code yourself</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-[#4ade80] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span><span className="text-[#e8e6e3]">Works offline</span> — disconnect from the internet and it still works</span>
                  </li>
                </ul>
              </div>

              {/* Code Preview */}
              <div>
                <h3 className="font-mono text-xs text-[#c9a227] uppercase tracking-wider mb-2">The Decryption Code</h3>
                <pre className="bg-[#0a0a0a] border border-[#2a2a2a] rounded-sm px-4 py-3 font-mono text-[11px] text-[#888] overflow-x-auto">
{`function decrypt(encryptedHex) {
  const key = "thisisnotsecurebutpeopleaskedforit";
  const keyBytes = new TextEncoder().encode(key);
  const outBytes = [];
  let p = 0;

  for (let i = 0; i < encryptedHex.length / 2; i++) {
    const xor = keyBytes[p++ % keyBytes.length];
    const phase = keyBytes[p++ % keyBytes.length];
    const byte = parseInt(encryptedHex.substr(i*2, 2), 16);
    outBytes.push(((byte - phase) & 0xFF) ^ xor);
  }

  return new TextDecoder().decode(new Uint8Array(outBytes));
}`}
                </pre>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* GitHub Section */}
      <section className="w-full max-w-xl">
        <a
          href="https://github.com/yourusername/wurm-decrypt"
          target="_blank"
          rel="noopener noreferrer"
          className="block border border-[#2a2a2a] bg-[#111111] hover:bg-[#1a1a1a] rounded-sm overflow-hidden transition-colors"
        >
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-5 h-5 text-[#e8e6e3]" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <div>
                <span className="font-mono text-sm text-[#e8e6e3]">View on GitHub</span>
                <p className="text-[10px] text-[#666] font-mono mt-0.5">
                  Star the repo, report issues, or contribute
                </p>
              </div>
            </div>
            <svg className="w-4 h-4 text-[#666]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
        </a>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-xl text-center py-4">
        <p className="text-[10px] font-mono text-[#444]">
          Made for the Wurm Online community • MIT License • Not affiliated with Code Club AB
        </p>
      </footer>
    </div>
  );
}
