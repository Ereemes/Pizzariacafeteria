import MenuCatalogPage from '@/components/cardapio/MenuCatalogPage'
import { menuItems, pizzariaCategories } from '@/lib/data/menu'

const categoryIds = pizzariaCategories.map((category) => category.id)
const products = menuItems.filter((product) => categoryIds.includes(product.category))

export default function CardapioPage() {
  return (
    <MenuCatalogPage
      title="Cardápio Pizzaria"
      subtitle="Pizzas artesanais, doces, promoções e bebidas."
      initialCategory="pizzas-grandes"
      categories={pizzariaCategories}
      products={products}
      variant="pizzaria"
    />
  )
}
