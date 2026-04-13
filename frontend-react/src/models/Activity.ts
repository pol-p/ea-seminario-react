export type ActivityAction = 'create' | 'update' | 'delete';
export type ActivityTarget = 'user';

export interface ActivityEntry {
    id: string;
    action: ActivityAction;
    target: ActivityTarget;
    targetId: string;
    label: string;
    date: string;
}

export interface CreateActivityInput {
    action: ActivityAction;
    target: ActivityTarget;
    targetId: string;
    label: string;
}