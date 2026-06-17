import { UUID } from "crypto";

export class Routes {
    public readonly productsApi = {
        product: {
            create: "product",
            get: (id: UUID) => `product/${id}`,
            update: (id: UUID) => `product/${id}`,
            delete: (id: UUID) => `product/${id}`,
        },
        products: {
            get: {
                all: "products/all",
            }
        }
    }
}

export default new Routes();