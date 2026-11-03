"use client"

import {ErrorMessage} from "@/shared/components/ui/ErrorMessage";




export default function ProductsError({error, reset}: {error: Error, reset: () => void}) {
    return <ErrorMessage
        message="Не вдалось отримати список товарів"
        onRetry={reset}
    />
}