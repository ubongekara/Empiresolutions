import checkmark from "../assets/whitecheck.png";

function Section2() {
  return (
    <>
      <div className="px-5 md:px-8 py-10">
        <h1 className="text-3xl font-head md:5xl mb-1">What We Can Remove</h1>
        <p className="text-md md:text-xl leading-5 mb-5 text-neutral-200">
          We help challenge inaccurate, outdated, or unverifiable negative items
          that may be hurting your credit profile.
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Foreclosures</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Collections</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Charge-Offs</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Student Loans</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Judgments</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Late Payments</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Medical Bills</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Repossessions</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Public Records</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Bankruptcies</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Child-Support</p>
          </div>
          <div className="rounded-lg flex flex-row gap-3  items-center px-3 py-3 bg-[#362417] border-[#F1DABF] text-[#F1DABF] border ">
            <img
              src={checkmark}
              alt="checkmark"
              className="rounded-full size-5 py-0.5 px-1 text-white border border-[#F1DABF]"
            />
            <p className="text-lg font-body font-bold">Hard Inquiries</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Section2;
