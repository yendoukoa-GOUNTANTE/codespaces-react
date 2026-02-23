import React, { useState } from 'react';
import './GlobalSecurity.css';

const GlobalSecurity = () => {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Military Assistance',
      description: 'Provides tactical and strategic support for global stability operations.',
      active: true,
    },
    {
      id: 2,
      name: 'Diplomatic Oversight',
      description: 'Facilitates international dialogue and conflict resolution.',
      active: false,
    },
    {
      id: 3,
      name: 'Cyber Defense',
      description: 'Protects critical infrastructure from digital threats.',
      active: false,
    },
  ]);

  const toggleRole = (id) => {
    setRoles(roles.map(role =>
      role.id === id ? { ...role, active: !role.active } : role
    ));
  };

  return (
    <div className="global-security-container">
      <h1>Global Security Management</h1>
      <div className="roles-grid">
        {roles.map(role => (
          <div key={role.id} className={`role-card ${role.active ? 'active' : ''}`}>
            <h2>{role.name}</h2>
            <p>{role.description}</p>
            <button onClick={() => toggleRole(role.id)}>
              {role.active ? 'Deactivate' : 'Activate'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GlobalSecurity;
