import {ButtonHTMLAttributes} from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    text: string;
    isLoading?: boolean;
    loadingText?: string;
}

export function Button({text, isLoading = false, loadingText = "...Завантаження", ...props}: ButtonProps) {
    return (
        <button
            {...props}
            disabled={isLoading}
            className="font-semibold bg-button-background hover:bg-button-hover-background text-button-foreground py-2 px-4 rounded-custom disabled:opacity-50 transition-colors cursor-pointer"
        >
            {isLoading ? loadingText : text}
        </button>
    )
}