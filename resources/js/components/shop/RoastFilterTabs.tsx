import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export type RoastFilterTabItem = {
    readonly key: string;
    readonly label: string;
};

type RoastFilterTabsProps = {
    items: readonly RoastFilterTabItem[];
    activeKey: string;
    onChange: (key: string) => void;
    ariaLabel: string;
};

/**
 * Tab filter bar with clip-path active indicator overlay so the amber pill
 * background and dark espresso label transition together in perfect sync.
 */
export default function RoastFilterTabs({
    items,
    activeKey,
    onChange,
    ariaLabel,
}: RoastFilterTabsProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
    const [clipInset, setClipInset] = useState<string>('inset(0 100% 0 0)');
    const [ready, setReady] = useState(false);

    const measure = useCallback(() => {
        const track = trackRef.current;
        const activeBtn = buttonRefs.current.get(activeKey);
        if (!track || !activeBtn) return;

        const trackWidth = track.offsetWidth;
        if (trackWidth <= 0) return;

        const left = activeBtn.offsetLeft;
        const right = Math.max(0, trackWidth - (left + activeBtn.offsetWidth));

        setClipInset(
            `inset(0px ${right.toFixed(1)}px 0px ${left.toFixed(1)}px)`,
        );
        setReady(true);
    }, [activeKey]);

    useLayoutEffect(() => {
        measure();
    }, [measure]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        let ro: ResizeObserver | null = null;
        if (typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(() => measure());
            ro.observe(track);
        }

        const handleResize = () => measure();
        window.addEventListener('resize', handleResize);

        if (typeof document !== 'undefined' && document.fonts?.ready) {
            void document.fonts.ready.then(() => measure());
        }

        return () => {
            ro?.disconnect();
            window.removeEventListener('resize', handleResize);
        };
    }, [measure]);

    return (
        <div
            className="home-roast-filters"
            role="group"
            aria-label={ariaLabel}
        >
            <div ref={trackRef} className="home-roast-filters-track">
                {items.map((tab) => {
                    const active = activeKey === tab.key;
                    return (
                        <button
                            key={tab.key}
                            ref={(el) => {
                                if (el) {
                                    buttonRefs.current.set(tab.key, el);
                                } else {
                                    buttonRefs.current.delete(tab.key);
                                }
                            }}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onChange(tab.key)}
                            className={`home-filter-pill${active ? ' is-active' : ''}`}
                        >
                            {tab.label}
                        </button>
                    );
                })}

                <div
                    className={`home-roast-filters-overlay${ready ? ' is-ready' : ''}`}
                    style={{ clipPath: clipInset }}
                    aria-hidden="true"
                >
                    {items.map((tab) => (
                        <span
                            key={tab.key}
                            className="home-filter-pill home-filter-pill-overlay"
                        >
                            {tab.label}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
