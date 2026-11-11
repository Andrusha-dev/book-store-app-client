"use client"

import {useRouter} from "next/navigation";
import React, {useEffect, useState} from "react";
import {PageLoader} from "@/shared/components/ui/PageLoader";
import {useAuthStore} from "@/features/auth/store/auth.store";

//Компонент обгортка для захищених сторінок. Викликається у шаблонах захищених маршрутів
export function AuthGuard({children}: { children: React.ReactNode}) {
    const {authStatus} = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if(authStatus === "guest") {
            router.replace("/login");
        }

    }, [authStatus, router]);

    if(authStatus !== "authenticated") {
        return <PageLoader/>
    }

    return <>{children}</>
}