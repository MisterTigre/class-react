import Banner from '../components/Banner'
import Cart from '../components/Cart'
import ShoppingList from '../components/ShoppingList'
import Footer from '../components/Footer'
import '../styles/App.css'
import '../styles/Layout.css'
import {useState, useEffect} from 'react'

function Home(){
    const savedCart = localStorage.getItem('cart')
	const [cart, updateCart] = useState(savedCart ? JSON.parse(savedCart) : [])
	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart))
	}, [cart])

  return (
    <div>
      <Banner />
      <div className='lmj-layout-inner'>
        <Cart cart={cart} updateCart={updateCart}/>
        <ShoppingList cart={cart} updateCart={updateCart}/>
      </div>
      <Footer />
    </div> 
  )
}

export default Home