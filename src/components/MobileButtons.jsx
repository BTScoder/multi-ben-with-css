const MobileButtons = () => {
  return (
    <div className="buttons flex items-center justify-center gap-4 pt-10 md:hidden">
      <div className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white">
        <a href="#">1</a>
      </div>
      <div className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white">
        <a href="#">2</a>
      </div>
      <div className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white">
        <a href="#">3</a>
      </div>
      <div className="flex h-4 w-4 items-center justify-center rounded-full border-1 border-white p-5 font-bold text-white">
        <a href="#">4</a>
      </div>
    </div>
  );
};

export default MobileButtons;
