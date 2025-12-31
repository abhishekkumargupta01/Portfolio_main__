import React from "react";
import main_image from "../../src/assets/GGolu.png";

const Section = () => {
  return (
    <div>
      <div
        id="section"
        className="flex flex-col md:flex-col lg:flex-row ml-0 lg:ml-7 mt-2 items-center lg:items-start"
      >
        <div className="h-auto lg:h-150 w-full lg:w-370 ml-0 lg:ml-7 mt-4 lg:mt-2">

          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold pt-10 lg:pt-35 ml-0 lg:ml-40 text-center lg:text-left">
            Building digital <br /> products, brands <br />
            <span className="text-blue-700"> experience. </span>
          </h1>

          <p className="ml-0 lg:ml-42 pt-4 lg:pt-8 text-[14px] md:text-[15px] lg:text-[16px] text-center lg:text-left">
            a <span className="font-bold">Product Designer</span> and{" "}
            <span className="font-bold">Visual Developer </span> in SF.
            <br />
            I specialize in UI/UX Design, Responsive Web Design,
            <br /> and Visual Development.
          </p>

          <div className="gap-3 flex flex-col md:flex-row items-center lg:items-start mt-4">
            <input
              className="bg-white outline-none h-12 w-full md:w-60 lg:ml-42 pl-5"
              type="email"
              placeholder="Email address"
            />
            <button className="h-12 w-full md:w-35 cursor-pointer bg-blue-700 text-white">
              Connect With Me
            </button>
          </div>

        </div>

        <div className="mt-6 lg:mt-0">
          <img className="w-full max-w-xs md:max-w-sm lg:mr-150" src={main_image} />
        </div>

      </div>
    </div>
  );
};

export default Section;
