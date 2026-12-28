const glyphs=[[6, "signal"], [17, "battery"], [20, "bell"], [21, "mail"], [47, "indicator"], [50, "gprs"], [52, "lock"], [71, "radio-on"], [72, "radio-off"], [145, "up"], [146, "down"], [147, "level"], [359, "checked"], [360, "unchecked"], [361, "missed"], [362, "outgoing"], [363, "incoming"], [365, "alarm"], [681, "rise"], [682, "right"], [683, "fall"], [691, "letter"], [692, "opened"], [693, "unsent"], [694, "message"], [695, "draft"], [696, "inbox"], [697, "unknown"], [698, "disc"], [699, "disc-x"], [700, "mobile"], [701, "work"], [702, "home"], [703, "email"], [704, "mobile-grey"], [705, "work-grey"], [706, "home-grey"], [707, "email-grey"], [323, "key-1"], [335, "plain-1"], [324, "key-2"], [336, "plain-2"], [325, "key-3"], [337, "plain-3"], [326, "key-4"], [338, "plain-4"], [327, "key-5"], [339, "plain-5"], [328, "key-6"], [340, "plain-6"], [329, "key-7"], [341, "plain-7"], [330, "key-8"], [342, "plain-8"], [331, "key-9"], [343, "plain-9"], [332, "key-0"], [344, "plain-0"], [333, "key-star"], [345, "plain-star"], [334, "key-hash"], [346, "plain-hash"]]
const $=id=>document.getElementById(id),pages=[
 ['wap','Флажки и списки','lock','Сохранить'],['sms','Ввод текста','letter','Копировать'],
 ['phone','Цифровая клавиатура','mobile','Копировать'],['sound','Ползунки и шкалы','bell','Проверить'],
 ['fields','Поля и кнопки','draft','Проверить'],['iconsPage','Значки ROM','checked','Меню'],['prefs','Темы и шрифты','home','Готово'],['waiting','Индикаторы загрузки','indicator','Пауза']]
const sym=n=>'<i aria-hidden="true" class="c-glyph" data-glyph="'+n+'"></i>'
function time(){$('clock').textContent=new Date().toTimeString().slice(0,5)}
time();setInterval(time,15000)
function popup(t,s){$('popupTitle').textContent=t;$('content').textContent=s;$('popup').showModal()}
let page=0,last=0
function visit(j){
 page=j;if(j>=0)last=j
 pages.forEach(([id],i)=>$(id).hidden=i!==j)
 $('scroll').classList.toggle('catalog',j===-1)
 if(j>=0)$(pages[j][0]).scrollTop=0
 else $('home').scrollTop=0
 $('heading').textContent=j<0?'C110.css':pages[j][1]
 $('path').textContent=j<0?'0.6':'1.'+(j+1)
 $('action').textContent=j<0?'Выбор':pages[j][3]
 $('back').textContent=j<0?'На сайт':'Меню'
 $('scroll').scrollTop=0
 ;[...$('links').children].forEach((el,i)=>el.setAttribute('aria-current',i===last?'page':'false'))
}
pages.forEach(([,t,n],j)=>{const b=document.createElement('button');b.dataset.key=j+1
 const icon=$(pages[j][0]).querySelector('.c-banner').dataset.icon
 b.innerHTML=sym(n)+'<i aria-hidden="true" class="c-icon" data-icon="'+icon+'"></i>'+t;b.onclick=()=>visit(j);$('links').append(b)})
