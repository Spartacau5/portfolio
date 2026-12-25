import '@/app/styles/tally-face.css';

export type Mood = 'ready' | 'read' | 'work' | 'unsure' | 'ask' | 'done';

// An envelope with a face: two tally strokes for eyes, a tick for a smile.
// Every mood is the same three paths with the same points, so any one can turn into any other.
const eye = (x: number, y: number, h: number) => `M${x} ${y - h / 2}Q${x} ${y} ${x} ${y + h / 2}`;
const happy = (x: number) => `M${x - 6} 59Q${x} 49.5 ${x + 6} 59`;
const [L, R] = [32, 64];
const FACES: Record<Mood, [left: string, right: string, mouth: string]> = {
    ready: [eye(L, 56, 9), eye(R, 56, 9), 'M41 71.5Q43.5 74 46 76.5Q50.5 72.5 55 68.5'],
    read: [eye(L, 54, 7), eye(R, 54, 7), 'M44 71Q46 71 48 71Q50 71 52 71'],
    work: [eye(L, 57, 4), eye(R, 57, 4), 'M42.5 71Q45 74 48 74Q51 74 53.5 71'],
    unsure: [eye(L, 55, 11), eye(R, 57, 2), 'M40 74Q44 68 48 72Q52 76 56 70'],
    ask: [eye(L, 55, 11), eye(R, 55, 11), 'M48 72Q48 72.5 48 73Q48 74 48 75'],
    done: [happy(L), happy(R), 'M39 70.5Q42 74 45 77.5Q51 72 57 66.5'],
};

/** Tally's logo and character. `size` is the width of the envelope; the flap and the invoice open above it. */
export function TallyFace({ mood = 'ready', size = 34, name, light }: { mood?: Mood; size?: number; /** A white envelope, for Kalshi green backgrounds. */ light?: boolean; /** Its data-k, for a scene. */ name?: string }) {
    const [left, right, mouth] = FACES[mood];
    return (
        <svg data-k={name} data-s={mood} className={`ty${light ? ' is-light' : ''}`} width={size} height={size * 0.8} viewBox="8 24 80 64" fill="none" aria-hidden="true">
            <g className="ty-bob"><g className="ty-head">
                <path className="ty-back" d="M20 27H76L53 4Q48 0 43 4Z" fill="#00a878" />
                <g className="ty-sheet"><rect x="26" y="5" width="44" height="46" rx="5" fill={light ? '#c4f7e4' : '#fff'} stroke={light ? 'none' : '#a9dfcb'} strokeWidth="2" /><path d="M33 12.5H49M33 18.5H62" stroke={light ? '#00a878' : '#9fd9c5'} strokeWidth="3" strokeLinecap="round" /></g>
                <rect x="8" y="24" width="80" height="64" rx="20" fill={light ? '#fff' : '#00d698'} />
                <path className="ty-lid" d="M11.3 33A20 20 0 0 1 28 24H68A20 20 0 0 1 84.7 33L53 45.5Q48 47 43 45.5Z" fill={light ? '#c4f7e4' : '#8af3d5'} />
                <g className="ty-eyes" stroke="#013d30" strokeWidth="8" strokeLinecap="round"><path data-f="0" d={left} /><path data-f="1" d={right} /></g>
                <path className="ty-mouth" data-f="2" d={mouth} stroke="#013d30" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            </g></g>
        </svg>
    );
}

/** In a scene: change Tally's mood at a point on the timeline. Works backwards and on replay too. */
export function feel(tl: gsap.core.Timeline, faces: HTMLElement[], mood: Mood, at: number | string) {
    faces.forEach((face) => {
        tl.set(face, { attr: { 'data-s': mood } }, at);
        face.querySelectorAll('[data-f]').forEach((p, i) => tl.set(p, { attr: { d: FACES[mood][i] } }, at));
    });
}
