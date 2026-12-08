import {InputHTMLAttributes} from "react";

export function Checkbox(props: InputHTMLAttributes<HTMLInputElement>) {
    return (
        <input
            {...props}
            type="checkbox"
            className="w-4 h-4 border border-border rounded-custom focus:outline-none focus:ring-2 focus:ring-blue-500 bg-input-background focus:bg-input-focus-background cursor-pointer transition-colors"
        />
    );
}