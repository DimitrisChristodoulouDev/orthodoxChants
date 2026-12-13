import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

export type Api = <T>(path: string, body?: object, signal?: AbortSignal) => Promise<T>;
export type Track = {
  id: number;
  title: string;
  user_id?: number;
  album_id?: number | null;
  chanter?: string | null;
  author?: string | null;
  description?: string | null;
  mode?: string | null;
  occasion?: string | null;
  additional_modes?: string[] | string | null;
  additional_occasions?: string[] | string | null;
  recorded?: string | null;
  public?: boolean | number;
  published_at?: string | null;
  revision?: string | null;
};
export type Score = {
  id: number;
  title: string;
  author?: string | null;
  modes?: string[];
  occasions?: string[];
  text?: string | null;
  writing_year?: string | number | null;
  chanted_by?: string | null;
  published_at?: string | null;
};
type Account = { id: number; name: string; surname?: string | null; email: string; upload_blocked: boolean | number };
type RecordingName = {
  kind: 'chanter' | 'author'; name: string; recordings: number;
  image_url?: string | null; bio_url?: string | null; bio_en?: string | null; bio_el?: string | null;
};
type Dashboard = { chants: Track[]; users: Account[]; recording_names: RecordingName[] };
type ScorePage = { data: Score[]; current_page: number; last_page: number };
type Section = 'Tracks' | 'Scores' | 'Users' | 'Names';
type FormField = { key: string; label: string; type?: 'multiline' | 'toggle'; options?: readonly string[]; multiple?: boolean };
export type Editor = { title: string; path: string; fields: FormField[]; values: Record<string, string>; body: (values: Record<string, string>) => object };

const sections: Section[] = ['Tracks', 'Scores', 'Users', 'Names'];
export const modes = ['A', 'B', 'C', 'D', 'plA', 'plB', 'Varys', 'plD', 'octoechos'];
export const occasions = ['vespers', 'liturgy', 'orthros', 'agrypnia', 'concert', 'other'];
export const colors = { page: '#F8F5EE', paper: '#FFFDF8', ink: '#292621', muted: '#70665A', line: '#E7DECE', accent: '#742D36', gold: '#D2A960' };

