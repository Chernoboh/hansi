(()=>{
const types=[
 ['Игровой персонаж','raubritter-hodrick',5000,'Внешность, одежда, материалы и уровень детализации'],
 ['Аниме-персонаж','anime-blonde',1000,'Стиль, причёска, одежда и особенности мимики'],
 ['Костюм или броня','character-sculpt-costume',200,'Для какой модели нужен костюм? Опишите слои и материалы'],
 ['Отдельный ассет','personal-asset-chair',0,'Что за предмет, какие размеры и материалы?'],
 ['Игровое окружение','the-crossroads-inn',0,'Локация, масштаб, стиль и состав сцены']
]
const d=document.createElement('dialog')
d.id='brief';d.lang='ru';d.setAttribute('aria-label','Заявка на 3D-модель')
document.body.append(d)
const $=s=>d.querySelector(s)
let step=0,k=0,v={},message=''
const money=x=>'$'+x.toLocaleString('ru-RU')
const price=x=>x?'от '+money(x):'По оценке'
const field=(name,title,hint='',kind='input',required=false)=>'<label>'+title+(required?' *':'')+'<'+kind+' name="'+name+'" maxlength="'+(kind==='textarea'?550:180)+'" placeholder="'+hint+'" '+(required?'required':'')+'>'+(kind==='textarea'?'</textarea>':'')+'</label>'
const extras=[['База под будущие наряды',150],['Дополнительный наряд',200],['Face Tracking / ARKit',200],['VRM / VSF / VNyan / Warudo',50]]
const opt=(n,t)=>'<label class="opt"><input type="checkbox" name="'+n+'">'+t+'</label>'
function estimate(){
 const base=types[k][2],rows=['База — '+price(base)]
 let sum=base
 if(k<2){
 if(v.discount){sum*=.9;rows.push('Скидка по согласованию −10%')}
 if(v.use==='Коммерческое'){rows.push('Лицензия +'+money(sum));sum*=2}
 if(v.priority){sum+=base*.3;rows.push('Приоритет +'+money(base*.3))}
 extras.forEach(([t,x],i)=>{if(v['e'+i]){sum+=x;rows.push(t+' +'+money(x))}})
 if(+v.faces){sum+=25*v.faces;rows.push('Выражения × '+v.faces+' +'+money(25*v.faces))}
 }else if(v.use==='Коммерческое')rows.push('Лицензия по согласованию')
 return [rows.join('\n'),k>1&&v.use==='Коммерческое'?'По оценке':price(sum)]
}
function render(){
 const [title,img,base,hint]=types[k]
 const [items,total]=estimate()
 const heads=['Что хотите заказать?',title,'Комплектация','Проверьте заявку']
 let body=''
 if(!step)body=types.map(([t,p,x],i)=>'<button class="pick" data-k="'+i+'" aria-pressed="'+(v.chosen&&i===k?'true':'false')+'"><img alt="" src="./images/'+p+'.png"><span><b>'+t+'</b><small>'+price(x)+'</small></span></button>').join('')
 if(step===1)body='<p>Обязательные поля отмечены звёздочкой.</p>'+field('desc','Описание проекта',hint,'textarea',true)+field('refs','Референсы','Ссылка на папку или подборку')+'<p>Покажите разные ракурсы и крупные планы деталей. Файлы можно приложить в Telegram.</p>'+field('format','Платформа и форматы',k===1?'VRChat, Unity, VRM…':'Unreal Engine, Blender, FBX…')+field('tech','Технические требования','Полигоны, текстуры, риг, физика')+field('date','Желаемый срок','Дата или гибкий срок')+field('budget','Бюджет и валюта','Например, 1 500 USD')
 if(step===2)body=field('nick','Имя или ник','Как к вам обращаться?','input',true)+'<label>Использование<select name="use"><option>Личное</option><option>Стриминг / VTubing</option><option>Коммерческое</option></select></label><p>Для личных проектов и стриминга укажите автора. Коммерческая лицензия +100% от цены модели после скидок без доплат.</p>'+(k<2?'<h3>Дополнения</h3>'+(k===1?'<p>В базе VRChat, риг, физика и 17 выражений VRM.</p>':'')+extras.map(([t,x],i)=>opt('e'+i,t+' +'+money(x))).join('')+opt('priority','Приоритетная очередь +30%')+opt('discount','Запросить скидку 10% для тематического гуманоида')+'<small>Средневековье, тёмное фэнтези или исекай. По согласованию.</small><label>Дополнительные выражения · $25 за каждое<input name="faces" type="number" min="0" max="999" step="1" inputmode="numeric" placeholder="0"></label>':field('extras','Дополнительные пожелания','Варианты материалов, LOD, коллизии…','textarea'))
 if(step===3){
 message=['Заявка · '+title,'Имя: '+v.nick,v.desc,...Object.entries({refs:'Референсы',format:'Платформа и форматы',tech:'Требования',date:'Срок',budget:'Бюджет',use:'Использование',extras:'Пожелания'}).map(([n,t])=>v[n]&&t+': '+v[n]),items,'Предварительно: '+total].filter(Boolean).join('\n')
 body='<pre></pre><p>Стоимость и дату начала согласуем после просмотра материалов. В Telegram проверьте сообщение, приложите файлы и нажмите «Отправить».</p><button type="button" id="copy">Скопировать заявку</button>'
 }
 d.innerHTML='<header><button id="back">'+(step?'Назад':'Закрыть')+'</button><b>Новая заявка</b><span>'+(step+1)+' / 4</span></header><main><nav>'+heads.map((_,i)=>'<i class="'+(i<=step?'on':'')+'"></i>').join('')+'</nav><h2>'+heads[step]+'</h2><form id="request">'+body+'</form></main>'+(step?'<footer><aside>Предварительно <b>'+total+'</b></aside>'+(step===3?'<a target="_blank" rel="noopener noreferrer" class="primary">Открыть Telegram ↗</a>':'<button class="primary" form="request">'+(step===1?'Далее':'Проверить заявку')+'</button>')+'</footer>':'')
 $('#back').onclick=()=>{if(step){step--;render()}else d.close()}
 d.querySelectorAll('.pick').forEach(b=>b.onclick=e=>{e.preventDefault();if(k!==+b.dataset.k)v={nick:v.nick||''};k=+b.dataset.k;v.chosen=true;step++;render()})
 const f=$('form')
 for(const el of f.elements)if(el.name&&el.name in v){if(el.type==='checkbox')el.checked=v[el.name];else el.value=v[el.name]}
 f.oninput=({target:e})=>{v[e.name]=e.type==='checkbox'?e.checked:e.value;e.setCustomValidity(e.required&&!e.value.trim()?'Заполните поле':'');$('aside b').textContent=estimate()[1]}
 f.onsubmit=e=>{e.preventDefault();if(step===1||step===2){step++;render()}}
 if(step===3){
 $('pre').textContent=message
 $('a').href='https://t.me/flanshanna?text='+encodeURIComponent(message)
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(message);$('#copy').textContent='Заявка скопирована'}catch{window.getSelection().selectAllChildren($('pre'));$('#copy').textContent='Скопируйте выделенный текст'}}
 }
 $('main').scrollTop=0
}
document.addEventListener('click',e=>{if(e.target.closest('.briefStart')){render();d.showModal()}})
})()
