import type { CartItem } from '@/types'
import { Button } from '@/components/ui/Button'
import { formatUSD, getShipping, getSubtotal } from '@/utils/format'
import { PreviewImage } from '@/components/ui/PreviewImage'

interface CartPageProps {
  cart: CartItem[]
  onRemove: (id: number) => void
}

export function CartPage({ cart, onRemove }: CartPageProps) {
  const subtotal = getSubtotal(cart)
  const shipping = getShipping(cart)
  const total = subtotal + shipping

  if (cart.length === 0) {
    return (
      <section className="rounded-3xl bg-white p-12 text-center shadow-sm">
        <h2 className="text-3xl font-semibold text-slate-900">Your cart is empty</h2>
        <p className="mt-4 text-slate-600">Add products to the cart to review your order and checkout.</p>
      </section>
    )
  }

  return (
    <section className="grid gap-10 lg:grid-cols-[1.5fr_0.9fr]">
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-3xl font-semibold text-slate-900">Cart review</h2>
          <div className="mt-6 space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <PreviewImage src={item.image} alt={item.title} className="h-24 w-24 rounded-3xl object-cover" />
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.category}</p>
                    <p className="mt-1 text-sm text-slate-600">Qty: {item.quantity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <p className="text-sm text-slate-500">Price</p>
                    <p className="text-lg font-semibold text-slate-900">{formatUSD(item.retailPrice * item.quantity)}</p>
                  </div>
                  <Button variant="outline" onClick={() => onRemove(item.id)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="rounded-3xl bg-[#60371b] p-8 text-white shadow-sm">
        <h2 className="text-3xl font-semibold">Order summary</h2>
        <div className="mt-8 space-y-4 text-slate-200">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatUSD(subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span>{formatUSD(shipping)}</span>
          </div>
          <div className="border-t border-white/20 pt-4 text-lg font-semibold">
            <div className="flex justify-between">
              <span>Total</span>
              <span>{formatUSD(total)}</span>
            </div>
          </div>
        </div>
        <Button className="mt-8 w-full">Proceed to checkout</Button>
      </aside>
    </section>
  )
}
