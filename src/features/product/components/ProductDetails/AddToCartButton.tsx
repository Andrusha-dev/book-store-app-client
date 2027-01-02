"use client"


import {Button} from "@/shared/components/ui/Button";
import {useAuthStore} from "@/features/auth/store/auth.store";
import {useCartStore} from "@/features/cart/store/cart.store";
import {cartControllerCreateItem} from "@/shared/api/services/cart";
import {useCart} from "@/features/cart/hooks/useCart";


interface AddToCartButtonProps {
    productId: string;
}

export function AddToCartButton({productId}: AddToCartButtonProps) {
    const authStatus = useAuthStore((store) => store.authStatus);
    const cartStore = useCartStore();
    const {createItem, isLoading, error} = useCart();

    return (
        <div>
            <Button
                onClick={() => authStatus === "authenticated" ?
                    createItem({productId, quantity: 1}) : cartStore.createItem(productId)}
                text="Додати в кошик"
                isLoading={isLoading}
                loadingText="...Додаємо"
                padding="medium"
            />
            {error && <div>{error}</div>}
        </div>
    );
}