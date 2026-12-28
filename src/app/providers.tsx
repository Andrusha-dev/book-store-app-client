"use client"

import React, {useEffect, useState} from "react";
import {ThemeProvider} from "next-themes";
import {useAuthStore} from "@/features/auth/store/auth.store";
import {authControllerRefresh} from "@/shared/api/services/auth";


//Провайдери для підключення в кореневому шаблоні
export function Providers({children}: {children: React.ReactNode}) {
    const {setAuthStatus} = useAuthStore();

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

    return (
        <ThemeProvider attribute="class" defaultTheme="dark">
            {children}
        </ThemeProvider>
    );
}