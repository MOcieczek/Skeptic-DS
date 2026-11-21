import * as React from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Progress.module.css";

export type ProgressVariant = "linear" | "circular";
/** Ring diameter for `variant="circular"`; track thickness for `variant="linear"`. Same four steps as `Thumbnail`'s size scale (24/32/40/56px). */
export type ProgressSize = "sm" | "md" | "lg" | "xl";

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
      return (
        <BaseProgress.Root
          ref={ref}
          value={value}
          min={min}
          max={max}
          {...mergeProps(defaultProps, otherProps)}
        >
          <div
            className={styles.Ring}
            data-slot="progress-ring"
            style={{ "--sk-progress-pct": pct ?? 25 } as React.CSSProperties}
          >
            <div className={styles.Center} data-slot="progress-center">
              {children ?? <BaseProgress.Value className={styles.Value} data-slot="progress-value" />}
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
