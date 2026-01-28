import { SiGrammarly } from "react-icons/si";
const companies = [
  { name: "Unsplash", logo: "/Images/unsplash.svg" },
  { name: "Notion", logo: "/Images/notion.svg" },
  { name: "Intercom", logo: "/Images/intercom.svg" },
  { name: "Descript", logo: "/Images/descript.svg" },
  { name: "Grammarly", logo: "/Images/grammarly.svg" },
];

export default function CompanyAdd() {
  return (
    <div className="w-full overflow-hidden py-14">
      <p className="mb-10 text-center text-4xl font-medium text-text-active">
        More than 25,000 teams use Collabs
      </p>

      {/* Marquee Track */}
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee gap-20">
          {[...companies, ...companies].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 opacity-70 hover:opacity-100 transition"
            >
                {item.name === "Grammarly" ? (
                  <SiGrammarly size={32} className="text-text-muted" />
                ) : (
                  <img src={item.logo} alt={item.name} className="h-8 w-auto object-contain" />
                )
                }

              <span className="text-sm font-medium text-text-muted uppercase tracking-wide">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
