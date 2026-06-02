import { useEffect, useState } from 'react';

export function useCounter(target, duration = 1500) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const num = parseFloat(target.toString().replace(/[^0-9.]/g, ''));
    if (!num) return;
    const step = num / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= num) { setCount(num); clearInterval(timer); }
      else setCount(current);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}
