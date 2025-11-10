import Logo from "../Logo";

export default function LogoExample() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 p-8 bg-background">
      <Logo size="xl" />
      <Logo size="lg" />
      <Logo size="md" />
      <Logo size="sm" showGlow={false} />
    </div>
  );
}
