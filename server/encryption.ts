import crypto from "crypto";

// Caesar cipher encryption/decryption
export function caesarCipher(buffer: Buffer, shift: number, encrypt: boolean): Buffer {
  const result = Buffer.alloc(buffer.length);
  for (let i = 0; i < buffer.length; i++) {
    if (encrypt) {
      result[i] = (buffer[i] + shift) % 256;
    } else {
      result[i] = (buffer[i] - shift + 256) % 256;
    }
  }
  return result;
}

// XOR encryption/decryption with password
export function xorCipher(buffer: Buffer, password: string): Buffer {
  const result = Buffer.alloc(buffer.length);
  const passwordBuffer = Buffer.from(password, "utf-8");
  const passwordLength = passwordBuffer.length;

  for (let i = 0; i < buffer.length; i++) {
    result[i] = buffer[i] ^ passwordBuffer[i % passwordLength];
  }

  return result;
}

// AES-GCM encryption
export function aesGcmEncrypt(buffer: Buffer, password: string): Buffer {
  const salt = crypto.randomBytes(16);
  const key = crypto.pbkdf2Sync(password, salt, 100000, 32, "sha256");
  const iv = crypto.randomBytes(12);
  
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);
  const authTag = cipher.getAuthTag();

  // Combine salt + iv + authTag + encrypted data
  return Buffer.concat([salt, iv, authTag, encrypted]);
}

// AES-GCM decryption
export function aesGcmDecrypt(buffer: Buffer, password: string): Buffer {
  const salt = buffer.subarray(0, 16);
  const iv = buffer.subarray(16, 28);
  const authTag = buffer.subarray(28, 44);
  const encrypted = buffer.subarray(44);

  const key = crypto.pbkdf2Sync(password, salt, 100000, 32, "sha256");
  
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(authTag);
  
  return Buffer.concat([decipher.update(encrypted), decipher.final()]);
}

// Main encrypt function
export function encryptFile(
  buffer: Buffer,
  method: "aes-gcm" | "xor" | "caesar",
  password: string,
  caesarShift?: number
): Buffer {
  switch (method) {
    case "aes-gcm":
      return aesGcmEncrypt(buffer, password);
    case "xor":
      return xorCipher(buffer, password);
    case "caesar":
      if (!caesarShift) {
        throw new Error("Caesar shift is required for Caesar cipher");
      }
      return caesarCipher(buffer, caesarShift, true);
    default:
      throw new Error("Unknown encryption method");
  }
}

// Main decrypt function
export function decryptFile(
  buffer: Buffer,
  method: "aes-gcm" | "xor" | "caesar",
  password: string,
  caesarShift?: number
): Buffer {
  switch (method) {
    case "aes-gcm":
      return aesGcmDecrypt(buffer, password);
    case "xor":
      return xorCipher(buffer, password);
    case "caesar":
      if (!caesarShift) {
        throw new Error("Caesar shift is required for Caesar cipher");
      }
      return caesarCipher(buffer, caesarShift, false);
    default:
      throw new Error("Unknown encryption method");
  }
}
