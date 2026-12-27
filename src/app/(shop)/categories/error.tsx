"use client"

import {ErrorMessage} from "@/shared/components/ui/ErrorMessage";


export default function CategoriesError({error, reset}: {error: Error, reset: () => void}) {
    return <ErrorMessage
        message={error.message}
        onRetry={reset}
    />
}