function listValues(value: string[] | string | null | undefined): string[] {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function optional(value: string) {
  return value.trim() || null;
}

export function trackEditor(track: Track, admin = false): Editor {
  const fields: FormField[] = [
    { key: 'title', label: 'Title' }, { key: 'chanter', label: 'Chanter' }, { key: 'author', label: 'Composer' },
    { key: 'description', label: 'Description', type: 'multiline' },
    { key: 'mode', label: 'Mode', options: modes }, { key: 'additional_modes', label: 'Additional modes', options: modes, multiple: true },
    ...(!track.album_id ? [
      { key: 'occasion', label: 'Occasion', options: occasions },
      { key: 'additional_occasions', label: 'Additional occasions', options: occasions, multiple: true },
      { key: 'recorded', label: 'Recording date (YYYY or YYYY-MM-DD)' },
    ] : []),
    { key: 'public', label: 'Public playback', type: 'toggle' },
  ];
  return {
    title: 'Edit track', path: admin ? '/admin/chants/' + track.id : '/chants/' + track.id + '/edit',
    fields,
    values: {
      title: track.title, chanter: track.chanter ?? '', author: track.author ?? '', description: track.description ?? '',
      mode: track.mode ?? '', additional_modes: listValues(track.additional_modes).join(','), occasion: track.occasion ?? '',
      additional_occasions: listValues(track.additional_occasions).join(','), recorded: track.recorded ?? '',
      public: track.public ? 'true' : 'false',
    },
    body: values => ({
      ...(admin ? { action: 'revise', ...(track.album_id ? { occasion: track.occasion, recorded: track.recorded, additional_occasions: listValues(track.additional_occasions) } : {}) } : {}),
      title: values.title.trim(), chanter: values.chanter.trim(), author: optional(values.author),
      description: optional(values.description), mode: values.mode, additional_modes: values.additional_modes.split(',').filter(Boolean),
      ...(!track.album_id ? {
        occasion: values.occasion, additional_occasions: values.additional_occasions.split(',').filter(Boolean),
        recorded: optional(values.recorded),
      } : {}),
      public: values.public === 'true',
    }),
  };
}

export function scoreEditor(score: Score): Editor {
  return {
    title: 'Edit score', path: '/documents/' + score.id + '/edit',
    fields: [
      { key: 'title', label: 'Title' }, { key: 'author', label: 'Composer' }, { key: 'year', label: 'Writing year' },
      { key: 'chanter', label: 'Chanted by' }, { key: 'text', label: 'Score text', type: 'multiline' },
      { key: 'modes', label: 'Modes', options: modes, multiple: true },
      { key: 'occasions', label: 'Occasions', options: occasions, multiple: true },
    ],
    values: {
      title: score.title, author: score.author ?? '', year: String(score.writing_year ?? ''), chanter: score.chanted_by ?? '',
      text: score.text ?? '', modes: (score.modes ?? []).join(','), occasions: (score.occasions ?? []).join(','),
    },
    body: values => ({
      document_title: values.title.trim(), document_author: optional(values.author), document_year: optional(values.year),
      document_chanted_by: optional(values.chanter), document_text: optional(values.text),
      document_modes: values.modes.split(',').filter(Boolean), document_occasions: values.occasions.split(',').filter(Boolean),
    }),
  };
}

export function Control({ label, onPress, selected = false, primary = false, disabled = false }: {
  label: string; onPress: () => void; selected?: boolean; primary?: boolean; disabled?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected, disabled }} disabled={disabled}
      onPress={onPress} style={({ pressed }) => [s.control, (primary || selected) && s.primary, (pressed || disabled) && s.faded]}>
      <Text style={[s.controlText, (primary || selected) && s.primaryText]}>{label}</Text>
    </Pressable>
  );
}

export function EditForm({ editor, submit, close, busy, error }: {
  editor: Editor; submit: (values: Record<string, string>) => void; close: () => void; busy: boolean; error?: string;
}) {
  const [values, setValues] = useState(editor.values);
  const set = (key: string, value: string) => setValues(old => ({ ...old, [key]: value }));
  return (
    <View style={s.form}>
      <Text accessibilityRole="header" style={s.heading}>{editor.title}</Text>
      {editor.fields.map(field => (
        <View key={field.key} style={s.field}>
          <Text style={s.label}>{field.label}</Text>
          {field.type === 'toggle' ? (
            <Switch value={values[field.key] === 'true'} accessibilityLabel={field.label}
              onValueChange={value => set(field.key, String(value))} />
          ) : field.options ? (
            <View style={s.actions}>
              {field.options.map(option => {
                const current = (values[field.key] ?? '').split(',').filter(Boolean);
                const selected = current.includes(option);
                return <Control key={option} label={option} selected={selected} onPress={() => set(field.key,
                  field.multiple ? (selected ? current.filter(item => item !== option) : [...current, option]).join(',') : option)} />;
              })}
            </View>
          ) : (
            <TextInput accessibilityLabel={field.label} value={values[field.key] ?? ''} style={[s.input, field.type === 'multiline' && s.multiline]}
              multiline={field.type === 'multiline'} onChangeText={value => set(field.key, value)} />
          )}
        </View>
      ))}
      {!!error && <Text accessibilityLiveRegion="polite" style={s.error}>{error}</Text>}
      <View style={s.actions}>
        <Control label="Cancel" onPress={close} disabled={busy} />
        <Control label={busy ? 'Saving…' : 'Save changes'} onPress={() => submit(values)} primary disabled={busy} />
      </View>
    </View>
  );
}

type Job = { title: string; detail: string; path: string; body: object };
type Row = Track | Score | Account | RecordingName;
type Props = { api: Api; openScore: (score: Score) => void; openTrack: (track: Track) => void; focusTrack?: number | null };

