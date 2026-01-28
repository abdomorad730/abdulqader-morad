import { counterItems } from "../index";
import React, { useEffect, useRef, useState } from "react";

function Counter() {
  const [counts, setCounts] = useState(counterItems.map(() => 0));
  const [hasStarted, setHasStarted] = useState(false);
  const counterRef = useRef(null);

  // 👀 Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect(); // يشتغل مرة واحدة بس
        }
      },
      { threshold: 0.3 } // 30% من السكشن
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 🔢 Counter logic
  useEffect(() => {
    if (!hasStarted) return;

    const interval = setInterval(() => {
      setCounts((prev) => {
        const updated = prev.map((count, i) => {
          if (count < counterItems[i].value) {
            const increment = Math.ceil(counterItems[i].value / 100);
            return Math.min(count + increment, counterItems[i].value);
          }
          return count;
        });

        const finished = updated.every(
          (count, i) => count === counterItems[i].value
        );

        if (finished) clearInterval(interval);

        return updated;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [hasStarted]);

  return (
    <div
      ref={counterRef}
      id="counter"
      className="padding-x-lg xl:mt-0 mt-32"
    >
      <div className="mx-auto grid-4-cols">
        {counterItems.map((item, index) => (
          <div
            key={item.label}
            className="bg-zinc-900 rounded-lg p-10 flex flex-col justify-center"
          >
            <div className="counter-number text-white text-5xl font-bold mb-2">
              {counts[index]}
              {item.suffix}
            </div>

            <div className="text-white-50 text-lg">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Counter;
