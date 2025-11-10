import { useState, useCallback } from "react";
import { Lock, Unlock, Shield, Key, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";
import FileUploadZone from "@/components/FileUploadZone";
import ProgressBar from "@/components/ProgressBar";
import bgImage from "@assets/generated_images/Crypto_security_background_wallpaper_4c5d08b6.png";
import type { EncryptionMethod } from "@shared/schema";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [encryptionMethod, setEncryptionMethod] = useState<EncryptionMethod>("aes-gcm");
  const [caesarShift, setCaesarShift] = useState("13");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setProgress(0);
  }, []);

  const simulateProgress = useCallback((duration: number): Promise<void> => {
    return new Promise((resolve) => {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, duration / 10);

      setTimeout(() => {
        clearInterval(interval);
        setProgress(100);
        setTimeout(resolve, 300);
      }, duration);
    });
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

    if (encryptionMethod === "caesar" && (parseInt(caesarShift) < 1 || parseInt(caesarShift) > 255)) {
      toast({
        title: "Invalid shift value",
        description: "Caesar shift must be between 1 and 255",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("data", JSON.stringify({
        method: encryptionMethod,
        password,
        caesarShift: encryptionMethod === "caesar" ? parseInt(caesarShift) : undefined,
      }));

      const progressPromise = simulateProgress(2000);

      const response = await fetch("/api/encrypt", {
        method: "POST",
        body: formData,
      });

      await progressPromise;

      if (!response.ok) {
        throw new Error("Encryption failed");
      }

      const blob = await response.blob();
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
    } catch (error) {
      toast({
        title: "Encryption failed",
        description: "An error occurred during encryption",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  }, [selectedFile, password, encryptionMethod, caesarShift, toast, simulateProgress]);

  const decryptFile = useCallback(async () => {
    if (!selectedFile || !password) {
      toast({
        title: "Missing information",
        description: "Please select an encrypted file and enter the password",
        variant: "destructive",
      });
      return;
    }

    if (encryptionMethod === "caesar" && (parseInt(caesarShift) < 1 || parseInt(caesarShift) > 255)) {
      toast({
        title: "Invalid shift value",
        description: "Caesar shift must be between 1 and 255",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("data", JSON.stringify({
        method: encryptionMethod,
        password,
        caesarShift: encryptionMethod === "caesar" ? parseInt(caesarShift) : undefined,
      }));

      const progressPromise = simulateProgress(2000);

      const response = await fetch("/api/decrypt", {
        method: "POST",
        body: formData,
      });

      await progressPromise;

      if (!response.ok) {
        throw new Error("Decryption failed");
      }

      const blob = await response.blob();
      const originalName = selectedFile.name.replace(".encrypted", "");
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
      toast({
        title: "Decryption failed",
        description: "Invalid password, wrong method, or corrupted file",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  }, [selectedFile, password, encryptionMethod, caesarShift, toast, simulateProgress]);

  const getMethodDescription = (method: EncryptionMethod) => {
    switch (method) {
      case "aes-gcm":
        return "Military-grade 256-bit encryption with authenticated encryption";
      case "xor":
        return "Fast XOR cipher with password-based key derivation";
      case "caesar":
        return "Classic shift cipher with configurable rotation value";
    }
  };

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
              Multiple encryption methods: AES-GCM, XOR, and Caesar cipher. Secure, fast, and versatile.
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
                  <Label htmlFor="encryption-method" className="text-sm font-medium text-foreground mb-2">
                    Encryption Method
                  </Label>
                  <Select
                    value={encryptionMethod}
                    onValueChange={(value) => setEncryptionMethod(value as EncryptionMethod)}
                    disabled={isProcessing}
                  >
                    <SelectTrigger id="encryption-method" data-testid="select-encryption-method">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aes-gcm">AES-GCM (256-bit)</SelectItem>
                      <SelectItem value="xor">XOR Cipher</SelectItem>
                      <SelectItem value="caesar">Caesar Cipher</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-2">
                    {getMethodDescription(encryptionMethod)}
                  </p>
                </div>

                <div>
                  <Label htmlFor="password" className="text-sm font-medium text-foreground mb-2">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isProcessing}
                    className="w-full"
                    data-testid="input-password"
                  />
                </div>

                {encryptionMethod === "caesar" && (
                  <div>
                    <Label htmlFor="caesar-shift" className="text-sm font-medium text-foreground mb-2">
                      Caesar Shift (1-255)
                    </Label>
                    <Input
                      id="caesar-shift"
                      type="number"
                      min="1"
                      max="255"
                      placeholder="13"
                      value={caesarShift}
                      onChange={(e) => setCaesarShift(e.target.value)}
                      disabled={isProcessing}
                      className="w-full"
                      data-testid="input-caesar-shift"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      The rotation value for the Caesar cipher (ROT13 = 13)
                    </p>
                  </div>
                )}

                {isProcessing && (
                  <ProgressBar
                    progress={progress}
                    label={progress < 100 ? "Processing file" : "Complete"}
                    variant="cyan"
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
                  Multiple Algorithms
                </h3>
                <p className="text-sm text-muted-foreground">
                  Choose from AES-GCM, XOR, or Caesar cipher based on your needs
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-accent/10">
                    <Key className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-2">
                  Server-Side Processing
                </h3>
                <p className="text-sm text-muted-foreground">
                  Secure backend encryption with optimized performance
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
