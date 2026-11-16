import * as React from "react";
import { IconButton } from "../IconButton/IconButton.js";
import { Icon } from "../Icon/Icon.js";
import styles from "./DatePicker.module.css";

function ChevronLeftGlyph(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 3 6 8l4 5" />
    </svg>
  );
}

function ChevronRightGlyph(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3l4 5-4 5" />
    </svg>
  );
}

const WEEKDAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function buildGrid(month: Date) {
  const first = startOfMonth(month);
  const gridStart = new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay());
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    return { date, outside: date.getMonth() !== month.getMonth() };
  });
}

export interface DatePickerProps
  extends Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> {
  /** The selected date (controlled). */
  value?: Date | null;
  /** The selected date (uncontrolled). @default null */
  defaultValue?: Date | null;
  onValueChange?: (date: Date) => void;
  /** Any date within the visible month (controlled). */
  month?: Date;
  /** Any date within the initially visible month. @default `value` ?? today */
  defaultMonth?: Date;
  onMonthChange?: (month: Date) => void;
  /** A date for which this returns `true` can't be selected. */
  isDateDisabled?: (date: Date) => boolean;
}

export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(
  {
    value,
    defaultValue = null,
    onValueChange,
    month,
    defaultMonth,
    onMonthChange,
    isDateDisabled,
    className,
    ...otherProps
  },
  forwardedRef,
) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState<Date | null>(defaultValue);
  const selected = value !== undefined ? value : uncontrolledValue;

  const [uncontrolledMonth, setUncontrolledMonth] = React.useState<Date>(() =>
    startOfMonth(defaultMonth ?? selected ?? new Date()),
  );
  const visibleMonth = month !== undefined ? startOfMonth(month) : uncontrolledMonth;
  const today = React.useMemo(() => new Date(), []);

  function goToMonth(next: Date) {
    if (month === undefined) setUncontrolledMonth(next);
    onMonthChange?.(next);
  }

  function selectDate(date: Date) {
    if (isDateDisabled?.(date)) return;
    if (value === undefined) setUncontrolledValue(date);
    onValueChange?.(date);
    if (
      date.getMonth() !== visibleMonth.getMonth() ||
      date.getFullYear() !== visibleMonth.getFullYear()
    ) {
      goToMonth(startOfMonth(date));
    }
  }

  const cells = React.useMemo(() => buildGrid(visibleMonth), [visibleMonth]);
  const monthLabel = visibleMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div
      ref={forwardedRef}
      className={[styles.Root, className].filter(Boolean).join(" ")}
      data-slot="date-picker"
      {...otherProps}
    >
      <div className={styles.Nav} data-slot="date-picker-nav">
        <IconButton
          label="Previous month"
          variant="ghost"
          size="sm"
          onClick={() => goToMonth(addMonths(visibleMonth, -1))}
        >
          <Icon size="sm" className={styles.NavIcon}>
            <ChevronLeftGlyph />
          </Icon>
        </IconButton>
        <p className={styles.MonthLabel}>{monthLabel}</p>
        <IconButton
          label="Next month"
          variant="ghost"
          size="sm"
          onClick={() => goToMonth(addMonths(visibleMonth, 1))}
        >
          <Icon size="sm" className={styles.NavIcon}>
            <ChevronRightGlyph />
          </Icon>
        </IconButton>
      </div>
      <div className={styles.Weekdays} data-slot="date-picker-weekdays" aria-hidden="true">
        {WEEKDAY_LABELS.map((weekdayLabel) => (
          <span key={weekdayLabel} className={styles.Weekday}>
            {weekdayLabel}
          </span>
        ))}
      </div>
      <div className={styles.Grid} data-slot="date-picker-grid">
        {cells.map(({ date, outside }) => {
          const disabled = isDateDisabled?.(date) ?? false;
          const isSelected = selected !== null && selected !== undefined && isSameDay(date, selected);
          const isToday = isSameDay(date, today);
          return (
            <button
              key={date.toISOString()}
              type="button"
              className={styles.Day}
              data-slot="date-picker-day"
              data-outside={outside ? "" : undefined}
              data-selected={isSelected ? "" : undefined}
              data-today={isToday ? "" : undefined}
              data-disabled={disabled ? "" : undefined}
              disabled={disabled}
              aria-current={isToday ? "date" : undefined}
              aria-pressed={isSelected}
              aria-label={date.toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
              onClick={() => selectDate(date)}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
});
