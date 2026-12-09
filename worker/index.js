export default {async fetch(req, env) {
 const origin=req.headers.get('Origin'); const cors={'Access-Control-Allow-Origin':env.ALLOWED_ORIGIN,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, Authorization','Vary':'Origin','Cache-Control':'no-store'};
 const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json'}});
 if(origin!==env.ALLOWED_ORIGIN)return json({error:'Origen no autorizado'},403);
 if(req.method==='OPTIONS')return new Response(null,{headers:cors});
 if(req.method!=='POST'||new URL(req.url).pathname!=='/generate')return json({error:'Ruta no disponible'},404);
 if(!env.STUDIO_TOKEN||req.headers.get('Authorization')!==`Bearer ${env.STUDIO_TOKEN}`)return json({error:'Código de acceso incorrecto'},401);
 if(!env.GEMINI_API_KEY)return json({error:'API no configurada'},503);
 try {
 const raw=await req.text();if(raw.length>12000000)return json({error:'Imagen demasiado grande'},413);
 const {photo,base,choices}=JSON.parse(raw); const allowed=['Duende','Reno','Santa','Pijama','Invernal','Kawaii'];
 if(!Array.isArray(choices)||choices.length<1||choices.length>6||choices.some(x=>!allowed.includes(x)))return json({error:'Vestuario inválido'},400);
 const part=s=>{const m=/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(s);if(!m)throw Error('Imagen inválida');return {inlineData:{mimeType:'image/'+m[1],data:m[2]}}};
 const prompt=`Edit the SECOND image, the fixed Christmas snow globe template, inserting ${choices.length} full body premium collectible chibi 3D figurines based on the people in the FIRST photo, ordered left to right. Preserve recognizable facial features, hair, skin tone, age and relative heights. Costumes in order: ${choices.join(', ')}. Duende: green red elf; Reno: plush reindeer hood and red scarf; Santa: red white suit; Pijama: cream red snowflake pajamas; Invernal: teal coat cream knit hat red scarf; Kawaii: fluffy sheep hood black outfit toy. Place figures inside globe, natural shadows. Keep exact template framing, white Polaroid, wood plaque Novena de Aguinaldos 2026, snowy forest and empty snow below plaque for later text. No extra text. Return vertical image only.`;
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(env.GEMINI_MODEL)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':env.GEMINI_API_KEY},body:JSON.stringify({contents:[{parts:[{text:prompt},part(photo),part(base)]}],generationConfig:{responseModalities:['TEXT','IMAGE'],imageConfig:{aspectRatio:'9:16'}}})});
 if(!r.ok)return json({error:`Proveedor IA: HTTP ${r.status}. Revisa modelo, cuota y facturación.`},502);
 const d=await r.json();const img=d.candidates?.flatMap(c=>c.content?.parts||[]).find(p=>p.inlineData?.data)?.inlineData;
 if(!img)return json({error:'El proveedor no devolvió imagen'},502);
 return json({image:`data:${img.mimeType};base64,${img.data}`});
 }catch(e){return json({error:'No se pudo procesar la solicitud'},400)}
}};
