
import ProductCard from '../components/ProductCard'
import { plants } from '../data/plants'

export default function Products() {
  const categories = Array.from(new Set(plants.map(p => p.category)))
  return (
    <div className="container">
      <h2>Shop Plants</h2>
      {categories.map(cat => (
        <div key={cat}>
          <div className="category">{cat}</div>
          <div className="grid">
            {plants.filter(p=>p.category===cat).map(p => <ProductCard key={p.id} plant={p} />)}
          </div>
        </div>
      ))}
    </div>
  )
}
