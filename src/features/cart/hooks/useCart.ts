import {useEffect, useState} from "react";
import {CartResponseDto, CreateCartItemDto, UserResponseDto} from "@/shared/api/dto";
import {userControllerFindMe} from "@/shared/api/services/user";
import {useAuthStore} from "@/features/auth/store/auth.store";
import {cartControllerCreateItem, cartControllerFindMyCart} from "@/shared/api/services/cart";


export const useCart = () => {
    const authStatus = useAuthStore((store) => store.authStatus);
    const [cart, setCart] = useState<CartResponseDto | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);


    const createItem = async (dto: CreateCartItemDto) => {
        try {
            setIsLoading(true);
            const cart: CartResponseDto = await cartControllerCreateItem(dto);
            setCart(cart);
        } catch (error) {
            setError((error as Error).message)
        } finally {
            setIsLoading(false)
        }
    }


    useEffect(() => {
        const getCart = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const cart = await cartControllerFindMyCart();
                setCart(cart);
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setIsLoading(false);
            }
        }

        getCart();
    }, [authStatus]);

    return {
        cart,
        createItem,
        isLoading,
        error,
    }
};