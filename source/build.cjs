const fs=require('fs')
const read=name=>fs.readFileSync(__dirname+'/'+name)
const html=read('page.html').toString().replace('{{styles.css}}',()=>read('styles.css').toString()).replace('{{lenis.js}}',()=>read('lenis.js').toString()).replace('{{season.js}}',()=>read('season.js').toString()).replace('{{app.js}}',()=>read('app.js').toString()).replace(/{{([\w.-]+)}}/g,(_,name)=>{
const asset=read('assets/'+name)
if(name.endsWith('.json'))return asset.toString()
const mime={jpg:'image/jpeg',png:'image/png',woff2:'font/woff2',webp:'image/webp'}[name.split('.').pop()]
return (mime?'data:'+mime+';base64,':'')+asset.toString('base64')
})
fs.writeFileSync(__dirname+'/../index.html',html)
