interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showGlow?: boolean;
}

export default function Logo({ size = "lg", showGlow = true }: LogoProps) {
  const sizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-5xl",
    xl: "text-7xl",
  };

  return (
    <h1
      className={`font-orbitron font-bold ${sizeClasses[size]} ${
        showGlow ? "neon-glow-cyan" : ""
      } text-primary transition-all duration-300`}
      data-testid="logo-cryptovault"
    >
      CryptoVault
    </h1>
  );
}
