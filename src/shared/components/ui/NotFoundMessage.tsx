import {Heading} from "@/shared/components/ui/Heading";

interface NotFoundProps {
    title?: string;
    message?: string;
}

//Компонент для відображення, коли сервер повернув пустий список
export function NotFoundMessage(
    {
        title = "Елементів не знайдено",
        message = "На жаль, елементів по даному критерію не знайдено"
    }: NotFoundProps
) {
    return (
        <article className="p-4 border-2 border-border bg-card-background text-card-foreground rounded-custom">
            <Heading headingSize="h2">{title}</Heading>
            <p>{message}</p>
        </article>
    )
}