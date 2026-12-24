async function boot(){ const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js');
 env.allowLocalModels=false;env.backends.onnx.wasm.numThreads=1;
 const generate=await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{device:'wasm',dtype:'q8',progress_callback:e=>{if(e.status==='progress'&&e.file.endsWith('.onnx'))postMessage({progress:Math.floor(e.progress)})}});
 self.onmessage=async e=>{
 try{
 const out=await generate(e.data,{max_new_tokens:200,do_sample:false});
 postMessage({value:out[0].generated_text.at(-1).content})
 }catch(err){console.error(err);postMessage({failed:true})}
 };
 postMessage({ready:true});
}
boot().catch(e=>{console.error(e);postMessage({failed:true})});
