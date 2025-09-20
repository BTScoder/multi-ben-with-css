import { useState } from "react";
import React from "react";
import PersonalInfo from "./PersonalInfo";
import PAGES from "../constants";
const Content = () => {
  const [currentPage, setcurrentPage] = useState(1);
  const [data, setData] = useState({
    personalInfo: {
      name: "",
      email: "",
      phone: "",
    },
    plan: {
      type: "",
      price: 0,
    },
    addOns: [],
    yearlyBilling: false,
  });

  // This block updates the personalInfo object
  const setDetails = ({ userName, email, phone }) => {
    setData((prev) => ({
      ...prev,
      personalInfo: {
        name: userName,
        email,
        phone,
      },
    }));
  };

  const setSelectedPlan = ({ selectedPlanType, selectedPlanPrice, yearly }) => {
    // console.log(selectedPlanType);
    setData((prev) => ({
      ...prev,
      plan: {
        type: selectedPlanType,
        price: selectedPlanPrice,
      },
      yearlyBilling: yearly,
    }));
  };

  const setAddons = (selectedAddons) => {
    setData((prev) => ({
      ...prev,
      addOns: selectedAddons,
    }));
  };
  console.log(data);

  return (
    <div className="content absolute top-30 left-1/2 w-[80%] -translate-x-1/2 transform rounded-xl bg-blue-50 shadow-lg md:static md:top-0 md:left-0 md:h-full md:w-[550px] md:translate-x-0 md:bg-white md:shadow-none">
      <div className="px-4 py-5 md:ps-10">
        {/* <PersonalInfo changePage={setCurrentPage} /> */}

        {PAGES.map((page) =>
          page.page === currentPage ? (
            <page.component
              key={page.page}
              data={data}
              setDetails={setDetails}
              setSelectedPlan={setSelectedPlan}
              setCurrentPage={setcurrentPage}
              setAddons={setAddons}
              yearly={data.yearlyBilling}
            />
          ) : null,
        )}
      </div>
    </div>
  );
};

export default Content;
