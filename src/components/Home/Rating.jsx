import React from "react";

const data = [
  {
    id: 1,
    imgSrc: "/Images/rating.svg",
    heading: "Publishing",
    desc: "Plan, collaborate, and publishing your content that drives meaningful engagement and growth for your brand",
  },
  {
    id: 2,
    imgSrc: "/Images/rating1.svg",
    heading: "Analytics",
    desc: "Analyze your performance and create gorgeous report",
  },

  {
    id: 3,
    imgSrc: "/Images/rating2.svg",
    heading: "Engagement",
    desc: "Quickly navigate you and engage with your audience",
  },
];

const Rating = () => {
  return (
    <div className="bg-[#F9F8FE page-container min-h-[500px] py-20 text-text-muted">
      <div className="flex flex-col md:flex-row items-center justify-center gap-8">
        {/* left section */}
        <div className="w-full md:w-1/2 flex flex-col justify-center gap-10">
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-7xl text-text-active">
                How we support our pratner all over the world
              </p>
            </div>
            <div>
              <p>
                SaaS become a common delivery model for many business
                application, including <br /> office software, messaging
                software, payroll processing software, <br /> DBMS software,
                management software
              </p>
            </div>
            <div className="flex gap-8">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, index) => (
                    <span key={index} className="text-2xl text-yellow-400">
                      &#9733;
                    </span>
                  ))}
                </div>
                <p className="text-text-active">
                  <span className="font-bold">4.9</span> / 5 Rating
                </p>
                <p className="text-text-muted">databricks</p>
              </div>
              <div className="flex flex-col gap-3 pl-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, index) => (
                    <span
                      key={index}
                      className={`text-2xl ${index < 4 ? "text-yellow-400" : "text-gray-400"}`}
                    >
                      &#9733;
                    </span>
                  ))}
                </div>
                <p className="text-text-active ">
                  <span className="font-bold">4.8</span> / 5 Rating
                </p>
                <p className="text-text-muted">Chainalysis</p>
              </div>
            </div>
          </div>
        </div>
        {/* right section */}
        <div className="w-full md:w-1/2 grid grid-cols-1 gap-8 md:mt-0">
          {data.map((item) => (
            <div key={item.id} className="flex items-start gap-4 p-6">
              {/* Image */}
              <div className="flex items-center justify-center rounded-lg bg-[#FFFFFF] p-4 text-white">
                <img
                  src={item.imgSrc}
                  alt={item.heading}
                  className="w-8  h-8 object-contain"
                />
              </div>

              {/* Text */}
              <div>
                <h3 className="text-xl  font-semibold text-text-active">
                  {item.heading}
                </h3>
                <p className="text-lg text-gray-500 w-2/3 mt-1 text-text-muted">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rating;
