import {plantList} from '../datas/plants'
import { useState } from 'react'
import '../styles/ShoppingList.css'
import PlantItem from './PlantItem'
import Categories from './Categories'


function ShoppingList({cart,updateCart}) {
	const [activeCategory, setActiveCategory] = useState('')
	const categories = plantList.reduce(
		(acc, plant) =>
			acc.includes(plant.category) ? acc : acc.concat(plant.category),
		[]
	)

	function addToCart(name, price){
		const currentPlant = cart.find((plant) => plant.name === name)
		if (currentPlant){
			const currentCartRemoved = cart.filter((plant) => plant.name !== name)
			updateCart([
				...currentCartRemoved,
				{name,price, amount: currentPlant.amount +1}
			])
		}else{
			updateCart([
				...cart,
				{name,price,amount:1}
			])
		}
	}

    return (
		<div className='lmj-shopping-list'>
			<Categories
				listCategories={categories}
				setCategory={setActiveCategory}
				category={activeCategory}
			/>
            <ul>
                {categories.map((cat) => (
                <li key={cat}>{cat}</li>
                ))}
            </ul>
            <ul className='lmj-plant-list'>
                {plantList.map(({ id, cover, name, water, light, price, category }) => 
				!activeCategory || activeCategory === category ? (
                    <div key={id}>
                        <PlantItem cover={cover} name={name} water={water} light={light} price={price}/>
                        <button onClick={() => addToCart(name,price)}>Ajouter</button>
                    </div>
                )
				: null)}
            </ul>
        </div>
    )
}

export default ShoppingList