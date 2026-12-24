import assert from 'node:assert/strict';
import test from 'node:test';
import {
    getSeasonsGreetingsStorageKey,
    isWithinSeasonsGreetingsWindow,
    shouldShowSeasonsGreetings,
} from '../../resources/js/lib/seasons-greetings.ts';

function memoryStorage(initial = {}) {
    const map = new Map(Object.entries(initial));
    return {
        getItem: (key) => map.get(key) ?? null,
    };
}

await test('date window runs from December 24 through January 2 inclusive', () => {
    assert.equal(
        isWithinSeasonsGreetingsWindow(new Date(2026, 11, 23, 23, 59)),
        false,
    );
    assert.equal(
        isWithinSeasonsGreetingsWindow(new Date(2026, 11, 24, 0, 0)),
        true,
    );
    assert.equal(
        isWithinSeasonsGreetingsWindow(new Date(2026, 11, 31, 12, 0)),
        true,
    );
    assert.equal(
        isWithinSeasonsGreetingsWindow(new Date(2027, 0, 1, 0, 0)),
        true,
    );
    assert.equal(
        isWithinSeasonsGreetingsWindow(new Date(2027, 0, 2, 23, 59)),
        true,
    );
    assert.equal(
        isWithinSeasonsGreetingsWindow(new Date(2027, 0, 3, 0, 0)),
        false,
    );
});

await test('Dec 24 and Jan 2 share the same seasonal dismissal key', () => {
    const decKey = getSeasonsGreetingsStorageKey(new Date(2026, 11, 24));
    const janKey = getSeasonsGreetingsStorageKey(new Date(2027, 0, 2));

    assert.equal(decKey, 'nganzi-seasons-greetings-2026-2027');
    assert.equal(janKey, 'nganzi-seasons-greetings-2026-2027');
});

await test('dismissed visitors do not see the modal again unless previewing', () => {
    const dec25 = new Date(2026, 11, 25);
    const mar10 = new Date(2027, 2, 10);
    const key = getSeasonsGreetingsStorageKey(dec25);
    const dismissedStorage = memoryStorage({ [key]: 'dismissed' });
    const freshStorage = memoryStorage();

    assert.equal(shouldShowSeasonsGreetings(dec25, '', freshStorage), true);
    assert.equal(
        shouldShowSeasonsGreetings(dec25, '', dismissedStorage),
        false,
    );
    assert.equal(
        shouldShowSeasonsGreetings(
            dec25,
            '?preview_greeting=1',
            dismissedStorage,
        ),
        true,
    );
    assert.equal(
        shouldShowSeasonsGreetings(mar10, '?preview_greeting=1', freshStorage),
        true,
    );
    assert.equal(shouldShowSeasonsGreetings(mar10, '', freshStorage), false);
});
