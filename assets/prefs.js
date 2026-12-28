const appearance = (() => {
 const system = matchMedia('(prefers-color-scheme: dark)')
 let mode = 'auto'
 function apply(){
   document.documentElement.dataset.mode = mode === 'auto' ? (system.matches ? 'dark' : 'light') : mode
 }
 function read(){
   try { mode = localStorage.getItem('c110mode') || 'auto' } catch {}
   if(!['auto','light','dark'].includes(mode)) mode='auto'
   apply()
   const select=document.getElementById('mode')
   if(select) select.value=mode
 }
 read()
 system.addEventListener('change',apply)
 window.addEventListener('pageshow',read)
 window.addEventListener('storage',read)
 return select=>{
   select.value=mode
   select.onchange=()=>{
     mode=select.value
     try { localStorage.setItem('c110mode',mode) } catch {}
     apply()
   }
 }
})()
function configure(root){
 const modeSelect=document.getElementById('mode')
 if(modeSelect) appearance(modeSelect)
 const by=id=>document.getElementById(id),theme=by('theme'),face=by('face'),size=by('size')
 let p={}
 try{p=JSON.parse(localStorage.c110prefs)||{}}catch{}
 theme.value=p.theme||'blue';face.value=p.font||'regular'
 if(size&&p.size){size.value=p.size;p.size=size.value}
 function render(){
 root.dataset.theme=p.theme=theme.value
 root.dataset.font=p.font=face.value
 root.style.setProperty('--c-size',p.size?p.size+'px':'')
 try{localStorage.c110prefs=JSON.stringify(p)}catch{}
 }
 theme.onchange=face.onchange=render
 if(size){
 size.oninput=()=>{p.size=size.value;render()}
 by('defaults').onclick=()=>{if(modeSelect){modeSelect.value='auto';modeSelect.onchange()}p={};theme.value='blue';face.value='regular';render();resetSize()}
 }
 render()
}
