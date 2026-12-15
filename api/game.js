import {db} from "hatchable";
export const access = "public";
export default async function(req,res){res.setHeader('Access-Control-Allow-Origin','https://hameed366.github.io');let id=req.query.id;if(!/^[0-9a-f-]{36}$/i.test(id||""))return res.status(400).json({error:"Invalid link"});const {rows}=await db.query("SELECT config FROM games WHERE id=$1::uuid",[id]);res.json(rows[0]?.config||null)}