'use client';
import { useState } from 'react';
import { CheckCircleIcon, ExclamationCircleIcon, PaperClipIcon, ArrowRightIcon } from '@heroicons/react/outline';
import { site } from '../lib/site';

const MAX_FILE_MB = 20;

/**
 * Shared lead form.
 * fields: [{ name, label, type?, placeholder?, textarea?, full?, autoComplete? }]
 * multipart: send as FormData (required when allowFile is true)
 */
export default function QuoteForm({ endpoint, fields, allowFile = false, submitLabel = 'Send Request', multipart = false }) {
  const initial = Object.fromEntries(fields.map((f) => [f.name, '']));
  const [values, setValues] = useState(initial);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onFile = (e) => {
    const f = e.target.files?.[0] || null;
    if (f && f.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`That file is larger than ${MAX_FILE_MB} MB. Please choose a smaller one.`);
      e.target.value = '';
      setFile(null);
      return;
    }
    setError('');
    setFile(f);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      let res;
      if (multipart || allowFile) {
        const fd = new FormData();
        Object.entries(values).forEach(([k, v]) => fd.append(k, v));
        if (file) fd.append('file', file, file.name);
        res = await fetch(endpoint, { method: 'POST', body: fd });
      } else {
        res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
      }
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
    } catch {
      setStatus('error');
      setError(`Something went wrong sending your request. Please try again or call us at ${site.phone.display}.`);
    }
  };

  if (status === 'sent') {
    return (
      <div className="card flex flex-col items-center p-10 text-center" role="status">
        <CheckCircleIcon className="h-14 w-14 text-brand-600 dark:text-brand" aria-hidden="true" />
        <h3 className="h-display mt-4 text-3xl">We got your request!</h3>
        <p className="mt-3 max-w-md text-zinc-600 dark:text-zinc-400">
          One of our team members will reach out shortly. Need us sooner? Call{' '}
          <a href={site.phone.href} className="font-semibold text-brand-800 underline decoration-brand decoration-2 underline-offset-4 hover:text-ink dark:text-brand dark:no-underline dark:hover:underline">
            {site.phone.display}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-5 p-6 sm:grid-cols-2 sm:p-8" noValidate={false}>
      {fields.map((f) => (
        <div key={f.name} className={f.textarea || f.full ? 'sm:col-span-2' : ''}>
          <label htmlFor={f.name} className="label">
            {f.label} {f.optional ? <span className="text-zinc-500">(optional)</span> : <span className="text-brand-700 dark:text-brand">*</span>}
          </label>
          {f.textarea ? (
            <textarea
              id={f.name}
              name={f.name}
              rows={5}
              required={!f.optional}
              placeholder={f.placeholder}
              value={values[f.name]}
              onChange={onChange}
              className="field resize-y"
            />
          ) : (
            <input
              id={f.name}
              name={f.name}
              type={f.type || 'text'}
              required={!f.optional}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              value={values[f.name]}
              onChange={onChange}
              className="field"
            />
          )}
        </div>
      ))}

      {allowFile && (
        <div className="sm:col-span-2">
          <span className="label">
            Attach plans, photos or artwork <span className="text-zinc-500">(optional, max {MAX_FILE_MB} MB)</span>
          </span>
          <label
            htmlFor="attachment"
            className="mt-1.5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-zinc-300 dark:border-white/20 bg-paper dark:bg-ink-900 px-4 py-4 text-sm text-zinc-600 dark:text-zinc-400 transition hover:border-brand hover:text-ink dark:hover:text-white"
          >
            <PaperClipIcon className="h-5 w-5 text-brand-700 dark:text-brand" aria-hidden="true" />
            <span className="truncate">{file ? file.name : 'Choose a file…'}</span>
          </label>
          <input id="attachment" name="attachment" type="file" onChange={onFile} className="sr-only" />
        </div>
      )}

      {error && (
        <p className="flex items-start gap-2 text-sm text-red-400 sm:col-span-2" role="alert">
          <ExclamationCircleIcon className="h-5 w-5 flex-none" aria-hidden="true" />
          {error}
        </p>
      )}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
          {status === 'sending' ? 'Sending…' : submitLabel}
          {status !== 'sending' && <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
