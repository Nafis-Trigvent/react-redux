import React from 'react'

const Card = ({title , descr , img }) => {
  return (
    <div className='flex flex-col gap-2 justify-between border-1 border-l-7  bg-gray-900 text-white px-6 py-2  rounded-r-xl'>
        <p className='text-2xl font-bold text-white line-clamp-1'>{title} .</p>
        <p className='text-xl capitalize text-white line-clamp-2'> {descr}</p>  
        <img  src={img} className='h-[250px] bg-cover' alt={title} />   
    </div>
  )
}
export default Card
