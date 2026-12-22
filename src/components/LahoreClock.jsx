import { useEffect, useState } from "react";
import { FiClock } from "react-icons/fi";

function getTime() {
  const now = new Date();
  return {
    dateTime: now.toISOString(),
    value: new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "Asia/Karachi",
    }).format(now),
  };
}

export default function LahoreClock() {
  const [time, setTime] = useState(getTime);

  useEffect(() => {
    const interval = window.setInterval(() => setTime(getTime()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="lahore-clock" aria-label="Local time in Lahore">
      <FiClock aria-hidden="true" />
      Lahore <time dateTime={time.dateTime}>{time.value}</time>
    </span>
  );
}
