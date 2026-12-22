/** The three daily games we started with, drawn as small boards whose letters hop in turn. */
const WORDLE = ['BRAIN', 'BANJO', 'BANTR'].map((w) => w.split(''));
const MARKS = ['g.y.y', 'ggg..', 'ggggg'];
const WEAVER = ['COLD', 'CORD', 'CARD', 'WARD', 'WARM'];
const CROSS = ['..G..', 'TEAM.', '..M..', '.FEUD', '..S..'];

export function GameTiles() {
    let n = 0;
    const hop = () => ({ animationDelay: `${(n++ % 24) * 0.09}s` });
    return (
        <div className="bk-tiles" role="img" aria-label="Small boards for Wordle, Weaver and a crossword">
            <div>
                <div className="bk-board bk-board--5">
                    {WORDLE.flatMap((row, r) => row.map((c, i) => <b key={`${r}${i}`} style={hop()} className={{ g: 'is-green', y: 'is-yellow' }[MARKS[r][i]] ?? 'is-grey'}>{c}</b>))}
                </div>
                <span>Wordle</span>
            </div>
            <div>
                <div className="bk-board bk-board--4">
                    {WEAVER.flatMap((w, r) => w.split('').map((c, i) => <b key={`${r}${i}`} style={hop()} className={r === 0 || r === 4 ? 'is-ink' : w[i] === 'WARM'[i] ? 'is-green' : 'is-line'}>{c}</b>))}
                </div>
                <span>Weaver</span>
            </div>
            <div>
                <div className="bk-board bk-board--5">
                    {CROSS.flatMap((w, r) => w.split('').map((c, i) => <b key={`${r}${i}`} style={c === '.' ? undefined : hop()} className={c === '.' ? 'is-gap' : 'is-line'}>{c === '.' ? '' : c}</b>))}
                </div>
                <span>Crossword</span>
            </div>
        </div>
    );
}
