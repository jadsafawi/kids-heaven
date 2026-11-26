import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, subtotal, updateQty, removeFromCart, clearCart } = useCart()
  const [code, setCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [codeMsg, setCodeMsg] = useState('')
  const [ordered, setOrdered] = useState(false)

  const applyCode = (e) => {
    e.preventDefault()
    if (code.trim().toUpperCase() === 'PLAY10') {
      setDiscount(0.1)
      setCodeMsg('Nice! 10% off applied')
    } else {
      setDiscount(0)
      setCodeMsg('That code is not valid')
    }
  }

  const off = subtotal * discount
  const delivery = subtotal - off >= 50 || subtotal === 0 ? 0 : 4
  const total = subtotal - off + delivery

  const checkout = () => {
    clearCart()
    setOrdered(true)
  }

  if (ordered) {
    return (
      <div className="pop mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-8xl">🎉</p>
        <h1 className="mt-6 text-4xl font-bold">Order placed!</h1>
        <p className="mt-3 text-lg text-ink/65">
          Thank you for shopping with us. Your toys are being wrapped with love and will be on their way soon.
        </p>
        <Link to="/shop" className="btn-primary mt-8">Keep shopping</Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <p className="text-8xl">🛒</p>
        <h1 className="mt-6 text-4xl font-bold">Your cart is empty</h1>
        <p className="mt-3 text-lg text-ink/65">Looks like you haven't picked any toys yet. Let's fix that!</p>
        <Link to="/shop" className="btn-primary mt-8">Start shopping</Link>
      </div>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-4xl font-bold sm:text-5xl">Your cart</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-4 rounded-[2rem] bg-white p-4 shadow-sm ring-1 ring-ink/5">
              <Link to={`/shop/${item.id}`} className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl text-4xl sm:h-24 sm:w-24 sm:text-5xl ${item.bg}`}>
                {item.emoji}
              </Link>
              <div className="min-w-0 flex-1">
                <Link to={`/shop/${item.id}`} className="font-display text-lg font-semibold hover:text-berry">
                  {item.name}
                </Link>
                <p className="text-sm font-semibold text-ink/50">${item.price.toFixed(2)} each</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center rounded-full bg-cream">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="grid h-8 w-8 place-items-center rounded-full font-bold hover:bg-sunny/40">−</button>
                    <span className="w-7 text-center font-bold">{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="grid h-8 w-8 place-items-center rounded-full font-bold hover:bg-sunny/40">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-sm font-bold text-ink/45 hover:text-berry">
                    Remove
                  </button>
                </div>
              </div>
              <p className="font-display text-xl font-bold">${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}
          <button onClick={clearCart} className="text-sm font-bold text-ink/50 hover:text-berry">Empty cart</button>
        </div>

        <aside className="h-fit rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-ink/5 lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold">Order summary</h2>

          <form onSubmit={applyCode} className="mt-5 flex gap-2">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" className="field !py-2.5" />
            <button className="rounded-2xl bg-ink px-4 font-bold text-white">Apply</button>
          </form>
          {codeMsg && (
            <p className={`mt-2 text-sm font-bold ${discount ? 'text-mint' : 'text-berry'}`}>{codeMsg}</p>
          )}
          <p className="mt-1 text-xs text-ink/45">Psst... try PLAY10</p>

          <dl className="mt-6 space-y-3 font-semibold">
            <div className="flex justify-between">
              <dt className="text-ink/60">Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-mint">
                <dt>Discount</dt>
                <dd>-${off.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-ink/60">Delivery</dt>
              <dd>{delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}</dd>
            </div>
            <div className="flex justify-between border-t-2 border-dashed border-ink/10 pt-4 font-display text-2xl font-bold">
              <dt>Total</dt>
              <dd>${total.toFixed(2)}</dd>
            </div>
          </dl>

          {delivery > 0 && (
            <p className="mt-4 rounded-2xl bg-sunny/25 px-4 py-3 text-sm font-bold">
              Add ${(50 - (subtotal - off)).toFixed(2)} more for free delivery 🚚
            </p>
          )}

          <button onClick={checkout} className="btn-primary mt-6 w-full">Checkout</button>
        </aside>
      </div>
    </section>
  )
}
