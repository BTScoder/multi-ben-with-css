import { useState, useMemo } from "react";
const PersonalInfo = ({ setDetails, setCurrentPage }) => {
  const [userName, setuserName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  // const [error, setError] = useState("");

  const isComplete = useMemo(() => {
    return userName !== "" && email !== "" && phone !== "";
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isComplete) {
      // setError("Please fill all the fields before proceeding");
      return;
    }
    // setError("");
    console.log("form submitted");
    setDetails({ userName, email, phone });
    setCurrentPage((prev) => prev + 1);
  };
  return (
    <div>
      <div>
        <p className="mt-3 mb-2 text-2xl font-bold text-blue-950">
          Personal Info
        </p>
        <p className="text-sm text-gray-400">
          Please provide your name, email address and phone number
        </p>
      </div>
      <form onSubmit={handleSubmit} className="text-blue-950 md:my-5">
        <div>
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            value={userName}
            onChange={(e) => setuserName(e.target.value)}
            className="mb-4 w-full rounded-xl border-1 border-gray-400 p-2 text-gray-600"
            placeholder="eg. Ikemelu Chidinma"
          />
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 w-full rounded-xl border-1 border-gray-400 p-2 text-gray-600"
            placeholder="eg. ikemelu@example.com"
          />
        </div>
        <div>
          <label htmlFor="phone">Phone:</label>
          <input
            type="tel"
            name="phone"
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mb-4 w-full rounded-xl border-1 border-gray-400 p-2 text-gray-600"
            placeholder="eg. 08012345678"
          />
        </div>
        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={!isComplete}
            onClick={handleSubmit}
            className="rounded-lg bg-blue-950 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

export default PersonalInfo;
