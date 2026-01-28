import React from "react";
import Benifit from "./Benifit";
import Plan from "./Plan";

const features = [
  {
    title: "Collboration Teams",
    description: "Here you can handle projects together with team virtually",
    imgSrc: "/Images/CollborationTeams.svg",
  },
  {
    title: "Cloud Storage",
    description: "No nedd to worry about storage because we provide storage up to 2 TB",
    imgSrc: "/Images/CloudStorage.svg",
  },
  {
    title: "Daily Analytics",
    description: "We always provide useful informatin to make it easier for you every day",
    imgSrc: "/Images/DailyAnalytics.svg",
  },
];

const Feature = () => {
  return (
    <div className="bg-brand-gradient2 page-container">
      {/* Feature */}
<div className="py-20">
  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
    {/* Heading */}
    <h2 className="text-5xl font-bold text-black leading-tight">
      Our Features <br /> you can get
    </h2>

    {/* Description */}
    <p className="text-lg text-gray-500 max-w-xl">
      We offer a variety of interesting features that you can help increase your
      productivity at work and manage your project easily
    </p>

    {/* Button */}
    <button className="bg-[#54BD95] text-white px-6 py-3 rounded-full font-medium hover:opacity-90 transition whitespace-nowrap">
      Get Started
    </button>
  </div>
   {/* Feature List */}
<div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
  {features.map((feature, index) => (
    <div
      key={index}
      className="flex flex-col py-8 gap-4 py-6"
    >
      <img
        src={feature.imgSrc}
        alt={feature.title}
        className="w-full h-full object-contain mb-4"
      />

      <h3 className="text-xl pl-2 font-semibold text-text-active">
        {feature.title}
      </h3>

      <p className="text-text-muted pl-2  max-w-sm">
        {feature.description}
      </p>
    </div>
  ))}
</div>

</div>

      <Benifit />
     <Plan />
    </div>
  );
};

export default Feature;
