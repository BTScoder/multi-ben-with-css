import DesktopButtons from "./DesktopButtons";
import MobileButtons from "./MobileButtons";
const SideBar = () => {
  return (
    <div
      className="top-side h-50 w-full md:h-full md:w-[250px] md:rounded-xl"
      style={{
        backgroundImage: "url('/images/bg-sidebar-mobile.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <MobileButtons />
      <DesktopButtons />
    </div>
  );
};

export default SideBar;
