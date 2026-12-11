// Web Audio gain is used because iOS may ignore HTMLMediaElement.volume.
export function bindNarrationControls(audio,slider,button,{contextFactory=()=>new(window.AudioContext||window.webkitAudioContext)(),language=()=>document.documentElement.lang,additionalAudio=[]}={}){
 let context=null,gain=null,last=.8,level=Number(slider.value)/100;
 function label(){button.textContent=audio.muted?'🔇':'🔈';button.setAttribute('aria-pressed',String(audio.muted));button.setAttribute('aria-label',language()==='en'?(audio.muted?'Unmute story':'Mute story'):(audio.muted?'تشغيل الصوت':'كتم الصوت'));}
 function apply(){for(const extra of additionalAudio){extra.muted=audio.muted;extra.volume=gain?1:level;}if(gain){gain.gain.value=audio.muted?0:level;audio.volume=1;}else audio.volume=level;label();}
 function connect(){if(!context)try{context=contextFactory();gain=context.createGain();for(const media of [audio,...additionalAudio])context.createMediaElementSource(media).connect(gain);gain.connect(context.destination);apply();}catch{context=null;gain=null;}context?.resume().catch(()=>{});}
 for(const media of [audio,...additionalAudio])media.addEventListener('play',connect);
 slider.oninput=()=>{level=Math.max(0,Math.min(1,Number(slider.value)/100));if(level>0)last=level;audio.muted=level===0;apply();};
 button.onclick=()=>{audio.muted=!audio.muted;if(!audio.muted&&level===0){level=last||.8;slider.value=String(Math.round(level*100));}apply();};apply();
 return{get level(){return level},get gain(){return gain},refresh:apply};
}
