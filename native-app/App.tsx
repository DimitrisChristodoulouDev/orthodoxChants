import * as DocumentPicker from 'expo-document-picker';
import {Directory,File,Paths} from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import React,{useEffect,useRef,useState} from 'react';
import {ActivityIndicator,Alert,Animated,AppState,Easing,FlatList,Image,Linking,Pressable,StyleSheet,Text,TextInput,View,ScrollView,AccessibilityInfo,BackHandler,Modal,Platform,Share,Switch} from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import {useAudioPlayer,useAudioPlayerStatus,setAudioModeAsync} from 'expo-audio';
import Onboarding from './Onboarding';
import Contributions from './Contributions';
import Administration, { Control, EditForm, colors, scoreEditor, trackEditor } from './Administration';
import type { Editor, Score, Track } from './Administration';
type Item={id:number;title:string;chanter?:string;author?:string;mode?:string;occasion?:string;recorded?:string;description?:string;album_id?:number;user_id?:number;downloads?:number;likes?:number;tracks?:Item[];published_at?:string|null;uploader?:string;uploader_surname?:string;public?:boolean|number;modes?:string[];occasions?:string[];text?:string;writing_year?:string|number;chanted_by?:string};
type Session={csrf:string;user?:{id:number;name:string;email:string}|null;admin:boolean;notifications?:{id:string;read_at?:string|null;data?:{title?:string;subject?:string;message?:string;link?:string};title?:string;message?:string}[];followed_chanters?:string[]};
type Page={data:Item[];current_page:number;last_page:number};
type Detail={chant:Item;playable:boolean;downloadable:boolean;my_rating?:{liked:boolean|number|string}|null;grant?:string;people?:{name:string;bio_en?:string;bio_el?:string;image_url?:string}[]};
type Profile={profile:{id:number;name:string;surname?:string;experience?:string};avatar:boolean;uploads:number;likes:number;following:boolean;my_rating?:{liked:boolean|number|string}|null};
type ShareTarget={kind:'track'|'document';item:Item};
function ownsItem(item:Item,userId:number|undefined){
 return userId!=null&&item.user_id!=null&&String(item.user_id)===String(userId);
}
function attachmentName(disposition:string){
 const encoded=/filename\*=UTF-8''([^;]+)/i.exec(disposition)?.[1];
 const filename=/filename="([^"]+)"|filename=([^;]+)/i.exec(disposition);
 let name=filename?.[1]||filename?.[2]||'';
 if(encoded){try{name=decodeURIComponent(encoded);}catch{}}
 return name.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').replace(/^\.+/,'').slice(-180)||'attachment';
}
type Tab='Home'|'Library'|'Scores'|'Account';
const configured=process.env.EXPO_PUBLIC_SITE_URL||'';
function valid(value:string){
 try{
  const server=new URL(value);
  const localPreview=Platform.OS==='web'&&server.protocol==='http:'&&
   ['localhost','127.0.0.1','[::1]'].includes(server.hostname);
  return (server.protocol==='https:'||localPreview)&&!server.username&&!server.password;
 }catch{return false;}
}
function MotionPress({children,style,onPress,...rest}:React.ComponentProps<typeof Pressable>){const scale=useRef(new Animated.Value(1)).current;const reduced=useRef(false);useEffect(()=>{AccessibilityInfo.isReduceMotionEnabled().then(v=>reduced.current=v);const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',v=>reduced.current=v);return()=>sub.remove();},[]);function move(v:number){if(reduced.current)return;Animated.spring(scale,{toValue:v,useNativeDriver:true,speed:30,bounciness:5}).start();}return <Animated.View style={[typeof style==='function'?undefined:style,{transform:[{scale}]}]}><Pressable {...rest} accessibilityRole="button" onPress={onPress} onPressIn={()=>move(.96)} onPressOut={()=>move(1)}>{children}</Pressable></Animated.View>;}
function Reveal({children,identity}:{children:React.ReactNode;identity:string}){const a=useRef(new Animated.Value(1)).current;useEffect(()=>{let active=true;AccessibilityInfo.isReduceMotionEnabled().then(reduced=>{if(!active)return;if(reduced){a.setValue(1);return;}a.setValue(0);Animated.timing(a,{toValue:1,duration:260,easing:Easing.out(Easing.cubic),useNativeDriver:true}).start();});return()=>{active=false;a.stopAnimation();};},[identity]);return <Animated.View style={{flex:1,opacity:a,transform:[{translateY:a.interpolate({inputRange:[0,1],outputRange:[9,0]})}]}}>{children}</Animated.View>;}
function Button({label,onPress}:{label:string;onPress:()=>void}){return <MotionPress onPress={onPress}><View style={s.button}><Text style={s.white}>{label}</Text></View></MotionPress>;}
function Shell(){
 const [url,setUrl]=useState(valid(configured)?configured.replace(/\/$/,''):'');
 const [draft,setDraft]=useState(configured);
 const [tab,setTab]=useState<Tab>('Home');
 const [session,setSession]=useState<Session|null>(null);
 const sessionRef=useRef<Session|null>(null);
 const csrf=useRef('');
 const signedInUserId=useRef<number|undefined>(undefined);
 const [shareTarget,setShareTarget]=useState<ShareTarget|null>(null);
 const [shareError,setShareError]=useState('');
 const [sharing,setSharing]=useState(false);
 const shareInProgress=useRef(false);
 const [email,setEmail]=useState(''),[code,setCode]=useState(''),[sent,setSent]=useState(false);
 const [title,setTitle]=useState(''),[chanter,setChanter]=useState(''),[year,setYear]=useState(''),[mode,setMode]=useState(''),[occasion,setOccasion]=useState(''),[sort,setSort]=useState('published_at');
 const [items,setItems]=useState<Item[]>([]),[page,setPage]=useState(1),[last,setLast]=useState(1);
 const [featured,setFeatured]=useState<string[]>([]),[links,setLinks]=useState<Record<string,{image_url?:string;bio_en?:string}>>({});
 const [detail,setDetail]=useState<Detail|null>(null),[doc,setDoc]=useState<Item|null>(null),[album,setAlbum]=useState<any>(null);
 const [playing,setPlaying]=useState<Item|null>(null);
 const [busy,setBusy]=useState(false),[error,setError]=useState('');
 const [activity,setActivity]=useState<any>(null);const [full,setFull]=useState(false);const [seekWidth,setSeekWidth]=useState(0);const [panel,setPanel]=useState('');const [adminFocus,setAdminFocus]=useState<number|null>(null);
 const [editor,setEditor]=useState<Editor|null>(null);
 const [profile,setViewedProfile]=useState<Profile|null>(null);
 const [relatedScores,setRelatedScores]=useState<Item[]>([]);
 const [downloadOptions,setDownloadOptions]=useState<{title:string;documents:{id:number;title:string}[]}|null>(null);
 const [myScores,setMyScores]=useState<Page|null>(null);
 const [banner,setBanner]=useState<{title:string;message?:string}|null>(null);const [profileAvatar,setProfileAvatar]=useState<DocumentPicker.DocumentPickerAsset|null>(null);
 const [profileAge,setProfileAge]=useState('');
 const [changedEmail,setChangedEmail]=useState('');
 const [emailCode,setEmailCode]=useState('');
 const [emailChallenge,setEmailChallenge]=useState('');
 const [profileName,setProfileName]=useState('');const [surname,setSurname]=useState('');const [experience,setExperience]=useState('');const [notifyEmail,setNotifyEmail]=useState(true);const [notifyApp,setNotifyApp]=useState(true);const player=useAudioPlayer(null,{crossOrigin:'use-credentials'});const status=useAudioPlayerStatus(player);
 async function api<T>(path:string,body?:object,signal?:AbortSignal):Promise<T>{const res=await fetch(url+'/api/v1'+path,{signal,method:body?'POST':'GET',credentials:'include',headers:{Accept:'application/json',...(body?{'Content-Type':'application/json','X-CSRF-TOKEN':csrf.current}:{})},...(body?{body:JSON.stringify(body)}:{})});if(!res.ok){let msg='Request failed ('+res.status+')';try{const j=await res.json();msg=j.message||msg;}catch{}throw new Error(msg);}return res.json();}
 async function upload<T>(path:string,body:FormData):Promise<T>{
  const response=await fetch(url+'/api/v1'+path,{method:'POST',credentials:'include',headers:{Accept:'application/json','X-CSRF-TOKEN':csrf.current},body});
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data.message||'Upload failed ('+response.status+')');
  return data;
 }
 function apply(v:Session){
  csrf.current=v.csrf;
  if(signedInUserId.current!==v.user?.id){
   setShareTarget(null);
   setBanner(null);
   setViewedProfile(null);
   setPanel('');
  }
  signedInUserId.current=v.user?.id;
  sessionRef.current=v;
  setSession(v);
 } useEffect(()=>{void setAudioModeAsync({playsInSilentMode:true,shouldPlayInBackground:true}).catch(()=>{});},[]);
 async function task(fn:()=>Promise<void>){setBusy(true);setError('');try{await fn();}catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}}
 async function load(n=1){const q=new URLSearchParams({page:String(n)});if(tab==='Home')q.set('today','1');if(tab==='Library'){for(const [k,v] of Object.entries({title,chanter,year,mode,occasion,sort}))if(v)q.set(k,v);}if(tab==='Scores'&&title)q.set('title',title);const data=await api<Page>((tab==='Scores'?'/documents':'/chants')+'?'+q);setItems(old=>n===1?data.data:[...old,...data.data]);setPage(data.current_page);setLast(data.last_page);}
 useEffect(()=>{if(!url)return;void task(async()=>{apply(await api<Session>('/session'));const f=await api<{chanters:string[];links:Record<string,{image_url?:string;bio_en?:string}>}>('/featured-chanters');setFeatured(f.chanters);setLinks(f.links);});},[url]);
 useEffect(()=>{setItems([]);setDetail(null);setDoc(null);setAlbum(null);if(url&&tab!=='Account')void task(()=>load());},[url,tab]);
 useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(detail||doc||album){setDetail(null);setDoc(null);setAlbum(null);return true;}if(tab!=='Home'){setTab('Home');return true;}return false;});return()=>sub.remove();},[detail,doc,album,tab]);
 const notificationUserId=session?.user?.id;
 const unreadNotifications=session?.notifications?.filter(note=>!note.read_at).length??0;
 useEffect(()=>{
  if(!url||notificationUserId==null)return;
  let request:AbortController|null=null;
  async function syncNotifications(){
   if(request||(AppState.currentState&&AppState.currentState!=='active'))return;
   const currentSession=sessionRef.current;
   if(!currentSession||currentSession.user?.id!==notificationUserId)return;
   const controller=new AbortController();
   request=controller;
   try{
    const updated=await api<Session>('/session',undefined,controller.signal);
    if(controller.signal.aborted||sessionRef.current!==currentSession||updated.user?.id!==notificationUserId)return;
    if(JSON.stringify(updated.notifications)===JSON.stringify(currentSession.notifications))return;
    const previousIds=new Set(currentSession.notifications?.map(note=>note.id));
    const incoming=updated.notifications?.filter(note=>!note.read_at&&!previousIds.has(note.id))??[];
    if(incoming.length){
     const latest=incoming[0];
     setBanner({title:incoming.length>1?incoming.length+' new notifications':latest.data?.subject||latest.title||'New notification',
      message:latest.data?.message||latest.message});
    }
    const next={...currentSession,notifications:updated.notifications};
    sessionRef.current=next;
    setSession(next);
   }catch{
    // Keep the current notifications until the connection returns.
   }finally{
    request=null;
   }
  }
  const timer=setInterval(()=>void syncNotifications(),3000);
  const listener=AppState.addEventListener('change',state=>{
   if(state==='active')void syncNotifications();
   else request?.abort();
  });
  return ()=>{
   clearInterval(timer);
   listener.remove();
   request?.abort();
  };
 },[url,notificationUserId]);
 useEffect(()=>{
  if(!banner)return;
  const timer=setTimeout(()=>setBanner(null),8000);
  return ()=>clearTimeout(timer);
 },[banner]);
 function notificationBanner(){
  if(!banner)return null;
  return <Pressable accessibilityRole="button" accessibilityLabel={banner.title+'. Dismiss notification'} onPress={()=>setBanner(null)} style={s.banner}>
   <View style={s.bannerCopy}><Text style={s.bannerTitle}>{banner.title}</Text>
    {!!banner.message&&<Text numberOfLines={2} style={s.bannerBody}>{banner.message}</Text>}
   </View><Text accessible={false} style={s.bannerClose}>×</Text>
  </Pressable>;
 }
 const detailLiked=[true,1,'1'].includes(detail?.my_rating?.liked??false);
 const likeInProgress=useRef(false);
 function toggleTrackLike(track:Detail){
  const userId=signedInUserId.current;
  if(userId==null||ownsItem(track.chant,userId)||likeInProgress.current)return;
  likeInProgress.current=true;
  const liked=[true,1,'1'].includes(track.my_rating?.liked??false);
  void task(async()=>{
   try{
    const result=await api<{likes:number;my_rating:Detail['my_rating']}>('/ratings/chant/'+track.chant.id,{liked:!liked});
    if(signedInUserId.current!==userId)return;
    setDetail(current=>current?.chant.id===track.chant.id
     ?{...current,my_rating:result.my_rating,chant:{...current.chant,likes:result.likes}}
     :current);
   }finally{
    likeInProgress.current=false;
   }
  });
 }
 function openShare(kind:ShareTarget['kind'],item:Item){
  if(!ownsItem(item,signedInUserId.current))return;
  setShareError('');
  setShareTarget({kind,item});
 }
 async function shareItem(target:ShareTarget,option:'file'|'link'){
  if(shareInProgress.current)return;
  const ownerId=signedInUserId.current;
  if(!ownsItem(target.item,ownerId))return;
  shareInProgress.current=true;
  setSharing(true);
  setShareError('');
  try{
   const {kind,item}=target;
   const isTrack=kind==='track';
   const currentSession=await api<Session>('/session');
   const currentItem=isTrack
    ?(await api<Detail>('/chants/'+item.id)).chant
    :(await api<Page>('/documents?document_id='+item.id+'&mine=1')).data.find(document=>document.id===item.id);
   if(currentSession.user?.id!==ownerId||signedInUserId.current!==ownerId||!currentItem||!ownsItem(currentItem,ownerId)){
    throw new Error('You can only share files you own.');
   }
   if(option==='link'){
    const link=url+(isTrack?'/chant/':'/documents?document_id=')+item.id;
    if(Platform.OS==='web'){
     await navigator.clipboard.writeText(link);
     setShareError('Link copied.');
     return;
    }
    await Share.share({title:item.title,message:link});
   }else{
    if(!(await Sharing.isAvailableAsync()))throw new Error('File sharing is unavailable on this device.');
    const resource=isTrack?'chants':'documents';
    const response=await fetch(url+'/api/v1/'+resource+'/'+item.id+'/download',{credentials:'include'});
    const disposition=response.headers.get('content-disposition');
    if(!response.ok||!disposition)throw new Error('The file could not be downloaded for sharing.');
    const bytes=new Uint8Array(await response.arrayBuffer());
    if(signedInUserId.current!==ownerId)throw new Error('Your sign-in changed. Please try again.');
    const directory=new Directory(Paths.cache,'share-'+ownerId+'-'+kind+'-'+item.id);
    directory.create({idempotent:true,intermediates:true});
    const attachment=new File(directory,attachmentName(disposition));
    attachment.write(bytes);
    await Sharing.shareAsync(attachment.uri,{dialogTitle:'Share '+item.title,mimeType:response.headers.get('content-type')?.split(';')[0]});
   }
   setShareTarget(null);
  }catch(e){
   setShareError(e instanceof Error?e.message:'Sharing failed. Please try again.');
  }finally{
   shareInProgress.current=false;
   setSharing(false);
  }
 }
 function saveProfile(){
  void task(async()=>{
   const form=new FormData();
   form.append('name',profileName);
   form.append('surname',surname);
   form.append('experience',experience);
   if(profileAge.trim())form.append('age',profileAge.trim());
   form.append('notify_email',notifyEmail?'1':'0');
   form.append('notify_app',notifyApp?'1':'0');
   if(profileAvatar){
    if(Platform.OS==='web'&&profileAvatar.file)form.append('avatar',profileAvatar.file,profileAvatar.name);
    else form.append('avatar',{uri:profileAvatar.uri,name:profileAvatar.name,type:profileAvatar.mimeType||'image/jpeg'} as unknown as Blob);
   }
   apply(await upload<Session>('/profile',form));
   setPanel('');
  });
 }
 function showEditor(next:Editor){
  setError('');
  setEditor(next);
  setPanel('Editing');
 }
 function saveEditor(values:Record<string,string>){
  if(!editor)return;
  void task(async()=>{
   await api(editor.path,editor.body(values));
   if(editor.path.endsWith('/suggestion')||editor.path.endsWith('/link')) Alert.alert('Submitted');
   if(detail) setDetail(await api<Detail>('/chants/'+detail.chant.id));
   if(doc){
    const page=await api<Page>('/documents?document_id='+doc.id);
    setDoc(page.data[0]??null);
   }
   setEditor(null);
   setPanel('');
  });
 }
 function deleteItem(kind:'chants'|'documents',item:Pick<Item,'id'|'title'>){
  Alert.alert('Delete '+(kind==='chants'?'track':'score')+'?',item.title,[
   {text:'Cancel',style:'cancel'},
   {text:'Delete',style:'destructive',onPress:()=>void task(async()=>{
    await api('/'+kind+'/'+item.id+'/delete',{});
    if(kind==='chants'){
     if(detail?.chant.id===item.id) setDetail(null);
     if(playing?.id===item.id){player.pause();player.clearLockScreenControls();setPlaying(null);}
    }else if(doc?.id===item.id) setDoc(null);
    if(panel==='Activity'){
     setActivity(await api('/activity'));
     setMyScores(await api<Page>('/documents?mine=1'));
    }else await load();
   })},
  ]);
 }
 function showActivity(){
  void task(async()=>{
   const [items,scores]=await Promise.all([api('/activity'),api<Page>('/documents?mine=1')]);
   setActivity(items);
   setMyScores(scores);
   setPanel('Activity');
  });
 }
 function showProfile(id:number){
  void task(async()=>{
   setViewedProfile(await api<Profile>('/profiles/'+id));
   setPanel('Listener profile');
  });
 }
 function profileAction(path:string,body:object,id:number){
  void task(async()=>{await api(path,body);setViewedProfile(await api<Profile>('/profiles/'+id));});
 }
 function displayNotification(link:string){
  const track=/^\/chant\/(\d+)$/.exec(link);
  const review=/^\/admin\?record=(\d+)$/.exec(link);
  const owner=/^\/profile\/(\d+)(?:\?record=(\d+))?$/.exec(link);
  if(track)open({id:Number(track[1]),title:''});
  else if(review&&session?.admin){setAdminFocus(Number(review[1]));setPanel('Administration');}
  else if(owner?.[2])open({id:Number(owner[2]),title:''});
  else if(owner)showProfile(Number(owner[1]));
  else if(link==='/documents'){setDetail(null);setDoc(null);setAlbum(null);setTab('Scores');}
 }
 function open(item:Pick<Item,'id'|'title'>){void task(async()=>{setDetail(await api<Detail>('/chants/'+item.id));setDoc(null);setAlbum(null);});}
 function play(d:Detail){if(!d.playable){Alert.alert('Private recording','Request access first.');return;}if(!d.chant.id)return;player.replace(url+'/api/v1/chants/'+d.chant.id+'/stream');player.play();setPlaying(d.chant);player.setActiveForLockScreen(true,{title:d.chant.title,artist:d.chant.chanter||'Orthodox Chants'});}
 function action(path:string,body:object){void task(async()=>{await api(path,body);apply(await api<Session>('/session'));if(detail)setDetail(await api<Detail>('/chants/'+detail.chant.id));});}
 function downloadFile(path:string, fallback:string){
  void task(async()=>{
   const response=await fetch(url+path,{credentials:'include',headers:{Accept:'application/octet-stream'}});
   if(!response.ok)throw new Error('Download failed ('+response.status+').');
   const type=response.headers.get('content-type')?.split(';')[0];
   if(type==='text/html'||type==='application/json')throw new Error('The server did not return a file.');
   const disposition=response.headers.get('content-disposition');
   const filename=attachmentName(disposition||'filename="'+fallback+'"');
   if(Platform.OS==='web'){
    const link=document.createElement('a');
    const blobUrl=URL.createObjectURL(await response.blob());
    link.href=blobUrl;link.download=filename;document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(blobUrl),60000);
   }else{
    if(!(await Sharing.isAvailableAsync()))throw new Error('This device cannot open downloaded files.');
    const bytes=new Uint8Array(await response.arrayBuffer());
    const directory=new Directory(Paths.cache,'downloads');
    directory.create({idempotent:true,intermediates:true});
    const local=new File(directory,filename);
    local.write(bytes);
    await Sharing.shareAsync(local.uri,{mimeType:type,dialogTitle:'Save file'});
   }
  });
 }
 function external(path:string){void Linking.openURL(url+path).catch(e=>setError(String(e)));}
 if(!url)return <SafeAreaView style={s.setup}><Text style={s.heading}>Orthodox Chants</Text><Text>{Platform.OS==='web'?'Enter your Laravel server URL. Local HTTP is supported.':'Enter your Laravel server HTTPS URL.'}</Text><TextInput style={s.input} value={draft} onChangeText={setDraft} autoCapitalize="none" keyboardType="url"/><Button label="Connect" onPress={()=>{if(valid(draft.trim()))setUrl(draft.trim().replace(/\/$/,''));else Alert.alert(Platform.OS==='web'?'Enter an HTTPS URL or a local HTTP URL':'Enter a valid HTTPS URL');}}/></SafeAreaView>;
 return <SafeAreaView style={s.root}><View style={s.header}><View><Text style={s.eyebrow}>THE BYZANTINE MUSIC LIBRARY</Text><Text style={s.brand}>☦ Orthodox Chants</Text></View>{busy&&<ActivityIndicator color="#742d36"/>}</View>{!!error&&<Text accessibilityRole="alert" style={s.error}>{error}</Text>}
 <Reveal identity={detail?"chant-"+detail.chant.id:doc?"score-"+doc.id:album?"album":tab}>{detail?<ScrollView contentContainerStyle={s.pad}><Button label="‹ Back" onPress={()=>setDetail(null)}/><Text style={s.heading}>{detail.chant.title}</Text><Text>{detail.chant.chanter} · {detail.chant.mode} · {detail.chant.recorded}</Text><Text style={s.body}>{detail.chant.description}</Text>
 {session?.user&&detail.chant.user_id!=null&&<Control label={[detail.chant.uploader,detail.chant.uploader_surname].filter(Boolean).join(' ')||'Uploader profile'} onPress={()=>showProfile(detail.chant.user_id!)}/>}
 {(ownsItem(detail.chant,session?.user?.id)||session?.admin)&&<View style={s.wrap}>
  <Control label="Edit track" onPress={()=>showEditor(session?.admin?trackEditor(detail.chant,true):trackEditor(detail.chant))}/>
  <Control label="Delete track" onPress={()=>deleteItem('chants',detail.chant)}/>
 </View>}
 {session?.user&&<Control label="Suggest an edit" onPress={()=>showEditor({title:'Suggest an edit',path:'/chants/'+detail.chant.id+'/suggestion',fields:[{key:'description',label:'Suggested changes',type:'multiline'}],values:{description:''},body:values=>({description:values.description.trim()})})}/>}
 {detail.playable&&<Control label="Related scores" onPress={()=>void task(async()=>{
  setRelatedScores((await api<Page>('/documents?chant_id='+detail.chant.id)).data);
  setPanel('Related scores');
 })}/>}{detail.playable?<Button label="▶ Play recording" onPress={()=>play(detail)}/>:<Button label="Request access" onPress={()=>action('/chants/'+detail.chant.id+'/request',{})}/>} {ownsItem(detail.chant,session?.user?.id)&&<Button label="Share track" onPress={()=>openShare('track',detail.chant)}/>} {detail.downloadable&&<Button label="Download track" onPress={()=>void task(async()=>{
 setDownloadOptions(await api('/chants/'+detail.chant.id+'/download-options'));
 setPanel('Download');
})}/>} {session?.user&&detail.chant.chanter&&!detail.chant.chanter.includes(',')&&<Button label={session.followed_chanters?.includes(detail.chant.chanter)?'Unfollow chanter':'Follow chanter'} onPress={()=>action('/chanter-follows',{name:detail.chant.chanter,follow:!session.followed_chanters?.includes(detail.chant.chanter!)})}/>} <Text>{detail.chant.likes??0} likes</Text>{session?.user&&detail.chant.user_id!=null&&!ownsItem(detail.chant,session.user.id)&&<Button label={detailLiked?'Unlike':'Like'} onPress={()=>toggleTrackLike(detail)}/>}{detail.people?.map(p=><View key={p.name} style={s.card}><Text style={s.bold}>{p.name}</Text><Text>{p.bio_en}</Text></View>)}{detail.chant.album_id!=null&&<Button label="View album" onPress={()=>void task(async()=>{setAlbum(await api('/albums/'+detail.chant.album_id));setDetail(null);})}/>}</ScrollView>:doc?<ScrollView contentContainerStyle={s.pad}><Button label="‹ Back" onPress={()=>setDoc(null)}/><Text style={s.heading}>{doc.title}</Text><Text style={s.body}>{doc.author}</Text>
 {!!doc.text&&<Text style={s.body}>{doc.text}</Text>}
 {(ownsItem(doc,session?.user?.id)||session?.admin)&&<View style={s.wrap}>
  <Control label="Edit score" onPress={()=>showEditor(scoreEditor(doc))}/>
  <Control label="Link a track" onPress={()=>showEditor({title:'Link a track',path:'/documents/'+doc.id+'/link',fields:[{key:'track',label:'Track ID'}],values:{track:''},body:values=>({chant_id:Number(values.track)})})}/>
  <Control label="Delete score" onPress={()=>deleteItem('documents',doc)}/>
 </View>}<Button label="Open score" onPress={()=>external('/api/v1/documents/'+doc.id+'/preview')}/><Button label="Download score" onPress={()=>downloadFile('/api/v1/documents/'+doc.id+'/download',doc.title+'.pdf')}/>{ownsItem(doc,session?.user?.id)&&<Button label="Share document" onPress={()=>openShare('document',doc)}/>} {doc.tracks?.map(t=><Button key={t.id} label={'▶ '+t.title} onPress={()=>{setDoc(null);open(t);}}/>)}</ScrollView>:album?<ScrollView contentContainerStyle={s.pad}><Button label="‹ Back" onPress={()=>setAlbum(null)}/><Text style={s.heading}>{album.album?.title||album.title||'Album'}</Text>
 {session?.user&&album.album?.id!=null&&<Control label="Download album (ZIP)" onPress={()=>downloadFile('/api/v1/albums/'+album.album.id+'/download',album.album.title+'.zip')}/>}{(album.chants||album.tracks||[]).map((t:Item)=><Button key={t.id} label={t.title} onPress={()=>{setAlbum(null);open(t);}}/>)}</ScrollView>:tab==='Account'?<ScrollView contentContainerStyle={s.pad}>{session?.user?<><Text style={s.heading}>{session.user.name}</Text><Button label="Edit profile" onPress={()=>{const u=session.user as any;setProfileAvatar(null);setProfileAge(String(u.age??''));setProfileName(u.name);setSurname(u.surname||'');setExperience(u.experience||'');setNotifyEmail(!!u.notify_email);setNotifyApp(!!u.notify_app);setPanel('Profile');}}/><Button label="Upload recording or score" onPress={()=>setPanel('Upload')}/><Button label="My activity" onPress={showActivity}/><Button label="Following" onPress={()=>setPanel('Following')}/><Control label="Website manual" onPress={()=>external('/manual')}/>
 <Control label="Contact" onPress={()=>external('/contact')}/>
 <Button label="Mark notifications read" onPress={()=>action('/notifications/read',{})}/>{session.admin&&<Button label="Administration" onPress={()=>{setAdminFocus(null);setPanel('Administration');}}/>}<Text>{session.user.email}</Text><Text style={s.bold}>Notifications{unreadNotifications?' ('+unreadNotifications+' unread)':''}</Text>{session.notifications?.map(n=><View key={n.id} style={s.card}><Text style={s.bold}>{n.data?.subject||n.data?.title||n.title||'Notification'}</Text><Text>{n.data?.message||n.message}</Text>{n.data?.link&&<Control label="View notification" onPress={()=>displayNotification(n.data!.link!)}/>}</View>)}<Control label="Change email" onPress={()=>{setChangedEmail('');setEmailCode('');setEmailChallenge('');setError('');setPanel('Change email');}}/>
 <Button label="Sign out" onPress={()=>void task(async()=>{await api('/logout',{});apply(await api<Session>('/session'));player.pause();player.clearLockScreenControls();setPlaying(null);})}/></>:<><Text style={s.heading}>Sign in by email</Text><TextInput style={s.input} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="Email"/><Button label="Send verification code" onPress={()=>void task(async()=>{if(!csrf.current)apply(await api<Session>('/session'));await api('/otp',{email});setSent(true);})}/>{sent&&<><TextInput style={s.input} value={code} onChangeText={setCode} keyboardType="number-pad" maxLength={6} placeholder="Six-digit code"/><Button label="Verify" onPress={()=>void task(async()=>{apply(await api<Session>('/verify',{email,code}));setCode('');setSent(false);})}/></>}</>}</ScrollView>:<FlatList data={items} keyExtractor={i=>String(i.id)} contentContainerStyle={s.pad} ListHeaderComponent={<View style={s.section}>{tab==='Home'?<><View style={s.hero}><Text style={s.heroKicker}>EXPLORE · LISTEN · STUDY</Text><Text style={s.heroTitle}>Discover Byzantine chant</Text><Text style={s.heroSub}>A living tradition of sacred music.</Text><Button label="Explore the library  →" onPress={()=>setTab('Library')}/></View><Text style={s.bold}>Featured chanters</Text><ScrollView horizontal showsHorizontalScrollIndicator={false}>{featured.slice(0,20).map(n=><Pressable key={n} style={s.person} onPress={()=>{setChanter(n);setTab('Library');}}>{links[n]?.image_url&&<Image source={{uri:links[n].image_url}} style={s.avatar}/>}<Text style={s.bold}>{n}</Text></Pressable>)}</ScrollView><Text style={s.bold}>Today's uploads</Text></>:<><Text style={s.heading}>{tab==='Scores'?'Musical scores':'Chant library'}</Text><TextInput style={s.input} value={title} onChangeText={setTitle} placeholder="Search title"/>{tab==='Library'&&<><TextInput style={s.input} value={chanter} onChangeText={setChanter} placeholder="Chanter"/><TextInput style={s.input} value={year} onChangeText={setYear} placeholder="Year" keyboardType="number-pad" maxLength={4}/><Text style={s.bold}>Mode</Text><View style={s.wrap}>{['','A','B','C','D','plA','plB','Varys','plD','octoechos'].map(m=><Pressable key={m} style={[s.chip,mode===m&&s.selected]} onPress={()=>setMode(m)}><Text>{m||'All'}</Text></Pressable>)}</View><Text style={s.bold}>Occasion</Text><View style={s.wrap}>{['','vespers','liturgy','orthros','agrypnia','concert','other'].map(m=><Pressable key={m} style={[s.chip,occasion===m&&s.selected]} onPress={()=>setOccasion(m)}><Text>{m||'All'}</Text></Pressable>)}</View><View style={s.wrap}>{['published_at','recorded','likes','downloads','title'].map(m=><Pressable key={m} style={[s.chip,sort===m&&s.selected]} onPress={()=>setSort(m)}><Text>{m==='published_at'?'Recent':m}</Text></Pressable>)}</View></>}<Button label="Search" onPress={()=>void task(()=>load())}/></>}</View>} renderItem={({item})=><MotionPress onPress={()=>tab==='Scores'?setDoc(item):open(item)}><View style={s.card}><View style={s.row}><View style={s.tile}><Text style={s.tileText}>{tab==='Scores'?'♫':'▶'}</Text></View><View style={{flex:1,gap:5}}><Text style={s.bold}>{item.title}</Text><Text style={s.muted}>{item.chanter||item.author||''} {item.mode||''}</Text></View><Text style={s.muted}>›</Text></View></View></MotionPress>} ListEmptyComponent={!busy?<Text>No results</Text>:null} ListFooterComponent={page<last?<Button label="Load more" onPress={()=>void task(()=>load(page+1))}/>:null}/>}
 </Reveal>{playing&&<View style={s.player}><Pressable style={{flex:1}} onPress={()=>setFull(true)}><Text numberOfLines={1} style={{color:'#fff',fontWeight:'700'}}>{playing.title}</Text><Text style={{color:'#e4c28b',fontSize:12}}>Now playing · Expand ↑</Text></Pressable><Pressable onPress={()=>status.playing?player.pause():player.play()}><Text style={s.white}>{status.playing?'Ⅱ':'▶'}</Text></Pressable><Pressable onPress={()=>{player.pause();setPlaying(null);}}><Text style={s.white}>×</Text></Pressable></View>}
  {!panel&&!full&&!shareTarget&&notificationBanner()}
 <View style={s.nav}>{(['Home','Library','Scores','Account'] as Tab[]).map(t=><MotionPress key={t} style={{flex:1}} onPress={()=>{setDetail(null);setDoc(null);setAlbum(null);setTab(t);}} accessibilityState={{selected:tab===t}}><View style={s.navItem}><View style={[s.navPill,tab===t&&s.navActive]}><Text style={{fontSize:23,color:tab===t?'#742d36':'#82786b'}}>{{Home:"⌂",Library:"♫",Scores:"▤",Account:"◎"}[t]}</Text>{t==='Account'&&unreadNotifications>0&&<View style={s.notificationBadge} accessibilityLabel={unreadNotifications+' unread notifications'}><Text style={s.notificationBadgeText}>{unreadNotifications}</Text></View>}</View><Text style={{fontSize:11,color:tab===t?'#742d36':'#776c60',fontWeight:tab===t?'700':'500'}}>{t}</Text></View></MotionPress>)}</View><Modal visible={full&&!!playing} animationType="slide" onRequestClose={()=>setFull(false)}><SafeAreaView style={s.root}>{notificationBanner()}<ScrollView contentContainerStyle={[s.pad,{alignItems:'stretch',gap:24}]}><Button label="↓ Minimize player" onPress={()=>setFull(false)}/><View style={[s.hero,{height:280,justifyContent:'center',alignItems:'center'}]}><Text style={{fontSize:100,color:'#e4c28b'}}>☦</Text><Text style={s.heroKicker}>ORTHODOX CHANTS</Text></View><Text style={s.heading}>{playing?.title}</Text><Text style={s.muted}>{playing?.chanter}</Text><Pressable accessibilityRole="adjustable" accessibilityLabel="Playback position"
 accessibilityValue={{min:0,max:Math.floor(status.duration||0),now:Math.floor(status.currentTime||0)}}
 accessibilityActions={[{name:'increment',label:'Forward 15 seconds'},{name:'decrement',label:'Back 15 seconds'}]}
 onAccessibilityAction={({nativeEvent})=>void player.seekTo(Math.max(0,Math.min(status.duration,status.currentTime+(nativeEvent.actionName==='increment'?15:-15))))}
 onLayout={({nativeEvent})=>setSeekWidth(nativeEvent.layout.width)}
 onPress={({nativeEvent})=>{if(seekWidth&&status.duration)void player.seekTo(Math.max(0,Math.min(1,nativeEvent.locationX/seekWidth))*status.duration);}}
 style={s.seekHit}>
 <View pointerEvents="none" style={s.seekTrack}><View style={[s.seekFill,{width:seekWidth*(status.duration?Math.max(0,Math.min(1,status.currentTime/status.duration)):0)}]}/></View>
</Pressable><Text>{Math.floor(status.currentTime/60)}:{String(Math.floor(status.currentTime%60)).padStart(2,'0')} / {Math.floor(status.duration/60)}:{String(Math.floor(status.duration%60)).padStart(2,'0')}</Text><View style={{flexDirection:'row',justifyContent:'space-around'}}><Button label="−15s" onPress={()=>void player.seekTo(Math.max(0,status.currentTime-15))}/><Button label={status.playing?'Pause':'Play'} onPress={()=>status.playing?player.pause():player.play()}/><Button label="+15s" onPress={()=>void player.seekTo(Math.min(status.duration,status.currentTime+15))}/></View></ScrollView></SafeAreaView></Modal>
 {shareTarget&&ownsItem(shareTarget.item,session?.user?.id)&&(
  <Modal transparent animationType="fade" onRequestClose={()=>{if(!sharing)setShareTarget(null);}}>
   <View style={s.shareOverlay}>
    <Pressable style={StyleSheet.absoluteFill} onPress={()=>setShareTarget(null)} disabled={sharing}
     accessible={false} importantForAccessibility="no"/>
    <SafeAreaView edges={['bottom','left','right']} style={s.shareSheet} accessibilityViewIsModal>
     <Text accessibilityRole="header" style={s.heading}>Share {shareTarget.kind==='track'?'track':'document'}</Text>
     <Text style={s.muted}>{shareTarget.item.title}</Text>
     {sharing?<ActivityIndicator accessibilityLabel="Preparing share options"/>:<>
      {Platform.OS!=='web'&&<Button label="Share file" onPress={()=>void shareItem(shareTarget,'file')}/>}
      <Button label={Platform.OS==='web'?'Copy link':'Share link'} onPress={()=>void shareItem(shareTarget,'link')}/>
      <Button label="Cancel" onPress={()=>setShareTarget(null)}/>
     </>}
     {!!shareError&&<Text accessibilityLiveRegion="polite">{shareError}</Text>}
    </SafeAreaView>
   </View>
  </Modal>
 )}
 <Modal visible={panel==='Administration'&&!!session?.admin} animationType="slide" onRequestClose={()=>setPanel('')}>
  <SafeAreaView style={s.root}>
   {notificationBanner()}<View style={s.adminBar}><Control label="‹ Back" onPress={()=>setPanel('')}/><Text style={s.bold}>Administration</Text></View>
   {panel==='Administration'&&session?.admin&&<Administration api={api} focusTrack={adminFocus}
    openTrack={track=>{setPanel('');open(track);}}
    openScore={score=>{setPanel('');setAlbum(null);setDetail(null);setDoc(score as Item);}}/>}
  </SafeAreaView>
 </Modal>
 <Modal visible={panel==='Upload'} animationType="slide" onRequestClose={()=>setPanel('')}>
  <SafeAreaView style={s.root}>
   {notificationBanner()}<View style={s.adminBar}><Control label="‹ Back" onPress={()=>setPanel('')}/></View>
   {panel==='Upload'&&<Contributions api={api} upload={upload} onDone={()=>{setPanel('');setBanner({title:'Contribution submitted',message:'Your files are awaiting review.'});}}/>}
  </SafeAreaView>
 </Modal>
 <Modal visible={!!panel&&panel!=='Administration'&&panel!=='Upload'} animationType="slide" onRequestClose={()=>setPanel('')}><SafeAreaView style={s.root}>{notificationBanner()}<ScrollView contentContainerStyle={s.pad}><Button label="‹ Close" onPress={()=>setPanel('')}/><Text style={s.heading}>{panel}</Text>{!!error&&<Text style={s.error}>{error}</Text>}{busy&&<ActivityIndicator/>}{panel==='Activity'&&activity&&<>
 <Text style={s.bold}>Download requests</Text>
 {!activity.requests?.length&&<Text style={s.muted}>No pending download requests.</Text>}
 {activity.requests?.map((q:{id:number;title:string;name:string})=><View key={q.id} style={s.card}>
  <Text style={s.bold}>{q.title}</Text><Text style={s.muted}>{q.name}</Text>
  <View style={s.wrap}>{[true,false].map(approve=><Control key={String(approve)} label={approve?'Approve':'Deny'} disabled={busy}
   onPress={()=>void task(async()=>{await api('/downloads/'+q.id,{approve});setActivity(await api('/activity'));})}/>)}</View>
 </View>)}
 <Text style={s.bold}>My recordings</Text>
 {activity.uploads?.map((track:Track)=><View key={track.id} style={s.card}>
  <Text style={s.bold}>{track.title}</Text><Text style={s.muted}>{track.published_at?'Published':'Pending approval'}</Text>
  <View style={s.wrap}><Control label="Open" onPress={()=>{setPanel('');open(track);}}/>
   <Control label="Edit" onPress={()=>showEditor(trackEditor(track))}/><Control label="Delete" onPress={()=>deleteItem('chants',track)}/></View>
 </View>)}
 <Text style={s.bold}>My scores</Text>
 {myScores?.data.map(score=><View key={score.id} style={s.card}>
  <Text style={s.bold}>{score.title}</Text><Text style={s.muted}>{score.published_at?'Published':'Pending approval'}</Text>
  <View style={s.wrap}><Control label="Open" onPress={()=>{setPanel('');setDetail(null);setDoc(score);}}/>
   <Control label="Edit" onPress={()=>showEditor(scoreEditor(score))}/><Control label="Delete" onPress={()=>deleteItem('documents',score)}/></View>
 </View>)}
 {myScores&&myScores.current_page<myScores.last_page&&<Control label="More scores" disabled={busy} onPress={()=>void task(async()=>{
  const next=await api<Page>('/documents?mine=1&page='+(myScores.current_page+1));setMyScores({...next,data:[...myScores.data,...next.data]});
 })}/>}
 <Text style={s.bold}>My albums</Text>
 {activity.albums?.map((item:{id:number;title:string})=><Control key={item.id} label={item.title} onPress={()=>void task(async()=>{
  setAlbum(await api('/albums/'+item.id));setDetail(null);setDoc(null);setPanel('');
 })}/>)}
</>}{panel==='Profile'&&<><TextInput style={s.input} value={profileName} onChangeText={setProfileName} placeholder="Name"/><TextInput style={s.input} value={surname} onChangeText={setSurname} placeholder="Surname"/>
 <TextInput style={s.input} value={profileAge} onChangeText={setProfileAge} placeholder="Age" keyboardType="number-pad"/>
 <Control label={profileAvatar?.name||'Choose profile image'} onPress={()=>void task(async()=>{
  const selection=await DocumentPicker.getDocumentAsync({type:['image/jpeg','image/png','image/webp'],copyToCacheDirectory:true});
  if(!selection.canceled)setProfileAvatar(selection.assets[0]);
 })}/>
 <TextInput style={s.input} value={experience} onChangeText={setExperience} placeholder="Experience" multiline/><View style={s.row}><Text style={{flex:1}}>Email notifications</Text><Switch value={notifyEmail} onValueChange={setNotifyEmail}/></View><View style={s.row}><Text style={{flex:1}}>App notifications</Text><Switch value={notifyApp} onValueChange={setNotifyApp}/></View><Button label="Save profile" onPress={saveProfile}/></>}{panel==='Following'&&session?.followed_chanters?.map(n=><View key={n} style={s.card}><Text style={s.bold}>{n}</Text><Button label="Unfollow" onPress={()=>action('/chanter-follows',{name:n,follow:false})}/></View>)}{panel==='Editing'&&editor&&<EditForm key={editor.path} editor={editor} busy={busy} error={error} submit={saveEditor} close={()=>{setPanel('');setEditor(null);}}/>}
{panel==='Change email'&&<>
 <TextInput style={s.input} value={changedEmail} onChangeText={setChangedEmail} placeholder="New email address" autoCapitalize="none" keyboardType="email-address"/>
 <Control label="Send verification code" disabled={busy||!changedEmail.trim()} onPress={()=>void task(async()=>{
  const address=changedEmail.trim();
  await api('/otp',{email:address,change:true});setEmailChallenge(address);setEmailCode('');
 })}/>
 {!!emailChallenge&&<>
  <Text style={s.muted}>Code sent to {emailChallenge}</Text>
  <TextInput style={s.input} value={emailCode} onChangeText={setEmailCode} placeholder="Six-digit code" keyboardType="number-pad" maxLength={6}/>
  <Control label="Verify new email" disabled={busy||emailCode.length!==6} onPress={()=>void task(async()=>{
   apply(await api<Session>('/verify',{email:emailChallenge,code:emailCode,change:true}));setPanel('');
  })}/>
 </>}
</>}
{panel==='Download'&&downloadOptions&&detail&&<>
 <Text style={s.bold}>{downloadOptions.title}</Text>
 <Control label="Recording only" disabled={busy} onPress={()=>downloadFile('/api/v1/chants/'+detail.chant.id+'/download',detail.chant.title+'.mp3')}/>
 {!!downloadOptions.documents.length&&<Control label="Recording and linked scores (ZIP)" disabled={busy}
  onPress={()=>downloadFile('/api/v1/chants/'+detail.chant.id+'/download?with_documents=1',detail.chant.title+'.zip')}/>}
 {downloadOptions.documents.map(score=><Control key={score.id} label={score.title} disabled={busy}
  onPress={()=>downloadFile('/api/v1/documents/'+score.id+'/download',score.title+'.pdf')}/>)}
</>}
{panel==='Related scores'&&<>
 {!relatedScores.length&&<Text style={s.muted}>No linked scores.</Text>}
 {relatedScores.map(score=><Control key={score.id} label={score.title} onPress={()=>{setDetail(null);setDoc(score);setPanel('');}}/>)}
</>}
{panel==='Listener profile'&&profile&&<>
 <View style={s.card}>
  <Text style={s.heading}>{[profile.profile.name,profile.profile.surname].filter(Boolean).join(' ')}</Text>
  <Text style={s.muted}>{profile.uploads} uploads · {profile.likes} likes</Text>
  {!!profile.profile.experience&&<Text style={s.body}>{profile.profile.experience}</Text>}
 </View>
 {session?.user?.id!==profile.profile.id&&<View style={s.wrap}>
  <Control label={profile.following?'Unfollow':'Follow'} disabled={busy} onPress={()=>profileAction('/follow/'+profile.profile.id,{follow:!profile.following},profile.profile.id)}/>
  <Control label={profile.my_rating?.liked?'Unlike':'Like'} disabled={busy} onPress={()=>profileAction('/ratings/user/'+profile.profile.id,{liked:!profile.my_rating?.liked},profile.profile.id)}/>
 </View>}
</>}</ScrollView></SafeAreaView></Modal></SafeAreaView>;
}
export default function App(){const [intro,setIntro]=useState(true);return <SafeAreaProvider>{intro?<Onboarding onDone={()=>setIntro(false)}/>:<Shell/>}</SafeAreaProvider>;}
const s=StyleSheet.create({
 seekHit:{minHeight:36,justifyContent:'center'},
 seekTrack:{height:7,backgroundColor:'#e7dece',borderRadius:8,overflow:'hidden'},
 seekFill:{height:7,backgroundColor:colors.accent},
 adminBar:{paddingHorizontal:18,paddingVertical:8,flexDirection:'row',alignItems:'center',gap:12,borderBottomWidth:1,borderBottomColor:colors.line},
 body:{color:colors.ink,fontSize:15,lineHeight:22},
 banner:{marginHorizontal:14,marginBottom:8,padding:12,borderRadius:14,backgroundColor:colors.accent,flexDirection:'row',alignItems:'center',gap:12},
 bannerCopy:{flex:1,gap:3},bannerTitle:{color:'#fffdf8',fontWeight:'700'},bannerBody:{color:'#fff0df'},bannerClose:{color:'#fffdf8',fontSize:24,paddingHorizontal:7},
 notificationBadge:{position:'absolute',top:-5,right:-7,minWidth:18,height:18,paddingHorizontal:4,borderRadius:9,backgroundColor:'#742d36',alignItems:'center',justifyContent:'center'},
 notificationBadgeText:{color:'#fff',fontSize:10,fontWeight:'700'},
 shareOverlay:{flex:1,justifyContent:'flex-end',backgroundColor:'#0007'},
 shareSheet:{backgroundColor:'#fffdf8',borderTopLeftRadius:24,borderTopRightRadius:24,padding:20,gap:12},eyebrow:{fontSize:9,letterSpacing:1.6,color:'#89745a',fontWeight:'700'},brand:{fontSize:25,fontWeight:'700',color:'#642830'},hero:{backgroundColor:'#642830',borderRadius:24,padding:24,gap:14},heroKicker:{color:'#e4c28b',fontSize:10,letterSpacing:2,fontWeight:'700'},heroTitle:{fontSize:34,lineHeight:39,fontWeight:'700',color:'#fff8eb'},heroSub:{color:'#e5d6c3',fontSize:15},row:{flexDirection:'row',alignItems:'center',gap:12},tile:{width:48,height:48,borderRadius:14,backgroundColor:'#f0e5d2',alignItems:'center',justifyContent:'center'},tileText:{color:'#742d36',fontSize:19},muted:{color:'#786b5d',fontSize:13},navPill:{width:58,height:32,borderRadius:18,alignItems:'center',justifyContent:'center'},navActive:{backgroundColor:'#eee2cb'},root:{flex:1,backgroundColor:'#faf6ed'},setup:{flex:1,justifyContent:'center',padding:24,gap:16,backgroundColor:'#faf6ed'},header:{padding:20,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},heading:{fontSize:24,fontWeight:'700',color:'#642830'},bold:{fontSize:16,fontWeight:'700',color:'#642830'},pad:{padding:16,gap:12},section:{gap:12,marginBottom:12},input:{borderWidth:1,borderColor:'#b9a58b',padding:12,borderRadius:10,backgroundColor:'#fff'},button:{backgroundColor:'#742d36',padding:15,borderRadius:14,minHeight:48,justifyContent:'center'},white:{color:'white',textAlign:'center',fontWeight:'600'},card:{backgroundColor:'#fff',padding:16,borderRadius:18,gap:6,marginBottom:10,borderWidth:1,borderColor:'#eee5d7'},wrap:{flexDirection:'row',flexWrap:'wrap',gap:8},chip:{padding:9,borderRadius:12,backgroundColor:'#eee2cb'},selected:{backgroundColor:'#d0b58a'},person:{width:125,padding:12,alignItems:'center',gap:8},avatar:{width:80,height:80,borderRadius:40},nav:{flexDirection:'row',borderTopWidth:1,borderColor:'#ddd0bd',backgroundColor:'#fff'},navItem:{flex:1,paddingVertical:8,alignItems:'center',gap:4},player:{backgroundColor:'#642830',flexDirection:'row',alignItems:'center',padding:14,gap:20},error:{color:'#a12a20',padding:12}});
