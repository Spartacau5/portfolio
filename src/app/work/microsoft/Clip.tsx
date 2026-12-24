'use client';

import { analytics } from '@/app/components/GoogleAnalytics';

/** A video with people talking. It waits for a click, because it has sound. The captions are part of the picture. */
export function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
    return (
        <div className="st-panel br-clip">
            <video controls playsInline preload="none" poster={poster} aria-label={label} onPlay={() => analytics.trackClick(label, 'Microsoft')}>
                <source src={src} type="video/webm" />
            </video>
        </div>
    );
}
