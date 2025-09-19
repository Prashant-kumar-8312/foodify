import { FaBorderAll } from "react-icons/fa";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { FaBurger } from "react-icons/fa6";
import { LiaPastafarianismSolid } from "react-icons/lia";
import { MdOutlineDomainAdd } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { MdCoffee } from "react-icons/md";




export const Category=[
    {
    id:1,
    name:"ALL",
    image:<FaBorderAll  className="w-[60px] h-[60px] text-green-600" />
  },

    {
    id:2,
    name:"Breakfast",
    image:<MdOutlineFreeBreakfast  className="w-[60px] h-[60px] text-green-600" />
  },

    {
    id:3,
    name:"burger",
    image:<FaBurger  className="w-[60px] h-[60px] text-green-600"/>
  },


    {
    id:4,
    name:"pasta",
    image:<LiaPastafarianismSolid  className="w-[60px] h-[60px] text-green-600"/>
  },

    {
    id:5,
    name:"soups",
    image:<MdOutlineDomainAdd  className="w-[60px] h-[60px] text-green-600"/>
  },

   {
    id:6,
    name:"pizza",
    image:<GiFullPizza  className="w-[60px] h-[60px] text-green-600"/>
  },


   {
    id:7,
    name:"main_course",
    image:<MdCoffee   className="w-[60px] h-[60px] text-green-600" />
  },






];

export default Category;