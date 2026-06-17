import ProductPreview from "@modules/products/types/product";
import ProductCardDate from "./card-date";
import ProductCardPreviewImage from "./card-preview-image";

export type ProductCardProps = Omit<ProductPreview, 'id'>;

export default async function ProductCard({ name, previewUrl, createdAt, updatedAt }: ProductCardProps) {
    return (
        <div className="flex flex-col items-stretch border rounded-lg hover:scale-105 transition-transform bg-gray-800">
            {!!previewUrl && <ProductCardPreviewImage previewUrl={previewUrl} />}
            <div className="flex-grow flex flex-col p-4 gap-4">
                <h3 className="text-center text-2xl font-bold">{name}</h3>
                <div className="flex-grow flex flex-col justify-end gap-2">
                    <ProductCardDate label="Создано" date={createdAt} />
                    <ProductCardDate label="Обновлено" date={updatedAt} />
                </div>
            </div>
        </div>
    );
}



