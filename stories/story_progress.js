export function storyProgressKey(id, lang, child = 'first') {
  const owner = /^[a-zA-Z0-9_]{1,64}$/.test(child || '') ? child : 'first';
  return owner === 'first' ? `namnam-story-${id}-${lang}` : `namnam-child-${owner}-story-${id}-${lang}`;
}

// SharedPreferences web stores string values as JSON strings. Match the existing
// child's namespace so returning to Flutter reads the same optional resume data.
export function storyResumeStorageKey(child='first') {
  const owner=/^[a-zA-Z0-9_]{1,64}$/.test(child||'')?child:'first';
  return `flutter.${owner==='first'?'':`child_v1_${owner}_`}story_resume_v1`;
}
export function readStoryResume(storage, child='first') {
  try {
    let value=JSON.parse(storage.getItem(storyResumeStorageKey(child))||'null');
    if(typeof value==='string')value=JSON.parse(value);
    if(!value || value.version!==1 || !/^[a-z0-9_]+$/.test(value.id) ||
       !['ar','en'].includes(value.language) || !Number.isInteger(value.page) || value.page<0 || value.page>5) return null;
    return {...value, position:Number.isFinite(value.position)?Math.max(0,value.position):0,
      sharedIndex:Number.isInteger(value.sharedIndex)?Math.max(0,value.sharedIndex):0};
  } catch {return null;}
}
export function writeStoryResume(storage, child, value) {
  try {
    const data={version:1,id:value.id,language:value.language,page:value.page,
      position:Number.isFinite(value.position)?Math.max(0,value.position):0,
      sharedIndex:Number.isInteger(value.sharedIndex)?Math.max(0,value.sharedIndex):0};
    if(!/^[a-z0-9_]+$/.test(data.id)||!['ar','en'].includes(data.language)||!Number.isInteger(data.page)||data.page<0||data.page>5)return false;
    storage.setItem(storyResumeStorageKey(child),JSON.stringify(JSON.stringify(data)));
    return true;
  }catch{return false;}
}

// Per-child sound, with the original device value as a legacy fallback.
export function readChildSound(storage, child='first') {
 const owner=/^[a-zA-Z0-9_]{1,64}$/.test(child||'')?child:'first';
 for(const key of [owner==='first'?'flutter.sound':`flutter.child_v1_${owner}_sound`,'flutter.sound']) {
  try {const raw=storage?.getItem(key);if(raw!==null&&raw!==undefined){const value=JSON.parse(raw);if(typeof value==='boolean')return value;}} catch {}
 }
 return true;
}
