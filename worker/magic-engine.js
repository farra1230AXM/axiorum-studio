// Magic Engine V0.5.0 — pure request builder; integrate into existing deployed worker.
// Does not change authentication, D1 accounting, or generation limits.
export async function buildMagicParts({photo,base,choices,preferences=[]}) {
 const allowed=['Duende','Reno','Santa','Pijama','Invernal','Kawaii'];
 if(!Array.isArray(choices)||choices.length<1||choices.length>6||choices.some(x=>!allowed.includes(x))) throw Error('Vestuario inválido');
 const part=s=>{const m=/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(s);if(!m)throw Error('Imagen inválida');return {inlineData:{mimeType:'image/'+m[1],data:m[2]}}};
 const people=choices.map((style,i)=>({style,gender:preferences[i]?.gender==='Niña'?'Niña':'Niño'}));
 const prompt='Create exactly '+people.length+' premium collectible full-body 3D chibi figurines INSIDE the snow globe in image 2. Image 1 is the sole identity reference. Match participants left to right, preserving recognizable facial features, hair, skin tone, apparent age, glasses and relative height. Do not substitute identities or add people. The following numbered reference images define wardrobe and rendering style only, never faces or ages. Preserve original garment colors. Keep the second image composition, transparent glass, village, snowy forest, wooden base, existing Novena de Aguinaldos 2026 inscription and white Polaroid border. Leave snow below the base blank for programmatic signature. No new text, no extra figures, no crop. Natural contact shadows, warm golden light, coherent scale. Output vertical 9:16 image. Participant mapping: '+people.map((p,i)=>(i+1)+': '+p.style+', '+p.gender).join('; ');
 const parts=[{text:prompt},part(photo),part(base)];
 const root='https://farra1230axm.github.io/axiorum-studio/assets/characters/';
 for(let i=0;i<people.length;i++){const p=people[i];const url=root+p.style.toLowerCase()+'-'+(p.gender==='Niña'?'girl':'boy')+'.webp';const r=await fetch(url);if(!r.ok)throw Error('Referencia visual no disponible');const bytes=new Uint8Array(await r.arrayBuffer());if(bytes.length>500000)throw Error('Referencia demasiado grande');let binary='';for(let j=0;j<bytes.length;j+=8192)binary+=String.fromCharCode(...bytes.subarray(j,j+8192));parts.push({text:'Wardrobe reference for participant '+(i+1)+' only.'},{inlineData:{mimeType:'image/webp',data:btoa(binary)}});}
 return parts;
}
