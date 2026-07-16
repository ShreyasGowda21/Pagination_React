import React, { useEffect, useState } from 'react'
import ProductCard from './components/ProductCard'


const App = () => {

  const [products,setProducts]=useState([])
  const [currentPage,setCurrentPage]=useState(0)
  const PAGE_SIZE=10
  const fetchData=async()=>{
     const data=await fetch('https://dummyjson.com/products')
     const json=await data.json()
     setProducts(json.products)
  }
  useEffect(()=>{
    fetchData()
  },[])

 const totalProducts=products.length
 const noofPages=Math.ceil(totalProducts / PAGE_SIZE)
 const start=currentPage*PAGE_SIZE
 const end=start+PAGE_SIZE
  
  return !products.length?<h1>No products found</h1>:(
   <>
   <h1>Pagination</h1>
   <div className='product-container'>
   {
    products.map((p)=>(
      <ProductCard key={p.id} image={p.thumbnail} title={p.title}/>
    ))
   }
   </div>
   
   </>
  )
}

export default App



