import ScreenShot1 from "../assets/screenshot1.jpeg";
import ScreenShot2 from "../assets/screenshot2.jpeg";
import ScreenShot3 from "../assets/screenshot3.jpeg";
import ScreenShot4 from "../assets/screenshot4.jpeg";
import ScreenShot5 from "../assets/screenshot5.jpeg";
import ScreenShot6 from "../assets/screenshot6.jpeg";

function Card() {
  return (
    <>
      <div className="bg-linear-to-r from-[black] to-[#2b1d13] px-5 md:px-8 py-10">
        <h1 className="text-3xl font-head md:text-5xl mb-7">
          Your 4-Step Process
        </h1>
        <div className="flex flex-col gap-5">
          <div className="border border-b-[#362417] border-t-[#362417] hover:shadow-md shadow-[#362417] rounded-lg px-5 md:px-9 py-8 md:py-10">
            <h1 className="text-5xl mb-3 opacity-30 font-body ">01</h1>
            <h2 className="text-xl md:text-2xl mb-4 uppercase font-bold font-body">
              Purchase your plan
            </h2>
            <a
              href="https://buy.stripe.com/dRm5kF2KsecA1pC6HRcfK09"
              target="_blank"
              className="text-md font-body text-neutral-300  hover:underline cursor-pointer active:scale-95"
            >
              Secure Your Spot and get started
            </a>
          </div>

          <div className="border border-b-[#362417] font-body border-t-[#362417] hover:shadow-md shadow-[#362417] rounded-lg px-5 md:px-9 py-8 md:py-10">
            <h1 className="text-5xl mb-3 opacity-30 font-body ">02</h1>
            <h2 className="text-xl md:text-2xl mb-2 uppercase font-bold font-body">
              Activate MyFreeScoreNow
            </h2>
            <h3 className="mb-4 text-[#F1DABF]">
              ($39/MONTH REQUIRED) — MANDATORY TO START YOUR SERVICE
            </h3>
            <p className="">. Must be activated immediately after purchase.</p>
            <p>. We cannot access or work your credit without it.</p>
            <p className="mt-2 mb-2 text-sm ">
              NO MYFREESCORENOW = NO SERVICE (ACCOUNT ON HOLD)
            </p>
            <div className="flex sm:justify-start justify-center">
              <a
                href="https://buy.stripe.com/dRm5kF2KsecA1pC6HRcfK09"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#362417] active:scale-95 cursor-pointer px-5 mt-3 py-3 rounded-full text-md uppercase font-bold font-body text-[#F1DABF] hover:underline inline-block"
              >
                Pay $39 myfreescorenow fee
              </a>
            </div>
          </div>

          <div className="border border-b-[#362417] font-body border-t-[#362417] hover:shadow-md shadow-[#362417] rounded-lg px-5 md:px-9 py-8 md:py-10">
            <h1 className="text-5xl mb-3 opacity-30 font-body ">03</h1>
            <h2 className="text-xl md:text-2xl mb-2 uppercase font-bold font-body">
              Complete Onboarding + Submit Documents
            </h2>
            <h3>Check your email after purchase and complete onboarding.</h3>
            <div>
              <h1 className="mb-4 text-[#F1DABF]">
                REQUIRED DOCUMENTS (NON-NEGOTIABLE):
              </h1>
              <p className="">. Valid Government ID</p>
              <p>. Social Security Card or SSN</p>
              <p>. Proof of Address (dated within last 30 days)</p>
              <p className="mt-2 mb-2 text-[#F1DABF] text-sm ">
                NO MYFREESCORENOW = NO SERVICE (ACCOUNT ON HOLD)
              </p>
            </div>
          </div>

          <div className="border border-red-500 bg-red-500/10 font-body border-t-[#362417] hover:shadow-md shadow-[#362417] rounded-lg px-5 md:px-9 py-8 md:py-10">
            <h1 className="text-5xl mb-3 opacity-30 font-body ">04</h1>
            <h2 className="text-xl md:text-2xl mb-2 uppercase font-bold font-body">
              Action Plan + We Begin Your Disputes
            </h2>
            <h3>Once myfreescorenow is active and onboarding is complete:</h3>
            <p className="">. Your 1st round is sent out after onboarding</p>
            <p>. You receive 6 total rounds (unless on the Unlimited plan)</p>
            <p>. A new round is sent every 30–45 days</p>
            <p className="mt-2 mb-2 text-[#F1DABF] text-sm ">
              We handle the process — you focus on results
            </p>
          </div>

          <div className="border bg-red-500/10 border-red-500 font-body  hover:shadow-md shadow-[#362417] rounded-xl px-5 md:px-9 py-8 md:py-10">
            <h1 className="text-5xl mb-3 opacity-100 text-red-500 font-body ">
              !
            </h1>
            <h2 className="text-xl text-[#F1DABF] md:text-2xl mb-2 uppercase font-bold font-body">
              Important
            </h2>
            <h3>IF ANY STEP IS INCOMPLETE:</h3>
            <p className="mt-3">. MyFreeScoreNow not active</p>
            <p>. Onboarding not completed</p>
            <p>. Documents not submitted</p>
            <p className="mt-3 mb-2 text-[#F1DABF] text-md ">
              Your account will not be started.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#000000] px-5 md:px-8 py-10">
        <h1 className="text-3xl font-head md:text-5xl mb-7">Client Success</h1>
        <div className="grid  md:grid-cols-3 items-center justify-center gap-5 ">
          <div className="overflow-hidden h-89 w-full border-[#F1DABF] flex justify-center items-center rounded-md text-center">
            <img
              src={ScreenShot1}
              className="w-full object-cover h-full object-center rounded-lg"
            />
          </div>
          <div className="border overflow-hidden h-90 w-full border-[#F1DABF] flex justify-center items-center rounded-md text-center">
            <img
              src={ScreenShot2}
              className="w-full object-cover h-full object-center rounded-lg"
            />
          </div>
          <div className="border overflow-hidden h-90 w-full border-[#F1DABF] flex justify-center items-center rounded-md text-center">
            <img
              src={ScreenShot3}
              className="w-full h-full object-cover object-center rounded-lg"
            />
          </div>
          <div className="border overflow-hidden h-90 w-full border-[#F1DABF] flex justify-center items-center rounded-md text-center">
            <img
              src={ScreenShot4}
              className="w-full h-full object-cover object-center rounded-lg"
            />
          </div>
          <div className="border overflow-hidden h-90 w-full border-[#F1DABF] flex justify-center items-center rounded-md text-center">
            <img
              src={ScreenShot5}
              className="w-full h-full object-cover object-center rounded-lg"
            />
          </div>
          <div className="border overflow-hidden h-90 w-full border-[#F1DABF] flex justify-center items-center rounded-md text-center">
            <img
              src={ScreenShot6}
              className="w-full h-full object-cover object-center rounded-lg"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
