// Resize locally: the child's photograph never leaves this browser.
window.namnamPickProfilePhoto = () => new Promise(resolve => {
  const input=document.createElement('input');input.type='file';input.accept='image/*';
  let finished=false;
  const done=value=>{if(finished)return;finished=true;input.remove();resolve(value);};
  input.oncancel=()=>done(null);
  input.onchange=()=>{
    const file=input.files?.[0];if(!file||!file.type.startsWith('image/')||file.size>15*1024*1024)return done(null);
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{try{const canvas=document.createElement('canvas');canvas.width=canvas.height=320;
      const side=Math.min(img.naturalWidth,img.naturalHeight),ctx=canvas.getContext('2d');
      ctx.drawImage(img,(img.naturalWidth-side)/2,(img.naturalHeight-side)/2,side,side,0,0,320,320);
      done(canvas.toDataURL('image/jpeg',.85));}catch{done(null);}finally{URL.revokeObjectURL(url);}};
    img.onerror=()=>{URL.revokeObjectURL(url);done(null);};img.src=url;
  };
  input.style.display='none';document.body.append(input);input.click();
});
