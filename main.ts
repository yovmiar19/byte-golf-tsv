k=x=>x.split('	')[1].replace(/\d+/g,d=>d.padStart(99,0))
f=require('fs'),p=f.globSync('/input/*')[0],r=`${f.readFileSync(p)}`.split(`
`),r.pop(),r.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)),f.writeFileSync(`/output/${p.slice(7,-2)}out`,r.join(`
`)+`
`)