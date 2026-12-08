import React, { useState } from 'react';

export default function AuthField({ nodeId, label, type, autoComplete, className = '' }) {
  const [value, setValue] = useState('');
  const id = `auth-${type}`;
  return (
    <div data-fid={nodeId} className={`auth-field ${className}`}>
      <div data-fid={`I${nodeId};68:273`} className="field-surface">
        <input id={id} name={type} type={type} autoComplete={autoComplete} required value={value} onChange={event => setValue(event.target.value)} />
        <label data-fid={`I${nodeId};51:152`} htmlFor={id} className={value ? 'field-label has-value' : 'field-label'}>{label}</label>
      </div>
    </div>
  );
}
