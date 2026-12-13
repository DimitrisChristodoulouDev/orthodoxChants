import * as DocumentPicker from 'expo-document-picker';
import React, { useEffect, useRef, useState } from 'react';
import { Platform, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { colors, Control, modes, occasions } from './Administration';
import type { Api } from './Administration';

type Album = { id: number; title: string; occasion: string; recorded?: string | null };
type Recording = { id: number; title: string };
type Upload = <T>(path: string, form: FormData) => Promise<T>;
type Props = { api: Api; upload: Upload; onDone: () => void };
type Kind = 'Track' | 'Album' | 'Scores';
type Asset = DocumentPicker.DocumentPickerAsset;

function addFile(form: FormData, key: string, asset: Asset) {
  if (Platform.OS === 'web' && asset.file) form.append(key, asset.file, asset.name);
  else form.append(key, { uri: asset.uri, name: asset.name, type: asset.mimeType || 'application/octet-stream' } as unknown as Blob);
}

function token() {
  return Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
}

function titleFromFile(asset: Asset) {
  return asset.name.replace(/\.[^.]+$/, '').slice(0, 255);
}

function appendList(form: FormData, key: string, values: string[]) {
  values.forEach(value => form.append(key + '[]', value));
}

export default function Contributions({ api, upload, onDone }: Props) {
  const [kind, setKind] = useState<Kind>('Track');
  const [files, setFiles] = useState<Asset[]>([]);
  const [attachment, setAttachment] = useState<Asset | null>(null);
  const [title, setTitle] = useState('');
  const [chanter, setChanter] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [recorded, setRecorded] = useState('');
  const [selectedModes, setModes] = useState<string[]>(['A']);
  const [selectedOccasions, setOccasions] = useState<string[]>(['liturgy']);
  const [publicPlayback, setPublicPlayback] = useState(true);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [album, setAlbum] = useState<Album | null>(null);
  const [linkedTrack, setLinkedTrack] = useState<Recording | null>(null);
  const [trackQuery, setTrackQuery] = useState('');
  const [matches, setMatches] = useState<Recording[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const attempt = useRef<{ batch: string; tokens: string[]; done: Set<number>; albumId: number | null }>({
    batch: token(), tokens: [], done: new Set(), albumId: null,
  });
  const running = useRef(false);

  useEffect(() => {
    let current = true;
    void api<{ albums: Album[] }>('/my/albums').then(payload => {
      if (current) setAlbums(payload.albums);
    }).catch(() => undefined);
    return () => { current = false; };
  }, []);

  function resetFiles() {
    setFiles([]);
    setProgress(0);
    attempt.current = { batch: token(), tokens: [], done: new Set(), albumId: null };
  }

  async function pick(score: boolean, single: boolean, attach = false) {
    try {
      setError('');
      const result = await DocumentPicker.getDocumentAsync({
        type: score ? ['application/pdf', 'image/*'] : 'audio/*', multiple: !single, copyToCacheDirectory: true,
      });
      if (result.canceled) return;
      if (attach) setAttachment(result.assets[0]);
      else {
        const assets = result.assets;
        setFiles(assets);
        setProgress(0);
        attempt.current = { batch: token(), tokens: assets.map(token), done: new Set(), albumId: null };
        if (single) setTitle(titleFromFile(assets[0]));
      }
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    }
  }

  async function searchTracks() {
    try {
      setError('');
      const result = await api<Recording[]>('/documents/tracks?query=' + encodeURIComponent(trackQuery.trim()));
      setMatches(result);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    }
  }

  async function suggest() {
    if (!files[0] || running.current) return;
    try {
      setError('');
      const response = await api<{ suggestions: Record<string, string | undefined> }>('/chants/autocomplete', {
        filename: files[0].name, ...(title && { title }), ...(author && { author }), ...(chanter && { chanter }),
      });
      const value = response.suggestions;
      if (!title && value.title) setTitle(value.title);
      if (!author && value.author) setAuthor(value.author);
      if (!chanter && value.chanter) setChanter(value.chanter);
      if (!recorded && value.recorded) setRecorded(value.recorded);
      if (!description && value.description) setDescription(value.description);
      if (value.mode && modes.includes(value.mode)) setModes([value.mode]);
      if (value.occasion && occasions.includes(value.occasion)) setOccasions([value.occasion]);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    }
  }

  async function submit() {
    if (running.current) return;
    const scores = kind === 'Scores';
    const albumBatch = kind === 'Album';
    if (!files.length || (!scores && (!chanter.trim() || !selectedModes.length || (!album && !selectedOccasions.length))) ||
      (albumBatch && !album && !title.trim())) {
      setError('Choose files and fill in the required fields.');
      return;
    }
    running.current = true;
    setBusy(true);
    setError('');
    const batch = attempt.current;
    try {
      for (const [index, asset] of files.entries()) {
        if (batch.done.has(index)) continue;
        const form = new FormData();
        if (scores) {
          addFile(form, 'document', asset);
          form.append('document_title', (files.length === 1 && title.trim()) || titleFromFile(asset));
          if (author.trim()) form.append('document_author', author.trim());
          if (chanter.trim()) form.append('document_chanted_by', chanter.trim());
          if (description.trim()) form.append('document_text', description.trim());
          if (recorded.trim()) form.append('document_year', recorded.trim());
          if (linkedTrack) form.append('chant_id', String(linkedTrack.id));
          appendList(form, 'document_modes', selectedModes);
          appendList(form, 'document_occasions', selectedOccasions);
          await upload('/documents', form);
        } else {
          addFile(form, 'audio', asset);
          form.append('title', albumBatch ? titleFromFile(asset) : title.trim() || titleFromFile(asset));
          form.append('chanter', chanter.trim());
          if (author.trim()) form.append('author', author.trim());
          if (description.trim()) form.append('description', description.trim());
          form.append('mode', selectedModes[0]);
          appendList(form, 'additional_modes', selectedModes.slice(1));
          form.append('occasion', album?.occasion ?? selectedOccasions[0]);
          appendList(form, 'additional_occasions', selectedOccasions.slice(1));
          const date = album ? album.recorded : recorded.trim();
          if (date) form.append('recorded', date);
          form.append('public', publicPlayback ? '1' : '0');
          if (albumBatch) {
            form.append('album_upload_batch', batch.batch);
            form.append('upload_token', batch.tokens[index]);
            const id = album?.id ?? batch.albumId;
            if (id) form.append('album_id', String(id));
            else form.append('album_title', title.trim());
          }
          if (attachment && !albumBatch) addFile(form, 'document', attachment);
          const result = await upload<{ album_id: number | null }>('/chants', form);
          batch.albumId = result.album_id;
        }
        batch.done.add(index);
        setProgress(batch.done.size);
      }
      if (albumBatch && batch.albumId) {
        await api('/albums/' + batch.albumId + '/upload-complete', { batch: batch.batch, expected: files.length });
      }
      onDone();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : String(reason));
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  const field = (label: string, value: string, change: (value: string) => void, multiline = false) => (
    <View style={s.field}><Text style={s.label}>{label}</Text>
      <TextInput accessibilityLabel={label} editable={!busy} value={value} onChangeText={change} multiline={multiline} style={[s.input, multiline && s.multiline]} />
    </View>
  );
  const choices = (label: string, values: string[], selected: string[], set: (value: string[]) => void) => (
    <View style={s.field}><Text style={s.label}>{label}</Text><View style={s.row}>
      {values.map(value => <Control key={value} label={value} disabled={busy} selected={selected.includes(value)}
        onPress={() => set(selected.includes(value) ? selected.filter(item => item !== value) : [...selected, value])} />)}
    </View></View>
  );

  return (
    <ScrollView contentContainerStyle={s.container} keyboardShouldPersistTaps="handled">
      <Text accessibilityRole="header" style={s.heading}>Contribute</Text>
      <View style={s.row}>{(['Track', 'Album', 'Scores'] as Kind[]).map(item =>
        <Control key={item} label={item} selected={item === kind} disabled={busy || progress > 0} onPress={() => {
          if (item === kind) return;
          setKind(item); resetFiles(); setTitle(''); setAttachment(null); setAlbum(null); setLinkedTrack(null); setError('');
          setRecorded(''); setDescription(''); setModes(item === 'Scores' ? [] : ['A']); setOccasions(item === 'Scores' ? [] : ['liturgy']);
        }} />)}
      </View>
      <Control label={files.length ? files.length + (files.length === 1 ? ' file selected' : ' files selected') : 'Choose files'}
        disabled={busy || progress > 0} onPress={() => void pick(kind === 'Scores', kind === 'Track')} />
      {files.length === 1 && <Text style={s.hint}>{files[0].name}</Text>}
      {kind === 'Album' && albums.length > 0 && <View style={s.field}>
        <Text style={s.label}>Album destination</Text><View style={s.row}>
          <Control label="New album" selected={!album} disabled={busy || progress > 0} onPress={() => setAlbum(null)} />
          {albums.map(item => <Control key={item.id} label={item.title} selected={album?.id === item.id}
            disabled={busy || progress > 0} onPress={() => setAlbum(item)} />)}
        </View>
      </View>}
      {!(kind === 'Album' && album) && field(kind === 'Album' ? 'Album title' : 'Title', title, setTitle)}
      {field(kind === 'Scores' ? 'Chanted by' : 'Chanter', chanter, setChanter)}
      {field('Composer', author, setAuthor)}
      {field(kind === 'Scores' ? 'Score text' : 'Description', description, setDescription, true)}
      {!album && field(kind === 'Scores' ? 'Writing year' : 'Recording date (YYYY or YYYY-MM-DD)', recorded, setRecorded)}
      {choices(kind === 'Scores' ? 'Modes' : 'Mode and additional modes', modes, selectedModes, setModes)}
      {!album && choices('Occasions', occasions, selectedOccasions, setOccasions)}
      {kind !== 'Scores' && <View style={s.row}><Text style={s.label}>Public playback</Text>
        <Switch accessibilityLabel="Public playback" value={publicPlayback} disabled={busy} onValueChange={setPublicPlayback} /></View>}
      {kind === 'Track' && <View style={s.row}>
        <Control label={attachment?.name || 'Attach a score'} disabled={busy} onPress={() => void pick(true, true, true)} />
        {!!attachment && <Control label="Remove score" disabled={busy} onPress={() => setAttachment(null)} />}
        {!!files.length && <Control label="Suggest metadata" disabled={busy} onPress={() => void suggest()} />}
      </View>}
      {kind === 'Scores' && <View style={s.field}>
        {field('Find a recording to link', trackQuery, setTrackQuery)}
        <Control label="Find track" disabled={busy || !trackQuery.trim()} onPress={() => void searchTracks()} />
        {!!linkedTrack && <Control label={'Unlink ' + linkedTrack.title} disabled={busy} onPress={() => setLinkedTrack(null)} />}
        {matches.map(item => <Control key={item.id} label={item.title} selected={linkedTrack?.id === item.id} disabled={busy} onPress={() => setLinkedTrack(item)} />)}
      </View>}
      {!!files.length && (busy || progress > 0) && <Text accessibilityLiveRegion="polite" style={s.hint}>{progress} / {files.length} uploaded</Text>}
      {!!error && <Text accessibilityLiveRegion="polite" style={s.error}>{error}</Text>}
      <Control label={busy ? 'Uploading…' : progress ? 'Continue upload' : 'Submit contribution'}
        primary disabled={busy} onPress={() => void submit()} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { padding: 18, gap: 16, paddingBottom: 36 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  field: { gap: 6 },
  heading: { color: colors.ink, fontSize: 26, fontWeight: '700' },
  label: { color: colors.ink, fontWeight: '600' },
  hint: { color: colors.muted },
  error: { color: colors.accent },
  input: { padding: 12, minHeight: 44, backgroundColor: colors.paper, color: colors.ink, borderRadius: 10, borderWidth: 1, borderColor: colors.line },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
});
