import { useState } from "react";
import { PLANS } from "../constants";
const SelectPlan = ({ setSelectedPlan, setCurrentPage }) => {
  const [selected, setSelected] = useState("");
  const [yearly, setYearly] = useState(false);
  const selectedPlan = PLANS.find((plan) => plan.plan === selected) || {};
  const selectedPlanType = selectedPlan.plan || "";
  const selectedPlanPrice = yearly
    ? selectedPlan.yearlyPrice
    : selectedPlan.monthlyPrice || 0;
  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log("form submitted");
    setSelectedPlan({ selectedPlanType, selectedPlanPrice, yearly });
    setCurrentPage((prev) => prev + 1);
  };
  // console.log(selectedPlan);
  return (
    <div>
      <div>
        <p className="mt-3 mb-2 text-2xl font-bold text-blue-950">
          Select your Plan
        </p>
        <p className="text-sm text-gray-400">
          You have the option of monthly or yearly billing
        </p>
      </div>

      {/* Choices */}
      <div className="my-6">
        <form onSubmit={(e) => handleSubmit(e)} className="">
          <div className="place-items-center gap-4 md:flex">
            {PLANS.map((plan) => (
              <label
                htmlFor={plan.plan}
                key={plan.plan}
                className={`mb-3 flex w-full cursor-pointer items-center justify-start rounded-xl border-1 px-3 py-4 transition-all duration-300 hover:scale-105 hover:shadow-lg md:mb-0 md:block md:w-35 ${
                  selected === plan.plan
                    ? "border-blue-600 bg-blue-50 shadow-md"
                    : "border-gray-300 hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  id={plan.plan}
                  name="plan"
                  value={plan.plan}
                  className="peer hidden"
                  checked={selected === plan.plan} // Let this only be true if the selected input is equlal to the current plan in the map
                  onChange={() => setSelected(plan.plan)}
                />
                <span className="inline-block md:mb-6">
                  <img src={plan.icon} alt={`${plan.plan}-icon`} />
                </span>
                <div className="w-full px-3">
                  <p className="mb-1 font-bold text-blue-950 capitalize">
                    {plan.plan}
                  </p>
                  <p className="mb-1 text-sm text-gray-500">
                    {yearly
                      ? `$${plan.yearlyPrice}/yr`
                      : `$${plan.monthlyPrice}/mo`}
                  </p>
                  {yearly && (
                    <p className="mb-1 text-sm font-bold text-blue-950">
                      2 months free
                    </p>
                  )}
                </div>
              </label>
            ))}
          </div>

          {/* Toggle */}
          <div className="my-5 flex items-center justify-center gap-4">
            <span
              className={`text-sm font-bold ${yearly ? "text-gray-600" : "text-blue-950"}`}
            >
              Monthly
            </span>
            {/* The actual toggle */}
            <div
              onClick={() => setYearly(!yearly)}
              className="flex h-6 w-12 cursor-pointer items-center rounded-full bg-blue-900 p-1"
            >
              <div
                className={`h-4 w-4 transform rounded-full bg-white shadow-md duration-300 ${
                  yearly ? "translate-x-6" : "translate-x-0"
                }`}
              ></div>
            </div>
            {/* End of actual toggle */}
            <span
              className={`text-sm font-bold ${yearly ? "text-blue-950" : "text-gray-600"}`}
            >
              Yearly
            </span>
                
          </div>

          <div className="mt-6 flex w-full items-center justify-between">
            <button
              type="button"
              className="font-bold text-gray-500 transition-colors hover:text-gray-700"
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Go back
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-950 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:bg-gray-400"
              disabled={!selected}
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SelectPlan;
