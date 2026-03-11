import { useEffect, useState } from "react";

export default function NumberCard({ value, label }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = displayValue;
    let end = value;

    if (start === end) return;

    let duration = 800;
    let startTime = null;

    function animate(time) {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);

      const current = Math.floor(start + (end - start) * progress);
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <div className="number-card">
      <div className="number">{displayValue}</div>
      <div className="label">{label}</div>

      <style jsx>{`
        .number-card {
          background: #111;
          color: white;
          padding: 20px;
          border-radius: 12px;
          width: 180px;
          text-align: center;
          box-shadow: 0 6px 20px rgba(0,0,0,0.3);
        }

        .number {
          font-size: 42px;
          font-weight: bold;
          height: 50px;
          overflow: hidden;
        }

        .label {
          font-size: 14px;
          opacity: 0.7;
          margin-top: 6px;
        }
      `}</style>
    </div>
  );
}