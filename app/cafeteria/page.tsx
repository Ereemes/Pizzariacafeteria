import MenuCatalogPage from '@/components/cardapio/MenuCatalogPage'
import { cafeteriaCategories, menuItems } from '@/lib/data/menu'

const categoryIds = cafeteriaCategories.map((category) => category.id)
const products = menuItems.filter((product) => categoryIds.includes(product.category))

export default function CafeteriaPage() {
  return (
    <MenuCatalogPage
      title="Cardápio Cafeteria"
      subtitle="Cafés especiais, pães, bolos, sobremesas e bebidas."
      initialCategory="cafeteria"
      categories={cafeteriaCategories}
      products={products}
      variant="cafeteria"
    />
  )
}
