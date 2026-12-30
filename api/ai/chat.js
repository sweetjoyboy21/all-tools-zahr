export default async function handler(req,res){
if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
const key=process.env.OPENROUTER_API_KEY;
if(!key)return res.status(500).json({error:"OPENROUTER_API_KEY belum diatur di Vercel."});
const{messages,model}=req.body||{};
if(!Array.isArray(messages)||!messages.length||!model)return res.status(400).json({error:"messages dan model wajib diisi."});
try{
const upstream=await fetch("https://openrouter.ai/api/v1/chat/completions",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json","HTTP-Referer":process.env.APP_URL||"https://all-tools-zahr.vercel.app","X-Title":"All Tools Zahr"},body:JSON.stringify({model,messages,temperature:0.7})});
const raw=await upstream.text();let data;try{data=JSON.parse(raw)}catch{data={error:{message:raw||"Respons AI tidak valid."}}}
return res.status(upstream.status).json(data);
}catch(error){return res.status(502).json({error:error.message||"Tidak dapat menghubungi layanan AI."})}
}
