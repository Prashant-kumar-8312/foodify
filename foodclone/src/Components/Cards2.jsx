import React from 'react'
import image1 from "../assets/image1.avif"
import { IoTrashBinSharp } from "react-icons/io5";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';


function Cards2({name , id , price , image ,qty}) {
  let dispatch=useDispatch()
  return (
    <div className='w-full h-[120px] p-2 shadow-lg flex justify-between'>
     <div className='w-[60%] h-full flex gap-5'>
        <div className='w-[60%] h-full overflow-hidden rounded-lg'>
   <img  src={image} alt=" " className='object-cover'/>
        </div>
        <div className='w-[40%] h-full flex flex-col gap-5'>
               <div className='text-lg text-gray-600 font-semibold'>{name}</div>
               <div className='w-[110px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-green-400 text-xl'>
                <button className='w-[30%] h-full bg-white flex justify-center item-center text-green-400 hover:bg-gray-200' onClick={()=>{qty>1?dispatch(DecrementQty({id:id})):qty}}>--</button>
                <span className='w-[40%] h-full bg-slate-200 flex justify-center item-center  text-green-400  hover:bg-gray-200'>{qty}</span>
                <button className='w-[30%] h-full bg-white flex justify-center item-center  text-green-400  hover:bg-gray-200' onClick={()=>{
                  dispatch(IncrementQty({id:id}))
                }}>+</button>
               </div>
        </div>
     </div>



     <div className='flex flex-col justify-start items-end gap-6'>
        <span className='text-xl text-green-400 font-semibold'>{price}</span>
        <IoTrashBinSharp  className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={()=>dispatch(RemoveItem(id))} />
        
     </div>
        
      
    </div>
  )
}

export default Cards2
