
(()=>{"use strict";
const $=s=>document.querySelector(s);
const stations=[
 {id:"public",title:"Shop interior",year:"1920",code:"AFC341-S3-I12",src:"../assets/AFC_341-S3-I12_141.jpg",group:"01 / WORK IN PUBLIC",
 sound:"Acoustic landmark: two ascending tones identify the commercial interior.",tones:[420,545],
 script:"Welcome to Work in Public. This photograph is catalogued as Shop interior, dating to 1920. It shows a retail workplace organised around counters, goods and display. Instead of imagining this as simply a place to shop, think about the activities organised by its furnishings. We can describe some objects, but a photograph cannot convey the voices or feelings of the people who worked here. You can pause, repeat, or move to any other station.",
 desc:"A historical black-and-white photograph catalogued as Shop interior. The supplied archival caption points to a retail environment shaped by counters, goods and display. The photograph represents a work environment as well as a place of exchange. The exact dimensions, individual identities and measured locations of objects are not established by the supplied caption; the symbolic diagram below does not claim to reproduce them.",
 analysis:"A counter is a social boundary as well as a physical feature. The room's arrangement makes some kinds of service labour visible while leaving the working conditions of those doing it uncertain.",
 uncertainty:"The image does not give us recorded speech, ambient noise, pay rates or first-person accounts. Interpretations of workers' identities and feelings require additional evidence.",
 legend:"1. Display and counter zone; 2. Another retail zone; 3. A symbolic point of human activity. Not a scaled reconstruction.",
 question:"What additional evidence might help us understand commercial labour?"
 },
 {id:"women",title:"Hosiery mill sewing area",year:"1915",code:"AFC341-S8-I11",src:"../assets/AFC_341-S8-I11_141.jpg",group:"02 / WOMEN AT WORK",
 sound:"Acoustic landmark: three even, short tones evoke repetition. This is not historical machine audio.",tones:[395,395,395],
 script:"This station is Women at Work. The 1915 archival record is titled Hosiery mill sewing area. Women work with sewing machinery inside a shared production setting. The photograph lets us examine the arrangement of people, equipment and repeated tasks. It cannot recover the sound of the machinery or tell us how the workers experienced time, fatigue and skill. What might a worker have added to this account?",
 desc:"A monochrome archival image titled Hosiery mill sewing area, dated 1915. The catalogue information describes women and machines in a sewing workplace. The arrangement suggests an organised production environment. Individual people's names, the precise machine types, distances and working conditions cannot be verified from the supplied caption alone.",
 analysis:"By linking workers to sewing equipment and shared work space, the photograph documents labour as a structured relation among bodies, tools and industrial organisation, rather than an isolated individual action.",
 uncertainty:"No recorded sound, working schedule, wage information or first-person testimony has been established for this image in the exhibition's current source material.",
 legend:"1. Conceptual sewing/work zone; 2. Another repeated-work zone; 3. Representative worker location. Arrangement is interpretive, not measured.",
 question:"Whose account would change how this image is interpreted?"
 },
 {id:"infrastructure",title:"Laying pipes in trench",year:"1916",code:"AFC341-S4-SS1-I33",src:"../assets/AFC_341-S4-SS1-I33_141.jpg",group:"03 / URBAN INFRASTRUCTURE",
 sound:"Acoustic landmark: one low tone followed by two higher tones marks the transition to an outdoor construction site.",tones:[240,445,525],
 script:"Welcome to Urban Infrastructure. This image, dated 1916, is catalogued as Laying pipes in trench. It records the labour of installing pipes in an excavated outdoor site. A finished street may hide the human work beneath it. Here the process is visible, but the photograph does not preserve the sound or bodily sensation of the work. Consider what an audio account from a worker might add to the archive.",
 desc:"The 1916 archival photograph is catalogued as Laying pipes in trench. The title and caption identify an excavation and pipe-installation setting, including workers and a trench. The exact depth, distances and layout of equipment have not been established from the catalogue data and should not be inferred from the diagram.",
 analysis:"Infrastructure is often experienced as an invisible service. This photograph draws attention to the labour that builds urban systems before they are covered over or normalised in everyday use.",
 uncertainty:"Without additional records, we cannot know the workers' experiences, the physical conditions or the original sounds of the construction site.",
 legend:"1. Excavation and pipe zone; 2. Adjacent work area; 3. Conceptual position of human labour. Symbolic only.",
 question:"Which forms of labour remain invisible once infrastructure is complete?"
 }
];
let current=0;let lastOpen=null;let activeAudio=null;let soundNodes=[];
const toolbar=$('#inclusive-toolbar');
toolbar.innerHTML='<span class="toolbar-label">ACCESS SETTINGS /</span><button type="button" id="access-contrast" aria-pressed="false">High contrast</button><button type="button" id="access-large" aria-pressed="false">Larger text</button><button type="button" id="access-text" aria-pressed="false">Text-first</button><button type="button" id="access-stop">Stop sound</button><span id="access-toolbar-status" role="status" aria-live="polite"></span>';
const header=$('header.wrap');
header.querySelector('nav')?.insertAdjacentHTML('beforeend','<a href="#inclusive-tour">Start accessible guided tour</a>');
$('#inclusive-before').innerHTML=`
<section class="access-hero" id="inclusive-intro" aria-labelledby="inclusive-title">
  <p class="access-kicker">INCLUSIVE CULTURAL ACCESS / EVERYDAY WORK IN LONDON, ONTARIO</p>
  <h2 id="inclusive-title">History is more than what we see.</h2>
  <p>Discover everyday work in early twentieth-century London through 38 original photographs and an integrated guided route. In three featured archival objects, visual evidence meets non-visual description, optional spoken interpretation, navigational soundmarks, tactile translation concepts and open-ended questions. Each path remains inside the same exhibition.</p>
  <div class="access-paths"><a class="access-primary" href="#inclusive-tour">Explore the guided tour</a><a href="#s1">Browse all 38 images</a><a href="#inclusive-protocol">Visitor access guide</a></div>
  <p class="access-small">No automatic playback, flashing effects or timed interactions. You may switch formats at any moment. Audio tones and symbolic diagrams are new interpretive work, not original archival evidence.</p>
</section>
<section id="inclusive-tour" aria-labelledby="inclusive-tour-title">
  <p class="access-kicker">01 / MULTI-SENSORY GUIDED ROUTE</p>
  <h2 id="inclusive-tour-title">Choose a station, choose a sense.</h2>
  <p>Each station has an archival photograph, a detailed text alternative, the full spoken tour script, a unique optional soundmark, and a conceptual raised-line graphic. Read, listen or simply explore at your own pace. Your route is not tracked.</p>
  <div class="station-picker" role="group" aria-label="Choose a tour station">
    <button type="button" data-pick="0" aria-pressed="true"><span class="station-numeric">01</span><strong>Work in Public</strong><small>Shop interior (1920)</small></button>
    <button type="button" data-pick="1" aria-pressed="false"><span class="station-numeric">02</span><strong>Women at Work</strong><small>Hosiery mill sewing area (1915)</small></button>
    <button type="button" data-pick="2" aria-pressed="false"><span class="station-numeric">03</span><strong>Urban Infrastructure</strong><small>Laying pipes in trench (1916)</small></button>
  </div>
  <div class="station-layout">
    <div class="station-visuals">
      <figure class="station-photo">
        <img id="access-station-img" src="../assets/AFC_341-S3-I12_141.jpg" alt="Archival photograph titled Shop interior, 1920. Read adjacent full non-visual description." loading="lazy">
        <figcaption id="access-station-meta">Western Archives · AFC341-S3-I12 · 1920</figcaption>
      </figure>
      <div class="tactile-area">
        <strong>Symbolic tactile translation</strong><p class="access-small">Prototype for a future raised-line diagram; not a measured floor plan or an already fabricated tactile object.</p>
        <svg id="tactile-svg" viewBox="0 0 480 245" role="img" aria-labelledby="tactile-title tactile-description" xmlns="http://www.w3.org/2000/svg">
          <title id="tactile-title">Interpretive tactile concept of work zones and human activity</title>
          <desc id="tactile-description">A large outline encloses two work zones and a symbolic point for human activity. All three areas are numbered.</desc>
          <rect x="25" y="20" width="430" height="194" rx="8" fill="#f6f2df" stroke="#1a2a1c" stroke-width="5"/>
          <rect x="55" y="48" width="150" height="54" fill="none" stroke="#1a2a1c" stroke-width="5"/>
          <rect x="273" y="48" width="152" height="54" fill="none" stroke="#1a2a1c" stroke-width="5"/>
          <path d="M65 155 H415" stroke="#1a2a1c" stroke-width="5" stroke-dasharray="14 9"/>
          <circle cx="242" cy="151" r="22" fill="#1a2a1c"/>
          <g font-family="Arial,sans-serif" font-weight="bold" font-size="23" text-anchor="middle" fill="#1a2a1c"><text x="130" y="83">1</text><text x="349" y="83">2</text><text x="242" y="159" fill="#fff">3</text></g>
        </svg>
        <p id="access-tactile-legend"></p><button type="button" id="access-tactile-download">Download SVG concept</button>
        <p class="access-small">Physical raised-line production and tactile-reader validation are required before calling this a usable tactile translation.</p>
      </div>
    </div>
    <div class="station-detail">
      <p class="access-kicker" id="access-station-number"></p>
      <h3 id="access-station-name" tabindex="-1"></h3>
      <div class="access-controls"><button type="button" id="access-speak">Listen to tour</button><button type="button" id="access-soundmark">Play soundmark</button><button type="button" id="access-silence">Stop sound</button></div>
      <p class="access-small" id="access-soundmark-label"></p><p id="access-audio-state" role="status" aria-live="polite"></p>
      <section class="access-block" aria-labelledby="access-script-label"><h4 id="access-script-label">Spoken guide / text transcript</h4><p id="access-script"></p></section>
      <section class="access-block" aria-labelledby="access-description-label"><h4 id="access-description-label">Non-visual object translation</h4><p id="access-description"></p></section>
      <section class="access-block" aria-labelledby="access-analysis-label"><h4 id="access-analysis-label">Curatorial interpretation</h4><p id="access-analysis"></p></section>
      <section class="access-block" aria-labelledby="access-uncertainty-label"><h4 id="access-uncertainty-label">What the archive cannot tell us</h4><p id="access-uncertainty"></p></section>
      <div class="access-participation" aria-labelledby="access-question-label"><h4 id="access-question-label">Participatory question</h4><p id="access-question"></p><p>Choose any prompt to open an alternative reading. No answers are stored or submitted.</p>
        <div class="access-replies" role="group" aria-label="Choose an interpretation"><button type="button" data-response="workers">Missing voices</button><button type="button" data-response="space">Spatial relationships</button><button type="button" data-response="evidence">Missing evidence</button></div>
        <p class="access-response" id="access-response" role="status" aria-live="polite"></p>
      </div>
    </div>
  </div>
  <div class="access-pager"><button type="button" id="access-prev">Previous station</button><button type="button" id="access-next">Next station</button><a href="#s1">Continue to the full archive</a></div>
</section>
<div id="archive-divider"><p class="access-kicker">02 / COMPLETE PHOTOGRAPHIC COLLECTION</p><h2>Six perspectives, 38 archival photographs</h2><p>Original titles, dates and archival reference codes are preserved below. Every object remains part of this single route. Detailed sensory interpretation is demonstrated in the three featured stations, not yet verified for every archival item.</p></div>`;
$('#inclusive-after').innerHTML=`
<section id="inclusive-protocol" aria-labelledby="inclusive-protocol-title">
 <p class="access-kicker">03 / INSTITUTIONAL ACCESS PROTOCOL</p><h2 id="inclusive-protocol-title">Access is an active curatorial practice.</h2>
 <div class="protocol-grid">
  <div><h3>One shared route</h3><p>There is no reduced-function or segregated visitor edition. Visitors can combine image, sound, and text, or explore solely through text, while keeping access to all records.</p></div>
  <div><h3>Sensory advisory</h3><p>The historical images include factories, tools, working bodies and excavation sites. All recorded or generated audio is opt-in; no flashing elements or timed challenges are intended.</p></div>
  <div><h3>Wayfinding without sound</h3><p>Each soundmark also has a written description. Headings, predictable station controls, and the plain-text companion provide equivalent orientation without audio.</p></div>
  <div><h3>Staff and visitor facilitation</h3><p>Ask which formats a visitor prefers; do not assume their impairment or touch their equipment without consent. Explain sound cues in advance and permit unrestricted pauses and departures.</p></div>
  <div><h3>Interpretation versus evidence</h3><p>New soundmarks do not reproduce historic noise. Tactile prototypes simplify concepts and are not literal, measured plans. Distinguish archival metadata from modern interpretation and uncertainty.</p></div>
  <div><h3>Verification status</h3><p>Technical keyboard, zoom and screen-reader checks are required, as is voluntary feedback from access users. A working prototype is not a substitute for disability-led verification.</p></div>
 </div>
 <div class="access-footer-actions"><a href="resources/02_Script/plain-text-tour.txt">Plain-text tour (download)</a><a href="resources/01_Work/curatorial-blueprint.md">Curatorial blueprint and translation guide</a><a href="resources/03_Verification/testing-log.md">Testing protocol and record</a></div>
</section>`;
function stopAudio(){
 if("speechSynthesis" in window)window.speechSynthesis.cancel();
 for(const entry of soundNodes){try{entry.stop(0)}catch(e){}}
 soundNodes=[];
 const state=$("#access-audio-state"); if(state)state.textContent="Audio stopped.";
}
function applyStation(i,moveFocus=false){
 current=(i+stations.length)%stations.length;const d=stations[current];stopAudio();
 $("#access-station-img").src=d.src;
 $("#access-station-img").alt="Archival photograph: "+d.title+", "+d.year+". The full non-visual description follows.";
 $("#access-station-meta").textContent="Western Archives · "+d.code+" · "+d.year;
 $("#access-station-number").textContent=d.group;
 $("#access-station-name").textContent=d.title+" ("+d.year+")";
 $("#access-script").textContent=d.script;
 $("#access-description").textContent=d.desc;
 $("#access-analysis").textContent=d.analysis;
 $("#access-uncertainty").textContent=d.uncertainty;
 $("#access-soundmark-label").textContent=d.sound;
 $("#access-tactile-legend").textContent=d.legend;
 $("#access-question").textContent=d.question;
 $("#access-response").textContent="";
 document.querySelectorAll("[data-pick]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.pick)===current)));
 $("#tactile-title").textContent="Tactile translation concept for "+d.title;
 $("#tactile-description").textContent=d.legend+" This is a symbolic layout concept, not a measured archival plan.";
 if(moveFocus)$("#access-station-name").focus();
}
document.querySelectorAll("[data-pick]").forEach(b=>b.addEventListener("click",()=>applyStation(Number(b.dataset.pick),true)));
$("#access-prev").addEventListener("click",()=>applyStation(current-1,true));
$("#access-next").addEventListener("click",()=>applyStation(current+1,true));
function narrate(){
 if(!("speechSynthesis" in window)){ $("#access-audio-state").textContent="Text transcript is available above; speech synthesis is not supported here.";return}
 stopAudio();const u=new SpeechSynthesisUtterance(stations[current].script);u.lang="en-US";u.rate=.88;
 u.onend=()=>{$("#access-audio-state").textContent="Guide finished."};
 window.speechSynthesis.speak(u);
 $("#access-audio-state").textContent="Playing the spoken tour. The same words appear in the transcript.";
}
$("#access-speak").addEventListener("click",narrate);
$("#access-silence").addEventListener("click",stopAudio);
$("#access-stop").addEventListener("click",stopAudio);
$("#access-soundmark").addEventListener("click",async()=>{
 stopAudio(); const C=window.AudioContext||window.webkitAudioContext;
 if(!C){$("#access-audio-state").textContent="Audio not supported. "+stations[current].sound;return}
 try{let ctx=new C(); await ctx.resume();const tones=stations[current].tones;let start=ctx.currentTime+.06;
 for(let k=0;k<tones.length;k++){
 const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine";osc.frequency.value=tones[k];let t=start+k*.26;
 gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(.06,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+.185);
 osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.2);soundNodes.push(osc);
 }$("#access-audio-state").textContent=stations[current].sound;
 }catch(e){$("#access-audio-state").textContent=stations[current].sound}
});
document.querySelectorAll("[data-response]").forEach(b=>b.addEventListener("click",()=>{
 const msg={
 workers:"The archive photograph rarely preserves workers' own testimony. Oral histories or records created by workers could change this interpretation.",
 space:"Spatial narration may be a way of exploring the photograph without seeing it. A tactile diagram would need historical checking and specialist review.",
 evidence:"Titles and dates are archival metadata, while the soundmark, diagram and curatorial interpretation are contemporary creations. These forms of evidence should remain distinguishable."
 };
 $("#access-response").textContent=msg[b.dataset.response];
}));
for(const [id,className,label] of [["access-contrast","access-contrast","High contrast"],["access-large","access-large","Larger text"],["access-text","access-text-first","Text-first"]]){
 $("#"+id).addEventListener("click",e=>{
 const on=document.body.classList.toggle(className);
 e.currentTarget.setAttribute("aria-pressed",String(on));
 $("#access-toolbar-status").textContent=label+(on?" enabled.":" disabled.");
 });
}
$("#access-tactile-download").addEventListener("click",()=>{
 const el=$("#tactile-svg").cloneNode(true);
 el.setAttribute("xmlns","http://www.w3.org/2000/svg");
 let src='<?xml version="1.0" encoding="utf-8"?>\n'+new XMLSerializer().serializeToString(el);
 const blob=new Blob([src],{type:"image/svg+xml"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="visible-labour-"+stations[current].id+"-tactile-concept.svg";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
applyStation(0);
const lb=$("#lightbox"),lbClose=$("#lbClose");
let lastTrigger=null;
function isOpen(){return lb.classList.contains("open")}
document.querySelectorAll("button.open").forEach(b=>b.addEventListener("click",()=>{
 lastTrigger=b;
 if(isOpen()){ $("header.wrap").inert=true;$("#inclusive-toolbar").inert=true;$("#exhibition-main").inert=true;lbClose.focus();}
}));
function restore(){ $("header.wrap").inert=false;$("#inclusive-toolbar").inert=false;$("#exhibition-main").inert=false;if(lastTrigger)lastTrigger.focus();}
lbClose.addEventListener("click",restore);
lb.addEventListener("click",e=>{if(e.target===lb)restore()});
document.addEventListener("keydown",e=>{
 if(!isOpen())return;
 if(e.key==="Escape"){e.preventDefault();closeLightbox();restore();return}
 if(e.key==="Tab"){
 const candidates=[...lb.querySelectorAll('button:not([disabled]),a[href]')];
 if(!candidates.length)return;
 const first=candidates[0],last=candidates[candidates.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
 }
},true);
})();
