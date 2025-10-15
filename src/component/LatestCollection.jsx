import React, { useContext, useEffect, useState } from 'react'
import Title from './ui/Title'
import { ShopContext } from '../context/ShopContext'
import ProductItem from './ProductItem'

const LatestCollection = () => {

  const {product} = useContext(ShopContext)
  const [latestProduct, setLatestProduct] = useState([]);

  useEffect (() => {
    setLatestProduct(product.slice(0,10));
  },[])

  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
            <Title text1={"LATEST"} text2={"COLLECTION"}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem aspernatur esse eius fuga quasi quam quo laborum, ad, assumenda beatae, similique ut. Ut provident at aspernatur amet mollitia quasi similique.</p>
        </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
          latestProduct.map((item, index) => (
            <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image[0]}/>
          ))
        }
      </div>
    </div>
  )
}

export default LatestCollection
