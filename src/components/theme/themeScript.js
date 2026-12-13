// Runs synchronously in <head> before first paint: resolves the saved or
// system theme and marks the document so CSS/GSAP know JS is available.
export const THEME_STORAGE_KEY = "flux-theme";

export const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var s=localStorage.getItem('${THEME_STORAGE_KEY}');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=(s==='light'||s==='dark')?s:(m?'dark':'light');d.setAttribute('data-theme',t);d.style.colorScheme=t;}catch(e){}})();`;
