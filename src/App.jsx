import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment, decrement, reset, incrementbyAmount } from './features/counter/counterSlice'
import { useEffect, useState } from 'react'
import { fetchList } from './redux/actions/fetchListAction';
import { fetchProduct } from './redux/actions/fetchProductAction';
import Card from './components/Card';
import { LoadingUi } from './components/LoadingUi';
import { ErrorUi } from './components/ErrorUi';
function App() {
  // const { list, loading, error } = useSelector((store) => store.listData);
  const [amount, setAmount] = useState(0)

  const count = useSelector((state) => state.counter.value)

  const dispatch = useDispatch()

  function handleIncrementclick() {
    dispatch(increment())
  }
  useEffect(() => {
    dispatch(fetchList())
    dispatch(fetchProduct())
  }, [dispatch])
  function handleDecrementclick() {
    dispatch(decrement())
  }
  function handleResetclick() {
    dispatch(reset())
  }
  function handleAmountclick() {
    dispatch(incrementbyAmount(amount))
  }

   const { item , loading , error } = useSelector((store) => store.productData)
  
  return (
    <div className='bg-gray-600 min-h-screen w-full relative'>
      {
        error && <ErrorUi/>
      }
      <div className='flex gap-5 mx-auto max-w-[90%] justify-between pt-10 sm:flex-row flex-col '>
        <button onClick={handleIncrementclick} className='bg-black text-white border-0 px-4 py-2'> + </button>
        <p className='text-4xl text-white capitalize'> value of count : {count}</p>
        <button className='bg-black text-white border-0 px-4 py-2' onClick={handleDecrementclick}> - </button>
        <button className='bg-black text-white border-0 px-4 py-2' onClick={handleResetclick}> Reset  </button>
        <input
          type="number"
          placeholder='enter your amount'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className='border-1 outline-0 px-5 py-2 bg-gray-700 text-white'
        />
        <button className='bg-black text-white border-0 px-4 py-2' onClick={handleAmountclick}> inc by amount   </button>
      </div>

      <div  className='max-w-[90%] mx-auto mt-10'> 
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 '>
          {
            loading ? (
            <div className='absolute top-[50%] left-[45%] '>
                <LoadingUi/>
            </div>
            ) :(
            item.map((product) => (
              <Card key={product.id} img={product.image}  title={product.title} descr={product.description} />
            ))
          )
          }
        </div>

      </div>
      
    </div>
  )
}

export default App
