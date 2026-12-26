import {useEffect,useState,useRef} from 'react' // State selects a slide and refs target DOM nodes.
import {Link} from 'react-router-dom' // Navigate without reloading the site.
import {ArrowRight,ArrowLeft,Pause,Play,MessageCircle} from 'lucide-react' // Carousel and chat symbols.
import {gsap} from 'gsap' // Animate the entrance and perspective.
import {ScrollTrigger} from 'gsap/ScrollTrigger' // Tie photo movement to scroll position.
import {useReducedMotion} from 'framer-motion' // Respect the operating system motion setting.
import {whatsappUrl} from './data' // Use the business phone from one source.
gsap.registerPlugin(ScrollTrigger) // Enable scroll-controlled timelines.
const slides = [ // Set the photo, caption and enquiry topic together.
  ['tower','Computer hardware','IT support that','keeps you moving.','From a slow laptop to a full office setup, get on-site and remote IT support across Surat.'], // Default homepage.
  ['server','Network infrastructure','Office networks','built for your team.','Connect workstations, shared files and servers with a network designed around your office.'], // Networking slide.
  ['drive','Data recovery','Important files','gone missing?','Talk to us about recovery options for your drive and a backup plan for the files you rely on.'], // Storage slide.
  ['cpu','System upgrades','More speed from','your current PC.','Tell us what slows you down. We’ll check which memory, storage or processor upgrades fit your machine.'], // Components slide.
] // End of editable slides.
export default function Hero(){ // Keep slide state local so navigation stays stable.
  const root=useRef(null),start=useRef(null) // Scope animations and record touch position.
  const reduce=useReducedMotion() // Disable autoplay and movement when requested.
  const [index,set]=useState(0),[pause,stop]=useState(false),[hover,hold]=useState(false) // Track manual and temporary pauses separately.
  const [visible,show]=useState(true) // Pause the slider while customers read other sections.
  useEffect(()=>{ // Observe the actual hero bounds.
    const observer=new IntersectionObserver(([entry])=>show(entry.isIntersecting)) // Resume only on return.
    observer.observe(root.current) // Attach after mounting.
    return ()=>observer.disconnect() // Release the observer.
  },[]) // One observer per hero.
  const [photo,label,first,last,copy]=slides[index] // Read the active content.
  const move=step=>set(i=>(i+step+slides.length)%slides.length) // Wrap at both ends.
  useEffect(()=>{ // Restart the countdown when the selection changes.
    if(!visible||pause||hover||reduce)return // Keep the current image still.
    const timer=setTimeout(()=>move(1),7500) // Give readers time to finish.
    return ()=>clearTimeout(timer) // Avoid overlapping timers.
  },[index,pause,hover,reduce,visible]) // Re-evaluate playback conditions.
  useEffect(()=>{ // Use separate layers for scroll and pointer transforms.
    if(reduce)return // Show the static composition.
    const ctx=gsap.context(()=>{ // Restore inline styles when leaving Home.
      gsap.to('.depth',{yPercent:9,ease:'none',scrollTrigger:{trigger:root.current,start:'top top',end:'bottom top',scrub:.6}}) // Slow parallax.
      gsap.from('.intro',{y:18,opacity:0,stagger:.09,duration:.65}) // Reveal the location and action links.
    },root) // Limit selectors to this hero.
    return ()=>ctx.revert() // Remove the scroll listener.
  },[reduce]) // Rebuild when motion preferences change.
  function tilt(e){ // Rotate the photo around its centre.
    if(reduce||e.pointerType==='touch')return // Let mobile gestures scroll freely.
    const box=root.current.getBoundingClientRect() // Get local coordinates even after scrolling.
    const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5 // Normalise pointer position.
    gsap.to(root.current.querySelector('.scene'),{rotationY:x*10,rotationX:-y*8,x:x*16,y:y*10,duration:.65,overwrite:true}) // Ease toward the pointer.
  } // End pointer response.
  return <section ref={root} className="hero" aria-label="Featured IT services" onPointerMove={tilt} onPointerLeave={()=>!reduce&&gsap.to(root.current.querySelector('.scene'),{rotationX:0,rotationY:0,x:0,y:0})} onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>65)move(dx<0?1:-1)}}> 
    {/* Separate scroll, tilt and crossfade layers prevent conflicting transforms. */}
    <div className="depth" aria-hidden="true"><div className="scene">
      {/* Keep adjacent images loaded for seamless transitions. */}
      {slides.map(([id])=><img key={id} className={photo===id?'lit':''} src={'./'+id+'.jpg'} alt=""/>)}
      {/* Circuit traces sit closer to the viewer than the photograph. */}
      <svg viewBox="0 0 600 600"><path d="M0 400H82L165 317H235M0 437H90L137 390H175M600 104H520L463 161H407M600 75H505L477 103"/>{[[235,317],[175,390],[407,161],[477,103]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4"/>)}</svg>
    </div></div>
    {/* Copy stays flat so it remains readable during movement. */}
    <div className="wrap stage">
      {/* Location identifies the service area. */}
      <div className="intro kicker"><i/> IT SUPPORT IN SURAT, GUJARAT</div>
      {/* A new key replays the two line entrance. */}
      <div key={photo} className="words"><h1>{first}<br/><span>{last}</span></h1><p>{copy}</p></div>
      {/* The chat link includes the current slide topic. */}
      <div className="actions intro"><a className="btn" href={whatsappUrl('Hi Keshav InfoTech, I need help with '+label+'.')}><MessageCircle/>Chat on WhatsApp</a><Link className="more" to="/services">Explore services <ArrowRight/></Link></div>
      {/* Pause while interacting with the controls. */}
      <div className="controls" onMouseEnter={()=>hold(true)} onMouseLeave={()=>hold(false)} onFocus={e=>{if(e.target.matches(":focus-visible")&&!e.target.matches(".play"))stop(true)}}>
        {/* Buttons support keyboard and touch navigation. */}
        <button aria-label="Previous slide" onClick={()=>move(-1)}><ArrowLeft/></button><button aria-label="Next slide" onClick={()=>move(1)}><ArrowRight/></button>
        {/* Timeline markers also allow direct selection. */}
        <b>0{index+1}</b>{slides.map(([id,name],i)=><button key={id} aria-label={name} className={'mark '+(i===index?'current':'')} onClick={()=>set(i)}/>)}<small>0{slides.length}</small>
        {/* Toggle automatic playback without changing the selection. */}
        {!reduce&&<button className="play" aria-label={pause?'Play':'Pause'} onClick={e=>{stop(!pause);e.currentTarget.blur()}}>{pause?<Play/>:<Pause/>}</button>}
        {/* Caption identifies the current photo. */}
        <span>{label}</span>
      </div>
    </div>
  </section>
}
