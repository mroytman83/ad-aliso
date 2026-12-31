/** @type {Record<string, {
 *  id: string,
 *  name: string,
 *  type: 'consumable' | 'wearable' | 'junk',
 *  heal?: number,
 *  value?: number,
 *  rarity?: 'common' | 'uncommon' | 'rare'
 * }>} */
export const ITEMS = {
    posca: {
        id: 'posca',
        name: 'Posca',
        type: 'consumable',
        heal: 6,
        value: 3,
        rarity: 'common',
    },
    lard_cubes: {
        id: 'lard_cubes',
        name: 'Lard Cubes',
        type: 'consumable',
        heal: 8,
        value: 4,
        rarity: 'common',
    },
    puls: {
        id: 'puls',
        name: 'Puls',
        type: 'consumable',
        heal: 7,
        value: 4,
        rarity: 'common',
    },
    fresh_caught_fish: {
        id: 'fresh_caught_fish',
        name: 'Fresh-Caught Fish',
        type: 'consumable',
        heal: 10,
        value: 5,
        rarity: 'uncommon',
    },
    smoked_eel: {
        id: 'smoked_eel',
        name: 'Smoked Eel',
        type: 'consumable',
        heal: 12,
        value: 7,
        rarity: 'rare',
    },
    wax_tablet: {
        id: 'wax_tablet',
        name: 'Ruined Wax Tablet',
        type: 'junk',
        value: 1,
        rarity: 'common',
    },
    lorica_segment: {
        id: 'lorica_segment',
        name: 'Stolen Lorica Segment',
        type: 'wearable',
        value: 12,
        rarity: 'uncommon',
    },
    tribal_totem: {
        id: 'tribal_totem',
        name: 'Carved Tribal Totem',
        type: 'junk',
        value: 8,
        rarity: 'rare',
    },
};

/**
 * @param {string} id
 * @returns {{ id: string, name: string, type: 'consumable' | 'wearable' | 'junk', heal?: number, value?: number, rarity?: 'common' | 'uncommon' | 'rare' } | null}
 */
export function getItem(id) {
    return ITEMS[id] ?? null;
}

/**
 * @param {{ id: string, qty?: number }} entry
 * @returns {{ id: string, name: string, type: 'consumable' | 'wearable' | 'junk', heal?: number, value?: number, rarity?: 'common' | 'uncommon' | 'rare', qty: number } | null}
 */
export function resolveItemStack(entry) {
    const def = getItem(entry.id);
    if (!def) return null;
    return {
        id: def.id,
        name: def.name,
        type: def.type,
        heal: def.heal,
        value: def.value,
        rarity: def.rarity,
        qty: entry.qty ?? 1,
    };
}

export const CONSUMABLE_ITEM_IDS = Object.values(ITEMS)
    .filter((item) => item.type === 'consumable')
    .map((item) => item.id);

export const WEARABLE_ITEM_IDS = Object.values(ITEMS)
    .filter((item) => item.type === 'wearable')
    .map((item) => item.id);

export const NON_CONSUMABLE_ITEM_IDS = Object.values(ITEMS)
    .filter((item) => item.type !== 'consumable')
    .map((item) => item.id);
