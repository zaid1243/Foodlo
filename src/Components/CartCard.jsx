import React, { useContext, useState } from "react";
import { FaTrash } from "react-icons/fa";
import { food_items } from "../food";
import image from "./../assets/image1.avif";
import { useDispatch, useSelector } from "react-redux";
import { AddItem, RemoveItem } from "../redux/cartSlice";
import { AppContext } from "../Context/CreateContext";
const CartCard = ({ func, image, name, price, type, qty, id }) => {
  // console.log(func);
  console.log(food_items.find((i) => i.food_category == "soups")?.food_image);
  const { openCart, setOpenCart } = useContext(AppContext);
  const [count, setCount] = useState(1);
  const { cart } = useSelector((state) => state);
  const item = cart.filter((i) => i.id == id);
  const dispatch = useDispatch();
  return (
    <div>
      <div className="mt-5 h-[110px] md:h-[130px] lg:md:h-[130px] w-full border border-gray-500 rounded-md shadow-md p-2 flex items-start justify-between">
        <div className="h-full w-[70%] flex items-end justify-start gap-3 md:gap-5 ">
          <div className="w-[60%] overflow-hidden h-full rounded-md">
            <img src={image} alt="" className="object-cover " />
          </div>
          <div className="h-full flex flex-col justify-around items-center ">
            <h3 className="font-bold md:text-xl">{name}</h3>
            <div className="flex  mt-[20px] items-center justify-center rounded-md overflow-hidden">
              <button
                onClick={() => {
                  if (count > 1) {
                    dispatch(
                      RemoveItem({
                        image,
                        name,
                        price,
                        type,
                        qty: item?.qty || 1,
                        id,
                      })
                    );
                    setCount((prev) => prev - 1);
                  }
                }}
                className="h-4 w-4 md:h-7 md:w-7 hover:bg-black/80  bg-black text-white flex items-center justify-center p-3 border-r"
              >
                -
              </button>
              <span className="h-4 w-4 md:h-7 md:w-7  bg-black text-white flex items-center justify-center p-3">
                {count}
              </span>
              <button
                onClick={() => {
                  dispatch(
                    AddItem({
                      image,
                      name,
                      price,
                      type,
                      qty: item?.qty || 1,
                      id,
                    })
                  );
                  setCount((prev) => prev + 1);
                }}
                className="h-4 w-4 md:h-7 md:w-7 hover:bg-black/80  bg-black text-white flex items-center justify-center p-3 border-l"
              >
                +
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-[30%]  items-end justify-around h-full">
          <span className="font-bold md:text-xl">Rs {price}/-</span>
          <FaTrash
            onClick={() => {
              func(false);
              dispatch(
                RemoveItem({ image, name, price, type, id, trash: true })
              );
            }}
            size={25}
            className="scale-80 md:scale-100 mt-[20px]"
          />
        </div>
      </div>
    </div>
  );
};

export default CartCard;
