import type { ReactNode } from "react";

interface SectionProps {
    id: string;
    title: string;
    children: ReactNode;
}

export default function Section({ id, title, children }: SectionProps) {
    const titleId = `${id}-title`;

    return (
        <section id={id} aria-labelledby={titleId} className="section" >
            <h2 id={titleId}>{title}</h2>
            {children}
        </section>
    );
}