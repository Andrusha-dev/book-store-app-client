import {create} from "zustand/react";
import { persist, createJSONStorage } from "zustand/middleware";


interface CartItem {
    productId: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    addItem: (productId: string) => void;
    removeItem: (productId: string) => void;
    increaseQuantity: (productId: string) => void;
    decreaseQuantity: (productId: string) => void;
    clearCart: () => void;
}

//Стор кошика з persist
export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            items: [],
            addItem: (productId: string) => set((state) => {
                    const isExisting = state.items.some((item) => item.productId === productId);
                    if (isExisting) {
                        return {
                            items: state.items.map((item) =>
                                item.productId === productId
                                    ? { ...item, quantity: item.quantity + 1 }
                                    : item
                            ),
                        };
                    }
                    return {
                        items: [...state.items, { productId, quantity: 1 }],
                    };
                }),
            removeItem: (productId: string) => set((state) => ({
                items: state.items.filter((item) => item.productId !== productId),
            })),
            increaseQuantity: (productId: string) => set((state) => ({
                items: state.items.map((item) =>
                    item.productId === productId
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ),
                })),
            decreaseQuantity: (productId: string) => set((state) => ({
                items: state.items.map((item) =>
                    item.productId === productId && item.quantity > 1
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                ),
            })),
            clearCart: () => set({ items: [] }),
        }),
        {
            name: "book-store-guest-cart",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ items: state.items }),
        }
    )
);