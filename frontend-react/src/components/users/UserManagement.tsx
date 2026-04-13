import { useState } from 'react';
import { useUser } from '../../hooks/useUser';
import { useActivity } from '../../hooks/useActivity';
import { User } from '../../models/User';
import UserList from './UserList';
import UserForm, { UserFormData } from './UserForm';
import Button from '../Button/Button';
import ActivityList from '../activity/ActivityList';

/**
 * UserManagement component - Main container for users CRUD operations
 * Uses the useUser hook for all business logic
 * Handles state for form visibility and editing
 */
const UserManagement = () => {
  const { users, organizations, loading, error, createUser, updateUser, deleteUser } = useUser();
  const { activities, registerActivity } = useActivity();
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSave = async (data: UserFormData) => {
    const apiPayload = { ...data };
    // If password is empty, remove it from the payload for updates
    if (editingUser && !apiPayload.password) {
      delete (apiPayload as Partial<typeof apiPayload>).password;
    }

    try {
      if (editingUser) {
        // Update existing user
        const updatedUser = { ...editingUser, ...apiPayload } as User;
        await updateUser(updatedUser);
        registerActivity({
          action: 'update',
          target: 'user',
          targetId: editingUser._id,
          label: updatedUser.name
        });
      } else {
        // Create new user
        await createUser(apiPayload as Omit<User, '_id'>);
        registerActivity({
          action: 'create',
          target: 'user',
          targetId: 'new-user',
          label: apiPayload.name
        });
      }
      setShowForm(false);
      setEditingUser(null);
    } catch {
      // Error is already handled by the hook
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = async (user: User) => {
    try {
      await deleteUser(user._id);
      registerActivity({
        action: 'delete',
        target: 'user',
        targetId: user._id,
        label: user.name
      });
    } catch {
      // Error is already handled by the hook
    }
  };

  const handleAddClick = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h2 className="mb-4">Users</h2>
      {error && <p className="text-danger">{error}</p>}
      {loading && (
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center mb-3">
        {!showForm && (
          <Button color="primary" onClick={handleAddClick}>
            Add User
          </Button>
        )}
        <div className="flex-grow-1 ms-3" style={{ maxWidth: '300px' }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {showForm && (
        <UserForm
          onSubmit={handleSave}
          initialData={editingUser || undefined}
          onCancel={handleCancel}
          organizations={organizations}
        />
      )}

      <UserList users={filteredUsers} onEdit={handleEdit} onDelete={handleDelete} />

      <ActivityList activities={activities} />
    </div>
  );
};


export default UserManagement;
