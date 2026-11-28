export default function Icon({ type, url, className }) {
    if (!url) {
        return null;
    }

    if (!type || type === "default") {
        return (
            <span
                className={className}
                dangerouslySetInnerHTML={{ __html: url }}
            />
        );
    }

    return (
        <img
            className={className}
            src={url}
            alt=""
            width={24}
            height={24}
        />
    );
}