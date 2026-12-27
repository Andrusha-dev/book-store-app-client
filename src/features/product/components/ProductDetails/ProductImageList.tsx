"use client"

import Image from "next/image";
import {useState} from "react";
import {Expand, Shrink} from "lucide-react";

interface ProductImageListProps {
    imgUrls: string[];
}

export function ProductImageList({imgUrls}: ProductImageListProps) {
    const [imgIndex, setImgIndex] = useState<number>(0);
    const [isImgOpen, setIsImgOpen] = useState<boolean>(false);


    return (
        <>
            <section className="flex flex-col gap-2">
                <div
                    className="relative w-80 h-80 p-2 flex justify-center rounded-custom bg-muted-background cursor-pointer"
                    onClick={() => setIsImgOpen(true)}
                >
                    <Image
                        src={imgUrls[imgIndex]}
                        alt="Product image"
                        loading="eager"
                        fill
                        sizes="140px"
                        className="object-contain"
                    />
                    <Expand className="absolute bottom-2 right-2 w-6 h-6"/>
                </div>
                <ul className="flex w-80 gap-2 p-2 rounded-custom bg-muted-background overflow-x-auto scrollbar-track-transparent scrollbar-thumb-border/50 scrollbar-thin">
                    {
                        imgUrls.map((url, index) => (
                            <li
                                key={index}
                                className={`relative h-30 w-30 shrink-0 cursor-pointer rounded-custom ${index === imgIndex ? "ring-2 ring-blue-500" : ""} transition`}
                                onClick={() => setImgIndex(index)}
                            >
                                <Image
                                    src={url}
                                    alt={`Product image ${index + 1}`}
                                    loading="eager"
                                    fill
                                    sizes="96px"
                                    className="object-contain"
                                />
                            </li>
                        ))
                    }
                </ul>
            </section>
            {
                isImgOpen && (
                    <section className="fixed inset-0 z-50 flex items-center justify-center bg-background/85">
                        <div
                            className="relative w-4/5 h-4/5 bg-muted-background rounded-custom cursor-pointer"
                            onClick={() => setIsImgOpen(false)}
                        >
                            <Image
                                src={imgUrls[imgIndex]}
                                alt="Product image"
                                loading="eager"
                                fill
                                sizes="300px"
                                className="object-contain"
                            />
                            <Shrink className="absolute top-2 right-2 w-8 h-8"/>
                        </div>

                    </section>
                )
            }
        </>
    )
}