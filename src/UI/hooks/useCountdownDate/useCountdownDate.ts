"use client";
import * as React from "react";

export interface UseCountdownDateReturnValue {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function addZero(value: number) {
  return String(value).length === 1 ? `0${value}` : `${value}`;
}

export function calculateDateTime(
  targetDate: Date,
  placeholder: Date
): Record<keyof UseCountdownDateReturnValue, number> {
  const date = targetDate.getTime() - placeholder.getTime();

  return {
    days: Math.floor(date / (1000 * 60 * 60 * 24)),
    hours: Math.floor((date % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((date % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((date % (1000 * 60)) / 1000),
  };
}

/**
 * Custom hook to create a countdown timer to a target date.
 *
 * @param {Date} targetDate - The target date to count down to.
 * @param {string} [placeholder='- -'] - The placeholder value to display before the countdown starts.
 *
 * @returns {UseCountdownDateReturnValue} - An object containing the current countdown values in days, hours, minutes, and seconds.
 *
 * @example
 * const { days, hours, minutes, seconds } = useCountdownDate(new Date('2023-12-31T23:59:59'));
 *
 * return (
 *   <div>
 *     <p>Days: {days}</p>
 *     <p>Hours: {hours}</p>
 *     <p>Minutes: {minutes}</p>
 *     <p>Seconds: {seconds}</p>
 *   </div>
 * );
 */
export default function useCountdownDate(
  targetDate: Date,
  placeholder?: string
): UseCountdownDateReturnValue {
  const [timer, setTimer] = React.useState({
    days: placeholder,
    hours: placeholder,
    minutes: placeholder,
    seconds: placeholder,
  });

  const toggleTimer = React.useCallback(() => {
    const newDate = new Date();
    const { days, hours, minutes, seconds } = calculateDateTime(
      targetDate,
      newDate
    );

    setTimer({
      days: addZero(days),
      hours: addZero(hours),
      minutes: addZero(minutes),
      seconds: addZero(seconds),
    });
  }, [targetDate]);

  return (
    React.useEffect(() => {
      toggleTimer();
      const interval = setInterval(toggleTimer, 1000);
      return () => clearInterval(interval);
    }, []),
    timer as UseCountdownDateReturnValue
  );
}
