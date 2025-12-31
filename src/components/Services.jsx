import React from "react";
import {
  Globe,
  Smartphone,
  ShoppingCart,
  Paintbrush,
  Server,
  Rocket,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    id: 1,
    icon: Globe,
    header: "Web Development",
    paragraph:
      "Modern responsive websites built using HTML, CSS, JavaScript, React, and Tailwind CSS.",
  },
  {
    id: 2,
    icon: Smartphone,
    header: "App Development",
    paragraph:
      "High-performance mobile applications created using React Native and modern UI frameworks.",
  },
  {
    id: 3,
    icon: ShoppingCart,
    header: "E-Commerce Website",
    paragraph:
      "Fully functional online stores with product pages, cart, payment gateway and admin panel.",
  },
  {
    id: 4,
    icon: Paintbrush,
    header: "UI / UX Design",
    paragraph:
      "Attractive and user-friendly designs created using Figma, Adobe XD, and modern design principles.",
  },
  {
    id: 5,
    icon: Server,
    header: "Backend Development",
    paragraph:
      "Secure backend systems built using Node.js, Express, Laravel, and MySQL for scalable applications.",
  },
  {
    id: 6,
    icon: Rocket,
    header: "SEO & Performance",
    paragraph:
      "Optimized websites for fast loading speed, SEO ranking, and better user experience.",
  },
  {
    id: 7,
    icon: BarChart3,
    header: "Data Analytics",
    paragraph:
      "Data-driven insights using dashboards, charts, and analytics tools for business growth.",
  },
  {
    id: 8,
    icon: ShieldCheck,
    header: "Cyber Security",
    paragraph:
      "Protecting systems and data with modern security tools, encryption, and best practices.",
  },
];

const Services = () => {
  return (
    <div id="services" className="mt-8 ml-6 p-10">
      <h1 className="text-4xl font-bold mb-10 ml-19 ">Services</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {projects.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="border border-gray-300 p-6 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <Icon className="w-10 h-10 text-purple-600 mb-4" />

              <h2 className="font-bold text-xl mb-2">{item.header}</h2>

              <p className="text-gray-600 text-sm">{item.paragraph}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
