import React from "react";
import {Header} from "@/shared/components/layout/Header";


export default function ShopLayout({children}: {children: React.ReactNode}) {
    return (
        <>
            <Header/>
            <main className="flex min-h-screen items-start justify-between p-4">
                {children}
            </main>
        </>
    )

}