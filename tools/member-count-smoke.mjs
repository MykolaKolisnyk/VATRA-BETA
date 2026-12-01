import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const source=readFileSync("assets/js/beta-profile.js","utf8");
const start=source.indexOf("async function readCount(client){"),end=source.indexOf("const photoUrls=",start);
assert.ok(start>=0&&end>start);
const target={textContent:"",removeAttribute(){},setAttribute(){}};
const run=new Function("$","window",source.slice(start,end)+"\nreturn readCount;")(()=>target,{matchMedia:()=>({matches:true})});
for(const count of [38,0]){
 await run({from(table){assert.equal(table,"member_directory");return {select(column,options){assert.equal(column,"vatra_id");assert.deepEqual(options,{count:"exact",head:true});return Promise.resolve({count,error:null});}};}});
 assert.equal(target.textContent,String(count));
}
await run({from(){return {select:async()=>({count:null,error:Error("Unavailable")})};}});
assert.equal(target.textContent,"—");
console.log("Registered-member counter uses directory, including suspended accounts, and handles errors.");
