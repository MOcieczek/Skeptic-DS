"use client";

import * as React from "react";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import styles from "./Radio.module.css";

export type RadioProps = React.ComponentProps<typeof BaseRadio.Root>;

export const Radio = React.forwardRef<React.ElementRef<typeof BaseRadio.Root>, RadioProps>(
  function Radio({ className, ...otherProps }, ref) {
    const mergedClassName =
      typeof className === "string" ? `${styles.Radio} ${className}` : className ?? styles.Radio;

    return (
      <BaseRadio.Root ref={ref} data-slot="radio" className={mergedClassName} {...otherProps}>
        <BaseRadio.Indicator className={styles.Indicator} data-slot="radio-indicator" />
      </BaseRadio.Root>
    );
  },
);
