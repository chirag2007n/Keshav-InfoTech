import {useEffect,useRef,useState} from 'react' // Share browser events and local component state.
import {createRoot} from 'react-dom/client' // Mount the app once.
import {HashRouter,Link,useLocation} from 'react-router-dom' // Keep existing GitHub links compatible.
import {motion,useReducedMotion,useScroll} from 'framer-motion' // Animate sections and the reading progress bar.
import AOS from 'aos' // Reveal lower sections as they enter view.
import 'aos/dist/aos.css' // Default reveal keyframes.
import {ArrowUpRight,ArrowRight,X,Search,Monitor,Network,Server,Database,ShieldCheck,Folder,Phone,Mail,MessageCircle} from 'lucide-react' // Consistent outline icons.
import {business as biz,services,hardwareCategories as hardware,whatsappUrl} from './data' // Single contact and service catalogue.
import Hero from './Hero' // Isolate the slider and perspective effects.
import './index.css' // Apply brand styles last.
const pages=[['Home','/'],['Services','/services'],['Buy & Sell','/buy-sell'],['Training','/training'],['Reviews','/reviews'],['About','/about'],['Contact','/contact']] // Shared route labels.
const icons={monitor:Monitor,network:Network,server:Server,database:Database,shield:ShieldCheck,folder:Folder} // Match data keys to icons.
const lessons=[ // Edit course outlines here.
  ['Computer hardware','Identify components and diagnose common desktop and laptop faults.'], // Physical systems.
  ['Networking essentials','Practise IP addressing, routers, switches, LAN setup and file sharing.'], // Office networks.
  ['Windows support','Set up Windows accounts, permissions and backups.'], // System administration.
  ['Field practice','Document symptoms, test a fix and explain it to a customer.'], // Customer communication.
] // End course list.
const reviews=[ // Fictional examples for design review only.
  ['The team found why our shared folder kept disappearing and showed us how to reconnect it.','Aarav M.','Office networking'], // Sample one.
  ['My laptop was slow at startup. They explained the SSD upgrade and helped move my files.','Neha P.','Laptop upgrade'], // Sample two.
  ['I learned how to wire a small office network and test each connection myself.','Dev S.','IT training'], // Sample three.
] // Replace before launch.
function Brand(){ // Crop only the displayed area, preserving the supplied file.
  return <Link to="/" className="brand"><i><img src="./logo.webp" alt=""/></i>Keshav<span>InfoTech</span></Link> // The text provides the accessible name.
}
function Header({active}){ // Keep navigation and search available on every route.
  const [q,type]=useState('') // Track the search query.
  const dialog=useRef(null),location=useLocation() // Native dialog provides focus trapping and Escape.
  function search(){type('');dialog.current.showModal()} // Start each search clean.
  useEffect(()=>{dialog.current.close()},[location]) // Close overlays after navigation.
  useEffect(()=>{ // Enable command search and keyboard dismissal.
    function key(e){if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();search()}} // Handle shortcuts.
    window.addEventListener('keydown',key) // Register once.
    return ()=>window.removeEventListener('keydown',key) // Avoid duplicate listeners.
  },[]) // No changing dependencies.
  const index=[...pages,...services.map((s,i)=>[s.title,'/services?item='+i,s.text+' '+['repair pc','wifi wi-fi','hosting','disk','password','folder'][i]]),...hardware.map((s,i)=>[s.title,'/buy-sell?product='+i,s.text]),...lessons.map(([t,d],i)=>[t,'/training?lesson='+i,d]),['Customer feedback','/reviews'],['Email, WhatsApp and phone','/contact',biz.email+' '+biz.phone+' Surat']] // Search content and common aliases.
  const matches=index.filter(row=>q.trim().toLowerCase().split(/\s+/).every(word=>row.join(' ').toLowerCase().includes(word))) // Require each word.
  const {scrollYProgress}=useScroll() // Browser scroll position as a fraction.
  const reduce=useReducedMotion() // Honour system accessibility preferences.
  useEffect(()=>{ // Keep the selected mobile tab inside the horizontal strip.
    const tab=document.querySelector('nav .active'),rail=tab?.parentElement // Locate current tab.
    if(rail&&rail.scrollWidth>rail.clientWidth)rail.scrollTo({left:tab.offsetLeft-(rail.clientWidth-tab.offsetWidth)/2,behavior:reduce?'instant':'smooth'}) // Centre without moving the page.
  },[active,reduce]) // Only update when the current section changes.
  return <header><motion.div aria-hidden="true" className="reading" style={{scaleX:scrollYProgress}}/><div className="wrap bar">
    {/* Home link and responsive navigation. */}
    <Brand/><nav aria-label="Page sections">{pages.map(([name,path])=><Link key={path} className={active===path?'active':''} aria-current={active===path?'location':undefined} to={path}>{name}</Link>)}</nav>
    {/* Desktop and mobile share the same search and contact actions. */}
    <button aria-label="Search website" onClick={search}><Search/></button><Link className="btn support" to="/contact">Get support <ArrowUpRight/></Link>
    {/* Native modal retains keyboard focus until closed. */}
    <dialog aria-label="Search website" ref={dialog}><div><Search/><input aria-label="Search" type="search" placeholder="Search services, hardware, training…" value={q} onChange={e=>type(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')dialog.current.querySelector('a')?.click()}}/><button aria-label="Close" onClick={()=>dialog.current.close()}><X/></button></div>
      {/* Empty queries show navigation shortcuts. */}
      {matches.slice(0,q?20:6).map(([name,path])=><Link key={name} to={path} onClick={()=>dialog.current.close()}>{name}<ArrowRight/></Link>)}
      {/* Provide useful suggestions for unknown terms. */}
      {!matches.length&&<p>No matches. Try “Wi-Fi”, “laptop” or “backup”.</p>}
    </dialog>
  </div></header>
}
function Cards(){ // Show the complete service list.
  const selected=new URLSearchParams(useLocation().search).get('item') // Search results identify a card.
  return <div className="grid">{services.map(({title,text,icon},i)=>{ // Render the selected range.
    const Icon=icons[icon] // Choose the correct icon.
    return <div key={title} data-aos="fade-up" data-aos-delay={i%3*100}><a id={'service'+i} className={'card '+(selected===String(i)?'chosen':'')} href={whatsappUrl('Hi, I would like to discuss '+title+'.')}>
      {/* The complete card opens a service-specific WhatsApp draft. */}
      <div><Icon/><ArrowUpRight/></div><h3>{title}</h3><p>{text}</p><strong>Enquire on WhatsApp</strong>
    </a></div>
  })}</div>
}
function Contact(){ // Reuse correct contact links in the final section.
  return <div className="contact"><a href={'tel:+91'+biz.phone}><Phone/>+91 {biz.phone}</a><a href={'mailto:'+biz.email}><Mail/>{biz.email}</a><a href={whatsappUrl()}><MessageCircle/>WhatsApp</a><p>{biz.city} · {biz.hours}</p></div>
}
function Reviews(){ // Keep the demo disclosure visible with each quote.
  const [current,select]=useState(0) // Start with the networking story.
  const [quote,name,role]=reviews[current] // Pair the quote with its author.
  const reduce=useReducedMotion() // Respect motion preferences.
  return <div className="wrap reviews">
    {/* Make sample status clear before publication. */}
    <small>CUSTOMER REVIEWS</small>
    {/* Animate each new quote without moving neighbouring sections. */}
    <div aria-live="polite"><motion.div key={current} initial={reduce?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.45}}><blockquote>“{quote}”</blockquote><p>{name} · {role}</p></motion.div></div>
    {/* Allow visitors to switch stories manually. */}
    {reviews.map(([_,n],i)=><button key={n} aria-label={'Review '+(i+1)} aria-pressed={current===i} onClick={()=>select(i)}>0{i+1}</button>)}
  </div>
}
function FeaturePhoto({photo,alt}){ // Reveal each photograph inside a clipped frame.
  const reduce=useReducedMotion() // Disable the zoom for reduced motion.
  return <div className="frame"><motion.img loading="lazy" src={'./'+photo+'.jpg'} alt={alt} initial={reduce?false:{scale:1.12,opacity:.35}} whileInView={{scale:1,opacity:1}} viewport={{once:true,amount:.14}} transition={{duration:1.1,ease:'easeOut'}}/></div> // Image stays within the layout.
}
function App(){ // Mount all seven sections once, in reading order.
  const location=useLocation(),reduce=useReducedMotion() // Explicit hash changes request a destination.
  const [active,activate]=useState('/') // Scroll position determines the highlighted link.
  useEffect(()=>{ // Track section boundaries without starting a new navigation.
    const sections=Array.from(document.querySelectorAll('main>section')) // Read page order.
    const header=document.querySelector('header') // Sticky height differs by screen width.
    let frame=0 // At most one layout read per frame.
    function measure(){ // Select the last section above the reading line.
      frame=0 // Accept the next scroll event.
      const line=header.offsetHeight+Math.min(155,innerHeight*.18) // Account for the fixed navigation.
      const current=sections.filter(el=>el.getBoundingClientRect().top<=line).pop() // Resolve the visible chapter.
      const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3 // A short final section cannot reach the top.
      activate(bottom?'/contact':current?.dataset.path||'/') // Contact always wins at the bottom.
    } // End measurement.
    function queue(){if(!frame)frame=requestAnimationFrame(measure)} // Batch frequent events.
    const observer=new ResizeObserver(queue) // Recheck when course details expand.
    sections.forEach(s=>observer.observe(s)) // Observe even changes above the viewport.
    window.addEventListener('scroll',queue,{passive:true}) // Native mouse and touch scrolling.
    window.addEventListener('resize',queue) // Recheck after rotating a phone.
    measure() // Highlight immediately.
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue)} // Release listeners.
  },[]) // The list of sections is fixed.
  useEffect(()=>{ // Only manual navigation, search or history moves the viewport.
    const params=new URLSearchParams(location.search) // Preserve old search URLs.
    const id=params.has('reviews')?'reviews':location.pathname.slice(1)||'home' // Translate old route names.
    const section=document.getElementById(id)||document.getElementById('home') // Fall back to the hero.
    const key={services:'item',training:'lesson','buy-sell':'product'}[id] // Optional item inside a section.
    const value=params.get(key) // Read the selected item number.
    const target=key&&value!==null?section.querySelectorAll('details,.card')[Number(value)]:null // Limit lookups to this chapter.
    if(target?.tagName==='DETAILS')target.open=true // Reveal the selected lesson before scrolling.
    const frame=requestAnimationFrame(()=>{ // Wait for the search dialog to close.
      AOS.refresh() // Recalculate reveal positions.
      const top=(target||section).getBoundingClientRect().top+scrollY-document.querySelector('header').offsetHeight-(target?18:0) // Keep the item below the tabs.
      window.scrollTo({top,behavior:reduce||location.key==='default'?'instant':'smooth'}) // Animate in-page jumps.
    }) // End navigation frame.
    return ()=>cancelAnimationFrame(frame) // Cancel superseded requests.
  },[location,reduce]) // Clicking the current hash again also gets a new location.
  return <><Header active={active}/><main>
    {/* Slider and pointer effects remain at the top. */}
    <section id="home" data-path="/"><Hero/></section>
    {/* Full catalogue without an extra page. */}
    <section id="services" data-path="/services" className="wrap block"><div className="between"><h2>Our services<span>.</span></h2><Link className="more" to="/contact">Talk to the team <ArrowRight/></Link></div><Cards/></section>
    {/* Equipment categories and a direct trade-in action. */}
    <section id="buy-sell" data-path="/buy-sell" className="stock"><div className="wrap block">
      {/* Intro and product enquiry. */}
      <small>HARDWARE</small><h2>Buy, sell or upgrade.</h2><p>Explore new and pre-owned computers. Ask about trade-ins, office orders or current availability.</p>
      {/* Stagger the three product photos as they enter view. */}
      <div className="grid">{hardware.map((s,i)=><div key={s.title} data-aos="fade-up" data-aos-delay={i*100}><a className="card" href={whatsappUrl('Please share availability for '+s.title)}><img loading="lazy" src={s.image} alt=""/><h3>{s.title}</h3><p>{s.text}</p><strong>Check availability ↗</strong></a></div>)}</div>
      {/* Separate enquiry for selling hardware. */}
      <a className="more" href={whatsappUrl('I would like to sell or exchange my computer.')}>Sell or exchange a computer <ArrowUpRight/></a>
    </div></section>
    {/* Expandable topics work directly on the page. */}
    <section id="training" data-path="/training" className="story"><div className="wrap split">
      {/* Training image stays in view as the syllabus expands. */}
      <FeaturePhoto photo="learn" alt="Hands-on computer training"/>
      {/* Course list and topic-specific WhatsApp drafts. */}
      <div><small>PRACTICAL LEARNING</small><h2>IT training.</h2>{lessons.map(([t,d])=><details key={t} onToggle={()=>AOS.refresh()}><summary>{t}</summary><p>{d}</p><a className="more" href={whatsappUrl('I want to learn '+t)}>Ask about this topic <ArrowUpRight/></a></details>)}<a className="btn" href={whatsappUrl('Please share upcoming IT training batches.')}>Ask about batches <ArrowUpRight/></a></div>
    </div></section>
    {/* Reviews form a distinct chapter between training and company information. */}
    <section id="reviews" data-path="/reviews"><Reviews/></section>
    {/* Combine company information with the original support steps. */}
    <section id="about" data-path="/about" className="story"><div className="wrap split">
      {/* Explain the local service process. */}
      <div><small>ABOUT KESHAV INFOTECH</small><h2>Local IT support in Surat.</h2><p>Our team of 8–10 engineers helps homes and businesses with computers, networks and servers. Emergency enquiries are welcome outside regular hours.</p>
        {/* Reveal the steps in order. */}
        {['Tell us what stopped working and where you’re based.','Discuss your options and arrange a remote session or a visit.','Test the fix together and learn what to do if the issue returns.'].map((t,i)=><article data-aos="fade-up" key={t}><b>0{i+1}</b><p>{t}</p></article>)}</div>
      {/* Illustrative team photography. */}
      <FeaturePhoto photo="team" alt="Team working together"/>
    </div></section>
    {/* The last section includes direct email, call and WhatsApp links. */}
    <section id="contact" data-path="/contact" className="wrap block split"><div><small>CONTACT</small><h2>How can we help?</h2><p>Share your area, device and the issue you’re facing.</p></div><Contact/></section>
  </main><footer><div className="wrap between"><Brand/><p>© {new Date().getFullYear()} Keshav InfoTech</p><Link className="more" to="/">Back to top ↑</Link></div></footer></>
}
AOS.init({once:true,duration:650,offset:35}) // Reveal each item once.
createRoot(document.getElementById('root')).render(<HashRouter><App/></HashRouter>) // Keep existing GitHub Pages URLs.
