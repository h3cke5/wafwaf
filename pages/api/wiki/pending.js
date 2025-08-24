import { getDB } from "../../../lib/db";
function isAuth(req){const t=req.headers["x-admin-token"]||req.query.token;return t&&t===process.env.ADMIN_TOKEN;}
export default async function handler(req,res){
  if(req.method!=="GET") return res.status(405).end();
  if(!isAuth(req)) return res.status(401).json({error:"Não autorizado"});
  const db = await getDB();
  const items = await db.collection("wikis").find({status:"pending"}).sort({createdAt:1}).toArray();
  res.status(200).json({ok:true,items});
}
