import {InputHTMLAttributes} from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    padding?: "min" | "medium" | "max";
}

export function Input(props: InputProps) {
    let padding: string = "px-2 py-1.5";
    switch (props.padding) {
        case "min": {
            padding = "px-1 py-0.5";
            break;
        }
        case "medium": {
            padding = "px-2 py-1.5";
            break;
        }
        case "max": {
            padding = "px-3 py-2.5";
        }
    }

    return (
        <input
            {...props}
            className={`w-full min-w-30 border border-border rounded-custom focus:outline-none focus:ring-2 focus:ring-blue-500 bg-input-background focus:bg-input-focus-background text-input-foreground transition-colors ${padding}`}
        />
    )
}