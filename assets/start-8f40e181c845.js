// This script is the whole launcher. The host page never has to load Three.js.
;(()=>{
 const problem=document.querySelector('#problem')
 function fail(label){
  problem.textContent=label
  const button=document.createElement('button')
  button.textContent='重新载入';button.style.cssText='margin:20px auto 0;border:1px solid #ffffff70;padding:10px 18px;border-radius:25px;background:#0b18285c;font-size:13px'
  button.onclick=()=>location.reload();problem.appendChild(button)
 }
 if(location.protocol==='file:'){
  problem.textContent='网站版请通过 HTTP 打开，离线请用单文件版'
  return
 }
 const script=document.createElement('script')
 script.onerror=()=>fail('游戏文件载入失败')
 script.src="./assets/campus-1245e5414a17.js"
 try{script.fetchPriority='high'}catch(e){}
 document.head.appendChild(script)
 const params=new URLSearchParams(location.search)
 const compact=params.get('textures')==='small'||/iPhone|iPad/.test(navigator.userAgent)
 const art=window.art=compact?{"ash":"./assets/ash-s-7cf599862de1.webp","ashlar":"./assets/ashlar-s-a2bebf4b0cc8.webp","aspen":"./assets/aspen-ccf88e69a548.webp","bark":"./assets/bark-s-5f7156873a4e.webp","cement":"./assets/cement-s-08eeab58994a.webp","dressed":"./assets/dressed-s-fdfd82194960.webp","dusk":"./assets/dusk-s-56f23f553257.webp","globe":"./assets/globe-s-4dbb23ac2569.webp","granite":"./assets/granite-s-95d292c8d162.webp","grass":"./assets/grass-s-da747476098d.webp","lawn":"./assets/lawn-s-bc3dc759ef36.webp","macadam":"./assets/macadam-s-ee0dd4ae274d.webp","oak":"./assets/oak-s-6a6ff3787bab.webp","path":"./assets/path-s-8256c1a429b0.webp","plaster":"./assets/plaster-s-30e0da3e8a43.webp","rock":"./assets/rock-s-1bc7d498db80.webp","sky":"./assets/sky-s-838c65c07535.webp","stage":"./assets/stage-s-de4113ae479d.webp","stone":"./assets/stone-s-0e105f6dfe5e.webp","tile":"./assets/tile-s-698fc97a0dbd.webp","reflections":"./assets/reflections-s-0efd16e8a3d2.webp"}:{"ash":"./assets/ash-56e000a14fd3.webp","ashlar":"./assets/ashlar-c8c7e4dab23c.webp","aspen":"./assets/aspen-ccf88e69a548.webp","bark":"./assets/bark-a63654933cbe.webp","cement":"./assets/cement-8109a6204ea2.webp","dressed":"./assets/dressed-7948b17c0b4f.webp","dusk":"./assets/dusk-d36ec67895e1.webp","globe":"./assets/globe-8067379c60b7.webp","granite":"./assets/granite-96380a2a89ac.webp","grass":"./assets/grass-1900604623f2.webp","lawn":"./assets/lawn-e694ab8983be.webp","macadam":"./assets/macadam-368c3ee84f4a.webp","oak":"./assets/oak-2b114aaf63c8.webp","path":"./assets/path-212aa5cd44bd.webp","plaster":"./assets/plaster-73bea8e48a3e.webp","rock":"./assets/rock-d2da77ace36b.webp","sky":"./assets/sky-01d4279e927e.webp","stage":"./assets/stage-9f14312b894d.webp","stone":"./assets/stone-c6d99fab5857.webp","tile":"./assets/tile-bc6792c30e7f.webp","reflections":"./assets/reflections-d70a2abe5f9d.webp"}
 window.lightAssets=compact
 const cancel=new AbortController()
 const stop=setTimeout(()=>cancel.abort(),13000)
 window.ambientField=fetch("./assets/lighting-625237149c59.json",{signal:cancel.signal}).then(response=>response.ok?response.json():null).catch(()=>null).finally(()=>clearTimeout(stop))
 window.preloadImages={}
 for(const [key,url] of Object.entries(art)){
  const im=new Image()
  im.decoding='async';setTimeout(()=>im.src=url,50)
  window.preloadImages[key]=im
 }
})()
