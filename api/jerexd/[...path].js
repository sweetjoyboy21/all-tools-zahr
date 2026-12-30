export default async function handler(req,res){
if(!["GET","POST"].includes(req.method))return res.status(405).json({error:"Method not allowed"});
const key=process.env.JEREXD_API_KEY;
const base=(process.env.JEREXD_BASE_URL||"https://api.jerexd.my.id").replace(/\/$/,"");
const parts=Array.isArray(req.query.path)?req.query.path:[];
const endpoint=parts.join("/");
if(!key)return res.status(500).json({error:"JEREXD_API_KEY belum diatur di Vercel."});
if(!endpoint||endpoint.includes("..")||endpoint.includes("\\"))return res.status(400).json({error:"Endpoint tidak valid."});
const target=new URL(`/api/${endpoint}`,base);
if(req.method==="GET")for(const[k,v]of Object.entries(req.query)){if(k==="path"||v===undefined)continue;if(Array.isArray(v))v.forEach(x=>target.searchParams.append(k,x));else target.searchParams.set(k,v)}
target.searchParams.set("apikey",key);
try{
const upstream=await fetch(target,{method:req.method,headers:{Accept:"application/json",...(req.method==="POST"?{"Content-Type":"application/json"}:{}) ,},body:req.method==="POST"?JSON.stringify(req.body||{}):undefined});
const raw=await upstream.text();let data;try{data=JSON.parse(raw)}catch{data=raw}
return res.status(upstream.status).json(data);
}catch(error){return res.status(502).json({error:error.message||"Tidak dapat menghubungi API Jerexd."})}
}
