import { getProducts } from './lib/store'
import { useEffect, useState } from "react"
import ProductCard from './components/ProductCard'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  const [products, setProducts] = useState([])
  async function fetchProducts() {
    const product = await getProducts()

    setProducts(product)
  }
  
  useEffect(()=>{
    fetchProducts()
  },[])

  return (
  <div>
    <Navbar />
    <ProductCard products={products}/>
    <Footer />
  </div>
  )
}

export default App
