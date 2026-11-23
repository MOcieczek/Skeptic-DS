"use client";

import * as React from "react";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Switch.module.css";

export type SwitchProps = React.ComponentProps<typeof BaseSwitch.Root>;

export const Switch = React.forwardRef<React.ElementRef<typeof BaseSwitch.Root>, SwitchProps>(
  function Switch(otherProps, ref) {
    const defaultProps = { className: styles.Switch, "data-slot": "switch" };

    return (
      <BaseSwitch.Root ref={ref} {...mergeProps(defaultProps, otherProps)}>
        <BaseSwitch.Thumb className={styles.Thumb} data-slot="switch-thumb" />
      </BaseSwitch.Root>
    );
  },
);
