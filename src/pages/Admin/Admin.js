import React, { useEffect, useState } from 'react';
import './Admin.css';

const types = ['tracks', 'courses', 'services', 'rnd', 'news'];
const labels = { tracks: 'STEAM Tracks', courses: 'STEAM Courses', services: 'Services', rnd: 'R&D Projects', news: 'News' };
const academicLevels = ['Foundation', 'Explorer', 'Advanced', 'Advanced capstone', 'Foundation–Explorer', 'Explorer–Advanced'];
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const makeId = (type, title) => `${type}-${(title || Date.now().toString()).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now().toString().slice(-5)}`;
const lines = value => Array.isArray(value) ? value.join('\n') : '';
const fromLines = value => value.split('\n').map(item => item.trim()).filter(Boolean);
const specsToText = value => Object.entries(value || {}).map(([key, item]) => `${key}: ${item}`).join('\n');
const textToSpecs = value => Object.fromEntries(fromLines(value).map(row => { const split = row.indexOf(':'); return split < 0 ? [row, ''] : [row.slice(0, split).trim(), row.slice(split + 1).trim()]; }));

const empty = type => ({
  id: '', title: '', description: '', image: '', trackId: '', color: '#35d0df', date: '', category: '', tagsText: '',
  shortTitle: '', academicLevel: '', courseNumber: '', targetAge: '', schoolForm: '', prerequisite: '', duration: '', outcome: '', audience: '', topicsText: '', fullDescription: '', featuresText: '', specificationsText: '', applicationsText: '',
  priority: '', status: '', subtitle: '', investmentCase: '', technologiesText: '', milestonesText: '', capitalNeedsText: '', commercialPathsText: '', metricsText: '',
  body: '', alt: '', _type: type
});

const toDraft = (type, item) => {
  const details = item.details || {};
  return {
    ...empty(type), ...item,
    shortTitle: details.shortTitle || '', academicLevel: details.academicLevel || '', courseNumber: details.courseNumber || '', targetAge: details.targetAge || '', schoolForm: details.schoolForm || '', prerequisite: details.prerequisite || '', duration: details.duration || '', outcome: details.outcome || '', audience: details.audience || '', topicsText: lines(details.topics),
    fullDescription: details.fullDescription || '', featuresText: lines(details.features), specificationsText: specsToText(details.specifications), applicationsText: lines(details.applications),
    priority: details.priority || '', status: details.status || '', subtitle: details.subtitle || '', investmentCase: details.investmentCase || '',
    technologiesText: lines(details.technologies), milestonesText: lines(details.milestones), capitalNeedsText: lines(details.capitalNeeds), commercialPathsText: lines(details.commercialPaths), metricsText: lines(details.metrics),
    tagsText: lines(item.tags || details.tags), body: details.body || '', alt: details.alt || '', _type: type
  };
};

const fromDraft = (type, draft) => {
  const base = { id: draft.id || makeId(type, draft.title), title: draft.title.trim(), description: draft.description.trim(), image: draft.image || '' };
  if (type === 'tracks') return { ...base, color: draft.color, details: { shortTitle: draft.shortTitle || draft.title } };
  if (type === 'courses') return { ...base, trackId: draft.trackId, details: { academicLevel: draft.academicLevel, courseNumber: draft.courseNumber, targetAge: draft.targetAge, schoolForm: draft.schoolForm, prerequisite: draft.prerequisite, duration: draft.duration, outcome: draft.outcome, audience: draft.audience, topics: fromLines(draft.topicsText) } };
  if (type === 'services') return { ...base, color: draft.color, details: { fullDescription: draft.fullDescription || draft.description, features: fromLines(draft.featuresText), specifications: textToSpecs(draft.specificationsText), applications: fromLines(draft.applicationsText) } };
  if (type === 'rnd') return { ...base, color: draft.color, details: { priority: draft.priority, status: draft.status, subtitle: draft.subtitle, investmentCase: draft.investmentCase, technologies: fromLines(draft.technologiesText), milestones: fromLines(draft.milestonesText), capitalNeeds: fromLines(draft.capitalNeedsText), commercialPaths: fromLines(draft.commercialPathsText), metrics: fromLines(draft.metricsText) } };
  return { ...base, date: draft.date, category: draft.category || 'Company News', tags: fromLines(draft.tagsText), details: { body: draft.body || draft.description, alt: draft.alt || draft.title } };
};

