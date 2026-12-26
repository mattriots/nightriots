import React from 'react';
import logo from '../assets/Logo.png';
import nsom_cover from '../assets/nsom_cover.jpg';
import title_name from '../assets/title_name.png';

const Home = () => {
   return (
      <div name="home" className=" pt-[80px]">
         <div className="flex justify-center items-center">
            <div className="md:w-1/2 px-9 grid place-items-center">
               <img src={logo} alt="Logo" className="pt-10" />
               <img src={nsom_cover} alt="Cover" className="pt-10" />
               <img src={title_name} alt="Title" className="pt-10" />
               <h1 className="pt-2 font-medium text-4xl text-center text-white leading-18">
                  OUT NOW
               </h1>
            </div>
         </div>
      </div>
   );
};

export default Home;
