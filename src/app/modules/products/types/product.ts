import { UUID } from "crypto";

export default interface ProductPreview {
    id: UUID;
    name: string;
    previewUrl: string | null;
    createdAt: Date;
    updatedAt: Date;
}