import f from"fs"
let[n]=f.globSync("/input/*"),k=r=>r.split("\t")[1]?.replace(/\d+/g,m=>m.padStart(99,0))??"\x7f"
f.writeFileSync(`/output/${n.slice(7,-2)}out`,(f.readFileSync(n)+"").split("\n").sort((x,y)=>k(x)<k(y)?-1:1).join("\n"))