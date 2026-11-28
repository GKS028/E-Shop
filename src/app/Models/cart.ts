export interface CartItem {
    productId: number;
    name: string;
    price: number;
    originalPrice: number;
    isOnDiscount: boolean;
    imageUrl: string | null;
    quantity: number;
    stockQuantity: number;
}
