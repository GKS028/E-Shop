import { createReducer, on } from "@ngrx/store";
import { CartItem } from "../../Models/cart";
import { addToCart, clearCart, removeFromCart, updateCartQuantity } from "./cart.action";

export const CART_STORAGE_KEY = 'cartItems';

export interface CartState {
    items: CartItem[];
}

function loadCartFromStorage(): CartItem[] {
    try {
        if (typeof localStorage === 'undefined') {
            return [];
        }
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export const initialState: CartState = {
    items: loadCartFromStorage()
}

// Never allow more than the available stock (when the stock is known).
function limitQuantity(quantity: number, stockQuantity: number): number {
    const max = stockQuantity > 0 ? stockQuantity : quantity;
    return Math.max(1, Math.min(quantity, max));
}

export const cartReducer = createReducer(
    initialState,
    on(addToCart, (state, { product }) => {
        const existing = state.items.find(i => i.productId === product.id);
        if (existing) {
            return {
                ...state,
                items: state.items.map(i => i.productId === product.id
                    ? { ...i, quantity: limitQuantity(i.quantity + 1, i.stockQuantity) }
                    : i)
            };
        }
        const newItem: CartItem = {
            productId: product.id,
            name: product.name,
            price: product.newPrice,
            originalPrice: product.originalPrice,
            isOnDiscount: product.isOnDiscount,
            imageUrl: product.thumbnail?.imageUrl ?? null,
            quantity: 1,
            stockQuantity: product.stockQuantity
        };
        return { ...state, items: [...state.items, newItem] };
    }),

    on(updateCartQuantity, (state, { productId, quantity }) => ({
        ...state,
        items: state.items.map(i => i.productId === productId
            ? { ...i, quantity: limitQuantity(quantity, i.stockQuantity) }
            : i)
    })),

    on(removeFromCart, (state, { productId }) => ({
        ...state,
        items: state.items.filter(i => i.productId !== productId)
    })),

    on(clearCart, (state) => ({ ...state, items: [] }))
)
