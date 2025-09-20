import PersonalInfo from "./components/PersonalInfo.jsx";
import SelectPlan from "./components/SelectPlan.jsx";
import AddOns from "./components/Addons.jsx";
import Summary from "./components/Summary.jsx";
import ArcadeIcon from "./assets/icon-arcade.svg";
import AdvancedIcon from "./assets/icon-advanced.svg";
import ProIcon from "./assets/icon-pro.svg";
const PAGES = [
  {
    page: 1,
    component: PersonalInfo,
  },
  {
    page: 2,
    component: SelectPlan,
  },
  {
    page: 3,
    component: AddOns,
  },
  {
    page: 4,
    component: Summary,
  },
];

const PLANS = [
  {
    plan: "arcade",
    monthlyPrice: 9,
    yearlyPrice: 90,
    icon: ArcadeIcon,
  },
  {
    plan: "advanced",
    monthlyPrice: 12,
    yearlyPrice: 120,
    icon: AdvancedIcon,
  },
  {
    plan: "pro",
    monthlyPrice: 15,
    yearlyPrice: 150,
    icon: ProIcon,
  },
];

export const ADDONS = [
  {
    id: 1,
    desc: "Access to multiplayer games",
    addon: "online service",
    isChecked: false,
    monthlyPrice: 1,
    yearlyPrice: 10,
  },
  {
    id: 2,
    desc: "Extra 1TB of cloud save",
    addon: "larger storage",
    isChecked: false,
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
  {
    id: 3,
    desc: "Custom theme on your profile",
    addon: "customizable profile",
    isChecked: false,
    monthlyPrice: 2,
    yearlyPrice: 20,
  },
];

export default PAGES;
export { PLANS };
