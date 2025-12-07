import React, { useContext, useRef, useState } from "react";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { AddItem } from "../redux/cartSlice";
import { AppContext } from "../Context/CreateContext";

const FoodCard = ({ image, name, price, type, id }) => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  // const { d, setD } = useContext(AppContext);
  const btn = useRef();
  const [d, setD] = useState(0);
  const items = cart.filter((ci) => ci.id == id);
  return (
    <div className="scale-78 md:scale-100 w-[190px] h-[235px] md:w-[230px] md:h-[330px] border p-1.5 flex rounded-md flex-col justify-between gap-1 md:hover:scale-102   transition-all ">
      <div className="w-full h-[55%] md:h-[58%] overflow-hidden rounded-md">
        <img
          src={image}
          alt=""
          className="rounded-md w-full h-full object-cover hover:scale-120 overflow-hidden transition-all duration-500"
        />
      </div>
      <h3 className="text-xl md:text-2xl font-bold truncate">{name}</h3>
      <div className="flex items-center md:text-lg font-semibold justify-between">
        <p>Rs {price}/-</p>
        <p className="flex items-center justify-center gap-1 my-1">
          {type == "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
          <span
            className={`${type == "veg" ? "text-green-700" : "text-red-700"}`}
          >
            {type}
          </span>
        </p>
      </div>
      <button
        onClick={() => {
          setD(id);
          dispatch(
            AddItem({ id, image, name, price, type, qty: 1, func: setD })
          );
        }}
        ref={btn}
        disabled={d}
        className={`${
          d && "bg-black/80"
        } border bg-black text-white py-1 md:py-2 rounded-md hover:bg-black/88 transition-all active:scale-104 `}
      >
        {d ? "Added" : "Add To Cart"}
      </button>
    </div>
  );
};

export default FoodCard;
