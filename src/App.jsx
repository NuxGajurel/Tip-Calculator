import React from 'react'
import Tipcalculator from './components/Tipcalculator'
const App = () => {
  return (
    <>
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100'>
  <h1 className='text-3xl mb-8 text-blue-500'>Tips Calculator</h1>
   <Tipcalculator/>
    </div>
    
    </>
  )
}

export default App