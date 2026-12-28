"use client"

import {Input} from "@/shared/components/ui/Input";
import {Button} from "@/shared/components/ui/Button";
import {useAuthorUrlParams} from "@/features/author/hooks/use-author-url-params";
import {authorsQueryKeys} from "@/features/author/schemas/authors-query.schema";


export function AuthorSearchFilter() {
    const {searchParams, changeSearchParam} = useAuthorUrlParams();


    return (

            <form
                action={changeSearchParam}
                className="max-w-max flex items-center gap-2 rounded-custom bg-card-background p-2 shadow-md shadow-shadow"
            >
                <label className="min-w-max">Пошук автора: </label>
                <Input
                    name={authorsQueryKeys.search}
                    defaultValue={searchParams.get(authorsQueryKeys.search) ?? ""}
                    placeholder="автор"
                    padding="min"
                />
                <Button
                    type="submit"
                    text="ОК"
                    padding="min"
                />
            </form>
    )
}