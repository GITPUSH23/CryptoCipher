import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { encryptRequestSchema, decryptRequestSchema } from "@shared/schema";
import { encryptFile, decryptFile } from "./encryption";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Encrypt file endpoint
  app.post("/api/encrypt", upload.single("file"), async (req: Request, res) => {
    try {
      const file = (req as any).file;
      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const body = JSON.parse(req.body.data || "{}");
      const validation = encryptRequestSchema.safeParse(body);

      if (!validation.success) {
        return res.status(400).json({ error: validation.error.errors });
      }

      const { method, password, caesarShift } = validation.data;
      const fileBuffer = file.buffer;

      const encrypted = encryptFile(fileBuffer, method, password, caesarShift);

      res.set({
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${file.originalname}.encrypted"`,
      });

      res.send(encrypted);
    } catch (error) {
      console.error("Encryption error:", error);
      res.status(500).json({ error: "Encryption failed" });
    }
  });

  // Decrypt file endpoint
  app.post("/api/decrypt", upload.single("file"), async (req: Request, res) => {
    try {
      const file = (req as any).file;
      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const body = JSON.parse(req.body.data || "{}");
      const validation = decryptRequestSchema.safeParse(body);

      if (!validation.success) {
        return res.status(400).json({ error: validation.error.errors });
      }

      const { method, password, caesarShift } = validation.data;
      const fileBuffer = file.buffer;

      const decrypted = decryptFile(fileBuffer, method, password, caesarShift);

      const originalName = file.originalname.replace(".encrypted", "");

      res.set({
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${originalName}"`,
      });

      res.send(decrypted);
    } catch (error) {
      console.error("Decryption error:", error);
      res.status(500).json({ error: "Decryption failed. Check your password and settings." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
