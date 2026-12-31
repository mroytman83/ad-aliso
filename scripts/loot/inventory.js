import { getItem } from './items.js';

/**
 * @param {{ id: string, name: string, qty: number }[]} inventory
 * @param {{ id: string, name: string, type?: string, heal?: number, qty?: number }} item
 */
export function addToInventory(inventory, item) {
    const qty = item.qty ?? 1;
    const existing = inventory.find((s) => s.id === item.id);
    if (existing) {
        existing.qty += qty;
    } else {
        inventory.push({
            id: item.id,
            name: item.name,
            type: item.type,
            heal: item.heal,
            qty,
        });
    }
    return inventory;
}

/**
 * @param {{ id: string, name: string, qty: number }[]} inventory
 * @param {{ id: string, name: string, qty: number }[]} items
 */
export function addAllToInventory(inventory, items) {
    for (const item of items) {
        addToInventory(inventory, item);
    }
    return inventory;
}

/**
 * @param {{ id: string, name: string, qty: number }[]} inventory
 */
export function inventoryCount(inventory) {
    return inventory.reduce((sum, s) => sum + s.qty, 0);
}

/**
 * @param {{ id: string, name: string, qty: number }[]} inventory
 * @param {string} itemId
 */
export function removeOneFromInventory(inventory, itemId) {
    const idx = inventory.findIndex((s) => s.id === itemId);
    if (idx < 0) return false;
    inventory[idx].qty -= 1;
    if (inventory[idx].qty <= 0) {
        inventory.splice(idx, 1);
    }
    return true;
}

/**
 * @param {{ type?: string, heal?: number } | null} itemDef
 */
export function canConsumeItem(itemDef) {
    return itemDef?.type === 'consumable' && (itemDef.heal ?? 0) > 0;
}

/**
 * @param {{ player: { hp: number, maxHp: number }, inventory: { id: string, qty: number }[] } | any} gameState
 * @param {string} itemId
 * @returns {{ ok: boolean, reason?: string, healed?: number, itemName?: string }}
 */
export function consumeItem(gameState, itemId) {
    const item = getItem(itemId);
    if (!canConsumeItem(item)) {
        return { ok: false, reason: 'not_consumable' };
    }
    if ((gameState.player.hp ?? 0) >= (gameState.player.maxHp ?? 0)) {
        return { ok: false, reason: 'hp_full', itemName: item.name };
    }

    const removed = removeOneFromInventory(gameState.player.inventory, itemId);
    if (!removed) {
        return { ok: false, reason: 'not_in_inventory', itemName: item.name };
    }

    const before = gameState.player.hp ?? 0;
    const after = Math.min(gameState.player.maxHp ?? before, before + (item.heal ?? 0));
    gameState.player.hp = after;
    return { ok: true, healed: after - before, itemName: item.name };
}
