import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-16 border-t border-border/50 bg-background/80 backdrop-blur-sm" data-testid="footer-main">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center gap-2 text-primary" data-testid="text-university">
            <GraduationCap className="w-6 h-6" />
            <span className="font-orbitron text-lg font-semibold">
              Graphic Era Hill University
            </span>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Made by Students
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="px-3 py-1 rounded-md bg-primary/10 text-primary font-medium" data-testid="text-student-amit">
                AMIT BORA
              </span>
              <span className="px-3 py-1 rounded-md bg-primary/10 text-primary font-medium" data-testid="text-student-mohit">
                MOHIT SINGH
              </span>
              <span className="px-3 py-1 rounded-md bg-primary/10 text-primary font-medium" data-testid="text-student-naman">
                NAMAN PANDEY
              </span>
              <span className="px-3 py-1 rounded-md bg-primary/10 text-primary font-medium" data-testid="text-student-nirmal">
                NIRMAL SINGH METHA
              </span>
            </div>
          </div>

          <div className="text-xs text-muted-foreground/70 text-center max-w-md">
            <p data-testid="text-footer-description">
              A secure file encryption platform demonstrating advanced cryptographic implementations
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
