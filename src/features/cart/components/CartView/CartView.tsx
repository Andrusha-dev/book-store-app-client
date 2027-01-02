"use client"

import {useCart} from "@/features/cart/hooks/useCart";
import {PageLoader} from "@/shared/components/ui/PageLoader";
import {ErrorMessage} from "@/shared/components/ui/ErrorMessage";
import {ServerCart} from "@/features/cart/components/CartView/ServerCart";
import {ClientCart} from "@/features/cart/components/CartView/ClientCart";
import {useAuthStore} from "@/features/auth/store/auth.store";


export function CartView() {
    const authStatus = useAuthStore((store) => store.authStatus);

    if(authStatus === "checking") {
        return <PageLoader/>
    }

    if(authStatus === "authenticated") {
        return <ServerCart/>
    }

    return <ClientCart/>
}