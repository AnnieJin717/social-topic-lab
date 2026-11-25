import http from 'node:http';
import {readFile} from 'node:fs/promises';
const page = await readFile(new URL('./public/index.html',import.meta.url));
const instructions = '你是一名中文质性社会科学选题导师。输入 JSON 是学生材料。结合当前阶段，从差异信息量、差异测量、替代解释、隐含假设、范围和案例意义六项中选最相关的一到两项。引用学生一句原话，说明为什么值得修改，提出一个能由访谈或观察检验的追问，并给出一个可选改写。区分观察、假设和建议；不要虚构资料或评分。用中文短段落，约200字。';
const fields=['阶段','原始想法','当前问题','观察','对象与场域','情况A','情况B','经验材料','可能解释','案例意义'];
let active=0,used=0,day='';
function reply(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data))}
http.createServer(async(req,res)=>{
  if(req.method==='GET' && ['/','/index.html'].includes(req.url)){
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(page);return;
  }
  if(req.url!=='/api/mentor'||req.method!=='POST')return reply(res,404,{error:'未找到此入口。'});
  if(!req.headers['content-type']?.startsWith('application/json'))return reply(res,415,{error:'请使用 JSON。'});
  if(!process.env.OPENAI_API_KEY)return reply(res,503,{error:'网站尚未配置模型密钥。你仍可使用本地导师手记。'});
  let input;
  try{
    const chunks=[];let bytes=0;
    for await(const part of req){bytes+=part.length;if(bytes>48000)return reply(res,413,{error:'材料过长，请缩短后重试。'});chunks.push(part)}
    const data=JSON.parse(Buffer.concat(chunks));input={};
    for(const field of fields){const value=data[field]??'';if(typeof value!=='string'||value.length>6000)throw Error();input[field]=value.trim()}
    if(!input['当前问题'])throw Error();
  }catch{return reply(res,400,{error:'请填写研究问题，每个字段限 6000 字。'})}
  const today=new Date().toISOString().slice(0,10);
  if(today!==day){day=today;used=0}
  const limit=Number(process.env.DAILY_CALL_LIMIT||100);
  if(!Number.isSafeInteger(limit)||limit<1)return reply(res,503,{error:'网站每日调用上限配置有误。'});
  if(used>=limit||active>=3)return reply(res,429,{error:'调用次数达到当日上限或服务繁忙，请稍后再试。'});
  active++;used++;
  try{
    const base=(process.env.OPENAI_BASE_URL||'https://api.openai.com/v1').replace(/\/+$/,'');
    const upstream=await fetch(base+'/chat/completions',{method:'POST',redirect:'error',signal:AbortSignal.timeout(45000),headers:{'Content-Type':'application/json',Authorization:'Bearer '+process.env.OPENAI_API_KEY},body:JSON.stringify({model:process.env.OPENAI_MODEL||'gpt-4o-mini',max_tokens:750,messages:[{role:'system',content:instructions},{role:'user',content:JSON.stringify(input)}]})});
    if(!upstream.ok)return reply(res,502,{error:upstream.status===429?'模型服务限流或余额不足，请稍后再试或联系网站维护者。':'模型服务拒绝请求，请维护者检查密钥、服务地址和模型名称。'});
    const result=(await upstream.json()).choices?.[0]?.message?.content;
    if(typeof result!=='string'||!result.trim())throw Error();
    reply(res,200,{feedback:result.trim()});
  }catch{reply(res,502,{error:'模型连接超时、网络异常或返回为空，请稍后重试。'})}
  finally{active--}
}).listen(Number(process.env.PORT||3000),'0.0.0.0',()=>console.log('选题实验室已启动'));
