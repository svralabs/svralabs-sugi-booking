import React from 'react';

export default function TeamMember({ name, role, imageUrl }) {
  return (
    <div className="flex items-center gap-4">
      <img
        alt={name}
        className="h-16 w-16 rounded-full object-cover"
        src={imageUrl}
      />
      <div>
        <p className="text-sm font-medium text-white">{name}</p>
        <p className="text-xs text-white/60">{role}</p>
      </div>
    </div>
  );
}
