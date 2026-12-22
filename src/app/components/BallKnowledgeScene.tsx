import '../styles/ball-knowledge.css';

const BASE = '/images/ball-knowledge';
/** Back row first, so the players in the middle stand in front. */
const PLAYERS = ['neymar', 'lamine-yamal', 'erling-haaland', 'cristiano-ronaldo', 'kylian-mbappe'];

/** The game's title art: logo, stadium and players. Fills its parent and scales with it. */
export function BallKnowledgeScene() {
    return (
        <div className="bk-scene" role="img" aria-label="Ball Knowledge title art: five pixel art players in a full stadium">
            <div className="bk-scene-inner">
                {PLAYERS.map((p, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={p} src={`${BASE}/${p}.webp`} alt="" className={`bk-scene-player bk-scene-player--${i}`} />
                ))}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${BASE}/logo.webp`} alt="" className="bk-scene-logo" />
            </div>
        </div>
    );
}
