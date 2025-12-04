import React from "react";
import item1 from "../assets/Images/item1.svg";

const Card = ({ feature, description }) => {
  return (
    <div className="px-8 py-8 flex flex-col w-fit transition-all bg-white hover:bg-[radial-gradient(circle,rgba(255,255,255,1)_0%,rgba(241,227,255,1)_0%,rgba(247,247,247,1)_100%)]">
      <div className="flex items-center justify-start mb-3 max-w-[350px]">
        
        <img
          src={item1}
          alt="icon"
          className="w-[110px] h-[110px] object-contain"
        />
        <div className="max-w-[240px] font-['Lexend'] font-semibold text-[#2F3130] text-lg ml-1 leading-tight">
          <p>{feature}</p>
        </div>
      </div>
      <div className="max-w-[350px] font-['Lexend'] text-[16px] leading-[1.6] text-[#2F3130]">
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Card;
