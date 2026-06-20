import ceo from "../assets/ceo.png";
import logo from "../assets/logo.png";

function Hero() {
  return (
    <>
      <div className="bg-[linear-gradient(to_right,black_10%,#362417_35%,#362417_60%,black_100%)] px-5 md:px-8 min-h-screen py-13 text-center">
        <img src={logo} alt="Company Logo" className="size-35 mx-auto mb-4" />

        <div className="flex  flex-col items-center justify-between gap-3">
          <h1 className="text-xl backdrop-blur-sm border-[#F1DABF]  w-fit border p-2 rounded-xl  mb-4 font-body">
            Father's Day Special
          </h1>
          <h2 className="text-4xl md:text-left font-head font-bold mb-4">
            Fix Your Credit. Build Your Next Move.
          </h2>
          <p className="text-lg leading-4 md:text-left font-body text-neutral-400">
            Being a father comes with enough on his plate. Don’t let your credit
            be the thing standing in your way.
          </p>
          <div className="bg-[black] border-[#F1DABF]  w-fit border px-6 py-5 rounded-2xl mt-4">
            <h1 className="text-4xl font-bold">$169</h1>
            <h2 className="text-2xl font-semibold">
              3 months of credit disputes
            </h2>
            <p className="text-md text-neutral-200">
              For inaccurate, outdated, or unverifiable items impacting your
              credit.
            </p>
          </div>

          <div className="flex mt-3 flex-col md:flex-row gap-3 items-center">
            <button className="uppercase active:border active:border-white hover:-translate-y-1  duration-300 translation-all rounded-full font-body px-7 py-4 bg-[#572d20]">
              Fix My Credit Now
            </button>
            <button className="uppercase active:border active:border-[#000000] hover:-translate-y-1 font-bold duration-300 translation-all text-black rounded-full font-body px-8 py-4 bg-[#F1DABF]">
              View How It Works
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
