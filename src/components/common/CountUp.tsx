import { useEffect, useState } from "react";

type CountUpProps = {
    end: number;
    duration?: number;
};

export default function CountUp({
    end,
    duration = 1200,
}: CountUpProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timeout = setTimeout(() => {
            let start = 0;
            const increment = end / (duration / 8);

            const timer = setInterval(() => {
                start += increment;

                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(timer);
        }, 5000); // isto vreme kada se pojavi statistika

        return () => clearTimeout(timeout);
    }, [end, duration]);

    return <>{count}</>;
}