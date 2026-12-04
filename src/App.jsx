import {useEffect, useState} from 'react'
import CoffeeCard from './coffeeCard';
import { getEarliestPickup, dateToTimeString} from "./prep";
import { db } from '../firebase';
import Header from './header';
import {Routes, Route, Navigate} from 'react-router';
import MyOrders from './MyOrders';


import { collection, getDocs } from 'firebase/firestore';

function App(){


const  [menu, setMenu] = useState ([]);
const [search, setSearch] = useState ("");
const [cart, setCart] = useState([])
const [toast, setToast] = useState("");




function addToCart(food) {

  setCart([...cart, food]);

  alert(`${food.name} added to cart ✔`);




}

function removeFromCart(index){
  
  setCart(cart.filter((food, i) => i !== index));
}

useEffect(() => {
  async function fetchMenu() {
    const snapshot = await getDocs(collection(db, "menu"));

    const drinks = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    

    console.log(drinks);
    setMenu(drinks);
  }

  fetchMenu();
}, []);




const prepMinutes = 30;
const earliest = getEarliestPickup(prepMinutes);
const earliestText = earliest.toLocaleTimeString([], {hour: "numeric", minute: "2-digit"});
const earliestMIn = dateToTimeString(earliest);



const filtered = menu.filter((d) =>
d.name.toLowerCase().includes(search.toLowerCase())
);








  return(
    <>
    <div className='min-h-screen bg-amber-50'>
    <Header/>






<Routes>
  <Route path='/' element={<Navigate to='/menu' replace />} /> {}
<Route path='/menu' element={


  <div>




      
      <div className='container max-w-5xl mx-auto px-3 mt-6 mb-8 '>
     
      <div className='LEFT/RIGHT-CONTAINER bg-stone-800 text-amber-50 rounded-2xl p-6 flex flex-col justify-between sm:flex-row justify-between '>
 <div className='LEFT-SIDE ml-2 mb-2 sm:mb-0 sm:flex sm:flex-col mt-2  '>
<h2 className='text-xl sm:text-2xl'>Order ahead, skip the line</h2>
<p className='text-stone-300 text-sm mt-1'>We'll have it ready when you arrive</p>

      <p className='sm:mt-auto sm:ml-1'>Earliest pickup: {earliestText}</p>

</div>

<div className='RIGHT-SIDE   bg-white/10 border-white/20 rounded-xl p-2 sm:p-4 flex-row gap-4 max-w-xs'>
<h2 className='font-bold text-sm uppercase tracking-wide text-amber-300'>Note:</h2>
  <p className='font-normal text-sm text-stone-300 '>Orders not picked up within the pickup window are forfeited, and payment is non-refundable.</p>

</div>


</div>
</div>
<div className='search-container max-w-5xl mx-auto flex justify-end mb-4'>

<input
placeholder='Search'
value={search}
onChange={(e) => setSearch(e.target.value)}
className='search sm:w-60 w-45 mt-7   bg-transparent rounded-full border border-stone-400 px-5 py-1 shadow-sm  focus:outline-none focus:ring-2 focus:ring-amber-700 mr-3 sm:mr-0'
>

</input>
</div>

 <div className='coffee-card-container w-full justify-center align-center rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto gap-8 max-w-5xl mx-auto '>
      {filtered.map((d) =>(
       
<CoffeeCard
key={d.id}
name={d.name}
category={d.category}
description={d.description}
price={d.price}
imageURL={d.imageURL}
onAdd={() => addToCart(d)}




/>
     ) )}

    
</div>



</div>
} />
<Route path="/orders" element={<MyOrders cart={cart} remove={removeFromCart}/>} />
</Routes>
</div>

    </>
  );
}

export default App