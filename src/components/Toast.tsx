"use client";
import { useEffect, useState } from "react";

type Props = { message: string; onClose?: () => void; durationMs?: number };

export function Toast({ message, onClose, durationMs = 3000 }: Props) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => {
      setOpen(false);
      onClose?.();
    }, durationMs);
    return () => clearTimeout(t);
  }, [durationMs, onClose]);
  if (!open) return null;
  return (
    <div className="toast">
      <div className="alert alert-error">
        <span>{message}</span>
      </div>
    </div>
  );
}
