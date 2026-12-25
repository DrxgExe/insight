import {mkdirSync,writeFileSync} from 'node:fs'
import {services,articles} from './content.mjs'
const origin = (process.env.SITE_URL || 'https://drxgexe.github.io/insight').replace(/\/$/,'')
const email = 'insight.agency.uz@gmail.com'
const urls = []
const save = (path,body)=>{
  mkdirSync(path.includes('/')?path.slice(0,path.lastIndexOf('/')):'.',{recursive:true})
  writeFileSync(path,body+'\n')
}
const logo = 'Insight%20Marketing%20HUB.PNG'
const brand = 'Insight Marketing Hub'
const escape = s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
for(const lang of ['ru','uz']){
 const ru=lang==='ru'
 const t=s=>s.split('|')[ru?0:1]??s
 const catalog=services.map(row=>row.map(t))
 const posts=articles.map(row=>row.map(t))
 const clients=[
   ['nur','NUR','Жилой комплекс Namuna Development|Namuna Development turar joy majmuasi'],
   ['maff','MAFF','Ламинат и двери|Laminat va eshiklar'],
   ['asu','ASU','Ассоциация строителей Узбекистана|O‘zbekiston quruvchilar assotsiatsiyasi'],
   ['rulman','Rulman','Промышленный B2B|Sanoat B2B'],
   ['sensations','Sensations','Sensations'],
   ['azmol','AZMOL','Смазочные материалы|Moylash materiallari']
 ]
 const titles={'':'Главная|Bosh sahifa',services:'Услуги|Xizmatlar',cases:'Кейсы|Keyslar',about:'Агентство|Agentlik',insights:'Insights',contacts:'Контакты|Aloqa',pricing:'Тарифы|Tariflar',privacy:'Обработка данных|Ma’lumotlarni qayta ishlash','thank-you':'Заявка принята|Ariza qabul qilindi','404':'Страница не найдена|Sahifa topilmadi'}
 for(const [id,name] of [...catalog,...posts.map(([id,,name])=>['insights/'+id,name])]) titles[id]=name
 const label=id=>t(titles[id])
 const path=(id,l=lang)=>l+'/'+(id?id+'/':'')
 for(const id of Object.keys(titles)){
 const error=id==='404'
 const base='../'.repeat(path(id).split('/').length-1)
 const href=(key,l=lang)=>base+path(key,l)+'index.html'
 const link=(key,text=label(key),cls='')=>`<a class="${cls}" href="${href(key)}">${text}</a>`
 const brief=t('Обсудить проект|Loyihani muhokama qilish')
 const cta=(text=brief)=>`<a class="btn primary" href="#brief">${text} &#8599;</a>`
 const buttons=(a,b='services')=>`<div class="hero-actions">${cta(a)}${link(b,label(b)+' &rarr;','btn secondary')}</div>`
 const intro=(title,copy,tag='h2')=>`<${tag}>${title}</${tag}><p class="lead">${copy}</p>`
 const section=(body,cls='',anchor='')=>`<section class="${cls}" ${anchor?'id="'+anchor+'"':''}><div class="section">${body}</div></section>`
 const grid=(cards,n=3)=>`<div class="grid cols${n}">${cards.join('')}</div>`
 const curve='M12 27 C42 27 42 78 76 67 S103 30 134 52 S163 118 202 91 S231 109 268 113'
 const series=[38,61,43,87,56,79,101,69,96,122,91,112]
 const bars=series.map((h,i)=>`<rect x="${12+i*22}" y="${142-h}" width="14" height="${h}" rx="5"/>`).join('')
 const plots=[
   `<defs><clipPath id="bars">${bars}</clipPath></defs>`+
   series.map((h,i)=>`<g class="grow" style="--i:${i}"><rect x="${12+i*22}" y="12" width="14" height="130" rx="5" fill="currentColor" opacity=".09"/><rect x="${12+i*22}" y="${142-h}" width="14" height="${h}" rx="5"/><path d="M${15+i*22} ${144-h}h8" stroke="#fff" stroke-width="2"/></g>`).join('')+
   '<g clip-path="url(#bars)"><rect class="beam" width="26" height="150" fill="white" opacity=".48"/></g>',
   `<path d="${curve} V144H12Z" opacity=".17"/><path d="M12 50Q75 12 129 98T268 72" stroke="#ffbd97" fill="none" opacity=".55" stroke-dasharray="4 5"/>
   <path class="ink" d="${curve}" fill="none" stroke="currentColor" stroke-width="4" pathLength="1"/>
   <path class="pulse" d="${curve}" fill="none" stroke="white" stroke-width="3" pathLength="1" stroke-dasharray="0 1"/>`+
   [[12,27],[76,67],[134,52],[202,91],[268,113]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#17151d" stroke="white" stroke-width="2"/>`).join(''),
   [236,180,124,68].map((w,i)=>`<g transform="translate(140 ${17+i*35})"><g class="layer" style="--i:${i}"><path d="M${-w/2} 0 h${w} l-20 23 Q0 37 ${20-w/2} 23Z" stroke="#ffbde444"/><ellipse rx="${w/2}" ry="9" fill="#601740" stroke="#ffd8eb"/><ellipse rx="${w/2-6}" ry="6" opacity=".68"/></g></g>`).join('')+
   [-1,-.5,0,.5,1].map(k=>`<path class="cascade" d="M${140+k*103} 13 L${140+k*14} 146" stroke="#fff" stroke-width="2" stroke-dasharray="3 33" stroke-linecap="round"/>`).join(''),
   '<circle class="halo" cx="140" cy="80" r="76" stroke="#fff2ce" opacity=".72" fill="none" stroke-width="4" stroke-dasharray="1 6"/>'+
   [62,44,26].map((r,i)=>`<g transform="translate(140 80) rotate(-90)" fill="none" stroke-width="12"><circle r="${r}" stroke="currentColor" opacity=".14"/><circle class="arc" style="--i:${i};--length:${.82-.16*i}" r="${r}" stroke="url(#tone3)" stroke-linecap="round" pathLength="1"/><circle class="pulse" r="${r}" stroke="white" stroke-width="1.6" pathLength="1" stroke-dasharray="0 1"/></g>`).join('')+
   '<path d="M134 86l12-12m-10 0h10v10" fill="none" stroke="white" stroke-width="2"/>'
 ]
 const chart=i=>`<div class="chart"><svg viewBox="0 0 280 160" aria-hidden="true">
 <defs><linearGradient id="tone${i}" x2="0" y2="1"><stop stop-color="var(--shine)"/><stop offset=".46" stop-color="currentColor"/><stop offset="1" stop-color="var(--base)"/></linearGradient>
 <pattern id="grid${i}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".95" fill="currentColor" opacity=".34"/></pattern></defs>
 <rect width="280" height="160" fill="url(#grid${i})"/><g class="data" fill="url(#tone${i})">${plots[i]}</g></svg>
 <span>${t('Иллюстрация|Namuna')}</span></div>`
 const cards=(rows,n,kind='')=>grid(rows.map(([name,copy],i)=>`<article class="tile ${kind}">${n===4?chart(i):''}${n===4?'<b class="figure">'+values[i+1][2]+'</b>':'<b class="index">0'+(i+1)+'</b>'}<h3>${t(name)}</h3><p>${t(copy)}</p></article>`),n)
 const symbol=i=>`<span class="symbol" style="background-position:${i%4*100/3}% ${i<4?0:100}%" aria-hidden="true"></span>`
 const serviceCards=(rows=catalog)=>{
   const items=rows.map(([key,name,promise])=>{
     const i=catalog.findIndex(s=>s[0]===key)
     return link(key,`<small>0${i+1}</small>${symbol(i)}<div><h3>${name}</h3><p>${promise}</p></div><span class="go" aria-hidden="true">↗</span>`,'tile service '+key)
   })
   if(rows!==catalog) return grid(items,2)
   return `<div class="directory"><div class="preview" aria-hidden="true">${catalog.map((_,i)=>symbol(i)).join('')}</div><div>${items.join('')}</div></div>`
 }
 const mark=(key,alt='')=>`<img class="mark mark-${key}" src="${base}assets/${key}.png" alt="${alt}" decoding="async">`
 const phone=`<div class="hero-panel"><div class="phone-shell">
 <div class="status" aria-hidden="true"><span>9:41</span><div class="phone-top"></div>
 <svg viewBox="0 0 68 14" fill="currentColor">
 <path d="M0 13V10H3V13ZM4 13V7H7V13ZM8 13V4H11V13ZM12 13V1H15V13Z"/>
 <path d="M20 5Q28 -2 36 5M23 8Q28 3.5 33 8M26 11Q28 9 30 11" stroke="currentColor" stroke-width="2.2" fill="none"/>
 <rect x="42" y="1.5" width="22" height="11" rx="3" stroke="currentColor" fill="none"/>
 <rect x="44" y="3.5" width="17" height="7" rx="1.5"/><rect x="65" y="5" width="2" height="4" rx="1"/>
 </svg></div>
 <div class="screen" aria-live="polite">${clients.map(([key,name],i)=>`<div class="scene ${key}" ${i?'hidden':''}>${mark(key,name)}${i===0?mark('namuna','Namuna Development'):''}</div>`).join('')}</div>
 <div class="selectors">${clients.map(([,name],i)=>`<button type="button" aria-label="${name}" aria-pressed="${!i}"></button>`).join('')}</div>
 ${t('Реклама;Заявки;Продажи|Reklama;Arizalar;Savdo').split(';').map((word,i)=>`<div class="post-card"><b>0${i+1}</b>${word}<span>${i===2?'✓':'↓'}</span></div>`).join('')}</div>
 ${['SMM','CRM','SEO','AI Production','Branding','Web'].map((name,i)=>link(['smm','web-automation','seo','ai','branding','web-automation'][i],name,'floating-note tag-'+i)).join('')}</div>`
 const months=t('Март;Апрель|Mart;Aprel').split(';')
 const values=[
   ['Бюджет|Byudjet','6 000 000','7 200 000'],
   ['Заявки|Arizalar','120','180'],
   ['CPL','50 000','40 000'],
   ['Конверсия|Konversiya','10%','15%'],
   ['ROAS','2,0×','3,75×'],
   ['Продажи|Savdo','12','27'],
   ['Выручка|Tushum','12 000 000','27 000 000']
 ]
 const metrics=`<div class="report"><div class="report-top"><strong>${t('Пример расчёта, не данные клиентов|Hisoblash namunasi, mijozlar natijasi emas')}</strong>
 <div>${months.map((m,i)=>`<button type="button" aria-pressed="${!!i}">${m}</button>`).join('')}</div></div>`+cards([
 ['Заявки|Arizalar','Сколько обращений пришло из каждого канала.|Har bir kanaldan nechta murojaat kelgan.'],
 ['CPL','Сколько стоит одна заявка.|Bitta ariza qancha turadi.'],
 ['Конверсия|Konversiya','Какая доля заявок стала сделками.|Arizalarning qancha qismi savdoga aylangan.'],
 ['ROAS','Сколько выручки приносит сум рекламы по данным продаж.|Savdo ma’lumotlariga ko‘ra har bir reklama so‘mi qancha tushum keltiradi.']],4)+`
 <table><caption>${t('Сравнение по месяцам · суммы в сумах|Oylar bo‘yicha taqqoslash · summalar so‘mda')}</caption>
 <thead><tr><th scope="col">KPI</th>${months.map(m=>'<th scope="col">'+m+'</th>').join('')}<th scope="col" aria-label="${t('Изменение|O‘zgarish')}">Δ %</th></tr></thead>
 <tbody>${values.map(([k,a,b],i)=>{
   const [before,after]=[a,b].map(v=>Number(v.replace(/[ %×]/g,'').replace(',','.')))
   const delta=Math.round((after/before-1)*1000)/10
   const cell=(v,x)=>`<td>${v}<i aria-hidden="true" style="--value:${100*x/Math.max(before,after)}%"></i></td>`
   return `<tr style="--row:${i}"><th scope="row">${t(k)}</th>${cell(a,before)}${cell(b,after)}<td><b>${delta>0?'+':''}${String(delta).replace('.',',')}%</b></td></tr>`
 }).join('')}</tbody></table></div>`
 const partner=section(`<div class="split"><div><strong class="eyebrow">Marketing Partner</strong>${intro(t('Целый отдел маркетинга вместо ещё одного подрядчика|Yana bir pudratchi emas, butun marketing bo‘limini jalb qiling'),t('Берём на себя планирование, команду, контент, рекламу и аналитику. Вместе с отделом продаж определяем KPI и пересматриваем решения.|Rejalashtirish, jamoa, kontent, reklama va tahlilni zimmamizga olamiz. Savdo bo‘limingiz bilan KPI belgilaymiz va qarorlarni qayta ko‘rib chiqamiz.'))}
 ${link('marketing-partner',t('Обсудить Marketing Partner|Marketing Partner xizmatini muhokama qilish')+' ↗','btn primary')}</div>
 <div class="hub"><svg viewBox="0 0 100 100" aria-hidden="true"><path id="routes" d="M50 50V10M50 50H90M50 50V90M50 50H10" stroke="#fff5" stroke-width=".35"/><use href="#routes" class="route"/></svg>${t('Стратегия;Креатив;Реклама;Аналитика|Strategiya;Kreativ;Reklama;Tahlil').split(';').map(x=>'<span>'+x+'</span>').join('')}<b>${t('Бизнес|Biznes')}</b></div></div>`,'dark')
 const portfolio=`<div class="portfolio">${clients.map(([key,name,field],i)=>`<article class="work" id="work-${key}">
   <button type="button" class="art ${key}" aria-label="${t('Открыть|Ochish')}: ${name}">${mark(key)}${key==='nur'?mark('namuna','Namuna Development'):''}<span>0${i+1}</span></button>
   <h3>${name}</h3>${name!==field?'<p>'+t(field)+'</p>':''}</article>`).join('')}</div>
   <dialog class="viewer" aria-label="${label('cases')}"><div class="canvas"></div>
   <button class="close" aria-label="${t('Закрыть|Yopish')}">×</button>
   <div class="controls"><strong aria-live="polite"></strong><button aria-label="${t('Назад|Oldingi')}">←</button><button aria-label="${t('Далее|Keyingi')}">→</button></div></dialog>`
 const production=cards([['Reels','Короткий ответ на вопрос покупателя.|Xaridor savoliga qisqa javob.'],['Продуктовое видео|Mahsulot videosi','Показываем товар в действии и объясняем различия.|Mahsulotni amalda ko‘rsatib, farqlarni tushuntiramiz.'],['AI Production','Проверяем визуальные идеи до съёмки.|Tasvirga olishdan oldin vizual g‘oyalarni sinaymiz.']],3,'creative')
 const benefits=cards([['Одна команда|Yagona jamoa','У каждого направления есть ответственный.|Har bir yo‘nalishning mas’uli bor.'],['Общие KPI|Umumiy KPI','Согласуем цель и источник данных до запуска.|Maqsad va ma’lumot manbasini oldindan kelishamiz.'],['Еженедельный отчёт|Haftalik hisobot','Что изменилось, почему и что проверим дальше.|Nima o‘zgardi, sababi va keyingi sinovlar.']],3,'benefit')
 const team=cards([['Стратеги|Strateglar','Изучают рынок и определяют приоритеты.|Bozorni o‘rganadi va ustuvor vazifalarni belgilaydi.'],['Креативная команда|Kreativ jamoa','Дизайнеры и продакшн превращают идеи в материалы.|Dizaynerlar va prodakshn g‘oyalarni materialga aylantiradi.'],['Специалисты по рекламе|Reklama mutaxassislari','Настраивают кампании и проверяют качество заявок.|Kampaniyalarni sozlaydi va arizalar sifatini tekshiradi.']],3,'role')
 const stages=t('Аудит;Стратегия и KPI;Запуск;Анализ;Оптимизация|Audit;Strategiya va KPI;Ishga tushirish;Tahlil;Optimallashtirish').split(';')
 const notes=t('Проверяем каналы, бюджет и путь заявки до сделки.;Выбираем аудиторию и фиксируем исходные показатели.;Запускаем креативы и проверяем передачу заявок в CRM.;Сравниваем стоимость обращения и качество заявок по каналам.;Перераспределяем бюджет и планируем следующий тест.|Kanallar, byudjet va arizadan savdogacha bo‘lgan yo‘lni tekshiramiz.;Auditoriyani tanlaymiz va boshlang‘ich ko‘rsatkichlarni qayd etamiz.;Reklamani ishga tushiramiz va arizalar CRMga yetib borishini tekshiramiz.;Kanallar bo‘yicha murojaat narxi va arizalar sifatini solishtiramiz.;Byudjetni qayta taqsimlaymiz va keyingi sinovni rejalashtiramiz.').split(';')
 const glyphs=["<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m16 16-1.9-1.9\"/>","<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>","<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"/><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"/>","<path d=\"M12 16v5\"/><path d=\"M16 14v7\"/><path d=\"M20 10v11\"/><path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\"/><path d=\"M4 18v3\"/><path d=\"M8 14v7\"/>","<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>"]
 const process=section(`<h2>${t('От гипотезы к решению. Каждую неделю.|Gipotezadan qarorgacha. Har hafta.')}</h2>
 <div class="steps">
 <svg class="track" aria-hidden="true" viewBox="0 0 1000 160" preserveAspectRatio="none"><defs><linearGradient id="routeColor"><stop stop-color="#ff406f"/><stop offset=".55" stop-color="#ffb092"/><stop offset="1" stop-color="#e84a95"/></linearGradient></defs>
 <path id="route" pathLength="1" d="M0 145Q40 120 100 120 C200 120 200 40 300 40 S400 120 500 120 S600 40 700 40 S800 120 900 120 Q960 120 1000 90" fill="none" stroke="url(#routeColor)" stroke-width="2"/>
 <use href="#route" stroke-width="7"/></svg>
 ${stages.map((name,i)=>`<button type="button" aria-pressed="${i===0}" data-note="${notes[i]}"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${glyphs[i]}</svg><small>0${i+1}</small>${name}</button>`).join('')}
 <output>${notes[0]}</output></div>`)
 const rates=grid([['Start','Базовые услуги под конкретную задачу.|Aniq vazifa uchun asosiy xizmatlar.'],['Growth','Контент, реклама и анализ кампаний.|Kontent, reklama va kampaniyalar tahlili.'],['Marketing Partner','Управление маркетингом бизнеса и командой.|Biznes marketingi va jamoani boshqarish.']].map(([name,copy])=>`<article class="tile plan ${name==='Marketing Partner'?'marketing-partner':''}"><h3>${name}</h3><p>${t(copy)}</p><a href="#brief" data-task="${name}">${t('Запросить расчёт|Hisob-kitob so‘rash')} ↗</a></article>`))
 const cost=t('Стоимость определим после диагностики. Объём работ и рекламный бюджет согласуем отдельно.|Narx diagnostikadan keyin belgilanadi. Ish hajmi va reklama byudjetini alohida kelishamiz.')
 const faq=(extra=[])=>section('<h2>'+t('Что важно знать до старта?|Boshlashdan oldin nimani bilish kerak?')+'</h2>'+[...extra,
 ['Когда появятся результаты?|Natija qachon ko‘rinadi?','Срок зависит от задачи, бюджета и исходных данных.|Muddat vazifa, byudjet va boshlang‘ich ma’lumotlarga bog‘liq.'],
 ['Входит ли реклама в тариф?|Reklama tarifga kiradimi?','Медиабюджет согласуем отдельно.|Media byudjet alohida kelishiladi.'],
 ['Можно заказать одну услугу?|Bitta xizmat buyurtma qilish mumkinmi?','Да. Начнём с конкретной задачи и согласуем критерии оценки.|Ha. Aniq vazifadan boshlab, baholash mezonlarini kelishamiz.']
 ].map(([q,a])=>`<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join(''))
 const contact=`<a class="email" href="mailto:${email}">${email}</a>`
 const form=section(`<div class="split"><div>${intro(t('Начнём с вашей задачи|Vazifangizdan boshlaymiz'),t('Расскажите, что хотите изменить в маркетинге. Обсудим ситуацию и подберём формат работы.|Marketingda nimani o‘zgartirmoqchi ekaningizni ayting. Vaziyat va mos hamkorlik formatini muhokama qilamiz.'))}${contact}</div>
 <form method="post" data-success="${href('thank-you')}" action="https://formsubmit.co/${email}">
 <input type="hidden" name="_subject" value="Insight / ${label(id)}">
 <input type="hidden" name="_next" value="${origin}/${path('thank-you')}">
 <input type="text" name="_honey" hidden tabindex="-1" autocomplete="off">
 <label>${t('Имя|Ism')}<input name="name" autocomplete="name" required maxlength="80" pattern=".*\\S.*"></label>
 <label>${t('Телефон или Telegram|Telefon yoki Telegram')}<input name="contact" required maxlength="50" minlength="5" placeholder="+998 … / @username"></label>
 <label>${t('Задача|Vazifa')}<textarea rows="3" name="task" required maxlength="2000"></textarea></label>
 <label class="check"><input type="checkbox" required name="consent" value="yes"><span>${t('Согласен на обработку данных.|Ma’lumotlarimni qayta ishlashga roziman.')} ${link('privacy')}</span></label>
 <button class="btn primary">${brief} ↗</button><output aria-live="polite"></output></form></div>`,'dark','brief')
 const service=catalog.find(s=>s[0]===id)
 const article=posts.find(p=>'insights/'+p[0]===id)
 let title=label(id),desc='',body=''
 const head=(copy,extra='',heading=title)=>{
  desc=copy
  return section(intro(heading,copy,'h1')+extra,'heading')
 }
 const casesTitle=t('Проекты в разных отраслях|Turli sohalardagi loyihalar')
 const servicesTitle=t('Отдельная услуга или система роста|Alohida xizmat yoki o‘sish tizimi')
 const choose=t('Выберите направление или объедините услуги в рамках Marketing Partner.|Alohida yo‘nalishni tanlang yoki ularni Marketing Partner doirasida birlashtiring.')
 const plans=t('Выберите уровень участия команды|Jamoaning mas’uliyat ko‘lamini tanlang')
 const teamTitle=t('Кто отвечает за результат|Natija uchun kim mas’ul')
 if(!id){
 title=t('Маркетинговое агентство в Ташкенте|Toshkentdagi marketing agentligi')
 desc=t('Комплексный маркетинг, SMM, реклама, SEO и разработка сайтов. Стратегия и аналитика для бизнеса.|Kompleks marketing, SMM, reklama, SEO va sayt yaratish. Biznes uchun strategiya, tahlil va marketing hamkorligi.')
 body=`<section class="section hero"><div><h1>${t('Маркетинг, который видно <em>в цифрах.</em>|Natijasi raqamlarda ko‘rinadigan <em>marketing.</em>')}</h1><p class="hero-copy">${t('Маркетинговое агентство в Ташкенте. Объединяем стратегию, SMM, рекламу и технологии, чтобы привлекать клиентов и измерять влияние маркетинга на продажи.|Toshkentdagi marketing agentligi. Mijozlarni jalb qilish va marketingning savdoga ta’sirini o‘lchash uchun strategiya, SMM, reklama va texnologiyalarni birlashtiramiz.')}</p>
 <div class="hero-actions">${cta(t('Обсудить рост бизнеса|Biznes o‘sishini muhokama qilish'))}<a class="btn secondary" href="#results">${t('Смотреть результаты|Natijalarni ko‘rish')} ↓</a></div></div>${phone}</section>`
 +`<div class="ribbon">${[0,1].map(i=>`<div aria-hidden="${!!i}">${clients.map(([key,name])=>`<a href="#work-${key}" ${i?'tabindex="-1"':''}>${mark(key==='nur'?'namuna':key==='maff'?'maff-alt':key,key==='nur'?'Namuna Development':name)}</a>`).join('')}</div>`).join('')}</div>`
 +section(intro(t('Что измеряем вместо количества постов|Postlar soni o‘rniga nimani o‘lchaymiz'),t('Связываем обращения с продажами, когда доступны данные о сделках.|Bitim ma’lumotlari mavjud bo‘lsa, murojaatlarni savdo bilan bog‘laymiz.'))+metrics,'','results')
 +section('<h2>'+t('Бюджет расходуется. Что получает бизнес?|Byudjet sarflanyapti. Biznes nima olyapti?')+'</h2>'+grid(t('Контент выходит, а заявок мало?;Реклама работает, а продажи не растут?;Нет общей картины эффективности?|Kontent chiqyapti, lekin arizalar kammi?;Reklama ishlayapti, lekin savdo o‘smayaptimi?;Samaradorlik bo‘yicha umumiy manzara yo‘qmi?').split(';').map(x=>`<a class="tile issue" href="#brief" data-task="${x}">${x} ↗</a>`)),'soft')
 +partner+section(intro(servicesTitle,choose)+serviceCards())
 +section('<h2>'+casesTitle+'</h2>'+portfolio+link('cases',label('cases')+' →','more'),'soft')
 +section(intro(t('Креатив для каждого этапа продаж|Savdoning har bir bosqichi uchun kreativ'),t('От первого знакомства до выбора продукта.|Birinchi tanishuvdan mahsulot tanlashgacha.'))+production+link('production',label('production')+' →','more'))
 +section('<h2>'+t('Что мы делаем и почему|Nima qilamiz va nima uchun')+'</h2>'+benefits,'dark')
 +process+section(intro(plans,cost)+rates+link('pricing',label('pricing')+' →','more'),'soft')
 +section('<h2>'+teamTitle+'</h2>'+team+link('about',label('about')+' →','more'))+faq()
 }else if(service){
 const [key,name,promise,audience,scope,measure,q,a]=service
 title=key==='marketing-partner'?t('Комплексный маркетинг на аутсорсе в Ташкенте|Toshkentda autsorsing asosidagi kompleks marketing'):ru?name+' в Ташкенте':'Toshkentda '+name
 body=head(audience,buttons(t('Получить предложение|Taklif olish'),'cases'),title).replace('<h1>',symbol(catalog.indexOf(service))+'<h1>')
 +section('<h2>'+promise+'</h2>'+cards(scope.split(';').map(x=>[x,''])),'soft')
 +section(intro(t('Как оцениваем работу|Ishni qanday baholaymiz'),measure)+link('cases',casesTitle+' →','more'),'dark')
 +process+section(intro(label('pricing'),cost)+cta())+faq([[q,a]])
 +section('<h2>'+label('services')+'</h2>'+serviceCards([catalog[(catalog.indexOf(service)+1)%8],catalog[(catalog.indexOf(service)+2)%8]]))
 }else if(article){
 const [,key,,first,last]=article
 body=head(first,'<p class="lead">'+last+'</p><p>'+brand+' / '+link(key,label(key)+' ↗','more')+'</p>'+link('insights','← Insights'))
 }else switch(id){
 case 'services':body=head(choose,serviceCards())+partner+process+faq();break
 case 'cases':body=head(t('Портфолио Insight: недвижимость, напольные покрытия, масла и промышленный сектор.|Insight portfoliosi: ko‘chmas mulk, pol qoplamalari, moylar va sanoat.'),portfolio)+section('<h2>'+t('Как оцениваем проекты|Loyihalarni qanday baholaymiz')+'</h2>'+metrics,'dark');break
 case 'about':body=head(t('Мы помогаем бизнесу в Ташкенте видеть связь между маркетингом и продажами. Объединяем стратегию, креатив и аналитику в одной команде.|Toshkentdagi bizneslarga marketing va savdo bog‘liqligini ko‘rishda yordam beramiz. Strategiya, kreativ va tahlilni bitta jamoada birlashtiramiz.'),team,brand)+section('<h2>'+t('Принципы работы|Ish tamoyillari')+'</h2>'+benefits,'dark')+process;break
 case 'pricing':body=head(cost,rates)+partner+faq();break
 case 'contacts':body=head(t('Ташкент, Узбекистан. Напишите нам или оставьте контакты для обсуждения проекта.|Toshkent, O‘zbekiston. Bizga yozing yoki loyihani muhokama qilish uchun kontakt qoldiring.'),contact);break
 case 'insights':body=head(t('Практические заметки команды о рекламе, контенте и автоматизации.|Jamoamizdan reklama, kontent va avtomatlashtirish bo‘yicha amaliy maqolalar.'),grid(posts.map(([slug,key,name])=>link('insights/'+slug,`<b class="eyebrow">${label(key)}</b><h3>${name} ↗</h3><p>${brand}</p>`,'tile'))));break
 case 'privacy':body=head(t('Форма передаёт имя, контакт, описание задачи, согласие и рекламные метки через FormSubmit на почту Insight Marketing Hub. Мы используем их для ответа на запрос и анализа источника обращения.|Forma ism, aloqa, vazifa, rozilik va reklama belgilarini FormSubmit orqali Insight Marketing Hub pochtasiga uzatadi. Ulardan so‘rovga javob berish va murojaat manbasini tahlil qilish uchun foydalanamiz.'),'<p>'+t('Чтобы отозвать согласие или запросить удаление данных, напишите нам:|Rozilikni qaytarib olish yoki ma’lumotlarni o‘chirish uchun yozing:')+'</p>'+contact);break
 case 'thank-you':body=head(t('Спасибо! Свяжемся с вами по указанному контакту.|Rahmat! Ko‘rsatilgan aloqa orqali siz bilan bog‘lanamiz.'),link('',label(''),'btn primary'));break
 case '404':body=head(t('Такого адреса нет. Вернитесь на главную или выберите услугу.|Bunday manzil yo‘q. Bosh sahifaga qayting yoki xizmatni tanlang.'),link('',label(''),'btn primary')+serviceCards(),'404 / '+title);break
 }
 const noindex=error||id==='thank-you'
 const url=origin+'/'+path(id)
 const langLinks=['ru','uz'].map(l=>`<a lang="${l}" class="${l===lang?'active':''}" href="${href(error?'':id,l)}">${l.toUpperCase()}</a>`).join('')
 const wordmark=`<a class="brand" href="${href('')}"><img src="${base+logo}" alt="${brand}"></a>`
 const menu=['marketing-partner','services','cases','about','insights','contacts']
 const fullTitle=id?title+' | '+brand:brand+' | '+title
 const crumbs=['',...(article?['insights']:service?['services']:[]),...(id?[id]:[])]
 const html=`<!DOCTYPE html>
<html lang="${lang}"><head>
<script>try{if(localStorage.getItem('insight-theme')==='light')document.documentElement.dataset.theme='light'}catch{}</script>
<link rel="preload" as="image" href="${base+logo}">
<script>
try {
  if (!sessionStorage.getItem('imh-intro') && !location.hash &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches && Element.prototype.animate) {
    document.documentElement.classList.add('opening')
  }
} catch {}
</script>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title><meta name="description" content="${escape(desc)}">
${noindex?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">
${['ru','uz','x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${origin}/${path(id,l==='uz'?l:'ru')}">`).join('\n')}`}
<meta property="og:title" content="${fullTitle}"><meta property="og:description" content="${escape(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/${logo}"><meta property="og:type" content="${article?'article':'website'}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'Organization',name:brand,email,url:origin+'/',logo:origin+'/'+logo},{'@type':'BreadcrumbList',itemListElement:crumbs.map((key,i)=>({'@type':'ListItem',position:i+1,name:label(key),item:origin+'/'+path(key)}))}]})}</script>
<link rel="stylesheet" href="${base}styles.css"><link rel="stylesheet" href="${base}layout.css"><link rel="stylesheet" href="${base}studio.css"><link rel="stylesheet" href="${base}motion.css"><link rel="stylesheet" href="${base}editorial.css"><link rel="stylesheet" href="${base}theme.css?v=intro3"><script defer src="${base}script.js?v=intro3"></script></head>
<body data-page="${id}" data-service="${service?id:''}">
<script src="${base}insight.js"></script>
<div class="intro" hidden aria-hidden="true" style="position:fixed;inset:0;pointer-events:none"><div class="intro-mark" style="width:min(64vw,420px)"><img src="${base+logo}" width="420" style="width:100%;height:auto" fetchpriority="high" alt=""></div></div>
<header class="site-header">${wordmark}<nav class="nav-links" id="nav">${menu.map(key=>link(key,label(key),key===id?'selected':'')).join('')}</nav>
<div class="header-actions"><button class="theme-toggle" type="button" aria-label="${t('Светлая тема|Yorug‘ rejim')}"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg></button><div class="language-switch">${langLinks}</div><a class="header-cta" href="${noindex||id==='privacy'?href('contacts'):''}#brief">${t('Оставить заявку|Ariza qoldirish')}</a></div>
<button class="menu-button" aria-controls="nav" aria-expanded="false" aria-label="${t('Меню|Menyu')}"><span></span><span></span></button></header>
<main>${id&&!error?'<div class="crumbs">'+crumbs.slice(0,-1).map(key=>link(key)).join(' / ')+' / '+label(id)+'</div>':''}${body}${noindex||id==='privacy'?'':form}</main>
<footer><div class="section"><div>${wordmark}${contact}<div class="language-switch">${langLinks}</div></div>
 <div><b>${t('Навигация|Sahifalar')}</b>${[...menu.slice(1),'pricing','privacy'].map(k=>link(k)).join('')}</div>
 <div><b>${label('services')}</b>${catalog.slice(0,4).map(([k])=>link(k)).join('')}</div>
 <div><b>${t('Студия|Studiya')}</b>${catalog.slice(4).map(([k])=>link(k)).join('')}</div></div></footer></body></html>`
 save(path(id)+'index.html',html)
 if(!noindex) urls.push(url)
 if(ru && ['', 'services','about','insights','cases','404'].includes(id)){
 const alias=html.replaceAll('="'+base,'="').replace('<head>',error?'<head><base href="'+origin+'/">':'<head>')
 save((id||'index')+'.html',alias)
 }
 }
}
save('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>')
save('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml')

