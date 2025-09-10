import React, { useState } from "react";
import { ChevronLeft, Menu } from "lucide-react";
const Navbar = () => {
  const [isNavShrink, setIsNavShrink] = useState(false);
  return (
    <div
      className={`bg-[#282828] lg:min-h-screen w-full   rounded-r-lg transition-all duration-300 ${
        isNavShrink ? "lg:w-[50px]" : "lg:w-[220px]"
      }`}
    >
      <div className="flex lg:justify-evenly justify-between lg:border-b border-slate-400/50 items-center w-full lg:p-2 py-4 px-2">
        {!isNavShrink ? <h4 className="p-2">Thinkpad</h4> : <></>}
        <span
          className={`cursor-pointer hidden lg:block transition-all duration-700 ${
            isNavShrink ? "rotate-180" : "rotate-0"
          }`}
          onClick={() => setIsNavShrink(!isNavShrink)}
        >
          <ChevronLeft />
        </span>
        <h4 className="lg:hidden">Thinkpad</h4>
        <span className="lg:hidden">
          <Menu />
        </span>
      </div>
    </div>
  );
};

export default Navbar;
