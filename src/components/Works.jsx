import React from 'react'

const projects = [
  {
    name: "Portfolio Website",
    field: "Web Development",
    image:
      "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
  },
  {
    name: "E-Commerce UI",
    field: "UI/UX Design",
    image:
      "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg",
  },
  {
    name: "Landing Page",
    field: "Responsive Design",
    image:
      "https://images.pexels.com/photos/1601071/pexels-photo-1601071.jpeg",
  },
  {
    name: "Dashboard App",
    field: "Web App Development",
    image:
      "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
  },
    {
    name: "Admin Dashboard",
    field: "Web Application",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
  },
    {
    name: "Blog Website",
    field: "Responsive Design",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
  },
    {
    name: "Startup Website",
    field: "Full Stack Development",
    image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg",
  },
    {
    name: "E-Commerce Website",
    field: "Frontend Development",
    image: "https://images.pexels.com/photos/5632396/pexels-photo-5632396.jpeg",
  },
];

const Works = () => {
  return (
     <div id='works' className="ml-7 pt-20">
      <h1 className="text-4xl font-bold ml-29">Works</h1>

      <div className="px-7 pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border-2 border-gray-300 h-80 w-80 rounded-xl shadow-lg hover:scale-105 transition transform cursor-pointer"
          >
            <img
              className="h-48 w-full object-cover rounded-t-xl"
              src={project.image}
              alt={project.name}
            />

            <div className="p-4">
              <h2 className="text-xl font-bold">{project.name}</h2>
              <p className="text-gray-500 mt-2">{project.field}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Works;