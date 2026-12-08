"use client"

import Link from "next/link";
import type { PageMetaDto } from "@/shared/api/dto";
import {useSearchParams} from "next/navigation";
import {Button} from "@/shared/components/ui/Button";
import {useUrlParams} from "@/shared/hooks/use-url-params"; // назву типу перевірте в згенерованому коді

interface PaginationProps {
    meta: PageMetaDto;
}

export function Pagination({ meta }: PaginationProps) {
    const { pageNo, totalPages, isLast } = meta;
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());

    const hrefFor = (pn: number) => {
        params.set("pageNo", pn.toString());
        return `?${params}`;
    }


    const createPageLinkList = () => {
        //Якщо сторінка має номер не менше 2, то масив міститиме ще дві сторінки до неї та дві сторінки після неї (всього 5), якщо ж сторінка має номер менше двох, то відємні сторінки не створюються (тому отримуємо мінімум 3 сторінки)
        const pageNumberList: number[] = [];

        for (let i = pageNo - 2; i <= pageNo + 2; i++) {
            if(i >= 0 && i < totalPages) {
                pageNumberList.push(i);
            }
        }
        //Отримані номери сторінок приводимо до списку з посиланнями для кожної з них
        const pageLinkList = pageNumberList.map((pn) => (
            <Link
                key={pn}
                href={hrefFor(pn)}
                className="inline-block bg-button-background hover:bg-button-hover-background text-button-foreground p-2 rounded-custom"
            >{pn + 1}</Link>
        ));

        return pageLinkList;
    }

    return (
        <nav className="flex items-center gap-4 self-start bg-card-background rounded-custom p-1 shadow-md shadow-shadow">
            {pageNo > 0 && <Link
                href={hrefFor((pageNo - 1))}
                className="inline-block bg-button-background hover:bg-button-hover-background text-button-foreground p-2 rounded-custom"
            >Назад</Link>}
            {createPageLinkList()}
            {!isLast && <Link
                href={hrefFor((pageNo + 1))}
                className="inline-block bg-button-background hover:bg-button-hover-background text-button-foreground p-2 rounded-custom"
            >Далі</Link>}
        </nav>
    );
}