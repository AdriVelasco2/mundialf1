import { neon } from '@neondatabase/serverless';
import { requireUser, respond } from '../lib/auth.js';

export default async function handler(req,res){
 if(!process.env.DATABASE_URL)return respond(res,503,{error:'Base de datos no configurada.'});
 const user=await requireUser(req,res);if(!user)return;
 if(!['GET','POST'].includes(req.method))return respond(res,405,{error:'Método no permitido.'});
 try{
  const sql=neon(process.env.DATABASE_URL);
  await sql`CREATE TABLE IF NOT EXISTS notification_receipts (user_id text NOT NULL, achievement_id text NOT NULL, read_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(user_id,achievement_id))`;
  if(req.method==='GET'){const rows=await sql`SELECT achievement_id FROM notification_receipts WHERE user_id=${user.id}`;return respond(res,200,{readIds:rows.map(r=>r.achievement_id)})}
  const ids=req.body?.ids;if(!Array.isArray(ids)||ids.length>5000||ids.some(id=>typeof id!=='string'||id.length>400))return respond(res,400,{error:'Notificaciones no válidas.'});
  if(ids.length)await sql`INSERT INTO notification_receipts (user_id,achievement_id) SELECT ${user.id}, value FROM jsonb_array_elements_text(${JSON.stringify(ids)}::jsonb) ON CONFLICT DO NOTHING`;
  return respond(res,200,{ok:true});
 }catch(error){console.error('Notifications API error:',error);return respond(res,500,{error:'No se pudieron guardar las notificaciones.'})}
}
