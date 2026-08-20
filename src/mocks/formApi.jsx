import React from 'react';

export function submitForm(data) {
  return Promise.resolve({ success: true });
}

export default function formApi(props) {
  return <div className='p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700'>{props.children || 'formApi'}</div>;
}
