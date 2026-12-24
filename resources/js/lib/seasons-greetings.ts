export const GREETING_START_MONTH = 12;
export const GREETING_START_DAY = 24;
export const GREETING_END_MONTH = 1;
export const GREETING_END_DAY = 2;

export function isWithinSeasonsGreetingsWindow(
    date: Date = new Date(),
): boolean {
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return (
        (month === GREETING_START_MONTH && day >= GREETING_START_DAY) ||
        (month === GREETING_END_MONTH && day <= GREETING_END_DAY)
    );
}

export function getSeasonsGreetingsStorageKey(date: Date = new Date()): string {
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const startYear = month === GREETING_START_MONTH ? year : year - 1;

    return `nganzi-seasons-greetings-${startYear}-${startYear + 1}`;
}

export function isGreetingPreview(search: string): boolean {
    try {
        return new URLSearchParams(search).get('preview_greeting') === '1';
    } catch {
        return false;
    }
}

export function shouldShowSeasonsGreetings(
    now: Date = new Date(),
    search = '',
    storage: Pick<Storage, 'getItem'> | null = null,
): boolean {
    if (isGreetingPreview(search)) {
        return true;
    }

    if (!isWithinSeasonsGreetingsWindow(now)) {
        return false;
    }

    const key = getSeasonsGreetingsStorageKey(now);
    try {
        return storage?.getItem(key) !== 'dismissed';
    } catch {
        return true;
    }
}
