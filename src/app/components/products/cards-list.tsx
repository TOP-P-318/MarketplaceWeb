import ProductPreview from "@modules/products/types/product";
import ProductCard, { ProductCardProps } from "./card";

export type ProductCardsListProps = {
    cards: (ProductCardProps & Pick<ProductPreview, 'id'>)[];
}

export function ProductCardsList({ cards }: ProductCardsListProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cards.map(card => (
                <ProductCard key={card.id} {...card} />
            ))}
        </div>
    )
}