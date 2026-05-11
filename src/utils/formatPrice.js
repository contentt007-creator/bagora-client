export const formatPrice = (price) =>
  `৳${Number(price).toLocaleString('en-BD')}`

export const calcDiscount = (price, discountPrice) =>
  Math.round(((price - discountPrice) / price) * 100)

export const calcShipping = (total, city = '') => {
  const isDhaka = city.toLowerCase().includes('dhaka')
  if (isDhaka && total >= 999) return 0
  return 80
}
