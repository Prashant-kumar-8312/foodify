import React, { useContext, useState } from 'react'
import Category from '../Category'
import Nav from '../Components/nav'
import Cards from '../Components/Cards'
import Cards2 from '../Components/Cards2'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { GiCrossedBones } from "react-icons/gi";
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

function Home() {

    let {cate , setCate,input,showCart , setShowCart}=useContext(dataContext);

   function filter(Category){
         if(Category ==="ALL"){
          setCate(food_items);
         }else{
          let newList = food_items.filter((item)=>(item.food_category===Category));
          setCate(newList);
         }
   }

   let items=useSelector(state=>state.cart);
   let subtotal=items.reduce((total , item) => total+item.qty * item.price , 0);

   let dilveryFee=20;
   let taxes=subtotal*0.5/100;
   let total= Math.floor(subtotal+dilveryFee+taxes);
  
  return (
    <div className='bg-slate-200 w-full min-h-screen'>
     <Nav />

   {!input?
     <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
      {Category.map((item)=>{
      return <div className='w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200' onClick={() =>filter(item.name)}>
      
       {item.image}
        {item.name}
        
      </div>
   })}


     </div>:null
  }

  

    <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8'>
      {cate.length > 1?
               cate.map((item)=>(
        <Cards name={item.food_name} image={item.food_image} price={item.price} id={item.id} type={item.food_type} />
      ))
    
    : <div className=' text-center text-2xl text-green-500 font-semibold pt-5'>no dish found</div>   }
    </div>

    <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart?"translate-x-0":"translate-x-full"} `} >
      <header className='w-[100%] flex justify-between items-center'>
        <span className='text-green-400 text-[18px] font-semibold'>Order items</span>
        <GiCrossedBones className=' w-[30px] h-[30px] hover:text-gray-600 text-green-400 text-[18px] font-semibold cursor-pointer' onClick={()=>setShowCart(false)} />



      </header>
   

     {items.length >0?  <>
      <div className='w-full mt-9 flex flex-col gap-8'>
       { items.map((item)=>(
          <Cards2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty} />
        ))}

      </div>

      <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col  gap-4 p-8'>
         <div className='w-full flex justify-between items-center'>
          <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
          <span className='text-green-400 font-semibold text-lg'>Rs {subtotal}</span>
         </div>

         <div className='w-full flex justify-between items-center'>
          <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
          <span className='text-green-400 font-semibold text-lg'>Rs {dilveryFee}</span>
         </div>


          <div className='w-full flex justify-between items-center'>
            <span className='text-lg text-gray-600 font-semibold'>taxes</span>
          <span className='text-green-400 font-semibold text-lg'>{taxes}</span>
          </div>

          {/* <div className='w-full flex justify-between items-center p-8'>
       <span className='text-lg text-gray-600 font-semibold'>total</span>
          <span className='text-green-400 font-semibold text-lg'>{total}</span>

          </div> */}




      </div>

       <div className='w-full flex justify-between items-center p-8'>
       <span className='text-lg text-gray-600 font-semibold'>total</span>
          <span className='text-green-400 font-semibold text-lg'>{total}</span>

          </div>
          <button className='w-[80%] p-3 bg-green-500 rounded-lg text-white hover:bg-green-400 transition' onClick={() => {toast.success("order Placed")}}>Place Order</button>

     </>
     : 
     <div className='text-center text-2xl text-green-500 font-semibold pt-5'>empty card</div>}


    </div>


    </div>
  )
}

export default Home
