import React from 'react';
import { useNavigate } from "react-router-dom";
import extraHard2 from '../assets/ExtraHard2.png';
import { useState, useEffect } from "react";


const ExtraHardEgg = () => {
  const navigate = useNavigate();
    const[timeLeft , setTimeLeft] = useState (20);
   useEffect(() => {
      if (timeLeft <= 0) {
        navigate('/done');
        return;
      } 
  
      const interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
  
      return () => clearInterval(interval);
    }, [timeLeft]);
  
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white  h-[350px] w-[300px] border-l-[5px] border-r-[5px] border-b-[5px] border-Orange flex flex-col">
        <div className="bg-Orange h-12 relative">
          <p className=" absolute font-londrina font-bold text-stroke-medium-white text-2xl ml-2 mt-1 text-stroke-white text-transparent ">
            Egg Timer
          </p>
          <p className=" absolute font-londrina font-medium text-mildbrown text-2xl ml-2 mt-1 ">
            Egg Timer
          </p>
        </div>
        <div className="bg-mildorange h-96 flex items-center flex-col justify-center py-[3px]">
          <img
            src={extraHard2}
            alt="img"
            className=" w-[190px] h-[190px] object-contain "
          />
          <div className="relative">
            <p className=" text-7xl font-extrabold font-londrina text-transparent  text-stroke-thin-mildyellow">
              {minutes}:{seconds}
            </p>

            <p className=" absolute top-0 left-0 text-7xl font-extrabold font-londrina text-mildbrown">
              {minutes}:{seconds}
            </p>
          </div>
          <p className='text-brown font-pixelify'> Extra Hard yolk</p>
        </div>
      </div>
    </div>
  );
};

export default ExtraHardEgg;
