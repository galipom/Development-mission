import type { CartItem } from '@/types'

export const formatUSD = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)

export const getSubtotal = (cart: CartItem[]): number =>
  cart.reduce((sum, item) => sum + item.retailPrice * item.quantity, 0)

export const getShipping = (cart: CartItem[]): number =>
  cart.length > 0 ? Math.ceil(cart.reduce((sum, item) => sum + item.weight * item.quantity, 0)) * 12 : 0
