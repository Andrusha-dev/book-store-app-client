
interface ErrorMessageProps {
    title?: string;
    message: string;
    onRetry: () => void;
}

export function ErrorMessage({title = "Упс. Сталась помилка", message, onRetry}: ErrorMessageProps) {
    return (
        <article className="p-4 border-2 border-red-700 bg-card-background text-card-foreground rounded-custom">
            <h3>{title}</h3>
            <p>{message}</p>
            <button
                onClick={onRetry}
                className="bg-button-background hover:bg-button-hover-background text-button-foreground p-2 rounded-custom"
            >
                Повторити спробу
            </button>
        </article>
    )
}