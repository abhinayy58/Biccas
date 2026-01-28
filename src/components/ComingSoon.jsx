import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-01-01T00:00:00").getTime();

function getTimeRemaining(targetDate) {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const ComingSoon = () => {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(TARGET_DATE));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(TARGET_DATE));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#54BD95]/10 to-white px-6">
      <div className="max-w-3xl text-center">

        {/* Badge */}
        <span className="inline-block bg-primary/10 text-primary px-5 py-2 rounded-full font-medium mb-6">
          🚀 Launching Soon
        </span>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold text-text-active">
          We’re Building <br /> Something Amazing
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg text-text-muted max-w-xl mx-auto">
          Our product is almost ready. Join the waitlist and be the first to
          know when we launch.
        </p>

        {/* Countdown */}
        <div className="mt-12 flex justify-center gap-6 flex-wrap">
          <TimeBox label="Days" value={timeLeft.days} />
          <TimeBox label="Hours" value={timeLeft.hours} />
          <TimeBox label="Minutes" value={timeLeft.minutes} />
          <TimeBox label="Seconds" value={timeLeft.seconds} />
        </div>

        {/* Email */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-4 rounded-xl border outline-none w-full sm:w-[300px]"
          />

          <button className="bg-primary text-white px-8 py-4 rounded-xl font-semibold">
            Notify Me
          </button>
        </div>

      </div>
    </section>
  );
};

export default ComingSoon;

const TimeBox = ({ label, value }) => {
  return (
    <div className="bg-white shadow-lg rounded-2xl px-6 py-4 min-w-[90px]">
      <p className="text-3xl font-bold text-primary">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
};
