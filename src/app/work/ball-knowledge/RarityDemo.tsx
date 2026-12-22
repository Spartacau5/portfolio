'use client';

import { useState } from 'react';

const ANSWERS = [
    { name: 'James Bond', points: 10, note: 'Everyone says this one.' },
    { name: 'James Brown', points: 34, note: 'Solid, but you were not alone.' },
    { name: 'Etta James', points: 61, note: 'Last names count too.' },
    { name: 'James Prinsep', points: 97, note: 'He deciphered India’s ancient Brahmi script. Nobody else had him.' },
];

/** A tiny version of the rare-answer mechanic. The scores are illustrative. */
export function RarityDemo() {
    const [pick, setPick] = useState<number | null>(null);
    const got = pick === null ? null : ANSWERS[pick];
    return (
        <div className="bk-demo">
            <p className="bk-demo-q">Name a famous James</p>
            <div className="bk-demo-answers">
                {ANSWERS.map((a, i) => (
                    <button key={a.name} type="button" aria-pressed={pick === i} className={pick === i ? 'is-on' : ''} onClick={() => setPick(i)}>
                        {a.name}
                    </button>
                ))}
            </div>
            <div className="bk-demo-scale" aria-hidden="true">
                <i style={{ left: `${got?.points ?? 0}%`, opacity: got ? 1 : 0 }} />
            </div>
            <div className="bk-demo-ends" aria-hidden="true"><span>Common</span><span>Rare</span></div>
            <p className="bk-demo-out" role="status">
                {got ? <><strong>+{got.points}</strong> {got.note}</> : 'Pick an answer to see what it scores.'}
            </p>
        </div>
    );
}
