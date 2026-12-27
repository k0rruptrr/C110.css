function configure(root){
 const by=id=>document.getElementById(id),theme=by('theme'),face=by('face'),size=by('size')
 let p={}
 try{p=JSON.parse(localStorage.c110prefs)||{}}catch{}
 theme.value=p.theme||'blue';face.value=p.font||'regular'
 if(size&&p.size)size.value=p.size
 function render(){
 root.dataset.theme=p.theme=theme.value
 root.dataset.font=p.font=face.value
 root.style.setProperty('--c-size',p.size?p.size+'px':'')
 try{localStorage.c110prefs=JSON.stringify(p)}catch{}
 }
 theme.onchange=face.onchange=render
 if(size){
 size.oninput=()=>{p.size=size.value;render()}
 by('defaults').onclick=()=>{p={};theme.value='blue';face.value='regular';render();resetSize()}
 }
 render()
}
