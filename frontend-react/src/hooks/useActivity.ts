import { useEffect, useState } from 'react';
import activityService from '../services/activity-service';
import { ActivityEntry, CreateActivityInput } from '../models/Activity';

interface UseActivityReturn {
    activities: ActivityEntry[];
    registerActivity: (input: CreateActivityInput) => void;
    clearActivities: () => void;
    refreshActivities: () => void;
}

export const useActivity = (): UseActivityReturn => {
    const [activities, setActivities] = useState<ActivityEntry[]>([]);

    const refreshActivities = () => {
        setActivities(activityService.getAll());
    };

    useEffect(() => {
        refreshActivities();
    }, []);

    const registerActivity = (input: CreateActivityInput) => {
        const updated = activityService.add(input);
        setActivities(updated);
    };

    const clearActivities = () => {
        activityService.clear();
        setActivities([]);
    };

    return {
        activities,
        registerActivity,
        clearActivities,
        refreshActivities,
    };
};