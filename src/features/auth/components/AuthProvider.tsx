"use client"

import {useAuthStore} from "@/features/auth/store/auth.store";
import {useEffect} from "react";
import {authControllerRefresh} from "@/shared/api/services/auth";


//Провайдер, який потрібен для автоматичного рефрешу токенів та ініціалізації статусу автентифікації в сторі,
// при ререндерінгу додатку (наприклад при натисканні F5, коли статус автентифікації скидається до базового значення, і його необхідно
// відразу оновити, щоб компоненти мали актуальні дані щодо статусу)
export function AuthProvider({children}: {children: React.ReactNode}) {
    const setAuthStatus = useAuthStore((store) => store.setAuthStatus);

    useEffect(() => {
        //При ререндері додатку (наприклад при F5) заново ініціюємо статус в глобальному стейті
        const autoAuth = async () => {
            //Якщо токена немає, здійснюється спроба рефрешу. Потрібно для OAuth автентифікації, коли повертається лише кука з RefreshToken, з використанням якої вже здійснюється рефреш
            try {
                await authControllerRefresh();
                setAuthStatus("authenticated");
            } catch (error) {
                setAuthStatus("guest");
            }
        }

        autoAuth();
    }, [setAuthStatus]);

    return <>{children}</>
}