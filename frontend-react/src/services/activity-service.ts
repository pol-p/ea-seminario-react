import { ActivityEntry, CreateActivityInput } from '../models/Activity';

const STORAGE_KEY = 'app-activity-history';
const MAX_ITEMS = 50;

const safeParse = (value: string | null): ActivityEntry[] => {
    if (!value) return [];

    try {
        const parsed = JSON.parse(value) as ActivityEntry[];
        if (!Array.isArray(parsed)) return [];
        return parsed;
    } catch {
        return [];
    }
};

const getAll = (): ActivityEntry[] => {
    return safeParse(localStorage.getItem(STORAGE_KEY));
};

const add = (input: CreateActivityInput): ActivityEntry[] => {
    const newEntry: ActivityEntry = {
        id: `act_${Date.now()}_${Math.random().toString(16).slice(2)}`,
        action: input.action,
        target: input.target,
        targetId: input.targetId,
        label: input.label,
        date: new Date().toISOString(),
    };

    const current = getAll();
    const updated = [newEntry, ...current].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    return updated;
};

const clear = () => {
    localStorage.removeItem(STORAGE_KEY);
};

export default {
    getAll,
    add,
    clear,
};
