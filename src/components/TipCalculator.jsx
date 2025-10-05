import React, { useState } from 'react'

const Tipcalculator = () => {
    const[billAmount,setBillAmount]=useState(0);
    const[tipPercentage,setTipPercentage]=useState(15);
    const[numOfPeople,setNumOfPeople]=useState(1);
    const[totalTip,setTotalTip]=useState(0);
    const[tipPerPerson,setTipPerPerson]=useState(0);

  const calculateTip=()=>{
    const tip=(billAmount * tipPerPerson)/100;
    const total =parseFloat(billAmount) + tip;
    const perPerson=total/numOfPeople;
    setTotalTip(tip);
    setTipPerPerson(perPerson)

  };
  const handleBillChange=(e)=>setBillAmount(e.target.value);
  const handleTipChange=(e)=>setTipPercentage(e.target.value);
  const handleNumOfPeople=(e)=>setNumOfPeople(e.target.value);


 
  return (
    <div className='w-full max-w-md p-8 bg-white rounded-lg shadow-md'>
        <div className='mb-4'>
            <label htmlFor="" className='block text-sm font-medium text-gray-700'> Bill Amount :</label>
             <input type="number" value={billAmount} onChange={handleBillChange} className='mt-1 block w-full px-4 py-2 border boarder-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ' placeholder='Enter Bill Amount'/>
        </div>
       
            <div className='mb-4'>
            <label htmlFor="" className='block text-sm font-medium text-gray-700'> Tips Percentage :</label>
             <input type="number" value={tipPercentage} onChange={handleTipChange} className='mt-1 block w-full px-4 py-2 border boarder-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ' placeholder='Enter tip percentage'/>
        </div>

           <div className='mb-4'>
            <label htmlFor="" className='block text-sm font-medium text-gray-700'> Number Of People:</label>
             <input type="number" value={numOfPeople} onChange={handleNumOfPeople} min="1" className='mt-1 block w-full px-4 py-2 border boarder-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 ' placeholder='Enter tip percentage'/>
        </div>
        <div>
            <button onClick={calculateTip} className='w-full py-2 px-4 bg-blue-600 text-white rounded-md font-semibold '>Calculate</button>
        </div>
        {totalTip > 0 && (
            <div className='mt-6 p-4 bg-gray-100 rounded-lg text-gray-800'>
                <h2 className='text-lg font-semibold'>Result :</h2>
                <p className='mt-2'>Total Tip : <span className='font-semibold'>${totalTip.toFixed(2)}</span></p>
                <p>Total Amount : <span className='font-semibold'>${(parseFloat(billAmount) + totalTip).toFixed(2)}</span></p>
                <p>Amount Per Person : <span className='font-semibold'>${tipPerPerson.toFixed(2)}</span></p>
                 </div>
        )}
    </div>
  )
}

export default Tipcalculator 