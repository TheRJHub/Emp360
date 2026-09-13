import React, { useState } from 'react';
import { X, UserPlus, Image, DollarSign, Briefcase, Mail, Phone, Lock, User } from 'lucide-react';

export default function EmployeeModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    contact: '',
    gender: 'Male',
    age: '',
    designation: '',
    departmant: 'Engineering',
    salary: '',
    avatar: ''
  });

  const [avatarPreview, setAvatarPreview] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' || name === 'salary' ? Number(value) : value
    }));
  };

  const handleAvatarChange = (e) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, avatar: val }));
    if (val) setAvatarPreview(val);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.username || !formData.email) {
      alert('Please fill in required fields (Name, Username, Email)');
      return;
    }
    onSave({
      ...formData,
      avatar: avatarPreview
    });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: '640px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'rgba(99, 102, 241, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-primary)'
            }}>
              <UserPlus size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Add New Employee</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                Register and onboard new workforce personnel into Emp360
              </p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Avatar Preview & URL */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '12px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-sm)' }}>
              <img
                src={avatarPreview}
                alt="Preview"
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--accent-primary)'
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '4px' }}>
                  Avatar Profile Image URL
                </div>
                <input
                  type="text"
                  placeholder="Paste image link or use default"
                  value={formData.avatar}
                  onChange={handleAvatarChange}
                  className="form-input"
                  style={{ fontSize: '0.82rem', padding: '8px 12px' }}
                />
              </div>
            </div>

            {/* Row 1: Full Name & Username */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Rachel Green"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Username *</label>
                <input
                  type="text"
                  name="username"
                  placeholder="e.g. rachel_green"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Row 2: Email & Contact */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Corporate Email *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="rachel@emp360.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Phone Contact *</label>
                <input
                  type="text"
                  name="contact"
                  placeholder="+1-555-0199"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Row 3: Department & Designation */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Department *</label>
                <select
                  name="departmant"
                  value={formData.departmant}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Cloud Infrastructure">Cloud Infrastructure</option>
                  <option value="Product Design">Product Design</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Finance & Ops">Finance & Ops</option>
                </select>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Job Designation *</label>
                <input
                  type="text"
                  name="designation"
                  placeholder="e.g. Senior Frontend Engineer"
                  value={formData.designation}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
            </div>

            {/* Row 4: Salary, Gender, Age */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 0.8fr', gap: '16px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Annual Salary ($) *</label>
                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Initial Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <UserPlus size={16} /> Save & Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
