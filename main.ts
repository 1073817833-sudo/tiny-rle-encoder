r=require('fs'),d=r.readdirSync('/input')[0],a=r.readFileSync('/input/'+d,'utf8').split('\n')
r.mkdirSync('/output',{recursive:!0}),r.writeFileSync('/output/'+d.slice(0,-2)+'out',a.slice(1,+a[0]+1).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n')
