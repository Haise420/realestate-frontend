interface ChevronDownProps {
    className?: string;
}

export default function ChevronDown({ className }: ChevronDownProps) {
    return (
        <svg
            className={className}
            width="11"
            height="7"
            viewBox="0 0 11 7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M5.3033 4.12477L9.42813 0L10.6066 1.17851L5.3033 6.48185L0 1.17851L1.17852 0L5.3033 4.12477Z"
                fill="#41605B"
            />
        </svg>
    );
}