/* External by design: compatible with the admin's Content-Security-Policy script-src self. */
(() => {
  const key='jiuliu-theme';
  const root=document.documentElement;
  const autoTheme=()=>{const h=new Date().getHours();return h>=7&&h<19?'light':'dark'};
  const stored=()=>{try{const value=localStorage.getItem(key);return (value==='light'||value==='dark')?value:null}catch(_){return null}};
  const apply=theme=>{
    root.dataset.theme=theme;
    root.style.colorScheme=theme;
    const button=document.getElementById('admin-theme-switch');
    if(button){button.setAttribute('aria-label',theme==='dark'?'切换日间模式':'切换夜间模式');button.setAttribute('aria-pressed',String(theme==='dark'));}
  };
  apply(stored()||autoTheme());
  const ready=()=>{
    const button=document.getElementById('admin-theme-switch');
    if(!button)return;
    apply(root.dataset.theme);
    button.addEventListener('click',()=>{
      const next=root.dataset.theme==='dark'?'light':'dark';
      try{localStorage.setItem(key,next)}catch(_){}
      apply(next);
    });
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
  setInterval(()=>{if(!stored())apply(autoTheme());},60000);
})();
