"use client"

import {Input} from "@/shared/components/ui/Input";
import {Button} from "@/shared/components/ui/Button";
import {usePublisherUrlParams} from "@/features/publisher/hooks/use-publisher-url-params";
import {publishersQueryKeys} from "@/features/publisher/schemas/publishers-query.schema";


export function PublisherSearchFilter() {
    const {searchParams, changeSearchParam} = usePublisherUrlParams();

    return (

        <form
            action={changeSearchParam}
            className="max-w-max flex items-center gap-2 rounded-custom bg-card-background p-2 shadow-md shadow-shadow"
        >
            <label className="min-w-max">Пошук видавництва: </label>
            <Input
                name={publishersQueryKeys.search}
                defaultValue={searchParams.get(publishersQueryKeys.search) ?? ""}
                placeholder="видавництво"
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