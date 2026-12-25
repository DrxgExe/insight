const header = document.querySelector('header')
if(window.insight?.online || document.body.hasAttribute('data-local-crm')){
  const nodes=insight.editable(document)
  const key=document.documentElement.lang+'/'+(document.body.dataset.page||'home')
  insight.readCopy(key).then(entries=>{
    for(const {node,id,original} of nodes){
      if(typeof entries[id]==='string') node.textContent=node.textContent.replace(original,()=>entries[id])
    }
  }).catch(()=>console.warn('CMS unavailable'))
}
async function playIntro() {
  const intro = document.querySelector('.intro')
  if (!intro || !document.documentElement.classList.contains('opening')) return
  if (getComputedStyle(intro).getPropertyValue('--intro-ready').trim() !== '1') return
  intro.hidden = false
  const mark = intro.querySelector('.intro-mark')
  const destination = header.querySelector('.brand img')
  const events = new AbortController()
  let logoFade
  let progressFrame
  const close = () => {
    cancelAnimationFrame(progressFrame)
    logoFade?.cancel()
    events.abort()
    document.documentElement.classList.remove('opening')
    intro.remove()
  }
  for (const event of ['pointerdown','keydown','scroll','resize','pagehide']) {
    window.addEventListener(event,close,{once:true,passive:true,signal:events.signal})
  }
  const timeout = setTimeout(close,2600)
  try {
    await mark.querySelector('img').decode()
    if (!intro.isConnected || scrollY) return
    sessionStorage.setItem('imh-intro','seen')
    clearTimeout(timeout)
    const duration = 4500
    const image = mark.querySelector('img')
    const from = mark.getBoundingClientRect()
    const to = destination.getBoundingClientRect()
    const dx = to.left + to.width/2 - from.left - from.width/2
    const dy = to.top + to.height/2 - from.top - from.height/2
    const scale = Math.min(to.width/from.width,to.height/from.height)
    const timing = {duration,fill:'both'}
    const animations = []
    const play = (el,frames,options=timing) => {
      const animation = el.animate(frames,options)
      animations.push(animation)
      return animation
    }
    // Slice the original artwork only during assembly, then use one intact image.
    for (let i=0;i<12;i++) {
      const slice = image.cloneNode()
      slice.className = 'prism'
      slice.style.clipPath = 'inset(0 '+((11-i)*100/12)+'% 0 '+(i*100/12)+'%)'
      mark.append(slice)
      const side = i%2 ? 1 : -1
      play(slice,[
        {opacity:0,transform:'translate3d('+((i-5.5)*4)+'%,'+(side*98)+'%,0) skewX('+side*16+'deg)',easing:'cubic-bezier(.18,.74,.24,1)'},
        {opacity:1,transform:'translate3d(0,0,0) skewX(0deg)',offset:.76},
        {opacity:1,offset:.91},{opacity:0}
      ],{delay:i*57,duration:1660-i*57,easing:'linear',fill:'both',
        composite:'replace'})
    }
    play(image,[{opacity:0},{opacity:0,offset:.32},{opacity:1,offset:.35},{opacity:1}])
    logoFade = play(destination,[{opacity:0},{opacity:0,offset:.967},{opacity:1}])
    const curtain = document.createElement('div')
    curtain.className = 'curtain'
    intro.prepend(curtain)
    const meter = document.createElement('div')
    meter.className = 'intro-meter'
    meter.innerHTML = '<span role="status">'+(document.documentElement.lang==='ru'?'Загрузка':'Yuklanmoqda')+'</span><b>0%</b><i></i>'
    intro.append(meter)
    const number = meter.querySelector('b')
    const bar = meter.querySelector('i')
    play(meter,[{opacity:0},{opacity:1,offset:.09},{opacity:1,offset:.75},{opacity:0,offset:.84},{opacity:0}])
    play(curtain,[{opacity:1},{opacity:1,offset:.53},{opacity:0,offset:.97},{opacity:0}])
    intro.classList.add('ready')
    const frames = []
    for(let i=0;i<=100;i++) {
      const t=i/100
      const u=Math.max(0,Math.min(1,(t-.59)/.39))
      const travel=u*u*u*(10-15*u+6*u*u)
      const size=(.86+.14*Math.sin(Math.min(1,t/.59)*Math.PI/2))*(1-travel)+scale*travel
      const x=dx*travel, y=dy*travel*(1.45-.45*travel)
      frames.push({transform:'translate3d('+x+'px,'+y+'px,0) scale('+size+')',opacity:Math.min(1,(1-t)/.033)})
    }
    const flight = play(mark,frames)
    const start = document.timeline.currentTime
    if (start != null) animations.forEach(a => { a.startTime = start })
    function updateMeter() {
      const ratio = Math.min(1,flight.currentTime/(duration*.72))
      number.textContent = Math.floor(ratio*100)+'%'
      bar.style.transform = 'scaleX('+ratio+')'
      if (ratio < 1 && intro.isConnected) progressFrame = requestAnimationFrame(updateMeter)
    }
    updateMeter()
    await flight.finished
  } catch {
    // The site remains usable if image decoding or storage is unavailable.
  } finally {
    clearTimeout(timeout)
    close()
  }
}
playIntro()
// Keep explicit filenames for local previews, directory URLs on static hosting.
if (location.protocol.startsWith('http')) {
  document.querySelectorAll('a[href]').forEach(a => {
    if (a.origin === location.origin && a.getAttribute('href').includes('index.html')) {
      a.pathname = a.pathname.replace(/index\.html$/, '')
    }
  })
}
const menu = header.querySelector('.menu-button')
const themeButton = header.querySelector('.theme-toggle')
const root = document.documentElement
// Emit from a thin contour, leaving the original glyphs out of the light pass.
const optics = document.createElementNS('http://www.w3.org/2000/svg','svg')
optics.setAttribute('aria-hidden','true')
optics.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none'
optics.innerHTML = '<defs>' + [['title',1],['section',.68],['coral',1.25]].map(([id,gain]) => {
  const glow = id === 'coral' ? '#ff445d' : '#fff6ec'
  const passes = [[1.6,.84],[6,.64],[19,.43],[42,.22]]
  return `<filter id="emit-${id}" x="-40%" y="-120%" width="180%" height="340%" color-interpolation-filters="sRGB">
    <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="expanded"/>
    <feComposite in="expanded" in2="SourceAlpha" operator="out" result="rim"/>
    <feFlood flood-color="${glow}" result="light"/>
    <feComposite in="light" in2="rim" operator="in" result="edge"/>
    ${passes.map(([radius,strength],i)=>`
      <feGaussianBlur in="edge" stdDeviation="${radius}"/>
      <feComponentTransfer result="band${i}"><feFuncA type="linear" slope="${gain*strength}"/></feComponentTransfer>`).join('')}
    <feMerge><feMergeNode in="band3"/><feMergeNode in="band2"/><feMergeNode in="band1"/><feMergeNode in="band0"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>`
}).join('') + '</defs>'
document.body.prepend(optics)
const heroTitle = document.querySelector('.hero h1')
if (heroTitle?.firstChild?.nodeType === Node.TEXT_NODE) {
  const words = document.createElement('span')
  const text = heroTitle.firstChild
  text.replaceWith(words)
  words.append(text)
}
root.classList.add('optical-type')
function nameThemeButton() {
  const light = root.dataset.theme === 'light'
  themeButton.title = root.lang === 'ru'
    ? (light ? 'Тёмная тема' : 'Светлая тема')
    : (light ? 'Tungi rejim' : 'Yorug‘ rejim')
  themeButton.setAttribute('aria-label',themeButton.title)
}
nameThemeButton()
themeButton.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  nameThemeButton()
  try { localStorage.setItem('insight-theme',root.dataset.theme) } catch {}
}
const toggle = open => {
  header.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
}
menu.onclick = () => toggle(!header.classList.contains('open'))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && header.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggle(false)
})
const scrollHeader = () => header.classList.toggle('scrolled', scrollY > 30)
scrollHeader()
addEventListener('scroll', scrollHeader, {passive:true})

