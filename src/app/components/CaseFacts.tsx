import type { ReactNode } from 'react';

/** The same side column the story case studies have, for the older pages. Narrow screens keep the facts in the page. */
export function CaseFacts({ facts }: { facts: [string, ReactNode[]][] }) {
    return (
        <dl className="cs-facts">
            {facts.map(([name, values]) => (
                <div key={name}><dt>{name}</dt>{values.map((v, i) => <dd key={i}>{v}</dd>)}</div>
            ))}
        </dl>
    );
}
