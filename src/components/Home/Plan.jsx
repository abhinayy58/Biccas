import { useState } from "react";

const Plan = () => {
  const [billing, setBilling] = useState("monthly");
  const [activePlan, setActivePlan] = useState("Pro");

  return (
    <section className="py-20 md:py-30">
      <div className="w-full mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-5xl font-bold text-text-active">
          Choose Plan <br /> That’s Right For You
        </h2>

        <p className="mt-4 text-lg text-text-muted max-w-xl py-2 mx-auto">
          Choose plan that works best for you, feel free to contact us
        </p>

        {/* Billing Toggle */}
        <div className="mt-10 flex justify-center items-center gap-4">
          <button
            onClick={() => setBilling("monthly")}
            className={`px-8 py-4 rounded-lg font-medium text-lg ${
              billing === "monthly"
                ? "text-white bg-primary"
                : "text-text-active"
            }`}
          >
            Bill Monthly
          </button>

          <button
            onClick={() => setBilling("yearly")}
            className={`px-8 py-4 rounded-lg font-medium text-lg ${
              billing === "yearly"
                ? "text-white bg-primary"
                : "text-text-active"
            }`}
          >
            Bill Yearly
          </button>
        </div>

        {/* Plans */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10">
          <PricingCard
            title="Free"
            price={billing === "monthly" ? 0 : 0}
            subtitle="Have a go and test your superpowers"
            features={[
              "2 Users",
              "2 Files",
              "Public Share & Comments",
              "Chat Support",
              "New income apps",
            ]}
            button="Signup for free"
            active={activePlan === "Free"}
            onClick={() => setActivePlan("Free")}
          />

          <PricingCard
            title="Pro"
            price={billing === "monthly" ? 8 : 16}
            badge="Save $50 a year"
            subtitle="Experiment the power of infinite possibilities"
            features={[
              "4 Users",
              "All apps",
              "Unlimited editable exports",
              "Folders and collaboration",
              "Collaboration - Soon",
            ]}
            button="Go to Pro"
            active={activePlan === "Pro"}
            onClick={() => setActivePlan("Pro")}
          />

          <PricingCard
            title="Business"
            price={billing === "monthly" ? 16 : 32}
            subtitle="Unveil new superpowers and join the Design League"
            features={[
              "All features of Pro plan",
              "Account Success Manager",
              "Single Sign-On (SSO)",
              "Co-conception program",
              "All incoming apps",
            ]}
            button="Goto Business"
            active={activePlan === "Business"}
            onClick={() => setActivePlan("Business")}
          />
        </div>
      </div>
    </section>
  );
};

export default Plan;

const PricingCard = ({
  title,
  price,
  subtitle,
  features,
  button,
  badge,
  active,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative cursor-pointer rounded-3xl p-6 md:p-10 border-2 transition-all duration-300 shadow-lg flex flex-col w-full ${
        active
          ? "bg-primary text-white md:scale-105 border-primary"
          : "bg-white text-black border-gray-200"
      }`}
    >
      {/* Header */}
      <h3 className="text-xl md:text-2xl font-semibold">{title}</h3>

      <p className="mt-2 text-base md:text-lg opacity-80">{subtitle}</p>

      {/* Price */}
      <div className="mt-6 flex justify-center items-end gap-1 pb-6">
        <span className="text-xl md:text-2xl">$</span>
        <span className="text-4xl md:text-5xl font-bold">{price}</span>
      </div>

      {/* Badge */}
      {badge && (
        <span className="mx-auto md:absolute md:top-[35%] md:right-[35%] bg-[#85DAB9] text-white px-3 py-1 text-sm md:text-lg font-semibold rounded-lg">
          {badge}
        </span>
      )}

      {/* Bottom Panel */}
      {active ? (
        <div className="mt-auto bg-white text-black rounded-2xl p-5 md:p-6 shadow-md">
          <ul className="space-y-3 text-left text-sm md:text-base">
            {features.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                ✓ {item}
              </li>
            ))}
          </ul>

          <button className="mt-6 w-full py-3 rounded-full font-medium bg-primary text-white">
            {button}
          </button>
        </div>
      ) : (
        <div className="mt-auto">
          <ul className="space-y-3 text-left text-sm md:text-base">
            {features.map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                ✓ {item}
              </li>
            ))}
          </ul>

          <button className="mt-6 w-full py-3 rounded-full font-medium bg-primary text-white">
            {button}
          </button>
        </div>
      )}
    </div>
  );
};
