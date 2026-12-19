/**
 * Runs in <head> before the page paints.
 * - Marks that JS is on (scroll reveals only hide content when they can also show it).
 * - If this load came from the language toggle, marks it so the toggle thumb slides in from the old side.
 * - On a refresh, starts at the top like a new visit instead of restoring the old scroll position
 *   (unless the address points at a section with #). Normal scroll memory returns after load, so the
 *   browser Back button still behaves as people expect.
 */
export const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('intro-carry-once')==='1'){var t=performance.getEntriesByType('navigation')[0];if(!t||t.type!=='reload')d.classList.add('lang-arrived')}}catch(e){}try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'&&!location.hash&&'scrollRestoration' in history){history.scrollRestoration='manual';window.scrollTo(0,0);addEventListener('load',function(){window.scrollTo(0,0);setTimeout(function(){history.scrollRestoration='auto'},0)})}}catch(e){}})();`
