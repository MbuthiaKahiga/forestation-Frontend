import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col md:flex-row justify-center items-center">
        <p className="text-[15px] text-white text-center ">
          © {new Date().getFullYear()} ForestWatch. Prototype interface for
          GEE-based deforestation & forest cover monitoring in Kenya.
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;
