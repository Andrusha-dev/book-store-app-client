"use client"

import React, {useState} from "react";
import {ThemeProvider} from "next-themes";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";
import {env} from "@/shared/config/env";


//Провайдери для підключення в кореневому шаблоні
export function Providers({children}: {children: React.ReactNode}) {
    const [queryClient] = useState<QueryClient>(() => new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 1000 * 60 * 5,
                refetchOnWindowFocus: false,
                retry: 1
            }
        }
    }))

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