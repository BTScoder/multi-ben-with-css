import { useState } from "react";
import { ADDONS } from "../constants";

const Addons = ({ yearly, setAddons, setCurrentPage }) => {
  const [differentAddons, setDifferentAddons] = useState(ADDONS);

  const handleAddonChange = (id) => {
    const updatedAddons = differentAddons.map((addon) => {
      if (addon.id === id) {
        return { ...addon, isChecked: !addon.isChecked };
      }
      return addon;
    });
    setDifferentAddons(updatedAddons);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setAddons(differentAddons.filter((addon) => addon.isChecked));
    setCurrentPage((prev) => prev + 1);
  };
  return (
    <>
      <div className="mb-6">
        <h2 className="mb-3 text-2xl font-bold text-blue-950">Add ons Page</h2>
        <p className="text-gray-500">Addons help enhance gaming experience</p>
      </div>

      <form onSubmit={(e) => handleSubmit(e)}>
        {differentAddons.map((addon) => (
          <div key={addon.id}>
            <label
              htmlFor={addon.addon.replace(/\s+/g, "-")}
              className={`mb-3 flex items-center gap-4 rounded-lg border border-gray-300 p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                addon.isChecked
                  ? "border-blue-600 bg-blue-50 shadow-md"
                  : "border-gray-300 hover:border-blue-300"
              }`}
            >
              <input
                type="checkbox"
                id={addon.addon.replace(/\s+/g, "-")} // ID's should not have spaces so we used regex to remove them and replace it with dashes
                value={addon.addon} // forget about this for now
                checked={addon.isChecked}
                onChange={() => handleAddonChange(addon.id)}
                className="flex-shrink-0"
              />
              <div className="flex flex-1 flex-col items-start">
                <p className="font-medium text-blue-950 capitalize">
                  {addon.addon}
                </p>
                <p className="text-sm font-semibold text-gray-400">
                  {addon.desc}
                </p>
              </div>
              <p className="flex-shrink-0 font-medium text-purple-600">
                {yearly
                  ? `+$${addon.yearlyPrice}/yr`
                  : `+$${addon.monthlyPrice}/mo`}
              </p>
            </label>
          </div>
        ))}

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
            disabled={
              differentAddons.filter((addon) => addon.isChecked).length === 0
            }
          >
            Next
          </button>
        </div>
      </form>

      {/* Display filtered results */}
      {/* <div>
        <h2>Selected Addons: </h2>
        <ul>
          {
            // Step 8: Display a list of only the checked lights.
            differentAddons
              .filter((addon) => addon.isChecked) // Filter out unchecked bulbs
              .map((addon) => (
                <li key={addon.id}>{addon.addon}</li> // Map the remaining ones to list items
              ))
          }
        </ul>
      </div> */}
    </>
  );
};

export default Addons;
