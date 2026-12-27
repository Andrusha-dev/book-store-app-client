import {ReactNode} from "react";

interface HeadingProps {
    headingSize: "h1" | "h2" | "h3" | "h4";
    children: ReactNode;
    noWrap?: boolean;
    alignCenter?: boolean;
}

export function Heading ({headingSize, children, noWrap, alignCenter}: HeadingProps)  {
    const wrapParam: string = noWrap ? "text-nowrap" : "";
    const alignParam: string = alignCenter ? "text-center" : "";

    switch (headingSize) {
        case "h1": {
            return <h1 className={`text-3xl font-bold ${wrapParam} ${alignParam}`}>{children}</h1>;
        }
        case "h2": {
            return <h2 className={`text-2xl font-bold ${wrapParam} ${alignParam}`}>{children}</h2>;
        }
        case "h3": {
            return <h3 className={`text-xl font-bold ${wrapParam} ${alignParam}`}>{children}</h3>;
        }
        case "h4": {
            return <h4 className={`text-lg font-bold ${wrapParam} ${alignParam}`}>{children}</h4>;
        }
    }
}