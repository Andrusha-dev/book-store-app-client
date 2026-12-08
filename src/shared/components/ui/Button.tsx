import {ButtonHTMLAttributes} from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    isLoading?: boolean;
    loadingText?: string;
    padding?: "min" | "medium" | "max";
}

export function Button({text, isLoading = false, loadingText = "...Завантаження", ...props}: ButtonProps) {
    let padding: string = "px-3 py-2";
    switch (props.padding) {
        case "min": {
            padding = "px-2 py-1";
            break;
        }
        case "medium": {
            padding = "px-3 py-2";
            break;
        }
        case "max": {
            padding = "px-4 py-3";
        }
    }

    return (
        <button
            {...props}
            disabled={isLoading}
            className={`font-semibold bg-button-background hover:bg-button-hover-background text-button-foreground rounded-custom disabled:opacity-50 transition-colors cursor-pointer ${padding}`}
        >
            {isLoading ? loadingText : text}
        </button>
    )
}