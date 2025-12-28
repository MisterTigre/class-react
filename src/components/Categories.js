import '../styles/Categories.css'

function Categories({category,setCategory,listCategories}){
    return (
		<div className='lmj-categories'>
			<select
				value={category}
				onChange={(e) => setCategory(e.target.value)}
				className='lmj-categories-select'
			>
				<option value=''>---</option>
				{listCategories.map((cat) => (
					<option key={cat} value={cat}>
						{cat}
					</option>
				))}
			</select>
			<button onClick={() => setCategory('')}>Réinitialiser</button>
		</div>
	)
}

export default Categories