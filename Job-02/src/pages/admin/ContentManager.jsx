import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { adminRequest } from '../../adminApi.js';
import AdminPage from '../../components/AdminPage.jsx';
import AdminPhotoField from '../../components/AdminPhotoField.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import useAdminAuth from '../../hooks/useAdminAuth.js';
import useDocumentTitle from '../../hooks/useDocumentTitle.js';
import { contentDefaults } from '../../siteContent.js';
import './postEditor.css';
import './posts.css';

// One page for services, clients, skills and client feedback. "fields" are the boxes of
// the form.
const ICON = { name: 'icon', label: 'Icon (emoji)', maxLength: 16 };
const NAME = { name: 'name', label: 'Name', maxLength: 80 };
const KINDS = {
  services: {
    title: 'Manage Services',
    one: 'Service',
    hasDrafts: true,
    fields: [
      ICON,
      NAME,
      { name: 'line', label: 'Short line (main page)', maxLength: 200 },
      { name: 'details', label: 'Full description (Service page)', maxLength: 1000, type: 'long' },
      { name: 'features', label: 'Features (Service page)', type: 'lines', note: 'One feature on each line.' },
    ],
  },
  clients: {
    title: 'Manage Clients',
    one: 'Client',
    fields: [ICON, NAME, { name: 'work', label: 'Work done', maxLength: 120 }],
  },
  skills: {
    title: 'Manage Skills',
    one: 'Skill',
    fields: [ICON, NAME, { name: 'level', label: 'Level (%)', type: 'number', note: 'A whole number from 0 to 100.' }],
  },
  testimonials: {
    title: 'Manage Client Feedback',
    one: 'Feedback',
    hasDrafts: true,
    fields: [
      { ...NAME, label: 'Client name' },
      { name: 'from', label: 'Company or title (optional)', maxLength: 120 },
      { name: 'text', label: 'Feedback', maxLength: 600, type: 'long', note: 'Shown as typed, so add quotation marks if you want them.' },
      { name: 'photo', label: 'Photo (optional)', type: 'photo', note: 'Without a photo, the website shows a person icon.' },
    ],
  },
};

// A saved entry as text for the form boxes, and back again.
const toForm = (fields, item) => Object.fromEntries(fields.map(({ name, type }) => {
  if (type === 'photo') return [name, item?.[name] || null];
  const value = item?.[name] ?? '';
  return [name, type === 'lines' && value ? value.join('\n') : String(value)];
}));

const fromForm = (fields, form) => Object.fromEntries(fields.map(({ name, type }) => {
  if (type === 'photo') return [name, form[name]];
  const value = form[name].trim();
  if (type === 'lines') return [name, value.split('\n').map((line) => line.trim()).filter(Boolean)];
  // An empty or wrong number is sent as it is, so that the server explains the problem.
  if (type === 'number') return [name, /^\d+$/.test(value) ? Number(value) : value];
  return [name, value];
}));

export default function ContentManager() {
  const { kind } = useParams();
  if (!Object.prototype.hasOwnProperty.call(KINDS, kind)) {
    return <Navigate replace to="/admin/dashboard" />;
  }
  // The key makes React start fresh when the address changes to another list.
  return <Manager key={kind} kind={kind} />;
}

