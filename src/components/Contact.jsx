import React from "react";

const Contact = () => {
  return (
    <div
      id="contact"
      className="mt-8 ml-0 lg:ml-33 px-4 lg:px-0"
    >
      <h1 className="text-3xl md:text-4xl font-bold text-center lg:text-left">
        Contact
      </h1>

      <div className="flex flex-col md:flex-col lg:flex-row gap-10 lg:gap-60">

        <p className="ml-0 lg:ml-30 pt-6 lg:pt-35 tracking-normal text-center lg:text-left text-sm md:text-base">
          “Have a project in mind or just want to say hello? <br />
          Feel free to get in touch with me. I’m always open<br />
          to discussing new ideas, creative work,<br />
          or opportunities to build something amazing together.”
        </p>

        <div className="grid grid-cols-1 ml-0 lg:ml-25 gap-5 mt-5">

          <input
            className="bg-gray-200 outline-none h-12 w-full lg:w-100 pl-5"
            type="text"
            required
            placeholder="Your name"
          />

          <input
            className="bg-gray-200 outline-none h-12 w-full lg:w-100 pl-5"
            type="email"
            required
            placeholder="Email address"
          />

          <textarea
            className="bg-gray-200 outline-none h-40 md:h-50 w-full lg:w-100 pl-5"
            required
            placeholder="Enter your message"
            rows="4"
          ></textarea>

          <div className="pl-0 lg:pl-50 flex justify-center lg:justify-start">
            <button className="h-12 w-50 cursor-pointer bg-blue-700 text-white">
              Send message
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;
