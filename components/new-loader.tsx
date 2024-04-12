import React from "react";

const NewLoader = () => {
  return (
    <div className=" text-center">
      <div
        className=" h-4 w-4  flex animate-spin border-blue-950 rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
        role="status"
      >
      </div>
    </div>
    
  );
};

export default NewLoader;