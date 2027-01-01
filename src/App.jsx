import Layout from './components/Layout'
import ProductCard from './components/ProductCard'
import './App.css'

const products = [
  { id: 1, name: 'Headphones', price: 1499, image: 'https://placehold.co/300x200?text=Headphones' },
  { id: 2, name: 'Smart Watch', price: 2999, image: 'https://placehold.co/300x200?text=Smart+Watch' },
  { id: 3, name: 'Backpack', price: 899, image: 'https://placehold.co/300x200?text=Backpack' },
  { id: 4, name: 'Shoes', price: 1999, image: 'https://placehold.co/300x200?text=Shoes' },
  { id: 5, name: 'Water Bottle', price: 349, image: 'https://placehold.co/300x200?text=Bottle' },
  { id: 6, name: 'Desk Lamp', price: 749, image: 'https://placehold.co/300x200?text=Lamp' },
]

function App() {
  return (
    <Layout>
      <h1 id="products">Our Products</h1>
      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </Layout>
  )
}

export default App
