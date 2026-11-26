"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import type { Media } from "@/data/projects";

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

function RoundButton({
  label,
  onClick,
  className = "",
  children,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-muted/30 bg-card/80 text-foreground backdrop-blur transition-colors hover:border-muted ${className}`}
    >
      {children}
    </button>
  );
}

const LEFT = "M15 18l-6-6 6-6";
const RIGHT = "M9 18l6-6-6-6";
const CLOSE = "M18 6L6 18M6 6l12 12";

export default function MediaGallery({
  media,
  title,
}: {
  media: Media[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const count = media.length;

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + count) % count),
    [count]
  );
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  // Keyboard + kunci scroll saat fullscreen
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = original;
    };
  }, [open, prev, next]);

  if (count === 0) return null;
  const current = media[index];

  return (
    <>
      {/* Tampilan biasa */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Tampilkan layar penuh"
          className="relative block aspect-video w-full overflow-hidden rounded-2xl bg-card"
        >
          {current.type === "image" ? (
            <Image
              src={current.src}
              alt={current.alt ?? title}
              fill
              sizes="(min-width: 896px) 896px, 100vw"
              className="object-cover"
            />
          ) : (
            <>
              <video
                key={current.src}
                src={`${current.src}#t=0.1`}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-background/30">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-card/80 text-foreground">
                  <Icon d="M8 5v14l11-7z" />
                </span>
              </span>
            </>
          )}
        </button>

        {count > 1 && (
          <>
            <RoundButton
              label="Sebelumnya"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2"
            >
              <Icon d={LEFT} />
            </RoundButton>
            <RoundButton
              label="Berikutnya"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <Icon d={RIGHT} />
            </RoundButton>
            <span className="absolute bottom-3 right-3 rounded-full bg-card/80 px-3 py-1 font-sans text-xs text-foreground backdrop-blur">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {/* Layar penuh */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
        >
          <RoundButton
            label="Tutup"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 z-10"
          >
            <Icon d={CLOSE} />
          </RoundButton>

          {count > 1 && (
            <>
              <RoundButton
                label="Sebelumnya"
                onClick={prev}
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2"
              >
                <Icon d={LEFT} />
              </RoundButton>
              <RoundButton
                label="Berikutnya"
                onClick={next}
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2"
              >
                <Icon d={RIGHT} />
              </RoundButton>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-sans text-sm text-muted">
                {index + 1} / {count}
              </span>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[80vh] w-[92vw]"
          >
            {current.type === "image" ? (
              <Image
                src={current.src}
                alt={current.alt ?? title}
                fill
                sizes="92vw"
                className="object-contain"
              />
            ) : (
              <video
                key={current.src}
                src={current.src}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}