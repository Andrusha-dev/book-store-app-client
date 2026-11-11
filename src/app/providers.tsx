"use client"

import React, {useEffect, useState} from "react";
import {ThemeProvider} from "next-themes";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import {env} from "@/shared/config/env";
import {useAuthStore} from "@/features/auth/store/auth.store";
import {authControllerRefresh} from "@/shared/api/services/auth";
import {AuthResponseDto} from "@/shared/api/dto";


//Провайдери для підключення в кореневому шаблоні
export function Providers({children}: {children: React.ReactNode}) {
    const {setAuthStatus} = useAuthStore();
    const [queryClient] = useState<QueryClient>(() => new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 1000 * 60 * 5,
                refetchOnWindowFocus: false,
                retry: 1
            }
        }
    }));

    //Під час запуску додатку встановлюється статус автентифікації, бо провайдери працюють в кореневому шаблоні який лежить в основі додатку. А при натисканні F5 він перерендериться і ефект знову оновить статус
    useEffect(() => {
        const autoAuth = async () => {
            if(localStorage.getItem("accessToken")) {
                setAuthStatus("authenticated");
                return;
            }

            //Якщо токена немає, здійснюється спроба рефрешу. Потрібно для OAuth автентифікації, коли повертається лише кука з RefreshToken, з використанням якої вже здійснюється рефреш
            try {
                const response: AuthResponseDto = await authControllerRefresh();
                localStorage.setItem("accessToken", response.accessToken);
                setAuthStatus("authenticated");
            } catch (error) {
                setAuthStatus("guest");
            }
        }

        autoAuth();

        //setAuthStatus(localStorage.getItem("accessToken") ? "authenticated" : "guest");
    }, [setAuthStatus]);

    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider attribute="class" defaultTheme="dark">
                {children}
            </ThemeProvider>
            {/*Вказуємо саме process.env.NODE_ENV а не env.NODE_ENV щоб збирач коректно обробив умову, бо для нього env це обєкт, який може змінюватись тому він додасть цей компонент до бандла*/}
            { process.env.NODE_ENV === "development" && <ReactQueryDevtools initialIsOpen={false} />}
        </QueryClientProvider>
    );
}