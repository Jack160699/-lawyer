/**
 * Runs in <head> before the page paints.
 * - Marks that JS is on (scroll reveals only hide content when they can also show it).
 * - On a refresh, starts at the top like a new visit instead of restoring the old scroll position
 *   (unless the address points at a section with #). Normal scroll memory returns after load, so the
 *   browser Back button still behaves as people expect.
 */
export const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var n=performance.getEntriesByType('navigation')[0];if(n&&n.type==='reload'&&!location.hash&&'scrollRestoration' in history){history.scrollRestoration='manual';window.scrollTo(0,0);addEventListener('load',function(){window.scrollTo(0,0);setTimeout(function(){history.scrollRestoration='auto'},0)})}}catch(e){}})();`
