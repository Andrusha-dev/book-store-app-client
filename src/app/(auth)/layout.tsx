import React from "react";
import {Header} from "@/shared/components/layout/Header";


export default function AuthLayout({children}: {children: React.ReactNode}) {
    return (
        <>
            {children}
        </>
    );
}