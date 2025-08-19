import React, { useRef } from "react";

import Nav from "../../compornent/Nav";
import ShinyText from "../../compornent/ShinyText";

export default function Home() {
  
  
  return (
    <div className="">
      <div className="flex justify-center items-center   h-[350px] lg:h-[680px]">
        <ShinyText
          text="Welcome to platform learn english."
          disabled={false}
          speed={1.75}
          className="custom-class font-ME text-6xl sm:text-8xl text-center"
        />
      </div>
      <footer className="w-full  text-center mt-24">
        <p className="text-white text-base lg:text-xl">
          © 2568 All rights reserved memory vocap
        </p>
      </footer>
    </div>
  );
}
