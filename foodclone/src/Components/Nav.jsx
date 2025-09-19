import React, { useContext, useEffect } from 'react'
import { IoFastFoodSharp } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {
  let {input , setInput,cate , setCate, showCart , setShowCart}=useContext(dataContext)
   useEffect(()=>{
       let newlist=food_items.filter((item)=>item.food_name.includes(input) || item.food_name.toLowerCase().includes(input))
       setCate(newlist)
   } , [input])

   let items=useSelector(state=>state.cart);

  return (
    <div className='w-full h-[100px] bg-slate-200 flex justify-between items-center px-5 md:px-8'>
        <div className='w-[60px] h-[60px]  bg-white flex justify-center items-center rounded-md shadow-xl'><IoFastFoodSharp  className='w-[30px] h-[30px] text-green-500'/>
        </div>

        <form className='w-[45%] h-[60px] bg-white flex items-center px-5 rounded-md shadow-md md:w-[70%]' onSubmit={(e)=>e.preventDefault()}>
       <IoSearchOutline className='text-green-500 w-[20px] h-[20px] ' />
       
       <input className='bg-white w-[100%] outline-none text-[16px]  md:text-[20px] px-5' type="text" placeholder='Search Items... ' onChange={(e) => setInput(e.target.value)} value={input}/>

        </form>

         <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer text-[18px]' onClick={()=>{
          setShowCart(true)
          }}><span className='absolute top-0 right-2 text-green-500 font-bold'>{items.length}</span><LuShoppingBag className='w-[30px] h-[30px] text-green-500' />
        </div>
      

      
    </div>
  )
}

export default Nav
