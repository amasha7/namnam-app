// Shared approved Arabic reaction pack. English never plays Arabic speech.
export function createFeedback({base='../assets/assets/audio/', englishPraise, random=Math.random, audioFactory=()=>new Audio()}={}) {
 const bags=new Map(),last=new Map(),player=audioFactory();
 const files={true:['ahsant','raae','mumtaz','ya-batal','abdaat','najaht'],false:['no-no','hmm-hmm','oh-oh']};
 function next(ok){let bag=bags.get(ok)||[];if(!bag.length){bag=[...files[ok]];for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]];}if(bag.at(-1)===last.get(ok))[bag[0],bag[bag.length-1]]=[bag.at(-1),bag[0]];bags.set(ok,bag);}const name=bag.pop();last.set(ok,name);return base+'girl_'+name+'.mp3';}
 return {next,stop(){player.pause();},play(ok,{english=false,muted=false}={}){if(muted)return;const file=english?(ok?englishPraise?.():base+'gentle_prompt.wav'):next(ok);if(!file)return;player.pause();player.src=file;player.currentTime=0;player.play().catch(()=>{});}};
}
