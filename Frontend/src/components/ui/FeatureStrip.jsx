import { Truck, RefreshCcw, ShieldCheck, BadgeCheck } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    subtitle: "On orders above ₹999",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    subtitle: "7 days return policy",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    subtitle: "100% secure checkout",
  },
  {
    icon: BadgeCheck,
    title: "Best Quality",
    subtitle: "Premium products",
  },
];

const FeatureStrip = () => {
  return (
    <section className="w-full bg-white border-b">
      <div className="max-w-[1400px] mx-auto px-8 md:px-10 py-4">
        <div className="flex items-center justify-around gap-4 md:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className={`flex items-center gap-3 justify-center md:justify-start ${
                    index === 0 ? "hidden sm:flex" : "flex"
                }`}
                >
                <Icon size={26} className="text-[#0D1B2A]" />

                <div>
                  <h3 className="text-sm md:text-base font-semibold text-[#1A1A1A]">
                    {feature.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-500">
                    {feature.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeatureStrip;