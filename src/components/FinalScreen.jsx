import React from 'react';
import bg from '../assets/Backgroundfinal.png';

const FinalScreen = () => {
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
        <div className="bg-mildorange h-96 flex items-center justify-center relative">
          <img src={bg} alt="Done" className="w-[310px] h-[305px] " />
          <div className="absolute left-1/2 bottom-8 -translate-x-1/2">
            <span className="text-6xl font-extrabold font-londrina text-transparent text-stroke-yellow text-stroke-bold-yellow">
              Done!
            </span>
            <span className="absolute left-0 top-0 text-6xl font-extrabold font-londrina text-darkbrown">
              Done!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalScreen;


