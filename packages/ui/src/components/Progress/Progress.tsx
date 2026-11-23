"use client";

import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Progress.module.css";

export type ProgressVariant = "linear" | "circular";
/** Ring diameter for `variant="circular"`; track thickness for `variant="linear"`. Same four steps as `Thumbnail`'s size scale (24/32/40/56px). */
export type ProgressSize = "sm" | "md" | "lg" | "xl";

/** Ring diameter in px — mirrors `--sk-space-8/9/10/(10+6)` (24/32/40/56),
 * same as `.Ring`'s CSS sizing. SVG geometry (the circle's `r`, `viewBox`)
 * needs real numbers, same reasoning as Button.module.css's per-size px. */
const RING_PX: Record<ProgressSize, number> = { sm: 24, md: 32, lg: 40, xl: 56 };
/** Ring stroke thickness in px — mirrors `--sk-space-1/2/2/3` (2/4/4/6). */
const RING_STROKE_PX: Record<ProgressSize, number> = { sm: 2, md: 4, lg: 4, xl: 6 };

export type ProgressRootProps = Omit<React.ComponentProps<typeof BaseProgress.Root>, "children"> & {
  /** @default "linear" */
  variant?: ProgressVariant;
  /** @default "md" */
  size?: ProgressSize;
  /**
   * `variant="linear"`: composed as children, same as Base UI's own anatomy
   * (`Progress.Track` wrapping `Progress.Indicator`, plus an optional
   * `Progress.Label`/`Progress.Value`).
   * `variant="circular"`: the ring's center content — omit for the default
   * formatted percentage (`Progress.Value`), or pass e.g. an `Icon` for a
   * completed/error state.
   */
  children?: React.ReactNode;
};

function toPercent(value: number | null | undefined, min: number, max: number) {
  if (value == null || !Number.isFinite(value)) return null;
  const raw = max === min ? 0 : ((value - min) / (max - min)) * 100;
  return Math.min(100, Math.max(0, Number.isNaN(raw) ? 0 : raw));
}

const ProgressRoot = React.forwardRef<React.ElementRef<typeof BaseProgress.Root>, ProgressRootProps>(
  function ProgressRoot(
    { variant = "linear", size = "md", value, min = 0, max = 100, children, ...otherProps },
    ref,
  ) {
    const defaultProps = {
      className: styles.Progress,
      "data-slot": "progress",
      "data-variant": variant,
      "data-size": size,
    };

    if (variant === "circular") {
      const pct = toPercent(value, min, max);
      const box = RING_PX[size];
      const stroke = RING_STROKE_PX[size];
      const radius = (box - stroke) / 2;
      const circumference = 2 * Math.PI * radius;
      const dashOffset = circumference * (1 - (pct ?? 25) / 100);
      return (
        <BaseProgress.Root
          ref={ref}
          value={value}
          min={min}
          max={max}
          {...mergeProps(defaultProps, otherProps)}
        >
          <div className={styles.Ring} data-slot="progress-ring">
            <svg
              className={styles.RingSvg}
              width="100%"
              height="100%"
              viewBox={`0 0 ${box} ${box}`}
              aria-hidden="true"
            >
              <circle
                className={styles.RingTrack}
                cx={box / 2}
                cy={box / 2}
                r={radius}
                strokeWidth={stroke}
              />
              <circle
                className={styles.RingIndicator}
                cx={box / 2}
                cy={box / 2}
                r={radius}
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${box / 2} ${box / 2})`}
              />
            </svg>
            <div className={styles.Center} data-slot="progress-center">
              {children ??
                (size !== "sm" && size !== "md" ? (
                  <BaseProgress.Value className={styles.Value} data-slot="progress-value" />
                ) : null)}
            </div>
          </div>
        </BaseProgress.Root>
      );
    }

    return (
      <BaseProgress.Root ref={ref} value={value} min={min} max={max} {...mergeProps(defaultProps, otherProps)}>
        {children}
      </BaseProgress.Root>
    );
  },
);

export type ProgressTrackProps = React.ComponentProps<typeof BaseProgress.Track>;
export type ProgressIndicatorProps = React.ComponentProps<typeof BaseProgress.Indicator>;
export type ProgressLabelProps = React.ComponentProps<typeof BaseProgress.Label>;
export type ProgressValueProps = React.ComponentProps<typeof BaseProgress.Value>;

const ProgressTrack = React.forwardRef<React.ElementRef<typeof BaseProgress.Track>, ProgressTrackProps>(
  function ProgressTrack(otherProps, ref) {
    const defaultProps = { className: styles.Track, "data-slot": "progress-track" };
    return <BaseProgress.Track ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ProgressIndicator = React.forwardRef<
  React.ElementRef<typeof BaseProgress.Indicator>,
  ProgressIndicatorProps
>(function ProgressIndicator(otherProps, ref) {
  const defaultProps = { className: styles.Indicator, "data-slot": "progress-indicator" };
  return <BaseProgress.Indicator ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const ProgressLabel = React.forwardRef<React.ElementRef<typeof BaseProgress.Label>, ProgressLabelProps>(
  function ProgressLabel(otherProps, ref) {
    const defaultProps = { className: styles.Label, "data-slot": "progress-label" };
    return <BaseProgress.Label ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ProgressValue = React.forwardRef<React.ElementRef<typeof BaseProgress.Value>, ProgressValueProps>(
  function ProgressValue(otherProps, ref) {
    const defaultProps = { className: styles.Value, "data-slot": "progress-value" };
    return <BaseProgress.Value ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

export const Progress = {
  Root: ProgressRoot,
  Track: ProgressTrack,
  Indicator: ProgressIndicator,
  Label: ProgressLabel,
  Value: ProgressValue,
};
