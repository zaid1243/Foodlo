import { MdFoodBank } from "react-icons/md";
import { FaPlateWheat } from "react-icons/fa6";
import { TbSoupFilled } from "react-icons/tb";
import { GiFullPizza } from "react-icons/gi";

import { FaHamburger } from "react-icons/fa";
import { MdDinnerDining } from "react-icons/md";

const categories = [
  {
    id: 1,
    name: "All",
    image: <MdFoodBank className="w-full h-full" />,
  },
  {
    id: 2,
    name: "breakfast",
    image: <FaPlateWheat className="w-full h-full" />,
  },
  {
    id: 3,
    name: "soups",
    image: <TbSoupFilled className="w-full h-full" />,
  },
  {
    id: 4,
    name: "burger",
    image: <FaHamburger className="w-full h-full" />,
  },
  {
    id: 5,
    name: "pizza",
    image: <GiFullPizza className="w-full h-full" />,
  },
  {
    id: 6,
    name: "dinner",
    image: <MdDinnerDining className="w-full h-full" />,
  },
  {
    id: 7,
    name: "burger",
    image: <GiFullPizza className="w-full h-full" />,
  },
];

export default categories;
