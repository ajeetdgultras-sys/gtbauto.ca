// Optional site-wide setting; always respect the operating system setting.
const media = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
export const reduceMotion=()=>!!media?.matches || document.documentElement.dataset.reduceMotion==='true';
export function onMotionChange(callback:()=>void){
  media?.addEventListener('change',callback);
  document.addEventListener('gtb:motionchange',callback);
}
