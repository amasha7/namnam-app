export function captionAt(words,time){if(!words?.length)return null;let index=0;for(let i=0;i<words.length;i++){if(words[i].start<=time+.08)index=i;else break;}const start=Math.floor(index/6)*6;return{start,index,words:words.slice(start,Math.min(start+6,index+1))};}
const keyWords=/^(أحسنت|رائع|ممتاز|جميلة?|مساعدة|المساعدة|ساعد|صبر|الصبر|الصدق|الحقيقة|شكرًا|أمان|بأمان|خير|good|kind|kindness|help|helping|brave|patient|truth|together|thank|safe|wonderful)[!.,،؟?]*$/i;

export const emphasis={test(text){return keyWords.test(text.replace(/[\u064b-\u065f\u0670]/g,''));}};

// Short reading turns stop at a sentence boundary and keep a preposition with
// its object, so a child's last visible word is never an isolated “في”.
export function readingChunks(text){
  const words=text.trim().split(/\s+/).filter(Boolean), chunks=[];
  const hanging=/^(في|إلى|على|من|عن|مع|و|ثم|in|on|to|with|of|the|a|an|and)$/i;
  for(let start=0;start<words.length;){
    let end=Math.min(start+6,words.length);
    for(let i=start;i<end;i++)if(/[.!؟?؛]$/.test(words[i])){end=i+1;break;}
    while(end<words.length&&end>start+1&&hanging.test(words[end-1].replace(/[\u064b-\u065f\u0670]/g,'')))end--;
    chunks.push(words.slice(start,end).join(' '));start=end;
  }
  return chunks;
}
