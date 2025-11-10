import { Upload } from "lucide-react";
import { useState, useCallback } from "react";

interface FileUploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export default function FileUploadZone({
  onFileSelect,
  disabled = false,
}: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      if (disabled) return;

      const file = e.dataTransfer.files[0];
      if (file) {
        onFileSelect(file);
      }
    },
    [onFileSelect, disabled]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  return (
    <div
      className={`relative border-2 border-dashed rounded-md p-12 transition-all duration-300 ${
        isDragging
          ? "border-primary bg-primary/10 box-glow-cyan"
          : "border-border bg-card hover:border-primary/50"
      } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() =>
        !disabled && document.getElementById("file-input")?.click()
      }
      data-testid="zone-file-upload"
    >
      <input
        id="file-input"
        type="file"
        className="sr-only"
        onChange={handleFileInput}
        disabled={disabled}
        data-testid="input-file"
      />

      <div className="flex flex-col items-center gap-4 text-center">
        <div
          className={`p-6 rounded-full ${
            isDragging ? "bg-primary/20" : "bg-muted"
          } transition-all duration-300`}
        >
          <Upload
            className={`w-12 h-12 ${
              isDragging ? "text-primary" : "text-muted-foreground"
            }`}
          />
        </div>

        <div>
          <p className="text-lg font-medium text-foreground mb-2">
            Drop your file here or click to browse
          </p>
          <p className="text-sm text-muted-foreground">
            Any file type supported • Maximum security guaranteed
          </p>
        </div>
      </div>
    </div>
  );
}
