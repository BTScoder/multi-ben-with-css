const DesktopButtons = () => {
  return (
    <div className="steps hidden px-6 py-7 md:block">
      <div className="mb-8 flex items-center justify-start gap-4">
        <a
          href=""
          className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white"
        >
          1
        </a>
        <div>
          <p className="text-gray-500 uppercase">Step 1</p>
          <p className="text-white uppercase">Your Info</p>
        </div>
      </div>

      <div className="mb-8 flex items-center justify-start gap-4">
        <a
          href=""
          className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white"
        >
          2
        </a>
        <div>
          <p className="text-gray-500 uppercase">Step 2</p>
          <p className="text-white uppercase">Select plan</p>
        </div>
      </div>

      <div className="mb-8 flex items-center justify-start gap-4">
        <a
          href=""
          className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white"
        >
          3
        </a>
        <div>
          <p className="text-gray-500 uppercase">Step 3</p>
          <p className="text-white uppercase">Add-ons</p>
        </div>
      </div>
      <div className="mb-8 flex items-center justify-start gap-4">
        <a
          href=""
          className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white"
        >
          4
        </a>
        <div>
          <p className="text-gray-500 uppercase">Step 4</p>
          <p className="text-white uppercase">Summary</p>
        </div>
      </div>
    </div>
  );
};

export default DesktopButtons;