function Manager({ kind }) {
  const { title, one, fields, hasDrafts = false } = KINDS[kind];
  useDocumentTitle(`${title} — Kabir`);
  const admin = useAdminAuth();
  const [items, setItems] = useState(undefined); // undefined until loaded, null if not in the database
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState(null); // { id, form, published } while the form is open
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  // Photos uploaded in the open form. The ones that are not saved are deleted again.
  const uploaded = useRef(new Set());

  const discardUploads = (keep) => {
    for (const publicId of uploaded.current) {
      if (publicId !== keep) {
        adminRequest('/api/upload/delete-image', { method: 'POST', body: { publicId } }).catch(() => {});
      }
    }
    uploaded.current.clear();
  };

  useEffect(() => {
    if (!admin) return undefined;
    const controller = new AbortController();

    adminRequest(`/api/content?kind=${kind}`, { signal: controller.signal })
      .then(({ ok, data }) => {
        if (!ok || (data.items !== null && !Array.isArray(data.items))) throw new Error('Request failed');
        setItems(data.items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });

    return () => controller.abort();
  }, [admin, kind]);

  // Saves the whole list. The shown list changes only after the server has saved it.
  const save = (next, onSaved) => {
    setError('');
    setSaving(true);
    adminRequest(`/api/content?kind=${kind}`, { method: 'PUT', body: { items: next } })
      .then(({ ok, data }) => {
        if (!ok || !Array.isArray(data.items)) {
          setError(data?.error || 'Could not save. Please try again.');
          return;
        }
        setItems(data.items);
        setEditing(null);
        onSaved?.();
      })
      .catch(() => setError('Network error. Please try again.'))
      .finally(() => setSaving(false));
  };

  const putIntoDatabase = () =>
    save(contentDefaults[kind].map((item) => (hasDrafts ? { ...item, published: true } : item)));

  const openForm = (item) => {
    setError('');
    setEditing({ id: item?.id, form: toForm(fields, item), published: !!item?.published });
  };

  const submit = (event) => {
    event.preventDefault();
    const entry = { ...fromForm(fields, editing.form), id: editing.id };
    if (hasDrafts) entry.published = editing.published;
    save(
      editing.id ? items.map((item) => (item.id === editing.id ? entry : item)) : [...items, entry],
      () => discardUploads(entry.photo?.publicId)
    );
  };

  const setValue = (name, value) =>
    setEditing((current) => current && { ...current, form: { ...current.form, [name]: value } });

  const move = (index, step) => {
    const next = [...items];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    save(next);
  };

  const remove = (id) => {
    if (!window.confirm(`Delete this ${one.toLowerCase()}? This cannot be undone.`)) return;
    save(items.filter((item) => item.id !== id));
  };

  const change = (name) => (event) => setValue(name, event.target.value);

  const message = (text, children) => (
    <div className="service-card loading-state">
      <p style={{ margin: 0 }}>{text}</p>
      {children}
    </div>
  );

  let body;
  if (items === undefined) {
    body = message(failed ? 'Failed to load. Please refresh.' : 'Checking session...');
  } else if (items === null) {
    body = message(
      'The website still shows its built-in text. Put it into the database to start editing.',
      <button type="button" className="btn-gold mt-3" disabled={saving} onClick={putIntoDatabase}>
        {saving ? 'Saving...' : 'Put into database'}
      </button>
    );
  } else if (editing) {
    body = (
      <form className="service-card" style={{ padding: '2.5rem' }} onSubmit={submit} noValidate>
        {fields.map(({ name, label, type, maxLength, note }) => {
          const Box = type === 'long' || type === 'lines' ? 'textarea' : 'input';
          if (type === 'photo') {
            return (
              <div className="form-group" key={name}>
                <label htmlFor={`${name}Input`}>{label}</label>
                <AdminPhotoField
                  id={`${name}Input`}
                  photo={editing.form[name]}
                  disabled={saving || uploading}
                  onBusy={setUploading}
                  onChange={(photo) => {
                    if (photo?.publicId) uploaded.current.add(photo.publicId);
                    setValue(name, photo);
                  }}
                />
                {note && <span className="field-note">{note}</span>}
              </div>
            );
          }
          return (
            <div className="form-group" key={name}>
              <label htmlFor={`${name}Input`}>{label}</label>
              <Box
                id={`${name}Input`}
                type={Box === 'input' ? 'text' : undefined}
                inputMode={type === 'number' ? 'numeric' : undefined}
                maxLength={maxLength}
                value={editing.form[name]}
                onChange={change(name)}
              />
              {note && <span className="field-note">{note}</span>}
            </div>
          );
        })}

        {hasDrafts && (
          <div className="form-group checkbox-row">
            <input
              type="checkbox"
              id="publishedInput"
              checked={editing.published}
              onChange={(event) => {
                const { checked } = event.target;
                setEditing((current) => ({ ...current, published: checked }));
              }}
            />
            <label htmlFor="publishedInput">Published</label>
          </div>
        )}

        <div className="d-flex flex-wrap align-items-center gap-3">
          <button className="btn-gold" type="submit" disabled={saving || uploading}>
            {saving ? 'Saving...' : `Save ${one}`}
          </button>
          <button
            className="btn-outline"
            type="button"
            disabled={saving || uploading}
            onClick={() => {
              discardUploads();
              setError('');
              setEditing(null);
            }}
          >
            Cancel
          </button>
        </div>
        {error && <p className="form-error">{error}</p>}
      </form>
    );
  } else {
    body = (
      <>
        <div className="d-flex justify-content-end mb-3">
          <button type="button" className="btn-outline" disabled={saving} onClick={() => openForm()}>
            + New {one}
          </button>
        </div>
        <div className="service-card" style={{ padding: 0 }}>
          <div>
            {items.map((item, index) => (
              <div className="post-row" key={item.id}>
                {item.photo?.url
                  ? <img className="post-thumb" src={item.photo.url} alt="" />
                  : <div className="post-thumb content-icon" aria-hidden="true">{item.icon || '👤'}</div>}
                <div className="post-info">
                  <h3>{item.name}</h3>
                  <div className="post-meta">
                    {hasDrafts && (
                      <span className={`badge-status ${item.published ? 'published' : 'draft'}`}>
                        {item.published ? 'Published' : 'Draft'}
                      </span>
                    )}
                    <span className="post-date">
                      {kind === 'skills' ? `${item.level}%` : item.line || item.work || item.from}
                    </span>
                  </div>
                </div>
                <div className="post-actions">
                  <button type="button" aria-label={`Move ${item.name} up`} disabled={saving || index === 0} onClick={() => move(index, -1)}>
                    ↑
                  </button>
                  <button type="button" aria-label={`Move ${item.name} down`} disabled={saving || index === items.length - 1} onClick={() => move(index, 1)}>
                    ↓
                  </button>
                  <button type="button" disabled={saving} onClick={() => openForm(item)}>Edit</button>
                  <button type="button" className="delete-btn" disabled={saving} onClick={() => remove(item.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          {items.length === 0 && (
            <div className="empty-state">
              <p style={{ margin: 0 }}>Nothing here yet. Add the first one.</p>
            </div>
          )}
        </div>
        {error && <p className="form-error">{error}</p>}
      </>
    );
  }

  return (
    <>
      <PageTitle
        title={title}
        subtitle="The order here is the order on the website."
        breadcrumb={<><Link to="/admin/dashboard">Admin Dashboard</Link> &nbsp;/&nbsp; {title}</>}
      />

      <AdminPage columnClass="col-lg-9" className="admin-posts post-editor">
        {body}
      </AdminPage>
    </>
  );
}
