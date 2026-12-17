import {createClient} from 'https://esm.sh/@supabase/supabase-js@2'
const env=(s:string)=>Deno.env.get(s)||''
const db=createClient(env('SUPABASE_URL'),env('SUPABASE_SERVICE_ROLE_KEY'))
const headers={'Access-Control-Allow-Origin':'https://sarnatnncc.ca','Access-Control-Allow-Headers':'content-type, authorization, apikey','Cache-Control':'no-store'}
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers})
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{headers})
 if(req.method!=='POST'||req.headers.get('origin')!==headers['Access-Control-Allow-Origin'])return reply({},403)
 try{
 const b=await req.json()
 if(!['chat','draft','mark','verify','health'].includes(b.kind)||JSON.stringify(b).length>45000)return reply({},400)
 const key=false
 if(b.kind==='health')return reply({ready:!!key})
 const faculty=b.kind==='mark'||b.kind==='verify'
 if(faculty){
 const token=req.headers.get('Authorization')?.replace(/^Bearer /,'')
 if(!token)return reply({},401)
 const {data:{user}}=await db.auth.getUser(token)
 if(!user||!(env('RESEARCH_FACULTY_IDS')||'eec2e39d-bd2b-4346-a6f0-b8e606c9d642').split(',').map(x=>x.trim()).includes(user.id))return reply({},403)
 const {data}=await db.from('profiles').select('role').eq('id',user.id).single()
 if(data?.role!=='admin')return reply({},403)
 if(b.kind==='verify')return reply({allowed:true})
 }
 return reply({localOnly:true},403)
 }catch{return reply({},400)}
})
