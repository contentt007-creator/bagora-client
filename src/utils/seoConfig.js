export const defaultSEO = {
  title: 'Bagora | বাংলাদেশের সেরা ব্যাগ | Best Bags in Bangladesh',
  description:
    'Bagora - Bangladesh best lifestyle bag brand. Backpacks, laptop bags, handbags & more. Same-day delivery in Dhaka.',
}

export const categorySEO = (cat) => ({
  title: `Buy ${cat} in Bangladesh | Bagora`,
  description: `Shop the best ${cat} in Bangladesh at Bagora. Premium quality, affordable prices, fast delivery.`,
})

export const productSchema = (product) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.description,
  image: product.images,
  brand: { '@type': 'Brand', name: 'Bagora' },
  offers: {
    '@type': 'Offer',
    priceCurrency: 'BDT',
    price: product.discountPrice || product.price,
    availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    url: `https://bagora.com.bd/shop/${product.slug}`,
  },
  aggregateRating:
    product.numReviews > 0
      ? { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.numReviews }
      : undefined,
})
