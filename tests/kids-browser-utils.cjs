exports.settle=async page=>page.evaluate(async()=>{
 await document.fonts.ready;
 await Promise.all([...document.images].map(image=>image.decode().catch(()=>{})));
 const failed=[...document.images].filter(image=>!image.naturalWidth).map(image=>image.getAttribute('src'));
 if(failed.length)throw Error('Images did not load: '+failed.join(', '));
 await Promise.all((document.querySelector('#kids-app')?.getAnimations({subtree:true})??[]).map(animation=>animation.finished.catch(()=>{})));
});
