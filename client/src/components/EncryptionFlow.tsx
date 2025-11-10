import { FileText, Lock, Shield, User, Unlock, CheckCircle, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function EncryptionFlow() {
  const steps = [
    {
      icon: FileText,
      title: "Original File",
      description: "Your document, image, or any file",
      color: "primary",
      delay: "0s",
    },
    {
      icon: Lock,
      title: "Encryption",
      description: "Secured with your password",
      color: "secondary",
      delay: "0.5s",
    },
    {
      icon: Shield,
      title: "Encrypted File",
      description: "Protected & unreadable",
      color: "accent",
      delay: "1s",
    },
    {
      icon: User,
      title: "Receiver",
      description: "Gets encrypted file",
      color: "primary",
      delay: "1.5s",
    },
    {
      icon: Unlock,
      title: "Decryption",
      description: "Using the password",
      color: "secondary",
      delay: "2s",
    },
    {
      icon: CheckCircle,
      title: "Original File",
      description: "Restored successfully",
      color: "green",
      delay: "2.5s",
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "bg-primary/20 border-primary text-primary";
      case "secondary":
        return "bg-secondary/20 border-secondary text-secondary";
      case "accent":
        return "bg-accent/20 border-accent text-accent";
      case "green":
        return "bg-green-500/20 border-green-500 text-green-500";
      default:
        return "bg-primary/20 border-primary text-primary";
    }
  };

  return (
    <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-primary/20" data-testid="card-encryption-flow">
      <h3 className="font-orbitron text-xl font-semibold text-center mb-8 text-primary">
        How File Encryption Works
      </h3>
      
      <div className="relative">
        <div className="hidden lg:flex items-center justify-between gap-3 xl:gap-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-3 xl:gap-4 flex-1">
              <div className="flex-1 animate-flow-step" style={{ animationDelay: step.delay }}>
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="relative">
                    <div className={`absolute inset-0 blur-xl rounded-full animate-pulse ${step.color === 'green' ? 'bg-green-500/20' : `bg-${step.color}/20`}`} style={{ animationDelay: step.delay }} />
                    <div className={`relative p-4 rounded-full border-2 ${getColorClasses(step.color).split(' ')[0]} ${getColorClasses(step.color).split(' ')[1]}`}>
                      <step.icon className={`w-8 h-8 ${getColorClasses(step.color).split(' ')[2]}`} />
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground" data-testid={`text-flow-step-${index}`}>{step.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{step.description}</p>
                  </div>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="flex items-center animate-arrow-flow" style={{ animationDelay: step.delay }}>
                  <ArrowRight className="w-5 h-5 text-muted-foreground/50" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="animate-flow-step" style={{ animationDelay: step.delay }}>
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <div className={`absolute inset-0 blur-xl rounded-full animate-pulse ${step.color === 'green' ? 'bg-green-500/20' : `bg-${step.color}/20`}`} style={{ animationDelay: step.delay }} />
                  <div className={`relative p-3 rounded-full border-2 ${getColorClasses(step.color).split(' ')[0]} ${getColorClasses(step.color).split(' ')[1]}`}>
                    <step.icon className={`w-6 h-6 ${getColorClasses(step.color).split(' ')[2]}`} />
                  </div>
                </div>
                <div className="flex-1 pt-1">
                  <p className="font-semibold text-base text-foreground mb-1" data-testid={`text-flow-step-${index}`}>{step.title}</p>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="flex justify-center my-3 animate-arrow-flow" style={{ animationDelay: step.delay }}>
                  <div className="h-8 w-0.5 bg-gradient-to-b from-primary/50 to-secondary/50" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
            Your files are encrypted with industry-standard algorithms. Only someone with the correct password and encryption method can decrypt and access the original content.
          </p>
        </div>
      </div>
    </Card>
  );
}
