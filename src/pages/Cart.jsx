
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { decrement, increment, removeItem, selectTotalCost, selectTotalCount } from '../store/slices/cartSlice'

export default function Cart() {
  const items = useSelector(state => state.cart.items)
  const totalCount = useSelector(selectTotalCount)
  const totalCost = useSelector(selectTotalCost)
  const dispatch = useDispatch()

  return (
    <div className="container">
      <h2>Your Cart</h2>
      <p><strong>Total items:</strong> {totalCount}</p>
      <p><strong>Total cost:</strong> ${totalCost.toFixed(2)}</p>
      <div style={{display:'grid', gap:12}}>
        {items.map(it => (
          <div className="cart-line" key={it.id}>
            <img src={it.image} alt={it.name} />
            <div>
              <div><strong>{it.name}</strong></div>
              <div>Unit price: ${it.price.toFixed(2)}</div>
            </div>
            <div style={{display:'grid', gap:8, justifyItems:'end'}}>
              <div className="qty">
                <button className="icon-btn" onClick={()=>dispatch(decrement(it.id))}>−</button>
                <span>{it.quantity}</span>
                <button className="icon-btn" onClick={()=>dispatch(increment(it.id))}>+</button>
              </div>
              <button className="ghost btn" onClick={()=>dispatch(removeItem(it.id))}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="totals">
        <Link to="/products"><button className="ghost btn">Continue Shopping</button></Link>
        <button className="btn" onClick={()=>alert('Checkout: Coming Soon!')}>Checkout</button>
      </div>
    </div>
  )
}
