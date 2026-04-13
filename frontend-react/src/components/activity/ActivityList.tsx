import { ActivityAction, ActivityEntry } from '../../models/Activity';

interface Props {
    activities: ActivityEntry[];
}

const formatAction = (action: ActivityAction) => {
    if (action === 'create') return 'Created';
    if (action === 'update') return 'Updated';
    return 'Deleted';
};

const ActivityList = ({ activities }: Props) => {
    return (
        <div className="mt-4">
            <h4 className="mb-3">Activity</h4>
            {activities.length === 0 ? (
                <p className="text-muted mb-0">No activity yet.</p>
            ) : (
                <ul className="list-group">
                    {activities.map((activity) => (
                        <li key={activity.id} className="list-group-item d-flex justify-content-between">
                            <span>
                                {formatAction(activity.action)} {activity.target} <strong>{activity.label}</strong>
                            </span>
                            <small className="text-muted">{new Date(activity.date).toLocaleString()}</small>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ActivityList;
