import React from 'react';
import potImg from '../assets/Pot.png';
import {Link} from "react-router-dom";

const start = () => {
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="bg-white  h-[350px] w-[300px] border-l-[5px] border-r-[5px] border-b-[5px] border-Orange flex flex-col">
        <div className="bg-Orange h-12 relative ">
          <p className=" absolute font-londrina font-bold text-stroke-medium-white text-2xl ml-2 mt-1 text-stroke-white text-transparent ">
            Egg Timer
          </p>
          <p className=" absolute font-londrina font-medium text-mildbrown text-2xl ml-2 mt-1">
            Egg Timer
          </p>
        </div>
        <div className="bg-mildorange h-96 relative">
          <div className="flex items-center justify-center mt-6 relative ">
            <img
              src={potImg}
              alt="Pot"
              className="w-[250px] h-[250px] object-contain"
            />
           <Link to="/selection" className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-3">
    <span className="text-5xl font-extrabold font-londrina text-transparent text-stroke-yellow text-stroke-bold-yellow">
      Start
    </span>
    <span className="absolute left-0 top-0 text-5xl font-extrabold font-londrina text-darkbrown">
      Start
    </span>
  </Link>
          </div>
          <div className="flex flex-center-items justify-center">
            <p className="font-pixelify text-brown">
              The cutest way to cook eggs
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default start;
