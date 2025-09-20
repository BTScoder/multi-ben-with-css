const Summary = ({ data, yearly, setCurrentPage }) => {
  const selectedAddons = data.addOns || [];

  // Calculate plan price
  const planPrice = data.plan.price || 0;

  // Calculate total addon price
  // OMo ben. Na AI run the calculation
  const addonTotal = selectedAddons.reduce((sum, addon) => {
    const addonPrice = yearly
      ? addon.yearlyPrice || 0
      : addon.monthlyPrice || 0;
    return sum + addonPrice;
  }, 0);

  // Calculate total price
  const total = planPrice + addonTotal;

  return (
    <div>
      <div className="mb-6">
        <h2 className="pb-2 text-2xl font-bold text-blue-950">Finishing Up</h2>
        <p className="text-sm text-gray-400">
          Double check everything looks OK before confirming
        </p>
      </div>

      {/* Summary content */}
      <div className="rounded-lg bg-blue-100 p-4">
        {/* Plan selected Div */}
        <div className="flex items-center justify-between border-b border-gray-300 pb-6 text-blue-950">
          <div className="flex flex-col">
            <p className="font-semibold capitalize">
              {data.plan.type || "None selected"}
            </p>
            <p
              className="cursor-pointer text-sm underline hover:text-blue-600"
              onClick={() => setCurrentPage(2)}
            >
              Change
            </p>
          </div>
          <p>
            {yearly
              ? `$${data.plan.price || 0}/yr`
              : `$${data.plan.price || 0}/mo`}
          </p>
        </div>

        {/* Addons selected Div */}
        <ul className="mt-3 text-gray-400">
          {selectedAddons.map((addon) => (
            <li
              key={addon.id}
              className="flex justify-between pb-3 text-sm capitalize"
            >
              {addon.addon || "No addon selected"}
              <span className="text-sm text-blue-950">
                {yearly
                  ? `+$${addon.yearlyPrice || 0}/yr`
                  : `+$${addon.monthlyPrice || 0}/mo`}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Total */}
      <p className="mt-6 flex justify-between text-gray-400">
        Total({yearly ? "per year" : "per month"})
        <span className="font-bold text-blue-950">
          ${total}/{yearly ? "yr" : "mo"}
        </span>
      </p>
    </div>
  );
};

export default Summary;
