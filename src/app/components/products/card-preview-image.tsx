import limits from "@/app/core/constants/limits";
import calcLimitedSize from "@/app/core/utils/calc-limited-size";
import ProductPreview from "@/app/modules/products/types/product";
import probe from "probe-image-size";
import Image from "next/image";

export type ProductCardPreviewImageProps = {
    previewUrl: NonNullable<ProductPreview["previewUrl"]>
}

export default async function ProductCardPreviewImage({ previewUrl }: Readonly<ProductCardPreviewImageProps>) {
    const previewProbe = await probe(previewUrl);
    const [previewHeight, previewWidth] = calcLimitedSize(previewProbe.height, previewProbe.width, limits.imageSize);
    return (
        <Image src={previewUrl} alt="Превью товара" width={previewWidth} height={previewHeight} className="w-full h-60 object-cover" />
    )
}