import React from "react";
import about_img from "../../src/assets/aabout.jpg";

const About = () => {
  return (
    <div
      id="about"
      className="mt-2 flex flex-col lg:flex-row p-5 md:p-10 lg:p-10 items-center lg:items-start"
    >

      <div className="flex flex-row p-5 md:p-10 lg:p-20">
        <div className="flex flex-col gap-10 md:gap-20 text-center lg:text-left">
          <h1 className="text-3xl md:text-4xl font-bold lg:ml-7">About</h1>

          <p className="text-base md:text-xl lg:text-2xl leading-relaxed">
            I’m a <span className="font-bold">Product Designer</span> and{" "}
            <span className="font-bold">Web Developer</span>
            <br />
            passionate about creating clean, engaging,
            <br /> and user-friendly digital experiences.
            <br />
            I specialize in{" "}
            <span className="font-bolds">
              UI/UX design, responsive web design,
            </span>
            <br />
            and modern visual development, helping
            <br /> brands build strong identities and deliver
            <br /> meaningful, effective digital products.
          </p>
        </div>
      </div>
   
      <div className="mt-6 lg:mt-0">
        <img
          className="w-64 h-auto md:w-80 lg:ml-15 lg:h-150 lg:w-150"
          src={about_img}
        />
      </div>
    </div>
  );
};

export default About;
