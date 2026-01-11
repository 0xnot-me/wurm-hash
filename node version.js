// Wurm Online Password Decryptor

const key = "thisisnotsecurebutpeopleaskedforit";

function decrypt(encryptedHex) {
    const keyBytes = Buffer.from(key, 'utf8');
    const outBytes = [];
    let p = 0;
    
    for (let i = 0; i < encryptedHex.length / 2; i++) {
        const xor = keyBytes[p++ % keyBytes.length] & 0xFF;
        const phase = keyBytes[p++ % keyBytes.length] & 0xFF;
        const highNibble = parseInt(encryptedHex.substring(i * 2, i * 2 + 1), 16);
        const lowNibble = parseInt(encryptedHex.substring(i * 2 + 1, i * 2 + 2), 16);
        const obfuscated = (highNibble << 4) | lowNibble;
        outBytes.push((obfuscated - phase & 0xFF) ^ xor);
    }
    
    return Buffer.from(outBytes).toString('utf8');
}

const hash = process.argv[2];

if (!hash) {
    console.log("Usage: node decrypt.js <hash>");
    process.exit(1);
}

console.log(decrypt(hash));