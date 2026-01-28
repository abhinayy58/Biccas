import { GoPlay } from "react-icons/go";
import CompanyAdd from "./CompanyAdd";
const Banner = () => {
  return (
    <>
    <div className="flex flex-col md:flex-row min-h-screen items-center justify-center gap-8">
      {/* Left Section */}
      <div className="w-full md:w-1/2 flex flex-col justify-center gap-10">
        <p className="text-[60px] leading-[70px] font-bold text-text-active">
          We’re here to Increase your Productivity
        </p>
        <p>
            <img src="/Images/BannerCircle.svg" alt="line" />
        </p>

        <p className="text-text-active text-lg">
          Let's make your work more organized and easy using <br /> the Taskio
          Dashboard with the latest <br /> features for managing work every day.
        </p>

        <div className="flex gap-4">
          <button className="bg-primary text-white px-6 py-3 rounded-full transition">
            Try free trail
          </button>
          <div className="flex px-6 items-center cursor-pointer">
            {" "}
            <span className="mr-2">
              <GoPlay size={30} />
            </span>
            <button className="cursor-pointer py-3 text-text-active transition">
              View Demo
            </button>
          </div>
        </div>
      </div>

      {/* Right Section */}
<div className="w-full md:w-1/2 flex items-center justify-center mt-8 md:mt-0">
  <div className="relative w-full max-w-xl">
    
    {/* Main Banner Image */}
    <img
      src="/Images/BannerImage.svg"
      alt="banner-image"
      className="w-full h-auto"
    />
  </div>
</div>



    </div>
     <CompanyAdd />
    </>
     
  );
};

export default Banner;
