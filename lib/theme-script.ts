// Pre-paint theme bootstrap (prototype). Inlined at the top of <body> so
// <html data-theme / data-home> is correct before the first paint.
//
// Modes. The default is 'auto': bright by day, dark at night (the sun becomes a moon). light and dark pin one:
//   ?theme=light | dark | auto   -> remembered in localStorage
//   ?theme=reset                 -> forget it, back to the default
// "auto" follows the visitor's local clock with an approximate seasonal
// sunrise/sunset (northern-hemisphere, ~47°N) and a short dawn/dusk blend.
//
// data-theme = "light" always (the bright design); data-tone = "day" | "night" -> paper/ink darkened at night (flip at daylight 0.5). The old black dark theme lives on branch dark-theme-archive.
// data-home  = present on the homepage only (never on sync.* or other routes)
// --wash-a   = opacity of the cream wash over the background media. Light theme only:
//              explicit light = 0.62; auto ramps 0.30 -> 0.62 through the morning.
//              It is 0 in the dark half so white ink never sits on a half-washed photo.
//
// Exposes window.__applyTheme so ThemeController can re-run it on client-side
// navigation and on a slow timer.
import { SHOW_TONE_TOGGLE } from "./tone-flag";
import { BOTTOM_MODE } from "./bottom-mode";
import { HERO_INNER_RE_SRC } from "./hero-routes";

export const THEME_SCRIPT = `(function(){
  var LOCK_DAY=${SHOW_TONE_TOGGLE ? "false" : "true"}; // lib/tone-flag.ts: when the toggle is off the site is always day
  var d=document.documentElement;
  var KEY='theme-preview';
  var DEFAULT='auto'; // day = bright, night = dark (sun by day, moon by night). ?theme=light|dark pins one.
  function fromUrl(){try{var m=/[?&]theme=(light|dark|auto|reset)\\b/.exec(location.search);return m&&m[1]}catch(e){}return null}
  function get(){try{return localStorage.getItem(KEY)}catch(e){}return null}
  function put(v){try{if(v==='reset')localStorage.removeItem(KEY);else localStorage.setItem(KEY,v)}catch(e){}}
  function ss(x,a,b){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
  function daylight(n){
    var h=n.getHours()+n.getMinutes()/60;
    var doy=Math.floor((n-new Date(n.getFullYear(),0,0))/864e5);
    var w=Math.cos(2*Math.PI*(doy-355)/365);
    var rise=6.75+1.25*w, set=19-2.5*w, k=0.4;
    return ss(h,rise-k,rise+k)*(1-ss(h,set-k,set+k));
  }
  function apply(){
    var u=fromUrl(); if(u)put(u);
    var mode=u&&u!=='reset'?u:(u==='reset'?DEFAULT:(get()||DEFAULT));
    if(LOCK_DAY){mode='light';try{localStorage.removeItem(KEY)}catch(e){}}   // day only: ignore ?theme=, the clock and any saved choice
    // The design is always the bright one; night only changes the tone (paper + ink), never the layout.
    var theme='light', tone='day', wash=0.62;
    if(mode==='dark'){tone='night'}
    else if(mode==='auto'){var dl=daylight(new Date());tone=dl>=0.5?'day':'night'}
    var prev=d.getAttribute('data-tone');
    if(prev&&prev!==tone){d.classList.add('theme-fade');setTimeout(function(){d.classList.remove('theme-fade')},1600)}
    d.setAttribute('data-theme',theme);
    d.setAttribute('data-tone',tone);
    d.setAttribute('data-theme-mode',mode);
    d.style.setProperty('--wash-a',wash.toFixed(3));
    var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}
    m.setAttribute('content',tone==='night'?'#2A2622':'#F7F3EE');
    var sub=/^(sync)\\./.test(location.hostname);
    var home=!sub&&/^\\/([a-z]{2})?\\/?$/.test(location.pathname);
    var inner=!sub&&new RegExp(${JSON.stringify(HERO_INNER_RE_SRC)}).test(location.pathname);   // lib/hero-routes.ts: inner pages wear the landing shell too
    if(home||inner)d.setAttribute('data-home','');else d.removeAttribute('data-home');
    if(inner)d.setAttribute('data-inner','');else d.removeAttribute('data-inner');
    if(${BOTTOM_MODE === "blur" ? "true" : "false"})d.setAttribute('data-bottom','blur');else d.removeAttribute('data-bottom');   // lib/bottom-mode.ts
  }
  window.__applyTheme=apply;
  apply();
})();`;