$('back').onclick=()=>page<0?location.assign('index.html'):visit(-1)
$('action').onclick=async()=>{
 if(page===-1)return visit(last)
 if(page===7){
   const paused=!$('waiting').querySelector('.c-spinner').hasAttribute('data-paused')
   $('waiting').querySelectorAll('.c-spinner,.c-orbit').forEach(el=>el.toggleAttribute('data-paused',paused))
   $('action').textContent=pages[7][3]=paused?'Продолжить':'Пауза'
   return
 }
 if([0,3,4].includes(page))return $([ 'profile','','','volumeForm','inputs'][page]).requestSubmit()
 if(page===1||page===2){
 const x=$(page===1?'text':'digits');if(!x.value)return x.focus()
 try{await navigator.clipboard.writeText(x.value);popup('Готово','Скопировано')}catch{x.focus();x.select();popup('Копирование','После закрытия окна выбери «Копировать»');$('popup').onclose=()=>{x.focus();x.select();$('popup').onclose=null}}
 }else visit(-1)
}
$('profile').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);popup('Профиль',f.get('title')+' / '+f.get('bearer')+'. Сохранено до перезагрузки страницы.')}
for(const id of ['inputs','volumeForm'])$(id).onsubmit=e=>{e.preventDefault();popup('Проверено','Данные не отправлены.')}
function count(){let n=$('text').value.length;$('used').textContent=n+' / 160';$('bar').value=n}
$('text').oninput=count;$('message').onreset=()=>setTimeout(count)
function keypad(){
 $('pad').replaceChildren()
 for(const k of '123456789*0#'){
 const b=document.createElement('button');b.setAttribute('aria-label',k)
 b.innerHTML=sym(($('plain').checked?'plain-':'key-')+({'*':'star','#':'hash'}[k]||k))
 b.onclick=()=>{if($('digits').value.length<30)$('digits').value+=k}
 $('pad').append(b)
 }}
keypad();$('plain').onchange=keypad
$('del').onclick=()=>$('digits').value=$('digits').value.slice(0,-1)
$('clear').onclick=()=>$('digits').value=''
function volume(n){n=Math.min(10,Math.max(0,n));for(let id of ['level','slider','vol'])$(id).value=n}
$('up').onclick=()=>volume(+$('slider').value+1);$('down').onclick=()=>volume(+$('slider').value-1)
$('slider').oninput=e=>volume(+e.target.value);$('vol').onchange=e=>volume(Math.round(+e.target.value))
const group=[...document.querySelectorAll('.sound')]
function update(){const n=group.filter(el=>el.checked).length;$('all').checked=n===group.length;$('all').indeterminate=n>0&&n<group.length}
$('all').onchange=e=>{group.forEach(el=>el.checked=e.target.checked);update()}
group.forEach(el=>el.onchange=update);update()
$('volumeForm').onreset=()=>setTimeout(()=>{volume(6);update()})
$('theme').onchange=e=>document.body.dataset.theme=e.target.value
$('size').oninput=e=>document.body.style.setProperty('--c-size',e.target.value+'px')
function resetSize(){$('size').value=Math.round(parseFloat(getComputedStyle(document.body).fontSize))}
resetSize()
$('defaults').onclick=()=>{document.body.dataset.theme=$('theme').value='blue';document.body.style.removeProperty('--c-size');resetSize()}
configure(document.body)
for(const [id,name] of glyphs){
 const b=document.createElement('button');b.innerHTML=sym(name)+'<span>'+id+' / '+name+'</span>'
 b.onclick=()=>{popup('ROM '+id,'');const el=document.createElement('code');el.textContent=sym(name);$('content').innerHTML=sym(name);$('content').append(el)}
 $('icons').append(b)
}
document.addEventListener('keydown',e=>{if($('popup').open||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
 if(page===-1 && !e.altKey && !e.ctrlKey && !e.metaKey){
   const menu=$('links'),cols=getComputedStyle(menu).display==='grid'?4:1
   const step={ArrowLeft:-1,ArrowRight:1,ArrowDown:cols,ArrowUp:-cols}[e.key]
   if(step){
     e.preventDefault()
     const current=[...menu.children].indexOf(document.activeElement)
     const next=((current<0?last:current)+step+pages.length)%pages.length
     menu.children[next].focus()
     return
   }
   if(e.key==='Enter'&&e.target===document.body)return visit(last)
 }
 if(e.key==='Escape'&&!e.defaultPrevented)$('back').click()
 if(page===-1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[1-8]$/.test(e.key))visit(+e.key-1)})
$('links').addEventListener('focusin',e=>{
 if(page!==-1)return
 last=Number(e.target.dataset.key)-1
 ;[...$('links').children].forEach((el,i)=>el.setAttribute('aria-current',i===last?'page':'false'))
})
visit(location.hash==='#waiting'?7:-1)
