import { ProductCardsList } from "@components/products/cards-list";
import ProductsApi from "@modules/products/api/products-api";

export default async function ProductsPage() {
    const products = await ProductsApi.getAll();

    return (
        <div className="p-8 w-full mx-auto flex flex-col items-stretch gap-8 divide-y divide-gray-300">
            <h2 className="pb-4 text-center text-3xl font-bold">Список товаров</h2>
            <ProductCardsList cards={products} />
        </div>
    );
}

