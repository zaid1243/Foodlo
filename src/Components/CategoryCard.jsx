import React from "react";

const CategoryCard = ({ category, id }) => {
  return (
    <div
      key={id}
      className="cursor-pointer active:scale-105 transition-all hover:bg-gray-200 flex flex-col items-center -mt-3  md:mt-0 scale-70 md:scale-100 justify-center rounded-md w-[100px] h-[100px] border border-gray-500 bg-white shadow-md  "
    >
      <div className="h-[50px] w-[50px]">{category.image}</div>
      <div className="text-xl font-semibold  ">{category.name}</div>
    </div>
  );
};

export default CategoryCard;
