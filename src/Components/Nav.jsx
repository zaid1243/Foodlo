import React, { useContext, useState } from "react";
import { FaHamburger } from "react-icons/fa";
import { BsFillCartFill } from "react-icons/bs";
import { GoSearch } from "react-icons/go";
import { food_items } from "../food";
// import { AppContext } from "../Context/ContextApi";
import { AppContext } from "../Context/CreateContext";
import { useSelector } from "react-redux";
const Nav = ({ cate, setCate }) => {
  const cart = useSelector((state) => state.cart);

  const { inp, setInp, filterFunc, setOpenCart } = useContext(AppContext);
  return (
    <div className="flex items-center justify-between h-[80px] md:h-[100px] w-full ">
      <div className="cursor-pointer h-[60px] w-[60px] md:h-[70px] md:w-[70px] justify-center flex items-center border p-3 bg-white rounded-md border-gray-400 shadow-xl">
        <FaHamburger size={40} />
      </div>
      <form
        action=""
        className="flex items-center w-[60%] relative h-[60px] md:h-[70px] cursor-pointer"
      >
        <GoSearch
          size={40}
          className="absolute md:scale-100 scale-70  left-1 md:left-3"
        />
        <input
          onChange={(e) => {
            filterFunc(e.target.value.toLocaleLowerCase());
            setInp(e.target.value);
          }}
          value={inp}
          type="search"
          placeholder="Search Here"
          className="pl-15 w-full text-xl md:text-3xl border border-gray-400 shadow-xl h-full  outline-none bg-white p-3 rounded-md"
        />
      </form>
      <div
        onClick={() => setOpenCart(true)}
        className="h-[60px] w-[60px] md:h-[70px] md:w-[70px] justify-center relative flex items-center cursor-pointer border bg-white border-gray-400 p-3 rounded-md shadow-xl"
      >
        <BsFillCartFill size={40} />
        <span className="absolute top-1 right-2 font-bold bg-black text-xs text-white rounded-full h-4 w-4 flex items-center justify-center ">
          {cart?.length}
        </span>
      </div>
    </div>
  );
};

export default Nav;
