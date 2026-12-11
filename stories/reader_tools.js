import {storyProgressKey} from './story_progress.js?release=116';
export const readingSpeeds=[0.75,1,1.25];
export function setReadingSpeed(audio,value){const rate=Number(value);if(!readingSpeeds.includes(rate))return false;audio.defaultPlaybackRate=rate;audio.playbackRate=rate;return audio.playbackRate===rate;}
// Timings stay on media time, never wall-clock time, even after seek/rate changes.
export function activeWord(words,time){if(!words?.length)return -1;let at=0;for(let i=0;i<words.length;i++){if(words[i].start<=time+.08)at=i;else break;}return at;}
export function claimStoryCompletion(storage,child,id,language){try{const key=storyProgressKey(id,language,child);if(storage.getItem(key)==='finished')return false;storage.setItem(key,'finished');return storage.getItem(key)==='finished';}catch{return false;}}
export function bindStoryPlayback(audio,{play,replay,stop,speed},{language=()=> 'ar',onStop=()=>{}}={}){
 const update=()=>{play.textContent=language()==='en'?(audio.paused?'▶ Play':'Ⅱ Pause'):(audio.paused?'▶ تشغيل':'Ⅱ إيقاف مؤقت');play.setAttribute('aria-pressed',String(!audio.paused));};
 play.onclick=()=>{if(audio.paused)audio.play().catch(()=>{});else audio.pause();};
 replay.onclick=()=>{audio.pause();audio.currentTime=0;audio.play().catch(()=>{});};
 stop.onclick=()=>{audio.pause();audio.currentTime=0;onStop();update();};
 speed.onchange=()=>{if(!setReadingSpeed(audio,speed.value)){speed.value='1';audio.playbackRate=1;speed.disabled=true;}};
 for(const event of ['play','pause','ended'])audio.addEventListener(event,update);
 update();audio.controls=false;return {refresh:update};
}
