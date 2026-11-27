
import { SVG, Path, Rect } from "@wordpress/primitives";

export function AccordionIcon() {
    return (
        <SVG viewBox="0 0 48 48" width="24" height="24">
            <Rect
                x="5"
                y="7"
                width="38"
                height="34"
                rx="5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />
            <Path
                d="M10 17H38 M10 25H38 M10 33H38"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
            />
            <Path
                d="M33 11L36 14L39 11"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </SVG>
    );
}

export function AccordionItemIcon() {
    return (
        <SVG viewBox="0 0 48 48" width="24" height="24">
            <Rect
                x="5"
                y="8"
                width="38"
                height="32"
                rx="5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />
            <Path
                d="M10 17H30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
            <Path
                d="M34 14L38 18L34 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M10 27H38 M10 33H30"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
            />
        </SVG>
    );
}
