import { FaCheck } from "react-icons/fa6";

const Benifit = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-16 py-24">
  {/* LEFT SIDE */}
  <div className="lg:w-1/3 space-y-6">
    <h2 className="text-5xl font-bold text-text-active leading-tight">
      What Benefit Will <br /> You Get
    </h2>

    <ul className="space-y-4 text-lg text-text-muted">
      <li className="flex items-center gap-4"><span className="w-8 h-8 bg-primary rounded-full p-2"><FaCheck className="text-white" /> </span>Free Consulting With Expert Saving Money</li>
      <li className="flex items-center gap-4"><span className="w-8 h-8 bg-primary rounded-full p-2"><FaCheck className="text-white" /> </span>Online Transaction</li>
      <li className="flex items-center gap-4"><span className="w-8 h-8 bg-primary rounded-full p-2"><FaCheck className="text-white" /> </span>Investment Report Every Month</li>
      <li className="flex items-center gap-4"><span className="w-8 h-8 bg-primary rounded-full p-2"><FaCheck className="text-white" /> </span>Saving Money For The Future</li>
      <li className="flex items-center gap-4"><span className="w-8 h-8 bg-primary rounded-full p-2"><FaCheck className="text-white" /> </span>Online Transaction</li>
    </ul>
  </div>

<div className="lg:w-2/3 flex justify-center relative">
  <img
    src="/Images/Benifit.svg"
    alt="Benefits Illustration"
    className="max-w-full h-auto"
  />
</div>
</div>

  )
}

export default Benifit