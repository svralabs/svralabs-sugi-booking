import React from 'react';

/**
 * Table component with various styles
 * @param {Object} props - Component props
 * @param {Array} props.data - Table data
 * @param {Array} props.columns - Table columns configuration
 * @param {string} [props.variant='default'] - Table variant (default, striped, hover)
 * @returns {JSX.Element} Table component
 */
export default function Table({
  data,
  columns,
  variant = 'default',
}) {
  const baseClasses = 'w-full border-collapse';
  const rowClasses = {
    default: '',
    striped: 'odd:bg-ink-soft even:bg-transparent',
    hover: 'hover:bg-mist/10',
  };

  const getRowClasses = (index) => {
    let classes = 'border-b border-mist/10';
    switch (variant) {
      case 'striped':
        classes += ` ${rowClasses.striped}`;
        break;
      case 'hover':
        classes += ` ${rowClasses.hover}`;
        break;
      default:
        break;
    }
    return classes;
  };

  return (
    <table className={baseClasses}>
      <thead>
        <tr className="bg-ink-soft">
          {columns.map((column, index) => (
            <th
              key={index}
              className="px-6 py-3 text-left text-xs font-medium text-on-background uppercase tracking-wider"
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
            className={getRowClasses(rowIndex)}
          >
            {columns.map((column, colIndex) => (
              <td
                key={colIndex}
                className="px-6 py-4 whitespace-nowrap text-sm text-on-background"
              >
                {row[column.accessor]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
