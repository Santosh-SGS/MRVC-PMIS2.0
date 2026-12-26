import React, { useState } from 'react';
import { USERS } from '../../data/users.js';

export default function AccountModal({ mode, user, onClose, onSaveProfile }) {
  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isProfile = mode === 'profile';

  const submit = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (isProfile) {
      if (!name.trim()) {
        setError('Name is required.');
        return;
      }
      onSaveProfile(name.trim());
      setMessage('Profile updated successfully.');
      return;
    }
    const account = USERS.find((u) => u.username === user?.username || u.aliases?.includes(user?.username));
    if (!account || account.password !== currentPassword) {
      setError('Current password is incorrect.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    account.password = newPassword;
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setMessage('Password changed successfully.');
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] p-4" onMouseDown={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#212121]">{isProfile ? 'Edit Profile' : 'Change Password'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-xl leading-none">&times;</button>
        </div>
        {error && <div className="mb-3 p-2.5 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}
        {message && <div className="mb-3 p-2.5 rounded-lg bg-green-50 text-green-700 text-sm">{message}</div>}
        <form onSubmit={submit} className="space-y-4">
          {isProfile ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input value={user?.username || ''} disabled className="input bg-gray-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <input value={user?.role || ''} disabled className="input bg-gray-100" />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input" />
              </div>
            </>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary">Close</button>
            <button type="submit" className="btn-primary">{isProfile ? 'Save Changes' : 'Change Password'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
