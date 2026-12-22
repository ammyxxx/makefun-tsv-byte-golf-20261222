import fs from "fs"
let f=fs.readdirSync("/input")[0],k=r=>r.split("\t")[1].replace(/\d+/g,m=>m.padStart(99,0))
fs.writeFileSync("/output/"+f.slice(0,-2)+"out",(fs.readFileSync("/input/"+f)+"").slice(0,-1).split("\n").sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y)).join("\n")+"\n")
