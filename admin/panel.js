const $=id=>document.getElementById(id)
const langUI=localStorage.getItem('crmLang')==='uz'?'uz':'ru'
document.documentElement.lang=$('ui').value=$('language').value=langUI
const t=(uz,ru)=>langUI==='ru'?ru:uz
$('ui').onchange=()=>{
  if(dirty&&!confirm(t('O‘zgarishlar bekor qilinsinmi?','Сбросить изменения?'))){$('ui').value=langUI;return}
  localStorage.setItem('crmLang',$('ui').value)
  location.reload()
}
document.querySelector('#desk a').href='../'+langUI+'/#brief'
if(langUI==='ru'){
  const labels={'Lokal CRM':'Локальная CRM','Chiqish':'Выйти','Admin paroli':'Пароль','Parolni takrorlang':'Повторите пароль','Kirish':'Войти','Arizalar':'Заявки','Sayt kontenti':'Контент сайта','Brifni ochish ↗':'Открыть бриф ↗','Barcha holatlar':'Все статусы','Yangilash':'Обновить','Sahifani ochish ↗':'Открыть страницу ↗','Saqlash':'Сохранить','Holat':'Статус','Ichki izoh':'Заметка','Ism, telefon yoki vazifa':'Имя, телефон или задача','Kamida 12 ta belgi':'Не менее 12 символов','Qidiruv':'Поиск','Til':'Язык','Sahifa':'Страница','Yopish':'Закрыть'}
  document.title='Insight | Заявки'
  for(const el of document.querySelectorAll('body *')){
    for(const node of el.childNodes) if(node.nodeType===3 && labels[node.data]) node.data=labels[node.data]
    for(const name of ['placeholder','aria-label']) if(labels[el.getAttribute(name)]) el.setAttribute(name,labels[el.getAttribute(name)])
  }
}
const dialog=document.querySelector('dialog')
const inviteParams=new URLSearchParams(location.hash.slice(1))
let invite=insight.online && ['invite','recovery'].includes(inviteParams.get('type')) && inviteParams.get('access_token')
if(invite) history.replaceState(null,'',location.pathname)
const states={new:[t('Yangi','Новые'),'#ff819e'],contact:[t('Aloqada','В работе'),'#ffd496'],won:[t('Mijoz bo‘ldi','Стали клиентами'),'#81e9c3'],lost:[t('Rad etildi','Отказ'),'#bcb5d5']}
let leads=[],setup=false,current
for(const [key,[title]] of Object.entries(states)){
  for(const id of ['filter','status']) $(id).add(new Option(title,key))
}
async function api(path,data){
  if(insight.online) return insight.adminApi(path,data)
  const res=await fetch('/api/'+path,data?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}:{})
  if(res.status===401 && path!=='login') location.reload()
  if(!res.ok) throw Error(res.status===429?t('Bir daqiqadan so‘ng qayta urinib ko‘ring.','Повторите через минуту.'):res.status===401?t('Parol noto‘g‘ri.','Неверный пароль.'):t('So‘rov bajarilmadi. Lokal serverni tekshiring.','Ошибка запроса. Проверьте локальный сервер.'))
  return res.json()
}
function add(parent,tag,text){
  const el=document.createElement(tag)
  el.textContent=text
  parent.append(el)
  return el
}
function render(){
  $('list').replaceChildren()
  const q=$('search').value.trim().toLowerCase()
  for(const item of leads){
    if($('filter').value && $('filter').value!==item.status) continue
    if(![item.name,item.contact,item.task,item.source].join(' ').toLowerCase().includes(q)) continue
    const row=add($('list'),'button','')
    row.className='row'
    row.style.setProperty('--tone',states[item.status][1])
    add(row,'strong',item.name)
    add(row,'small',item.contact)
    add(row,'small',item.source||item.page)
    add(row,'span',states[item.status][0])
    add(row,'small',new Date(item.created).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'}))
    row.onclick=()=>{
      current=item.id
      for(const key of ['contact','task']) $(key).textContent=item[key]
      $('person').textContent=item.name
      $('delivery').textContent=insight.online?'Email: '+({pending:t('navbatda','в очереди'),sending:t('yuborilmoqda','отправляется'),accepted:t('FormSubmit qabul qildi','принято FormSubmit'),failed:t('xatolik','ошибка')}[item.delivery]||item.delivery):t('Lokal sinov: email yuborilmaydi','Локальный тест: письма не отправляются')
      $('source').textContent=[item.page,item.source,item.medium,item.campaign,item.term,item.content].filter(Boolean).join(' / ')
      $('note').value=item.note
      $('status').value=item.status
      $('problem').textContent=''
      dialog.showModal()
    }
  }
}
async function refresh(){
  $('error').textContent=''
  try{
    leads=await api('leads')
    $('totals').replaceChildren()
    for(const [key,[label,color]] of Object.entries(states)){
      const box=add($('totals'),'div',label)
      box.style.setProperty('--tone',color)
      add(box,'b',leads.filter(row=>row.status===key).length)
    }
    render()
  }catch(err){$('error').textContent=err.message}
}
$('search').oninput=render
$('filter').onchange=render
$('refresh').onclick=refresh
$('close').onclick=()=>dialog.close()
$('edit').onsubmit=async event=>{
  event.preventDefault()
  try{
    await api('leads/'+current,{status:$('status').value,note:$('note').value})
    dialog.close()
    await refresh()
  }catch(err){$('problem').textContent=err.message}
}
$('logout').onclick=async()=>{
  try{await api('logout',{});location.reload()}catch(err){$('error').textContent=err.message}
}
$('login').onsubmit=async event=>{
  event.preventDefault()
  const password=$('password').value
  if(setup && password!==$('confirmation').value){
    $('error').textContent=t('Parollar mos kelmadi.','Пароли не совпадают.')
    return
  }
  try{
    if(invite){
      await api('invite',{token:invite,password})
      location.reload()
      return
    }
    await api('login',{password,setup,email:$('email').value.trim()})
    $('login').reset()
    $('login').hidden=true
    $('desk').hidden=$('logout').hidden=false
    await refresh()
  }catch(err){$('error').textContent=err.message}
}
api('session').then(session=>{
  if(session.authenticated){
    $('desk').hidden=$('logout').hidden=false
    return refresh()
  }
  setup=session.setup||Boolean(invite)
  if(insight.online&&!invite){
    $('mode').textContent='Online CRM'
    $('mailLabel').hidden=false
    $('email').required=true
    $('password').minLength=1
    $('password').placeholder=''
  }
  $('title').textContent=setup?t('Admin parolini yarating','Создайте пароль'):t('Admin panelga kirish','Вход в панель')
  $('password').autocomplete=setup?'new-password':'current-password'
  $('repeat').hidden=!setup
  $('login').hidden=false
}).catch(err=>{$('error').textContent=err.message})
window.onpageshow=e=>{if(e.persisted) location.reload()}

const pages=['home','services','cases','about','insights','contacts','pricing','privacy','marketing-partner','smm','performance','seo','web-automation','branding','production','ai','insights/lead-quality','insights/reels','insights/crm']
for(const slug of pages) $('pages').add(new Option(slug==='home'?t('Bosh sahifa','Главная'):slug,slug))
let key,dirty=false
function lock(state){
  for(const id of ['save','language','pages','back']) $(id).disabled=state
  $('fields').inert=state
}
async function loadCopy(){
  if(dirty && !confirm(t('Saqlanmagan o‘zgarishlar bekor qilinsinmi?','Отменить изменения?'))){
    const [lang,...slug]=key.split('/')
    $('language').value=lang
    $('pages').value=slug.join('/')
    return
  }
  lock(true)
  dirty=false
  const lang=$('language').value,slug=$('pages').value
  key=lang+'/'+slug
  $('preview').href='../'+lang+'/'+(slug==='home'?'':slug+'/')+'index.html'
  $('fields').replaceChildren()
  $('notice').textContent=t('Yuklanmoqda…','Загрузка…')
  try{
    const [res,entries]=await Promise.all([fetch($('preview').href),insight.readCopy(key)])
    if(!res.ok) throw Error()
    const doc=new DOMParser().parseFromString(await res.text(),'text/html')
    for(const {id,original,tag} of insight.editable(doc)){
      const group=add($('fields'),'label','')
      const head=add(group,'div','')
      head.className='line'
      add(head,'small',tag)
      const reset=add(head,'button',t('Asliga qaytarish','Восстановить оригинал'))
      const field=add(group,'textarea','')
      field.value=entries[id]??original
      field.dataset.id=id
      field.dataset.original=original
      field.maxLength=3000
      field.rows=Math.min(9,Math.ceil(original.length/60)+1)
      reset.onclick=()=>{field.value=original;field.oninput()}
      field.oninput=()=>{dirty=true;$('notice').textContent=t('Saqlanmagan o‘zgarishlar','Есть несохранённые изменения')}
    }
    $('notice').textContent=doc.title
  }catch{
    $('notice').textContent=t('Sahifani yuklab bo‘lmadi.','Не удалось загрузить страницу.')
  }finally{lock(false);$('save').disabled=!$('fields').childElementCount}
}
$('openCopy').onclick=()=>{$('desk').hidden=true;$('cms').hidden=false;loadCopy()}
$('back').onclick=()=>{
  if(dirty&&!confirm(t('O‘zgarishlarni saqlamasdan chiqasizmi?','Выйти без сохранения?'))) return
  dirty=false
  $('desk').hidden=false
  $('cms').hidden=true
  refresh()
}
$('pages').onchange=$('language').onchange=loadCopy
$('save').onclick=async()=>{
  const changes={}
  for(const field of $('fields').querySelectorAll('textarea')){
    if(!field.value.trim()){field.focus();$('notice').textContent=t('Bo‘sh matnni to‘ldiring.','Заполните пустое поле.');return}
    if(field.value.trim()!==field.dataset.original) changes[field.dataset.id]=field.value.trim()
  }
  lock(true)
  try{
    await api('copy',{page_key:key,changes})
    dirty=false
    $('notice').textContent=t('Saqlandi','Сохранено')
  }catch(err){$('notice').textContent=err.message}
  finally{lock(false)}
}
