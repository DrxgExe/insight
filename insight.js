// Public configuration only. Never put server secrets or database passwords here.
;(()=>{
const project = 'https://ajnhvoyzhaharqvbeizi.supabase.co'
const publishable = 'sb_publishable_Gbs7fJ0hZChZO3v13gmffg_27_y0HIY'
const online = location.hostname==='drxgexe.github.io' || location.search==='?online'
let session = null
async function cloud(path, method='GET', body, auth=false) {
  const headers = { apikey: publishable, 'Content-Type':'application/json' }
  if (auth) headers.Authorization = 'Bearer '+session.access_token
  const response = await fetch(project+path, {
    method, headers, body:JSON.stringify(body), signal:AbortSignal.timeout(18000)
  })
  if(!response.ok) {
    if(response.status===401 && auth) location.reload()
    throw Error(document.documentElement.lang==='ru'?'Ошибка запроса. Проверьте доступ и подключение.':'So‘rov bajarilmadi. Kirish huquqi va ulanishni tekshiring.')
  }
  const raw=await response.text()
  return raw ? JSON.parse(raw) : {}
}
async function adminApi(path,data) {
  if(path==='invite'){
    session={access_token:data.token}
    try{
      await cloud('/auth/v1/user','PUT',{password:data.password},true)
    }finally{session=null}
    return
  }
  if(path==='session') return {setup:false,authenticated:false}
  if(path==='login'){
    session=await cloud('/auth/v1/token?grant_type=password','POST',{email:data.email,password:data.password})
    if(session.user.app_metadata.insight_admin!==true){
      session=null
      throw Error(document.documentElement.lang==='ru'?'Нет прав администратора.':'Admin huquqi yo‘q.')
    }
    setTimeout(()=>location.reload(),session.expires_in*1000)
    return
  }
  if(path==='logout') return cloud('/auth/v1/logout','POST',undefined,true)
  if(path==='leads') return cloud('/rest/v1/leads?order=id.desc','GET',undefined,true)
  if(path.startsWith('leads/')) return cloud('/rest/v1/leads?id=eq.'+Number(path.slice(6)),'PATCH',data,true)
  if(path==='copy') return cloud('/rest/v1/rpc/save_copy','POST',data,true)
  throw Error('API')
}
async function readCopy(key){
  if(online){
    const rows=await cloud('/rest/v1/site_copy?select=entries&page=eq.'+encodeURIComponent(key))
    return rows[0]?.entries || {}
  }
  const res=await fetch('/api/copy/'+key)
  if(!res.ok) throw Error('Kontentni yuklab bo‘lmadi.')
  return res.json()
}
function editable(doc){
  const items=[]
  const counts=new Map()
  for(const el of doc.querySelectorAll('main h1,main h2,main h3,main p,main summary,main li,main .service strong,main .service small,main .btn')){
    if(el.closest('form,dialog,.phone-shell,table')) continue
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
    while(walker.nextNode()){
      const node=walker.currentNode
      const original=node.textContent.trim()
      if(!/\p{L}/u.test(original)||items.some(i=>i.node===node)) continue
      const count=counts.get(original)||0
      counts.set(original,count+1)
      items.push({node,original,id:count+':'+original,tag:el.tagName})
    }
  }
  return items
}
window.insight={online,adminApi,readCopy,editable,
  submit:payload=>cloud('/rest/v1/rpc/submit_lead','POST',{payload})
}
})()
