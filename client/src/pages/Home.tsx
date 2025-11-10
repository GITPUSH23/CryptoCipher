import { useState, useCallback } from "react";
import { Lock, Unlock, Download, Shield, Key, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";
import FileUploadZone from "@/components/FileUploadZone";
import ProgressBar from "@/components/ProgressBar";
import bgImage from "@assets/generated_images/Crypto_security_background_wallpaper_4c5d08b6.png";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [encryptedData, setEncryptedData] = useState<ArrayBuffer | null>(null);
  const { toast } = useToast();

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setProgress(0);
    setEncryptedData(null);
    console.log("File selected:", file.name);
  }, []);

  const simulateProgress = useCallback((callback: () => void) => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          callback();
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  }, []);

  const encryptFile = useCallback(async () => {
    if (!selectedFile || !password) {
      toast({
        title: "Missing information",
        description: "Please select a file and enter a password",
        variant: "destructive",
      });
      return;
    }

    setIsEncrypting(true);
    
    try {
      const fileData = await selectedFile.arrayBuffer();
      const encoder = new TextEncoder();
      const passwordData = encoder.encode(password);
      
      const keyMaterial = await window.crypto.subtle.importKey(
        "raw",
        passwordData,
        { name: "PBKDF2" },
        false,
        ["deriveBits", "deriveKey"]
      );

      const salt = window.crypto.getRandomValues(new Uint8Array(16));
      
      const key = await window.crypto.subtle.deriveKey(
        {
          name: "PBKDF2",
          salt: salt,
          iterations: 100000,
          hash: "SHA-256",
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        true,
        ["encrypt", "decrypt"]
      );

      const iv = window.crypto.getRandomValues(new Uint8Array(12));

      simulateProgress(async () => {
        const encrypted = await window.crypto.subtle.encrypt(
          {
            name: "AES-GCM",
            iv: iv,
          },
          key,
          fileData
        );

        const encryptedWithMetadata = new Uint8Array(
          salt.length + iv.length + encrypted.byteLength
        );
        encryptedWithMetadata.set(salt, 0);
        encryptedWithMetadata.set(iv, salt.length);
        encryptedWithMetadata.set(new Uint8Array(encrypted), salt.length + iv.length);

        setEncryptedData(encryptedWithMetadata.buffer);
        setIsEncrypting(false);

        const blob = new Blob([encryptedWithMetadata], { type: "application/octet-stream" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${selectedFile.name}.encrypted`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        toast({
          title: "Encryption complete",
          description: `${selectedFile.name} has been encrypted and downloaded`,
        });
      });
    } catch (error) {
      setIsEncrypting(false);
      toast({
        title: "Encryption failed",
        description: "An error occurred during encryption",
        variant: "destructive",
      });
    }
  }, [selectedFile, password, toast, simulateProgress]);

  const decryptFile = useCallback(async () => {
    if (!selectedFile || !password) {
      toast({
        title: "Missing information",
        description: "Please select an encrypted file and enter the password",
        variant: "destructive",
      });
      return;
    }

    setIsDecrypting(true);

    try {
      const fileData = await selectedFile.arrayBuffer();
      const dataView = new Uint8Array(fileData);

      const salt = dataView.slice(0, 16);
      const iv = dataView.slice(16, 28);
      const encrypted = dataView.slice(28);

      const encoder = new TextEncoder();
      const passwordData = encoder.encode(password);
      
      const keyMaterial = await window.crypto.subtle.importKey(
        "raw",
        passwordData,
        { name: "PBKDF2" },
        false,
        ["deriveBits", "deriveKey"]
      );

      const key = await window.crypto.subtle.deriveKey(
        {
          name: "PBKDF2",
          salt: salt,
          iterations: 100000,
          hash: "SHA-256",
        },
        keyMaterial,
        { name: "AES-GCM", length: 256 },
        true,
        ["encrypt", "decrypt"]
      );

      simulateProgress(async () => {
        try {
          const decrypted = await window.crypto.subtle.decrypt(
            {
              name: "AES-GCM",
              iv: iv,
            },
            key,
            encrypted
          );

          setIsDecrypting(false);

          const originalName = selectedFile.name.replace(".encrypted", "");
          const blob = new Blob([decrypted]);
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = originalName;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);

          toast({
            title: "Decryption complete",
            description: `File has been decrypted and downloaded as ${originalName}`,
          });
        } catch (error) {
          setIsDecrypting(false);
          toast({
            title: "Decryption failed",
            description: "Invalid password or corrupted file",
            variant: "destructive",
          });
        }
      });
    } catch (error) {
      setIsDecrypting(false);
      toast({
        title: "Decryption failed",
        description: "An error occurred during decryption",
        variant: "destructive",
      });
    }
  }, [selectedFile, password, toast, simulateProgress]);

  const isProcessing = isEncrypting || isDecrypting;

  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative min-h-screen bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 10, 15, 0.85), rgba(10, 10, 15, 0.90)), url(${bgImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

        <div className="relative z-10 container mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <div className="mb-4 animate-pulse-glow">
              <Logo size="xl" />
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Military-grade AES-GCM encryption for your sensitive files. Secure, fast, and completely client-side.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="p-8">
              <FileUploadZone
                onFileSelect={handleFileSelect}
                disabled={isProcessing}
              />

              {selectedFile && (
                <div className="mt-6 p-4 bg-muted rounded-md border border-border">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">Selected file:</span> {selectedFile.name}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Size: {(selectedFile.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              )}

              <div className="mt-8 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Encryption Password
                  </label>
                  <Input
                    type="password"
                    placeholder="Enter a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isProcessing}
                    className="w-full"
                    data-testid="input-password"
                  />
                </div>

                {isProcessing && (
                  <ProgressBar
                    progress={progress}
                    label={isEncrypting ? "Encrypting file" : "Decrypting file"}
                    variant={isEncrypting ? "cyan" : "purple"}
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    onClick={encryptFile}
                    disabled={!selectedFile || !password || isProcessing}
                    className="w-full box-glow-cyan"
                    size="lg"
                    data-testid="button-encrypt"
                  >
                    <Lock className="w-5 h-5 mr-2" />
                    Encrypt File
                  </Button>

                  <Button
                    onClick={decryptFile}
                    disabled={!selectedFile || !password || isProcessing}
                    variant="secondary"
                    className="w-full box-glow-purple"
                    size="lg"
                    data-testid="button-decrypt"
                  >
                    <Unlock className="w-5 h-5 mr-2" />
                    Decrypt File
                  </Button>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-2">
                  AES-GCM 256-bit
                </h3>
                <p className="text-sm text-muted-foreground">
                  Military-grade encryption standard used by governments worldwide
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-accent/10">
                    <Key className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-2">
                  Client-Side Only
                </h3>
                <p className="text-sm text-muted-foreground">
                  Your files never leave your device. Complete privacy guaranteed
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-secondary/10">
                    <FileCheck className="w-8 h-8 text-secondary" />
                  </div>
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-2">
                  Any File Type
                </h3>
                <p className="text-sm text-muted-foreground">
                  Encrypt documents, images, videos, and any other file format
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
