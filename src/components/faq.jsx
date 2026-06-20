import { useState } from "react";

function FaqItem({ question, answer }) {
  const [isActive, setIsActive] = useState(false);

  function handleClick() {
    setIsActive((prev) => !prev);
  }

  return (
    <div className="cursor-pointer w-full mb-3">
      <div onClick={handleClick} className="flex mb-3 flex-row justify-between">
        <h1 className="font-body font-bold text-lg">{question}</h1>
        <button
          className={`text-xl font-body font-bold transition-transform duration-200 ${
            isActive ? "rotate-90" : "rotate-0"
          }`}
        >
          {">"}
        </button>
      </div>
      {isActive && (
        <div className="border border-[#F1DABF] rounded-lg px-4 py-5">
          {answer}
        </div>
      )}
    </div>
  );
}

function Faq() {
  const faqs = [
    {
      question: "How long does it take to see results?",
      answer:
        "We’d love to have you on board! Simply message us at 689-263-9359 someone will be in contact with you within 24 hours.",
    },
    {
      question: "How Can I Improve My Score?",
      answer:
        "Start with us today! Whether it’s getting negative items removed or positive lines added, we can help!",
    },
    {
      question:
        "Where Can I See My Credit Reports? Is There a Charge for This?",
      answer:
        "We use My Free Score Now because it includes all 3 credit reports (Experian, Equifax, and Transunion). While we do not charge a monthly fee for credit repair, My Free Score Now does charge monthly to provide you and us a refreshed copy of your credit report each month. If you use our affiliate link, the monthly charge will be around $39. It is mandatory that you are up to date with your My Free Score Now payment so we can check for updates and send new rounds out to the credit bureaus.",
    },
    {
      question: "My Score Is Going Down What’s Going?",
      answer:
        "Credit scores can fluctuate during the repair process as accounts are updated, corrected, or removed from your credit report.",
    },
    {
      question: "How Will I Know You Guys Are Really Working On My Credit?",
      answer:
        "You'll receive an invitation to download the client app, where you can track your progress in real time. The app shows how many negative accounts have been removed, how many remain, and a breakdown of your positive and negative accounts. You'll also receive text and email updates each time a dispute round is sent, so you'll always know what's happening with your file.",
    },
    {
      question: "How Long Does it Take to Fix My Credit?",
      answer:
        "Please allow 2-3 business days after all information has been received for us to prep, create an action plan and mail your disputes out to the 3 consumer reporting agencies. Once they are delivered to them, processing time starts! ✅ Results vary. Credit repair is not guaranteed, as each credit file is different. Credit repair takes patience! With that being said, there are no refunds.",
    },
  ];

  return (
    <>
      <div className="px-5 bg-[#362417] md:px-8 py-10">
        <h1 className="text-4xl font-head md:text-5xl font-bold mb-5">FAQ</h1>
        <div className="flex flex-col">
          {faqs.map((faq, index) => (
            <FaqItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>

      <div className="bg-linear-to-r from-[black] to-[#2b1d13] px-5 md:px-8 py-10">
        <div>
          <h1 className="text-3xl font-head md:text-4xl mb-5">
            Communication Policy
          </h1>
          <p>
            This program is designed for efficiency and confidentiality. All
            communication is handled through your client portal and email. Phone
            consultations are not included and must be booked separately if
            needed.
          </p>
        </div>

        <div className="mt-6">
          <h1 className="text-3xl font-head md:text-4xl mb-5">Policy Notice</h1>
          <p>All sales are final. No refunds will be issued.</p>
        </div>
      </div>

      <div className="px-5 md:px-8 py-10">
        <div className="border px-5 flex flex-col gap-4 items-center py-6 rounded-xl">
          <h1 className="text-3xl font-head md:text-5xl mb-3">
            Ready To Start?
          </h1>
          <p className="text-center font-body md:text-lg">
            Get 3 months of credit disputes for $169 and start positioning your
            credit for your next move.
          </p>
          <a
            href="https://buy.stripe.com/dRm5kF2KsecA1pC6HRcfK09"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F1DABF] active:scale-95 font-body mt-4 min-w-[60%] md:text-lg font-bold hover:text-[#362315] text-black py-2 px-4 rounded-full text-center inline-block"
          >
            Get started now
          </a>
        </div>
      </div>
    </>
  );
}

export default Faq;
