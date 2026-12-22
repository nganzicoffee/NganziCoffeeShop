import type { CSSProperties } from 'react';

export type TrimVariant = 'kente' | 'polygonal';
export type TrimSize = 'sm' | 'md';

/**
 * Full-width seamless horizontal African geometric ribbon.
 * Uses CSS repeat-x so it stays crisp and proportional across all viewports.
 */
export function AfricanTrim({
    variant = 'polygonal',
    size = 'md',
    className = '',
}: {
    variant?: TrimVariant;
    size?: TrimSize;
    className?: string;
}) {
    return (
        <div
            className={`african-trim african-trim-${variant} african-trim-${size} ${className}`.trim()}
            aria-hidden="true"
            role="presentation"
        />
    );
}

export type MotifName =
    | 'sun'
    | 'flower'
    | 'target'
    | 'dots-row'
    | 'leaf-vine'
    | 'leaf-sprig'
    | 'bloom'
    | 'rockart-sun'
    | 'rockart-spiral'
    | 'rockart-diamond'
    | 'rockart-zigzag'
    | 'rockart-drummer'
    | 'rockart-vessel';

const MOTIF_SRC: Record<MotifName, string> = {
    sun: '/assets/patterns/african/motif-sun.svg',
    flower: '/assets/patterns/african/motif-flower.svg',
    target: '/assets/patterns/african/motif-target.svg',
    'dots-row': '/assets/patterns/african/motif-dots-row.svg',
    'leaf-vine': '/assets/patterns/african/motif-leaf-vine.svg',
    'leaf-sprig': '/assets/patterns/african/motif-leaf-sprig.svg',
    bloom: '/assets/patterns/african/motif-bloom.svg',
    'rockart-sun': '/assets/patterns/african/motif-rockart-sun.svg',
    'rockart-spiral': '/assets/patterns/african/motif-rockart-spiral.svg',
    'rockart-diamond': '/assets/patterns/african/motif-rockart-diamond.svg',
    'rockart-zigzag': '/assets/patterns/african/motif-rockart-zigzag.svg',
    'rockart-drummer': '/assets/patterns/african/motif-rockart-drummer.svg',
    'rockart-vessel': '/assets/patterns/african/motif-rockart-vessel.svg',
};

/**
 * Responsive decorative African motif SVG stamp.
 */
export function AfricanMotif({
    name,
    className = '',
    style,
    dataReveal,
}: {
    name: MotifName;
    className?: string;
    style?: CSSProperties;
    dataReveal?: string;
}) {
    return (
        <img
            src={MOTIF_SRC[name]}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className={`african-motif african-motif-${name} ${className}`.trim()}
            style={style}
            data-reveal={dataReveal}
        />
    );
}

/**
 * Editorial section divider with warm hairlines flanking a crisp African motif.
 */
export function AfricanDivider({
    variant = 'dots',
    bg = 'paper',
    className = '',
}: {
    variant?:
        | 'dots'
        | 'vine'
        | 'sun'
        | 'flower'
        | 'rockart-sun'
        | 'rockart-spiral';
    bg?: 'paper' | 'cream';
    className?: string;
}) {
    const motifMap: Record<typeof variant, MotifName> = {
        dots: 'dots-row',
        vine: 'leaf-vine',
        sun: 'sun',
        flower: 'flower',
        'rockart-sun': 'rockart-sun',
        'rockart-spiral': 'rockart-spiral',
    };

    return (
        <div
            className={`african-divider african-divider-${bg} ${className}`.trim()}
            aria-hidden="true"
            role="presentation"
        >
            <span className="african-divider-line" />
            <AfricanMotif
                name={motifMap[variant]}
                className={`african-divider-motif african-divider-motif-${variant}`}
            />
            <span className="african-divider-line" />
        </div>
    );
}
