// Shares the existing app's local daily limits. No account or child data leaves the device.
const prefix='flutter.';const today=()=>{const d=new Date();return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`};
function read(key,fallback){try{const raw=localStorage.getItem(prefix+key);return raw===null?fallback:JSON.parse(raw);}catch{return fallback}}
function usage(){let v=read('parent_usage_v1','{}');try{if(typeof v==='string')v=JSON.parse(v);}catch{v={}}return v.day===today()?v:{day:today(),seconds:0,stages:0,games:[]}}
function write(v){try{localStorage.setItem(prefix+'parent_usage_v1',JSON.stringify(JSON.stringify(v)))}catch{}}
let id='',blocked=false,timer=null;
function reason(v){const minutes=read('parent_minutes',0),stages=read('parent_stages',0),games=read('parent_games',0);if(minutes>0&&v.seconds>=minutes*60)return true;if(stages>0&&v.stages>=stages)return true;if(games>0&&v.games.length>=games&&!v.games.includes(id))return true;return false}
function block(){if(blocked)return;blocked=true;document.querySelectorAll('audio').forEach(a=>a.pause());const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;z-index:99999;background:#f7f1ff;display:grid;place-content:center;text-align:center;padding:25px;font:24px system-ui;color:#594076';const text=document.createElement('p');text.textContent=document.documentElement.lang==='en'?'Play time is finished for today. Time for a little break!':'انتهى اللعب لهذا اليوم. لنأخذ استراحة جميلة!';const a=document.createElement('a');a.href='../';a.textContent=document.documentElement.lang==='en'?'Back home':'العودة إلى الرئيسية';el.append(text,a);document.body.append(el)}
export function canPlay(){if(blocked)return false;if(reason(usage())){block();return false}return true}
export function finishStage(){if(!canPlay())return;const v=usage();v.stages++;write(v);if(reason(v))setTimeout(block,1800)}
export function beginExperience(game){id=game;if(!canPlay())return;const v=usage();if(!v.games.includes(id))v.games.push(id);write(v);if(timer)return;timer=setInterval(()=>{if(document.hidden||!canPlay())return;const v=usage();v.seconds++;write(v);if(reason(v))block()},1000)}
