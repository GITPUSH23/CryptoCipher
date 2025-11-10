import { useState, useCallback } from "react";
import { Lock, Unlock, Shield, Key, FileCheck, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Logo from "@/components/Logo";
import FileUploadZone from "@/components/FileUploadZone";
import ProgressBar from "@/components/ProgressBar";
import EncryptionFlow from "@/components/EncryptionFlow";
import Footer from "@/components/Footer";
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
        return "Industry-standard 256-bit encryption used by governments and banks. Your file is transformed into unreadable data that can only be unlocked with your password.";
      case "xor":
        return "Fast symmetric encryption that scrambles your data using your password as a key. Good balance between speed and security.";
      case "caesar":
        return "Classic cipher that shifts each byte by a fixed amount. Educational and lightweight, best for non-sensitive files.";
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
            <div className="mb-6 animate-pulse-glow">
              <Logo size="xl" />
            </div>
            <h1 className="text-3xl md:text-4xl font-orbitron font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Secure File Encryption Platform
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Protect your sensitive files with military-grade encryption. Choose from multiple algorithms, 
              encrypt any file type, and share securely knowing only the right password can unlock your data.
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-10">
            <Card className="p-8 md:p-10 border-primary/20">
              <div className="mb-8">
                <h2 className="text-2xl font-orbitron font-semibold mb-2 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-primary" />
                  Encrypt or Decrypt Your Files
                </h2>
                <p className="text-sm text-muted-foreground">
                  Upload any file, choose your encryption method, and protect your data with a password
                </p>
              </div>

              <FileUploadZone
                onFileSelect={handleFileSelect}
                disabled={isProcessing}
              />

              {selectedFile && (
                <div className="mt-6 p-5 bg-muted/50 rounded-lg border border-border/50" data-testid="card-selected-file">
                  <div className="flex items-start gap-3">
                    <FileCheck className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate" data-testid="text-filename">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1" data-testid="text-fileinfo">
                        Size: {(selectedFile.size / 1024).toFixed(2)} KB • Type: {selectedFile.type || "Unknown"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <Label htmlFor="encryption-method" className="text-sm font-semibold text-foreground">
                        Encryption Method
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1 mb-3">
                        Select the algorithm that will be used to encrypt your file. Different methods offer varying levels of security and speed.
                      </p>
                    </div>
                  </div>
                  <Select
                    value={encryptionMethod}
                    onValueChange={(value) => setEncryptionMethod(value as EncryptionMethod)}
                    disabled={isProcessing}
                  >
                    <SelectTrigger id="encryption-method" data-testid="select-encryption-method" className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="aes-gcm">AES-GCM (256-bit) - Recommended</SelectItem>
                      <SelectItem value="xor">XOR Cipher - Fast & Balanced</SelectItem>
                      <SelectItem value="caesar">Caesar Cipher - Educational</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="p-3 bg-primary/5 rounded-md border border-primary/20">
                    <p className="text-xs text-foreground/90" data-testid="text-method-description">
                      {getMethodDescription(encryptionMethod)}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Info className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <Label htmlFor="password" className="text-sm font-semibold text-foreground">
                        Password
                      </Label>
                      <p className="text-xs text-muted-foreground mt-1 mb-3">
                        This password will be used to lock and unlock your file. Make it strong and memorable - you'll need the exact same password to decrypt the file later. Your password never leaves your device unencrypted.
                      </p>
                    </div>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter a strong password (minimum 8 characters recommended)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isProcessing}
                    className="w-full h-11"
                    data-testid="input-password"
                  />
                  <div className="flex items-start gap-2 p-3 bg-amber-500/5 rounded-md border border-amber-500/20">
                    <Shield className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-foreground/80">
                      <span className="font-semibold">Important:</span> Remember or securely save your password. 
                      Lost passwords cannot be recovered, and your file will be permanently inaccessible.
                    </p>
                  </div>
                </div>

                {encryptionMethod === "caesar" && (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <Label htmlFor="caesar-shift" className="text-sm font-semibold text-foreground">
                          Caesar Shift Value (1-255)
                        </Label>
                        <p className="text-xs text-muted-foreground mt-1 mb-3">
                          The number of positions each byte will be shifted during encryption. Both encryption and decryption must use the same shift value. Popular choice: 13 (ROT13).
                        </p>
                      </div>
                    </div>
                    <Input
                      id="caesar-shift"
                      type="number"
                      min="1"
                      max="255"
                      placeholder="Enter shift value (e.g., 13 for ROT13)"
                      value={caesarShift}
                      onChange={(e) => setCaesarShift(e.target.value)}
                      disabled={isProcessing}
                      className="w-full h-11"
                      data-testid="input-caesar-shift"
                    />
                  </div>
                )}

                {isProcessing && (
                  <ProgressBar
                    progress={progress}
                    label={progress < 100 ? "Processing your file securely" : "Complete"}
                    variant="cyan"
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                  <Button
                    onClick={encryptFile}
                    disabled={!selectedFile || !password || isProcessing}
                    className="w-full box-glow-cyan h-12 font-semibold"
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
                    className="w-full box-glow-purple h-12 font-semibold"
                    size="lg"
                    data-testid="button-decrypt"
                  >
                    <Unlock className="w-5 h-5 mr-2" />
                    Decrypt File
                  </Button>
                </div>
              </div>
            </Card>

            <EncryptionFlow />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 text-center hover-elevate">
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-full bg-primary/10 border-2 border-primary/30">
                    <Shield className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-3">
                  Multiple Algorithms
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Choose from AES-GCM (military-grade), XOR (fast & secure), or Caesar cipher (educational) based on your security needs and use case.
                </p>
              </Card>

              <Card className="p-6 text-center hover-elevate">
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-full bg-accent/10 border-2 border-accent/30">
                    <Key className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-3">
                  Server-Side Processing
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Your files are encrypted on secure servers using industry-standard cryptographic libraries for maximum reliability and performance.
                </p>
              </Card>

              <Card className="p-6 text-center hover-elevate">
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-full bg-secondary/10 border-2 border-secondary/30">
                    <FileCheck className="w-8 h-8 text-secondary" />
                  </div>
                </div>
                <h3 className="font-orbitron font-semibold text-lg mb-3">
                  Universal File Support
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Encrypt any file type - documents, images, videos, archives, databases - all are transformed into secure, encrypted formats.
                </p>
              </Card>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
