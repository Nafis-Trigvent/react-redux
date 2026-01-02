import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment , decrement , reset , incrementbyAmount } from './features/counter/counterSlice'
import { useState } from 'react'
function App() {

  const [amount , setAmount ] = useState(0)

  const count = useSelector((state) => state.counter.value )

  const dispatch = useDispatch()

  function handleIncrementclick(){
    dispatch(increment())
  }

  function handleDecrementclick(){
    dispatch(decrement())
  }
  function handleResetclick(){
    dispatch(reset())
  }
  function handleAmountclick (){
    dispatch(incrementbyAmount(amount))
  }

  return (
    <>
     <div className='container'>
        <button onClick={handleIncrementclick}> + </button>
        <p> count : {count}</p>
        <button onClick={handleDecrementclick}> - </button>
        <button onClick={handleResetclick}> Reset  </button>
        <input 
          type="number"
          placeholder='enter your amount'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
         />
         <button onClick={handleAmountclick}> inc by amount   </button>
     </div>
    </>
  )
}

export default App
