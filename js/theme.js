const ThemeManager=(()=>{
  const root=document.documentElement;const media=window.matchMedia("(prefers-color-scheme: dark)");
  function apply(theme,announce=false){root.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme=== "dark"?"#0b1120":"#059669");const button=document.getElementById("theme-toggle");if(button){button.setAttribute("aria-label",theme=== "dark"?"Kunduzgi rejimga o‘tish":"Tungi rejimga o‘tish");button.setAttribute("aria-pressed",String(theme=== "dark"));}if(announce&&window.App?.showToast)window.App.showToast(theme=== "dark"?"Tungi rejim yoqildi":"Kunduzgi rejim yoqildi");}
  function init(){const saved=Storage.getTheme();apply(saved||(media.matches?"dark":"light"));}
  function toggle(){const next=root.dataset.theme=== "dark"?"light":"dark";Storage.setTheme(next);apply(next,true);}
  document.addEventListener("DOMContentLoaded",()=>{init();document.getElementById("theme-toggle")?.addEventListener("click",toggle);media.addEventListener?.("change",event=>{if(!Storage.getTheme())apply(event.matches?"dark":"light")});});
  return {init,toggle,apply};
})();
