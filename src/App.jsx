import React from 'react'
import TipCalculator from './components/TipCalculator'

const App = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100'>
      <h1 className='text-3xl mb-8 text-blue-500'>Tips Calculator</h1>
      <TipCalculator />
    </div>
  )
}

export default App
