// Four distinct pose sequences; the character's limbs move, not the whole image.
export function animateMascot(el, action='clap', once=false){
 const rows={clap:0,dance:1,jump:2,cheer:3};const row=rows[action]??0;
 if(el._poseTimer)clearInterval(el._poseTimer);
 el.style.backgroundImage="url('../play-3d/art/namnam-actions.png')";
 el.style.backgroundSize='400% 400%';el.style.backgroundRepeat='no-repeat';
 el.style.backgroundPosition=`0% ${row/3*100}%`;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let frame=0,ticks=0;el._poseTimer=setInterval(()=>{frame=(frame+1)%4;el.style.backgroundPosition=`${frame/3*100}% ${row/3*100}%`;if(++ticks>=12||once&&ticks>=4){clearInterval(el._poseTimer);el._poseTimer=null;el.style.backgroundPosition='0% 0%';}},145);
}
export function idleMascot(el){if(el._poseTimer)clearInterval(el._poseTimer);el.style.backgroundImage="url('../play-3d/art/namnam-actions.png')";el.style.backgroundSize='400% 400%';el.style.backgroundPosition='0% 0%';}
