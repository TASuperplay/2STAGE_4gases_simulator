importScripts('core.js');self.onmessage=e=>{try{self.postMessage(optimize(e.data))}catch(err){self.postMessage({error:err.message})}};
