import { z } from "zod";

export const encryptionMethodSchema = z.enum(["aes-gcm", "xor", "caesar"]);

export const encryptRequestSchema = z.object({
  method: encryptionMethodSchema,
  password: z.string().min(1),
  caesarShift: z.number().min(1).max(255).optional(),
});

export const decryptRequestSchema = z.object({
  method: encryptionMethodSchema,
  password: z.string().min(1),
  caesarShift: z.number().min(1).max(255).optional(),
});

export type EncryptionMethod = z.infer<typeof encryptionMethodSchema>;
export type EncryptRequest = z.infer<typeof encryptRequestSchema>;
export type DecryptRequest = z.infer<typeof decryptRequestSchema>;
