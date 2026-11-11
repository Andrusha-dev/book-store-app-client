import {InputHTMLAttributes} from "react";


export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            className="w-full border border-border rounded-custom focus:outline-none focus:ring-2 focus:ring-blue-500 bg-input-background focus:bg-input-focus-background text-input-foreground px-4 py-2 transition-colors"
        />
    )
}