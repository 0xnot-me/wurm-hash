# 💾 Wurm Decryptor

Recover your forgotten Wurm Online password from the local `password.txt` file.

> Credits to [tyrone.zone](https://tyrone.zone/) for the original implementation — rebuilt to ensure longevity.

## How It Works

Wurm Online stores your password locally in an obfuscated format. This tool reverses that obfuscation to reveal your plaintext password.

The encryption uses a hardcoded key and a simple XOR + phase shift algorithm. Since the key is publicly known, anyone can decrypt these passwords — this tool just makes it easy.

## Usage

### Web App

Visit the hosted version or run it locally:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

### Command Line

```bash
node decrypt.js <hash>
```

Example:
```bash
node decrypt.js 807f7870b979866d856c70837f
```

## Finding Your Hash

1. Navigate to your Wurm installation folder:
   ```
   C:\Users\<Username>\wurm\players\<CharacterName>\password.txt
   ```

2. Open `password.txt` and copy the hash after `player_password=`

3. Paste the hash into the decryptor (without the `player_password=` part)

## Privacy & Security

- **100% client-side** — your password never leaves your browser
- **No server requests** — all decryption happens locally in JavaScript
- **No data storage** — nothing is saved or logged
- **Open source** — inspect every line of code yourself

## Technical Details

The encryption algorithm:

```javascript
function decrypt(encryptedHex) {
  const key = "thisisnotsecurebutpeopleaskedforit";
  const keyBytes = new TextEncoder().encode(key);
  const outBytes = [];
  let p = 0;

  for (let i = 0; i < encryptedHex.length / 2; i++) {
    const xor = keyBytes[p++ % keyBytes.length];
    const phase = keyBytes[p++ % keyBytes.length];
    const byte = parseInt(encryptedHex.substr(i * 2, 2), 16);
    outBytes.push(((byte - phase) & 0xff) ^ xor);
  }

  return new TextDecoder().decode(new Uint8Array(outBytes));
}
```

For each character:
1. XOR with one key byte
2. Subtract another key byte (phase shift)
3. Store as hex

To decrypt, we reverse it: subtract the phase, then XOR again.

## License

MIT

## Disclaimer

This tool is not affiliated with Code Club AB or Wurm Online. Use responsibly.
