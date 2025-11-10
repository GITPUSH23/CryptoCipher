import { useState, useEffect } from "react";
import ProgressBar from "../ProgressBar";

export default function ProgressBarExample() {
  const [progress1, setProgress1] = useState(0);
  const [progress2, setProgress2] = useState(45);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress1((prev) => (prev >= 100 ? 0 : prev + 5));
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl p-8 bg-background space-y-8">
      <ProgressBar progress={progress1} label="Encrypting file" variant="cyan" />
      <ProgressBar progress={progress2} label="Decrypting file" variant="purple" />
      <ProgressBar progress={100} label="Complete" variant="cyan" />
    </div>
  );
}