const projects = [...document.querySelectorAll('.work .art')]
document.querySelectorAll('.steps').forEach(steps => {
  const buttons = steps.querySelectorAll('button')
  const note = steps.querySelector('output')
  buttons.forEach(button => button.onclick = () => {
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
    note.textContent = button.dataset.note
    if (note.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      note.animate([{opacity:.3,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:380})
  })
})
document.querySelectorAll('.report').forEach(report => {
  const buttons = report.querySelectorAll('.report-top button')
  const rows = report.querySelectorAll('tbody tr')
  const figures = report.querySelectorAll('.figure')
  buttons.forEach((button,month) => {
    button.onclick = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed',String(b === button)))
      figures.forEach((figure,i) => {
        figure.textContent = rows[i+1].cells[month+1].textContent
        if (figure.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          figure.animate([{opacity:.3,translate:'0 12px'},{opacity:1,translate:'0 0'}],
            {duration:460,delay:i*65,fill:'backwards',easing:'ease-out'})
        }
      })
    }
  })
})
const ribbon = document.querySelector('main > .ribbon')
if (ribbon && projects.length === 6 && Element.prototype.animate) {
  const sequence = document.createElement('div')
  sequence.className = 'sequence'
  const stage = document.createElement('div')
  stage.className = 'stage'
  const title = document.createElement('strong')
  title.textContent = root.lang === 'ru' ? 'Проекты' : 'Loyihalar'
  stage.append(title)
  const covers = projects.map(source => {
    const cover = source.cloneNode(true)
    cover.classList.add('cover')
    cover.onclick = () => source.click()
    stage.append(cover)
    return cover
  })
  sequence.append(stage)
  ribbon.before(sequence)
  const clamp = x => Math.max(0,Math.min(1,x))
  const smooth = x => x*x*(3-2*x)
  let progress = 0
  let ticking = false
  function renderSequence() {
    ticking = false
    const box = sequence.getBoundingClientRect()
    const height = stage.offsetHeight
    if (!height || box.bottom < 0 || box.top > innerHeight) return
    const target = clamp((height*.52-box.top)/(box.height-height*.48))
    const velocity = Math.tanh((target-progress)*9)
    progress += (target-progress)*.14
    if (Math.abs(target-progress)<.0008) progress = target
    else queueSequence()
    const width = stage.clientWidth
    const portrait = width < 720
    const unit = Math.min(width/(portrait?2.45:3.65),height/(portrait?4.5:3.25))
    stage.style.setProperty('--unit',unit+'px')
    title.style.opacity = 1-smooth(clamp((progress-.23)*5))
    // Interpolate between a rotating ellipse, paired decks and a contact sheet.
    covers.forEach((cover,i) => {
      const side = i%2 ? 1 : -1
      const depth = Math.floor(i/2)
      const angle = i*Math.PI/3 + progress*3.6
      const fold = smooth(clamp((progress-.16-depth*.026)/.32))
      const open = smooth(clamp((progress-.53-depth*.032)/.33))
      const mix = (ring,deck,grid) => (ring*(1-fold)+deck*fold)*(1-open)+grid*open
      const x = mix(Math.cos(angle)*Math.min(width*.346,unit*1.36),side*unit*(.39+depth*.1),unit*(portrait?side*.53:(i%3-1)*1.06))
      const y = mix(Math.sin(angle)*height*.31,unit*(depth-1)*.11,unit*(portrait?(depth-1)*.9:(Math.floor(i/3)-.5)*.78))
      const rotation = mix(18*Math.sin(angle),side*(depth-1)*11,0)
      const scale = mix(.54+.13*Math.cos(angle),.78,1)
      const skew = nextSkew(velocity,side)
      cover.style.transform = 'translate('+x+'px,'+y+'px) rotate('+rotation+'deg) skewX('+skew+'deg) scale('+scale+')'
      cover.style.filter = 'blur('+(Math.abs(skew)*.32)+'px)'
      cover.tabIndex = open>.9 ? 0 : -1
    })
  }
  function nextSkew(velocity,side) {
    return Math.abs(velocity)<.01 ? 0 : velocity*side*9
  }
  function queueSequence() {
    if (!ticking) requestAnimationFrame(renderSequence)
    ticking = true
  }
  addEventListener('scroll',queueSequence,{passive:true})
  addEventListener('resize',queueSequence)
  queueSequence()
}


if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (Element.prototype.animate && 'ResizeObserver' in window) {
    const targets = document.querySelectorAll(
      'main > .ribbon, main section:not(.hero) :is(h2,.lead,.tile,.steps,.report table,.hub,.work,details,.split form,.eyebrow,.more,.email,.btn), footer .section > div'
    )
    const tracks = []
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    for (const el of targets) {
      if (el.parentElement.closest('.tile,form,.work,details') || el.matches('.heading .lead,.heading .btn')) continue
      const frames = el.matches('h2') ?
        {translate:['0 48px','0 0'],scale:[.96,1]} :
        el.matches('.work,.creative,.hub') ?
        {scale:[.76,1], translate:['0 106px','0 0'], rotate:[el.matches(':nth-child(even)')?'4deg':'-4deg','0deg']} :
        {translate:['0 70px','0 0'],scale:[.94,1]}
      const animation = el.animate({...frames,opacity:[0,1]}, {
        duration:1000, fill:'both', easing:'cubic-bezier(.22,.68,.32,1)'
      })
      animation.pause()
      tracks.push({el, animation, progress: -1})
    }

    // Measure layout positions independently of animated transforms.
    function measure() {
      const height = innerHeight
      const end = Math.max(0, document.documentElement.scrollHeight - height)
      const rows = new Map()
      for (const track of tracks) {
        let top = 0
        for (let node = track.el; node; node = node.offsetParent) top += node.offsetTop
        const index = rows.get(top) || 0
        rows.set(top, index + 1)
        const delay = Math.min(index, 3) * Math.min(height * .065, 64)
        track.start = Math.min(end, top - height + delay)
        track.finish = Math.min(end, track.start + Math.min(390, height * .38))
      }
      schedule()
    }

    let frame = 0
    let last = 0
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function update(now) {
      frame = 0
      const damping = 1 - Math.exp(-Math.min(50,now-last) / 150)
      last = now
      for (const track of tracks) {
        const {el, animation, progress, start, finish} = track
        const target = reduced.matches || scrollY >= finish - .5 || el.contains(document.activeElement)
          ? 1 : Math.max(0, (scrollY-start) / (finish-start))
        if (target === progress) continue
        const next = progress < 0 || Math.abs(target-progress)<.002
          ? target : progress + (target-progress)*damping
        animation.currentTime = next * 1000
        track.progress = next
        if (next > .12) el.classList.add('appear')
        if (next === 0) el.classList.remove('appear')
        if (next !== target) schedule()
      }
    }
    addEventListener('scroll', schedule, {passive:true})
    addEventListener('resize', measure)
    document.addEventListener('focusin', schedule)
    reduced.addEventListener('change', schedule)
    new ResizeObserver(measure).observe(document.body)
    measure()
  }
  const panel = document.querySelector('.hero-panel')
  if (panel && matchMedia('(pointer:fine)').matches) {
    panel.onpointermove = e => {
      const box = panel.getBoundingClientRect()
      const x = (e.clientX-box.left)/box.width - .5
      const y = (e.clientY-box.top)/box.height - .5
      panel.style.transform = 'translate('+x*18+'px,'+y*14+'px)'
    }
    panel.onpointerleave = () => panel.style.transform = ''
  }
}

