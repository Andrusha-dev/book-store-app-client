"use client"

import {useRouter, useSearchParams} from "next/navigation";
import {ArrowDownNarrowWide} from "lucide-react";


export function SortOrder() {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());
    const router = useRouter();

    const handleChange = (value: string) => {
        params.set("sortOrder", value);
        params.set("pageNo", "0");
        router.replace(`?${params}`);
    };

    return (
        <div>
            <label>Порядок сортування: </label>
            <select
                value={searchParams.get( "sortOrder") ?? "asc"}
                onChange={(e) => handleChange(e.target.value)}
                className="p-1 outline-none border border-border hover:bg-input-focus-background rounded-custom bg-input-background text-input-foreground"
            >
                <option key="asc" value="asc">за зростанням</option>
                <option key="desc" value="desc">за спаданням</option>
            </select>
        </div>
    )
}