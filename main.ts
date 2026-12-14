y=require('fs'),[c]=y.globSync('/input/*')
y.writeFileSync(c.replace(/in/g,'out'),(''+y.readFileSync(c)).replace(/(.)\1*/g,y=>y.length+y[0]).replace(/.+\n/,''))