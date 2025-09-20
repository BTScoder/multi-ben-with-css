import Sidebar from "./components/SideBar";
import Content from "./components/Content";
function App() {
  return (
    <>
      <div className="relative h-screen items-center justify-center bg-blue-100 md:flex">
        <div className="mx-auto items-center justify-between bg-white md:flex md:h-[500px] md:max-w-[800px] md:rounded-xl md:p-5">
          <Sidebar />
          <Content />
        </div>
      </div>
    </>
  );
}

export default App;
