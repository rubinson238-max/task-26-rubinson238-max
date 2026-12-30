import React , {useState} from 'react'

function Product() {
    const [products, setProducts] = useState([])
    const [name, setName] = useState("")
  return (
    <div>
            <h1>Product Manager</h1>

            <input
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter product"/>

            <button onClick={() => setProducts([...products, name])}>
                Add
            </button>

            <h2>Product List</h2>

            <ul>
                {products.map((item, index) => (
                    <li key={index}>
                        {item}
                        <button onClick={() => setProducts(products.filter((p, i) => i !== index))}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
    </div>
  )
}

export default Product