const TextList = ({ label, value, onChange, hint }) => <label>{label}<textarea rows="4" value={value} onChange={event => onChange(event.target.value)} placeholder={hint || 'One item per line'} /><small>Enter one item per line.</small></label>;

export default function Admin() {
  const local = process.env.REACT_APP_LOCAL_ADMIN === 'true';
  const [content, setContent] = useState(null);
  const [type, setType] = useState('tracks');
  const [draft, setDraft] = useState(empty('tracks'));
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState(() => sessionStorage.getItem('atmatrix-admin-token') || '');

  useEffect(() => {
    if (!local || !token) return;
    fetch('http://127.0.0.1:4174/content', { headers: { Authorization: `Bearer ${token}` } })
      .then(response => { if (!response.ok) throw new Error('Session expired. Please log in again.'); return response.json(); })
      .then(setContent)
      .catch(error => { setToken(''); sessionStorage.removeItem('atmatrix-admin-token'); setMessage(error.message); });
  }, [local, token]);

  const login = async event => {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const response = await fetch('http://127.0.0.1:4174/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not log in.');
      sessionStorage.setItem('atmatrix-admin-token', result.token); setToken(result.token);
    } catch (error) { setMessage(error.message); } finally { setBusy(false); }
  };

  const chooseType = next => { setType(next); setDraft(empty(next)); setMessage(''); };
  const update = (field, value) => setDraft(current => ({ ...current, [field]: value }));
  const edit = item => { setDraft(toDraft(type, item)); setMessage('Editing selected item.'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const persist = async next => {
    const response = await fetch('http://127.0.0.1:4174/content', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(next) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not save changes.');
    setContent(next);
  };
  const save = async event => {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const item = fromDraft(type, draft);
      const current = content[type] || [];
      const updated = current.some(entry => entry.id === item.id) ? current.map(entry => entry.id === item.id ? item : entry) : [...current, item];
      await persist({ ...content, [type]: updated });
      setDraft(empty(type)); setMessage(`${item.title} saved. Run npm run build when you are ready to publish.`);
    } catch (error) { setMessage(error.message); } finally { setBusy(false); }
  };
  const remove = async item => {
    const linkedCourses = type === 'tracks' ? (content.courses || []).filter(course => course.trackId === item.id) : [];
    const warning = linkedCourses.length ? ` This will also delete ${linkedCourses.length} course(s) in this track.` : '';
    if (!window.confirm(`Delete “${item.title}”?${warning}`)) return;
    setBusy(true);
    try {
      const next = { ...content, [type]: content[type].filter(entry => entry.id !== item.id) };
      if (linkedCourses.length) next.courses = content.courses.filter(course => course.trackId !== item.id);
      await persist(next); setDraft(empty(type)); setMessage(`${item.title} deleted.`);
    } catch (error) { setMessage(error.message); } finally { setBusy(false); }
  };
  const move = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= content[type].length) return;
    const updated = [...content[type]]; [updated[index], updated[target]] = [updated[target], updated[index]];
    await persist({ ...content, [type]: updated });
  };
  const upload = async file => {
    if (file.size > MAX_IMAGE_BYTES) {
      setMessage('Image must be 10 MB or smaller.');
      return;
    }
    const reader = new FileReader(); setBusy(true); setMessage('Uploading image…');
    reader.onload = async () => {
      try {
        const response = await fetch('http://127.0.0.1:4174/upload', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ name: file.name, data: reader.result }) });
        const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Upload failed.');
        update('image', result.path); setMessage('Image uploaded. Save the item to keep this change.');
      } catch (error) { setMessage(error.message); } finally { setBusy(false); }
    };
    reader.readAsDataURL(file);
  };

  if (!local) return <main className="admin-page"><div className="admin-panel"><h1>Private local editor</h1><p>Run <code>npm run admin</code>, then open <code>http://localhost:3000/admin</code>.</p></div></main>;
  if (!token) return <main className="admin-page"><form className="admin-panel admin-login" onSubmit={login}><span className="admin-eyebrow">LOCAL CONTENT MANAGER</span><h1>Admin login</h1><p>Enter the local editor password. This page is not included in the published website.</p><label>Password<input type="password" value={password} onChange={event => setPassword(event.target.value)} autoFocus required /></label><button disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>{message && <p className="admin-message error">{message}</p>}</form></main>;
  if (!content) return <main className="admin-page"><div className="admin-panel"><h1>Loading editor…</h1><p>{message}</p></div></main>;

  return <main className="admin-page"><div className="admin-shell">
    <header className="admin-header"><div><span className="admin-eyebrow">LOCAL EDITOR</span><h1>A.T.Matrix Content Manager</h1><p>Edit the website here, then run <code>npm run build</code> when you are ready to publish.</p></div><button type="button" onClick={() => { sessionStorage.removeItem('atmatrix-admin-token'); setToken(''); }}>Log out</button></header>
    <nav className="admin-tabs">{types.map(name => <button type="button" className={type === name ? 'active' : ''} onClick={() => chooseType(name)} key={name}>{labels[name]} <span>{(content[name] || []).length}</span></button>)}</nav>
    <div className="admin-columns">
      <section className="admin-editor"><div className="admin-section-title"><div><span>{draft.id ? 'EDIT ITEM' : 'NEW ITEM'}</span><h2>{draft.id ? draft.title : `Add ${labels[type]}`}</h2></div>{draft.id && <button type="button" onClick={() => setDraft(empty(type))}>Cancel edit</button>}</div>
        <form onSubmit={save}>
          <label>Title<input value={draft.title} onChange={event => update('title', event.target.value)} required /></label>
          <label>Short description<textarea rows="4" value={draft.description} onChange={event => update('description', event.target.value)} required /></label>
          {type === 'tracks' && <><label>Short track name<input value={draft.shortTitle} onChange={event => update('shortTitle', event.target.value)} placeholder="Example: Robotics" /></label><label>Track colour<input type="color" value={draft.color} onChange={event => update('color', event.target.value)} /></label></>}
          {type === 'courses' && <><label>Track<select value={draft.trackId} onChange={event => update('trackId', event.target.value)} required><option value="">Choose a track</option>{content.tracks.map(track => <option value={track.id} key={track.id}>{track.title}</option>)}</select></label><div className="admin-form-grid"><label>Academic level<select value={draft.academicLevel} onChange={event => update('academicLevel', event.target.value)} required><option value="">Choose a level</option>{academicLevels.map(level => <option value={level} key={level}>{level}</option>)}</select></label><label>Course number<input value={draft.courseNumber} onChange={event => update('courseNumber', event.target.value)} placeholder="Example: SCC01" /></label></div><div className="admin-form-grid"><label>Target age<input value={draft.targetAge} onChange={event => update('targetAge', event.target.value)} placeholder="Example: Ages 10–16" /></label><label>School form<input value={draft.schoolForm} onChange={event => update('schoolForm', event.target.value)} placeholder="Example: Primary 5–Secondary 4" /></label></div><div className="admin-form-grid"><label>Prerequisite<input value={draft.prerequisite} onChange={event => update('prerequisite', event.target.value)} placeholder="Example: None" /></label><label>Reference duration<input value={draft.duration} onChange={event => update('duration', event.target.value)} placeholder="Example: ~26 learning hours" /></label></div><label>Learning outcome<textarea rows="3" value={draft.outcome} onChange={event => update('outcome', event.target.value)} /></label><label>Recommended audience<input value={draft.audience} onChange={event => update('audience', event.target.value)} /></label><TextList label="Topics" value={draft.topicsText} onChange={value => update('topicsText', value)} /></>}
          {type === 'services' && <><label>Full service description<textarea rows="5" value={draft.fullDescription} onChange={event => update('fullDescription', event.target.value)} /></label><TextList label="Key features" value={draft.featuresText} onChange={value => update('featuresText', value)} /><label>Technical specifications<textarea rows="5" value={draft.specificationsText} onChange={event => update('specificationsText', event.target.value)} placeholder="Technology: FDM and resin\nMaterials: PLA, PETG, TPU" /><small>Use one “Label: Value” pair per line.</small></label><TextList label="Common applications" value={draft.applicationsText} onChange={value => update('applicationsText', value)} /><label>Accent colour<input type="color" value={draft.color} onChange={event => update('color', event.target.value)} /></label></>}
          {type === 'rnd' && <><div className="admin-form-grid"><label>Priority<input value={draft.priority} onChange={event => update('priority', event.target.value)} placeholder="Priority 01" /></label><label>Status<input value={draft.status} onChange={event => update('status', event.target.value)} placeholder="Prototype phase" /></label></div><label>Subtitle<input value={draft.subtitle} onChange={event => update('subtitle', event.target.value)} /></label><label>Why invest / collaborate?<textarea rows="5" value={draft.investmentCase} onChange={event => update('investmentCase', event.target.value)} /></label><TextList label="Core technologies" value={draft.technologiesText} onChange={value => update('technologiesText', value)} /><TextList label="Next milestones" value={draft.milestonesText} onChange={value => update('milestonesText', value)} /><TextList label="Investment supports" value={draft.capitalNeedsText} onChange={value => update('capitalNeedsText', value)} /><TextList label="Commercial paths" value={draft.commercialPathsText} onChange={value => update('commercialPathsText', value)} /><TextList label="Evidence to measure" value={draft.metricsText} onChange={value => update('metricsText', value)} /><label>Accent colour<input type="color" value={draft.color} onChange={event => update('color', event.target.value)} /></label></>}
          {type === 'news' && <><div className="admin-form-grid"><label>Date<input value={draft.date} onChange={event => update('date', event.target.value)} placeholder="August 2026" required /></label><label>Category<input value={draft.category} onChange={event => update('category', event.target.value)} placeholder="Company News" /></label></div><label>Full article<textarea rows="8" value={draft.body} onChange={event => update('body', event.target.value)} /></label><TextList label="Topic tags" value={draft.tagsText} onChange={value => update('tagsText', value)} /><label>Image description for accessibility<input value={draft.alt} onChange={event => update('alt', event.target.value)} /></label></>}
          {type !== 'tracks' && <><label>Image path<input value={draft.image} onChange={event => update('image', event.target.value)} placeholder="/assets/uploads/example.jpg" /></label><label className="admin-upload">Upload a new image<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={event => event.target.files[0] && upload(event.target.files[0])} /><small>PNG, JPG/JPEG, WebP or GIF; maximum 10 MB.</small></label>{draft.image && <img className="admin-image-preview" src={draft.image} alt="Preview" />}</>}
          <button className="admin-save" disabled={busy}>{busy ? 'Saving…' : draft.id ? 'Save changes' : `Add ${labels[type]}`}</button>
          {message && <p className="admin-message">{message}</p>}
        </form>
      </section>
      <section className="admin-database"><div className="admin-section-title"><div><span>CURRENT DATABASE</span><h2>{labels[type]}</h2></div><strong>{content[type].length} items</strong></div><div className="admin-list">{!content[type].length && <p>No items yet. Use the form to add the first one.</p>}{content[type].map((item, index) => <article key={item.id}><div className="admin-list-number">{String(index + 1).padStart(2, '0')}</div>{item.image && <img src={item.image} alt="" />}<div className="admin-list-copy"><strong>{item.title}</strong><small>{item.description}</small>{type === 'courses' && <em>{content.tracks.find(track => track.id === item.trackId)?.title || 'Track not found'} · {item.details?.academicLevel || 'Level not set'}{item.details?.courseNumber ? ` · ${item.details.courseNumber}` : ''}</em>}</div><div className="admin-list-actions"><button type="button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Move up">↑</button><button type="button" onClick={() => move(index, 1)} disabled={index === content[type].length - 1} aria-label="Move down">↓</button><button type="button" onClick={() => edit(item)}>Edit</button><button type="button" className="danger" onClick={() => remove(item)}>Delete</button></div></article>)}</div></section>
    </div>
  </div></main>;
}