export default function Administration({ api, openScore, openTrack, focusTrack }: Props) {
  const [section, setSection] = useState<Section>('Tracks');
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [scores, setScores] = useState<Score[]>([]);
  const [scorePage, setScorePage] = useState({ current_page: 0, last_page: 1 });
  const [query, setQuery] = useState(focusTrack ? String(focusTrack) : '');
  const [pendingOnly, setPendingOnly] = useState(!focusTrack);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [job, setJob] = useState<Job | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const working = useRef(false);

  async function loadScores(page: number) {
    const data = await api<ScorePage>('/documents?page=' + page);
    setScores(current => page === 1 ? data.data : [...current, ...data.data.filter(score => !current.some(item => item.id === score.id))]);
    setScorePage(data);
  }

  async function perform(work: () => Promise<void>) {
    if (working.current) return;
    working.current = true;
    setBusy(true);
    setError('');
    try {
      await work();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      working.current = false;
      setBusy(false);
    }
  }

  useEffect(() => {
    void perform(async () => setDashboard(await api<Dashboard>('/admin')));
  }, []);

  function changeSection(next: Section) {
    setSection(next);
    setQuery('');
    setError('');
    setStatus('');
    setJob(null);
    setEditor(null);
    if (next === 'Scores' && !scorePage.current_page) void perform(() => loadScores(1));
  }

  async function mutate(path: string, body: object, message: string) {
    await api(path, body);
    setEditor(null);
    setJob(null);
    setStatus(message);
    if (section === 'Scores') {
      const match = /\/documents\/(\d+)\//.exec(path);
      if (match) {
        const id = Number(match[1]);
        const page = await api<ScorePage>('/documents?document_id=' + id);
        setScores(items => items.flatMap(item => item.id === id ? page.data : [item]));
      }
    } else {
      setDashboard(await api<Dashboard>('/admin'));
    }
  }

  function editTrack(track: Track) {
    setEditor(trackEditor(track, true));
  }
  function editName(entry: RecordingName, links: boolean) {
    const values = {
      name: entry.name, replacement: entry.name, image_url: entry.image_url ?? '', bio_url: entry.bio_url ?? '',
      bio_en: entry.bio_en ?? '', bio_el: entry.bio_el ?? '',
    };
    setEditor({
      title: links ? 'Edit biography and links' : 'Rename ' + entry.kind,
      path: '/admin/recording-names/' + entry.kind + (links ? '/links' : ''),
      fields: links ? [
        { key: 'image_url', label: 'Image URL' }, { key: 'bio_url', label: 'Biography URL' },
        { key: 'bio_en', label: 'English biography', type: 'multiline' }, { key: 'bio_el', label: 'Greek biography', type: 'multiline' },
      ] : [{ key: 'replacement', label: 'Replacement name' }],
      values,
      body: next => links ? {
        name: entry.name, image_url: optional(next.image_url), bio_url: optional(next.bio_url),
        bio_en: optional(next.bio_en), bio_el: optional(next.bio_el),
      } : { name: entry.name, replacement: next.replacement.trim() },
    });
  }

  function editAccount(account: Account, rename: boolean) {
    setEditor({
      title: rename ? 'Edit user name' : account.upload_blocked ? 'Restore upload access' : 'Suspend upload access',
      path: '/admin/users/' + account.id + (rename ? '/name' : ''),
      fields: rename ? [{ key: 'name', label: 'First name' }, { key: 'surname', label: 'Surname' }]
        : [{ key: 'reason', label: 'Reason', type: 'multiline' }],
      values: { name: account.name, surname: account.surname ?? '', reason: '' },
      body: values => rename ? { name: values.name.trim(), surname: optional(values.surname) }
        : { blocked: !account.upload_blocked, reason: values.reason.trim() },
    });
  }

  function renderRow(row: Row) {
    if (section === 'Tracks') {
      const track = row as Track;
      return <View style={s.card}>
        <Text style={s.title}>{track.title}</Text>
        <Text style={s.meta}>{[track.chanter, track.mode, track.published_at ? 'Published' : 'Pending approval'].filter(Boolean).join(' · ')}</Text>
        <View style={s.actions}>
          {!track.published_at && !track.revision && <Control primary label="Approve track" onPress={() => setJob({
            title: 'Approve track', detail: track.title, path: '/admin/chants/' + track.id, body: { action: 'publish' },
          })} />}
          {!!track.revision && <Control primary label="Apply proposed changes" onPress={() => setJob({
            title: 'Apply proposed changes', detail: track.title, path: '/admin/chants/' + track.id, body: { action: 'apply-pending' },
          })} />}
          {!!track.album_id && !track.published_at && <Control label="Approve album" onPress={() => setJob({
            title: 'Approve all pending tracks in this album', detail: track.title,
            path: '/admin/albums/' + track.album_id + '/approve', body: {},
          })} />}
          <Control label="Open track" onPress={() => openTrack(track)} />
          <Control label="Edit" onPress={() => editTrack(track)} />
          <Control label="Delete" onPress={() => setJob({
            title: 'Delete track', detail: track.title, path: '/chants/' + track.id + '/delete', body: {},
          })} />
        </View>
      </View>;
    }
    if (section === 'Scores') {
      const score = row as Score;
      return <View style={s.card}>
        <Text style={s.title}>{score.title}</Text>
        <Text style={s.meta}>{[score.author, score.published_at ? 'Published' : 'Pending approval'].filter(Boolean).join(' · ')}</Text>
        <View style={s.actions}>
          {!score.published_at && <Control primary label="Approve document" onPress={() => setJob({
            title: 'Approve document', detail: score.title, path: '/admin/documents/' + score.id + '/approve', body: {},
          })} />}
          <Control label="Open score" onPress={() => openScore(score)} />
          <Control label="Edit" onPress={() => setEditor(scoreEditor(score))} />
          <Control label="Delete" onPress={() => setJob({
            title: 'Delete document', detail: score.title, path: '/documents/' + score.id + '/delete', body: {},
          })} />
        </View>
      </View>;
    }
    if (section === 'Users') {
      const account = row as Account;
      return <View style={s.card}>
        <Text style={s.title}>{[account.name, account.surname].filter(Boolean).join(' ')}</Text>
        <Text style={s.meta}>{account.email}</Text>
        <View style={s.actions}>
          <Control label="Edit name" onPress={() => editAccount(account, true)} />
          <Control label={account.upload_blocked ? 'Restore uploads' : 'Suspend uploads'} onPress={() => editAccount(account, false)} />
        </View>
      </View>;
    }
    const name = row as RecordingName;
    return <View style={s.card}>
      <Text style={s.title}>{name.name}</Text>
      <Text style={s.meta}>{name.kind} · {name.recordings} recordings</Text>
      <View style={s.actions}>
        <Control label="Rename" onPress={() => editName(name, false)} />
        <Control label="Biography and links" onPress={() => editName(name, true)} />
      </View>
    </View>;
  }

  const rows: Row[] = section === 'Tracks' ? dashboard?.chants ?? [] : section === 'Scores' ? scores
    : section === 'Users' ? dashboard?.users ?? [] : dashboard?.recording_names ?? [];
  const search = query.trim().toLocaleLowerCase();
  const visible = rows.filter(row => {
    if (pendingOnly && (section === 'Scores' || section === 'Tracks') &&
      (row as Track).published_at && !(row as Track).revision) return false;
    return !search || ('title' in row ? [String(row.id), row.title, row.author, 'chanter' in row ? row.chanter : '']
      : [row.name, 'email' in row ? row.email : row.kind]).some(value => value?.toLocaleLowerCase().includes(search));
  });

  return (
    <FlatList data={editor || job ? [] : visible} keyExtractor={row => 'id' in row ? section + row.id : row.kind + ':' + row.name}
      contentContainerStyle={s.list} keyboardShouldPersistTaps="handled" renderItem={({ item }) => renderRow(item)}
      ListHeaderComponent={
        editor ? (
          <EditForm key={editor.path + editor.title} editor={editor} busy={busy} error={error} close={() => { setError(''); setEditor(null); }}
            submit={values => void perform(() => mutate(editor.path, editor.body(values), 'Changes saved.'))} />
        ) : job ? (
          <View style={s.card}>
            <Text style={s.heading}>{job.title}</Text><Text style={s.meta}>{job.detail}</Text>
            {!!error && <Text accessibilityLiveRegion="polite" style={s.error}>{error}</Text>}
            <View style={s.actions}>
              <Control label="Cancel" disabled={busy} onPress={() => { setError(''); setJob(null); }} />
              <Control label={busy ? 'Working…' : 'Confirm'} primary disabled={busy}
                onPress={() => void perform(() => mutate(job.path, job.body, 'Action completed.'))} />
            </View>
          </View>
        ) : (
          <View style={s.toolbar}>
            <Text accessibilityRole="header" style={s.heading}>Moderation</Text>
            <View style={s.actions}>{sections.map(item => <Control key={item} label={item} selected={section === item} disabled={busy}
              onPress={() => changeSection(item)} />)}</View>
            <TextInput accessibilityLabel={'Search ' + section.toLowerCase()} placeholder={'Search ' + section.toLowerCase()}
              value={query} onChangeText={setQuery} style={s.input} />
            {(section === 'Tracks' || section === 'Scores') && <View style={s.actions}>
              <Control label="Pending" selected={pendingOnly} onPress={() => setPendingOnly(true)} />
              <Control label="All" selected={!pendingOnly} onPress={() => setPendingOnly(false)} />
              {section === 'Tracks' && pendingOnly && !!dashboard?.chants.some(track => !track.published_at && !track.revision) &&
                <Control label="Approve all pending tracks" disabled={busy} onPress={() => setJob({
                  title: 'Approve all pending tracks', detail: 'Publishes all eligible recordings in the review queue.',
                  path: '/admin/chants/approve-all', body: {},
                })} />}
            </View>}
            {busy && <ActivityIndicator color={colors.accent} />}
            {!!error && <><Text accessibilityLiveRegion="polite" style={s.error}>{error}</Text>
              <Control label="Retry" onPress={() => void perform(async () => {
                if (section === 'Scores') await loadScores(1);
                else setDashboard(await api<Dashboard>('/admin'));
              })} /></>}
            {!!status && <Text accessibilityLiveRegion="polite" style={s.meta}>{status}</Text>}
          </View>
        )
      }
      ListEmptyComponent={!editor && !job && !busy ? <Text style={s.meta}>No matching items.</Text> : null}
      ListFooterComponent={!editor && !job && section === 'Scores' && scorePage.current_page < scorePage.last_page
        ? <Control label="Load more scores" disabled={busy} onPress={() => void perform(() => loadScores(scorePage.current_page + 1))} /> : null}
    />
  );
}

const s = StyleSheet.create({
  list: { padding: 18, gap: 12, paddingBottom: 40 },
  toolbar: { gap: 12, paddingBottom: 4 },
  card: { padding: 16, gap: 9, backgroundColor: colors.paper, borderColor: colors.line, borderWidth: 1, borderRadius: 16 },
  form: { gap: 14, padding: 16, backgroundColor: colors.paper, borderColor: colors.line, borderWidth: 1, borderRadius: 16 },
  field: { gap: 6 },
  heading: { color: colors.ink, fontSize: 26, fontWeight: '700' },
  title: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  label: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  meta: { color: colors.muted, fontSize: 14 },
  error: { color: colors.accent },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  input: { minHeight: 44, padding: 10, borderWidth: 1, borderColor: colors.line, borderRadius: 10, color: colors.ink, backgroundColor: colors.paper },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  control: { minHeight: 42, borderWidth: 1, borderColor: colors.line, borderRadius: 9, paddingHorizontal: 12, paddingVertical: 8, justifyContent: 'center' },
  primary: { backgroundColor: colors.accent, borderColor: colors.accent },
  faded: { opacity: 0.6 },
  controlText: { color: colors.accent, fontWeight: '600' },
  primaryText: { color: '#FFFDF8' },
});
