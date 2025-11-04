
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, selectIds } from '../store/slices/cartSlice'

export default function ProductCard({ plant }) {
  const dispatch = useDispatch()
  const ids = useSelector(selectIds)
  const inCart = ids.includes(plant.id)
  return (
    <div className="card">
      <img src={plant.image} alt={plant.name} />
      <div className="card-body">
        <strong>{plant.name}</strong>
        <span className="price">${plant.price.toFixed(2)}</span>
        <button className="btn" disabled={inCart} onClick={()=>dispatch(addToCart(plant))}>
          {inCart ? 'Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}
