import axios from "axios";
import ProductPreview from "../types/product";
import routes from "@core/constants/routes";
import config from "@core/constants/config";
import { UUID } from "crypto";

export default class ProductsApi {
    private static readonly baseUrl = `${config.apiHost}/api`;

    public static async getAll(): Promise<ProductPreview[]> {
        try {
            const response = await axios.get<ProductPreview[]>(routes.productsApi.products.get.all, {
                baseURL: this.baseUrl,
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching products:", error);
            return [];
        }
    }

    public static async getById(id: UUID): Promise<ProductPreview | null> {
        try {
            const response = await axios.get<ProductPreview | null>(routes.productsApi.product.get(id), {
                baseURL: this.baseUrl,
            });
            return response.data;
        } catch (error) {
            console.error("Error fetching product:", error);
            return null;
        }
    }
}