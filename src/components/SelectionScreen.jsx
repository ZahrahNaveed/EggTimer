import React from 'react';
import { useNavigate } from 'react-router-dom';
import soft from '../assets/Soft.png';
import medium from '../assets/Medium.png';
import hard from '../assets/Hard.png';
import extraHard from '../assets/ExtraHard.png';

const SelectionScreen = () => {
  const navigate = useNavigate();

  const handleSoftClick = () => {
    navigate('/soft-egg');
  };

  const handleMediumClick = () => {
    navigate('/medium-egg');
  };

  const handleHardClick = () => {
    navigate('/hard-egg');
  };

  const handleExtraHardClick = () => {
    navigate('/extra-hard-egg');
  };

  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="bg-white  h-[350px] w-[300px] border-l-[5px] border-r-[5px] border-b-[5px] border-Orange flex flex-col">
        <div className="bg-Orange h-12 relative">
          <p className=" absolute font-londrina font-bold text-stroke-medium-white text-2xl ml-2 mt-1 text-stroke-white text-transparent ">
            Egg Timer
          </p>
          <p className=" absolute font-londrina font-medium text-mildbrown text-2xl ml-2 mt-1">
            Egg Timer
          </p>
        </div>
        <div className=" flex items-center justify-center bg-mildorange h-96 ">
          <div className="grid grid-cols-2 gap-2 justify-items-center ">
            {/* box1 */}
            <div className="bg-Orange h-[120px] w-[120px] flex items-center justify-center border-4 border-mildbrown rounded-lg flex-col transition-transform duration-150 hover:scale-105" onClick={handleSoftClick}>
              <img src={soft} alt="img" className=" object-contain mb-[9px] block " />
              <button className="absolute text-1xl font-extrabold font-londrina text-transparent text-stroke-yellow  text-stroke-medium-white mt-20 ">
                Soft
              </button>
              <button className="absolute text-1xl font-extrabold font-londrina text-darkbrown mt-20">
                Soft
              </button>
            </div>
            {/* box2 */}
            <div className="bg-Orange h-[120px] w-[120px] flex items-center justify-center border-4 border-mildbrown rounded-lg  transition-transform duration-150 hover:scale-105 " onClick={handleMediumClick}>
              <img src={medium} alt="img" className=" object-contain mb-[9px]" />
               <button className="absolute text-1xl font-extrabold font-londrina text-transparent text-stroke-yellow  text-stroke-medium-white mt-20 ">
                Medium
              </button>
              <button className="absolute text-1xl font-extrabold font-londrina text-darkbrown mt-20">
                Medium
              </button>
            </div>
            {/* box3 */}
            <div className="bg-Orange h-[120px] w-[120px] flex items-center justify-center border-4 border-mildbrown rounded-lg  transition-transform duration-150 hover:scale-105 " onClick={handleHardClick}>
              <img src={hard} alt="img" className=" object-contain mb-[9px]" />
                <button className="absolute text-1xl font-extrabold font-londrina text-transparent text-stroke-yellow  text-stroke-medium-white mt-20 ">
                Hard
              </button>
              <button className="absolute text-1xl font-extrabold font-londrina text-darkbrown mt-20">
                Hard
              </button>
            </div>
            {/* box4 */}
            <div className="bg-Orange h-[120px] w-[120px] flex items-center justify-center border-4 border-mildbrown rounded-lg  transition-transform duration-150 hover:scale-105 " onClick={handleExtraHardClick}>
              <img src={extraHard} alt="img" className=" object-contain  " />
                  <button className="absolute text-1xl font-extrabold font-londrina text-transparent text-stroke-yellow  text-stroke-medium-white mt-20 ">
                Extra Hard
              </button>
              <button className="absolute text-1xl font-extrabold font-londrina text-darkbrown mt-20">
                Extra Hard
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectionScreen;
