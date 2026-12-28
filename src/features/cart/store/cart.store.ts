import {create} from "zustand/react";
import { persist, createJSONStorage } from "zustand/middleware";


interface CartItem {
    productId: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    //getTotalCount: () => number;
    addItem: (productId: string) => void;
    removeItem: (productId: string) => void;
    increaseQuantity: (productId: string) => void;
    decreaseQuantity: (productId: string) => void;
    clearCart: () => void;
}

/*
export const useCartStore = create<CartState>((set) => ({
    items: [],
    //підрахунок загальної кількості товарів для відображення в хедері
    //getTotalCount: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
    //додаванні товару або інкремент кількості, якщо товар уже доданий
    addItem: (productId: string): void => set((state) => {
        const isExisting = state.items.some(item => item.productId === productId);

        //Якщо товар вже вкошику, то інкрементуємо його
        if(isExisting) {
            return {
                items: state.items.map(item => {
                    if (item.productId === productId) {
                        return {
                            ...item,
                            quantity: item.quantity + 1
                        }
                    }
                    return item;
                })
            }
        }

        //Якщо в кошику його ще не має, то додаємо його
        return {
            items: [
                ...state.items,
                {
                    productId,
                    quantity: 1
                }
            ],
        }
    }),
    //Видалення товару
    removeItem: (productId: string): void => set((state) => ({
        items: state.items.filter(item => item.productId !== productId)
    })),
    //Інкремент кількості товару
    increaseQuantity: (productId: string): void => set((state) => ({
        items: state.items.map(item => {
            if (item.productId === productId) {
                return {
                    ...item,
                    quantity: item.quantity + 1
                }
            }
            return item;
        })
    })),
    //Декремент кількості товару
    decreaseQuantity: (productId: string): void => set((state) => ({
            items: state.items.map(item => {
                if (item.productId === productId && item.quantity > 1) {
                    return {
                        ...item,
                        quantity: item.quantity - 1
                    }
                }
                return item;
            })
    })),
    //Очищення кошика
    clearCart: (): void => set({items: []}),
}));
*/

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