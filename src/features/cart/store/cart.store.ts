import {create} from "zustand/react";
import { persist, createJSONStorage } from "zustand/middleware";


interface CartItem {
    productId: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    createItem: (productId: string) => void;
    removeItem: (productId: string) => void;
    updateItemQuantity: (productId: string, quantity: number) => void;
    clear: () => void;
}

//Стор кошика з persist
export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            items: [],
            createItem: (productId: string) => set((state) => {
                //Перевіряєм чи товар вже в кошику
                const isExisting = state.items.some((item) => item.productId === productId);
                //Якщо так, то нічого не зінюємо
                if (isExisting) {
                    return state;
                }
                //Якщо - ні, то додаємо товар в кошик
                return {
                    items: [...state.items, { productId, quantity: 1 }],
                };
            }),
            removeItem: (productId: string) => set((state) => ({
                items: state.items.filter((item) => item.productId !== productId),
            })),
            updateItemQuantity: (productId: string, quantity) => set((state) => ({
                items: state.items.map((item) =>
                    item.productId === productId && quantity >= 1
                        ? { ...item, quantity }
                        : item
                ),
            })),
            clear: () => set({ items: [] }),
        }),
        {
            name: "book-store-guest-cart",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ items: state.items }),
        }
    )
);