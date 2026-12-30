// ASCII case swap, byte-wise (non-ASCII bytes untouched).
import{mkdirSync as M,readdirSync as R,readFileSync as F,writeFileSync as W}from"node:fs";
import{join as J}from"node:path";
const s=(b:Buffer)=>{for(let i=0;i<b.length;i++){let c=b[i]!;if(c>64&&c<91||c>96&&c<123)b[i]=c^32}return b.length&&b[b.length-1]!=10?Buffer.concat([b,Buffer.from("\n")]):b};
let d=process.env.MAKEFUN_INPUT_DIR??"/input",o=process.env.MAKEFUN_OUTPUT_DIR??"/output",f:string|undefined;
try{f=R(d).filter(x=>x.endsWith(".in")).sort()[0]}catch{}
if(f){M(o,{recursive:true});W(J(o,f.slice(0,-3)+".out"),s(F(J(d,f))))}else{let a:Buffer[]=[];process.stdin.on("data",(c:Buffer)=>a.push(c));process.stdin.on("end",()=>process.stdout.write(s(Buffer.concat(a))))}
