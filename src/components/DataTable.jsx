import { useState } from 'react';
import ActionButton from './ActionButton';

export default function DataTable({ columns, data, actions }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredData = data.filter(item => {
    if (filter !== 'All' && item.role !== filter) return false;
    return Object.values(item).some(val =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="bg-surface-container-lowest rounded-2xl shadow-[0_30px_60px_rgba(85,99,71,0.03)] overflow-hidden">
      <div className="grid grid-cols-12 gap-6 p-6 bg-surface-container-low/40 border-b-0 text-xs font-semibold text-on-surface-variant uppercase tracking-widest font-label">
        {columns.map((col, index) => (
          <div key={index} className={`col-span-${col.span} ${index === 0 ? 'pl-4' : ''}`}>
            {col.header}
          </div>
        ))}
      </div>

      <div className="flex flex-col">
        {filteredData.map((item, index) => (
          <div key={index} className="grid grid-cols-12 gap-6 p-6 items-center hover:bg-surface-container-low/50 transition-colors duration-300 group">
            {columns.map((col, colIndex) => (
              <div key={colIndex} className={`col-span-${col.span} ${colIndex === 0 ? 'pl-4' : ''}`}>
                {col.render ? col.render(item) : item[col.key]}
              </div>
            ))}
            <div className="col-span-2 flex justify-end gap-2 pr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {actions.map((action, actionIndex) => (
                <ActionButton
                  key={actionIndex}
                  icon={action.icon}
                  onClick={() => action.onClick(item)}
                  variant={action.variant}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
