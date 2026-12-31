import{readdirSync as r,readFileSync as f,writeFileSync as w}from"fs"
let n=r("/input")[0]
w("/output/"+n.slice(0,-3)+".out",f("/input/"+n,"utf8").replace(/[a-z]/gi,c=>c<="Z"?c.toLowerCase():c.toUpperCase()).replace(/\n*$/,"\n"))