const {page,service} = document.body.dataset
const directory = document.querySelector('.directory')
if (directory) {
  const icons = directory.querySelectorAll('.preview .symbol')
  const links = directory.querySelectorAll('.service')
  const select = index => {
    icons.forEach((icon,i) => icon.classList.toggle('current',i === index))
    links.forEach((link,i) => link.classList.toggle('current',i === index))
  }
  select(0)
  links.forEach((link,i) => {
    link.onpointerenter = link.onfocus = () => select(i)
  })
}

const viewer = document.querySelector('.viewer')
if (viewer && viewer.showModal) {
  const works = [...document.querySelectorAll('.work')]
  const [prev,next] = viewer.querySelectorAll('.controls button')
  let index = 0
  function display(i) {
    index = (i + works.length) % works.length
    const work = works[index]
    const source = work.querySelector('.art')
    const canvas = viewer.querySelector('.canvas')
    canvas.className = 'canvas ' + source.classList[1]
    canvas.replaceChildren(...[...source.querySelectorAll(':scope > img')].map(img => img.cloneNode()))
    viewer.querySelector('strong').textContent = [...work.querySelectorAll('h3,p')].map(el => el.textContent).join(' / ')
  }
  works.forEach((work,i) => work.querySelector('button').onclick = () => {
    display(i)
    viewer.showModal()
  })
  viewer.querySelector('.close').onclick = () => viewer.close()
  viewer.onclick = e => { if (e.target === viewer) viewer.close() }
  prev.onclick = () => display(index - 1)
  next.onclick = () => display(index + 1)
  viewer.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click()
    if (e.key === 'ArrowRight') next.click()
  }
}
const slides = document.querySelectorAll('.scene')
const dots = document.querySelectorAll('.selectors button')
const phone = document.querySelector('.phone-shell')
if (phone) {
  let current = 0
  function showSlide(index) {
    current = (index + slides.length) % slides.length
    slides.forEach((slide,i) => {
      slide.hidden = current !== i
      dots[i].setAttribute('aria-pressed',String(current === i))
    })
  }
  dots.forEach((dot,i) => dot.onclick = () => showSlide(i))
  let start
  phone.ontouchstart = e => start = e.touches[0].clientX
  phone.ontouchend = e => {
    const dx = start - e.changedTouches[0].clientX
    if (Math.abs(dx)>40) showSlide(current + Math.sign(dx))
  }
  phone.onkeydown = e => {
    if (['ArrowRight','ArrowLeft'].includes(e.key)) {
      showSlide(current + (e.key==='ArrowRight'?1:-1))
      dots[current].focus()
    }
  }
}
const track = event => (window.dataLayer ||= []).push({event,page,service})
if (service) track('view_service')
const params = new URLSearchParams(location.search)
const form = document.querySelector('form')
const ru = document.documentElement.lang === 'ru'
for (const name of ['utm_source','utm_medium','utm_campaign','utm_term','utm_content']) {
  let value = params.get(name)
  try {
    if (value) sessionStorage.setItem(name,value.slice(0,200))
    else value = sessionStorage.getItem(name)
  } catch {}
  if (value && form) form.append(Object.assign(document.createElement('input'),{type:'hidden',name,value:value.slice(0,200)}))
}
document.querySelectorAll('.language-switch a').forEach(a => {
  if (location.hash && document.getElementById(location.hash.slice(1))) a.hash = location.hash
})
if (form) {
  const output = form.querySelector('output')
  const button = form.querySelector('button')
  const {task,contact} = form.elements
  let preset = ''
  document.querySelectorAll('a[href="#brief"]').forEach(a => a.onclick = () => {
    track('cta_click')
    if (!a.dataset.task) return
    if (!task.value || task.value === preset) task.value = preset = a.dataset.task
    else if (!task.value.includes(a.dataset.task)) task.value = a.dataset.task+'\n'+task.value
  })
  form.addEventListener('focusin', () => track('form_start'), {once:true})
  contact.oninput = () => contact.setCustomValidity('')
  task.oninput = () => task.setCustomValidity('')
  form.onsubmit = async e => {
    e.preventDefault()
    if (button.disabled) return
    if (!/^(?:@[a-zA-Z][a-zA-Z0-9_]{4,31}|\+?\d{7,15})$/.test(contact.value.trim().replace(/[ ()-]/g,'')))
      contact.setCustomValidity(ru?'Введите телефон или @username':'Telefon yoki @username kiriting')
    if (!task.value.trim()) task.setCustomValidity(ru?'Опишите задачу':'Vazifani yozing')
    if (!form.reportValidity()) return
    button.disabled = true
    output.textContent = ru?'Отправляем…':'Yuborilmoqda…'
    try {
      const data = new FormData(form)
      data.delete('_next')
      const local = form.getAttribute('action') === '/api/leads'
      if(window.insight?.online){
        const saved=await insight.submit({...Object.fromEntries(data),page:location.pathname})
        if(!saved.success) throw Error()
      }else{
      const response = await fetch(local ? form.action : form.action.replace('.co/', '.co/ajax/'),{
        method:'POST', headers:local ? {'Content-Type':'application/json'} : {Accept:'application/json'},
        body:local ? JSON.stringify({...Object.fromEntries(data),page:location.pathname}) : data,
        signal:AbortSignal.timeout(20000)
      })
      const result = await response.json()
      if (!response.ok || String(result.success) !== 'true') throw Error()
      }
      track('generate_lead')
      form.reset()
      location.assign(location.protocol === 'file:' ? form.dataset.success : form.dataset.success.replace(/index\.html$/, ''))
    } catch {
      output.textContent = ru?'Отправка не подтверждена. Напишите нам на почту или повторите попытку.':'Yuborish tasdiqlanmadi. Emailga yozing yoki qayta urinib ko‘ring.'
      button.disabled = false
    }
  }
}
