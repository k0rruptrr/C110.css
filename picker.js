// Keep the original selects for form submission, defaults and existing change handlers.
(() => {
 const display=document.querySelector('.c110')
 const pickers=[]
 let opened=null
 function close(){
   if(!opened)return
   const {box,list}=opened
   box.setAttribute('aria-expanded','false')
   box.removeAttribute('aria-activedescendant')
   box.removeAttribute('aria-controls')
   list.remove()
   opened=null
 }
 function position(){
   if(!opened)return
   const {box,list}=opened
   const r=box.getBoundingClientRect()
   const below=innerHeight-r.bottom-8, above=r.top-8
   const up=below<list.scrollHeight+2 && above>below
   list.style.maxHeight=Math.max(0,up?above:below)+'px'
   list.style.top=(up?r.top-list.offsetHeight-3:r.bottom+3)+'px'
   list.style.left=Math.max(4,Math.min(r.left,innerWidth-list.offsetWidth-4))+'px'
 }
 function sync(){pickers.forEach(fn=>fn())}
 document.querySelectorAll('select:not([multiple],[size])').forEach((select,n)=>{
   const label=select.closest('label')
   if(!label||select.disabled)return
   const title=label.firstChild.textContent.trim()
   const id='rom-list-'+n
   const box=document.createElement('span')
   box.className='rom-pick'
   box.tabIndex=0
   box.setAttribute('role','combobox')
   box.setAttribute('aria-label',title)
   box.setAttribute('aria-expanded','false')
   box.setAttribute('aria-haspopup','listbox')
   box.style.setProperty('--arrow',getComputedStyle(display).getPropertyValue('--rom-146'))
   const list=document.createElement('div')
   list.className='rom-list'
   list.id=id
   list.setAttribute('role','listbox')
   list.setAttribute('aria-label',title)
   let active=0
   const items=Array.from(select.options,(option,i)=>{
     const item=document.createElement('div')
     item.id=id+'-'+i
     item.setAttribute('role','option')
     item.textContent=option.text
     item.onpointermove=e=>{if(e.pointerType==='mouse')highlight(i)}
     item.onclick=()=>choose(i)
     list.append(item)
     return item
   })
   function highlight(i){
     active=i
     items.forEach((item,j)=>item.classList.toggle('active',i===j))
     box.setAttribute('aria-activedescendant',items[i].id)
     const item=items[i]
     if(item.offsetTop<list.scrollTop)list.scrollTop=item.offsetTop
     else if(item.offsetTop+item.offsetHeight>list.scrollTop+list.clientHeight)
       list.scrollTop=item.offsetTop+item.offsetHeight-list.clientHeight
   }
   function choose(i){
     close()
     box.focus({preventScroll:true})
     if(select.selectedIndex===i)return
     select.selectedIndex=i
     for(const type of ['input','change'])select.dispatchEvent(new Event(type,{bubbles:true}))
   }
   function open(){
     close()
     box.focus({preventScroll:true})
     opened={box,list}
     box.setAttribute('aria-controls',id)
     box.setAttribute('aria-expanded','true')
     list.style.setProperty('--highlight',getComputedStyle(display).getPropertyValue('--c-hot'))
     list.style.width=box.getBoundingClientRect().width+'px'
     items.forEach((el,i)=>el.setAttribute('aria-selected',i===select.selectedIndex))
     document.body.append(list)
     position()
     highlight(select.selectedIndex)
   }
   label.addEventListener('click',e=>{
     e.preventDefault()
     if(opened?.box===box)close()
     else open()
   })
   box.onkeydown=e=>{
     if(e.key==='Tab'){close();return}
     if(e.key==='Escape'){if(opened){e.stopPropagation();close()}return}
     if(e.ctrlKey||e.metaKey)return
     const key=e.key
     if(!['ArrowDown','ArrowUp','Home','End',' ','Enter'].includes(key)&&key.length!==1)return
     e.preventDefault()
     e.stopPropagation()
     const wasOpen=opened?.box===box
     if(!wasOpen)open()
     if(key==='Enter'||key===' '){if(wasOpen)choose(active);return}
     if(key==='Home')highlight(0)
     else if(key==='End')highlight(items.length-1)
     else if(key==='ArrowDown'||key==='ArrowUp')highlight((active+(key==='ArrowDown'?1:-1)+items.length)%items.length)
     else {
       const i=items.findIndex(el=>el.textContent.toLowerCase().startsWith(key.toLowerCase()))
       if(i>=0)highlight(i)
     }
   }
   const refresh=()=>{box.textContent=select.selectedOptions[0]?.text||''}
   select.addEventListener('change',refresh)
   pickers.push(refresh)
   select.before(box)
   select.hidden=true
 })
 document.addEventListener('pointerdown',e=>{
   if(opened&&!opened.list.contains(e.target)&&!opened.box.parentElement.contains(e.target))close()
 },true)
 document.addEventListener('scroll',e=>{if(opened&&e.target!==opened.list)close()},true)
 window.addEventListener('resize',close)
 window.addEventListener('blur',close)
 for(const event of ['pageshow','storage'])window.addEventListener(event,sync)
 document.addEventListener('reset',()=>setTimeout(sync))
 document.getElementById('defaults')?.addEventListener('click',sync)
 sync()
})()
