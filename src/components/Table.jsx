import React from 'react';

const Table = ({
  data = [],
  columns = [],
  className = '',
  ...props
}) => {
  const baseClasses = 'w-full border-collapse';
  const tableClasses = `${baseClasses} ${className}`;

  return (
    <table className={tableClasses} {...props}>
      <thead>
        <tr className="bg-ink-soft">
          {columns.map((column, index) => (
            <th
              key={index}
              className="px-6 py-4 text-left text-sm font-kanit font-bold uppercase tracking-wider text-on-background"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr
            key={rowIndex}
            className={rowIndex % 2 === 0 ? 'bg-background' : 'bg-ink-soft/10'}
          >
            {columns.map((column, colIndex) => (
              <td
                key={colIndex}
                className="px-6 py-4 text-sm text-on-background border-b border-mist/10"
              >
                {row[column.accessor]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
