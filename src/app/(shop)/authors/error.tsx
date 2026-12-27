"use client"

import {ErrorMessage} from "@/shared/components/ui/ErrorMessage";


export default function AuthorsError({error, reset}: {error: Error, reset: () => void}) {
    return <ErrorMessage
        message={error.message}
        onRetry={reset}
    />
}