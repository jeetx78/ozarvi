"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const normalise = (path: string) => path.replace(/\/+$/, "") || "/";

export function BrandLoading({ fullScreen = false }: { fullScreen?: boolean }) {
  return <div className={fullScreen ? "brand-loading brand-loading-overlay" : "brand-loading brand-loading-content"} role="status" aria-live="polite" aria-label="Ozarvi Technologies — loading page">
    <div className="brand-loader-panel">
      <Image className="brand-loader-logo" src="/ozarvi-technologies.webp" width={729} height={217} alt="Ozarvi Technologies"/>
      <div className="brand-loader-track" aria-hidden="true"><i/></div>
      <span className="brand-loader-label">Opening page<span aria-hidden="true">…</span></span>
    </div>
  </div>;
}

export function ScrollProgress() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    let frame = 0;
    const update = () => {
      frame=0;
      const root=document.documentElement;
      const max=root.scrollHeight-window.innerHeight;
      const value=max>0 ? Math.min(1,Math.max(0,window.scrollY/max)) : 0;
      if(track.current)track.current.style.transform="scaleX("+value+")";
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    schedule();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    return ()=>{if(frame)cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
  },[]);
  return <div ref={track} aria-hidden="true" className="studio-progress" style={{transform:"scaleX(0)"}}/>;
}

export function NavigationLoader() {
  const [visible,setVisible] = useState(false);

  useEffect(() => {
    let delay: ReturnType<typeof setTimeout> | undefined;
    let safety: ReturnType<typeof setTimeout> | undefined;
    const clearTimers = () => {
      if(delay)clearTimeout(delay);
      if(safety)clearTimeout(safety);
    };
    const dismiss = () => {clearTimers();setVisible(false);};
    function click(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.defaultPrevented) return;
      const element = event.target instanceof Element ? event.target : null;
      const link = element?.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self") || link.getAttribute("aria-disabled") === "true") return;
      const url = new URL(link.href, window.location.href);
      const current = normalise(window.location.pathname);
      if (url.origin !== window.location.origin || normalise(url.pathname) === current || !/^https?:$/.test(url.protocol)) return;
      clearTimers();
      // Never prevent or postpone the normal browser navigation.
      delay = setTimeout(()=>setVisible(true),250);
      // If the browser is still waiting, do not cover the page indefinitely.
      safety = setTimeout(dismiss,4500);
    }
    function keydown(event: KeyboardEvent) {if(event.key==="Escape")dismiss();}
    document.addEventListener("click",click,true);
    window.addEventListener("pageshow",dismiss);
    window.addEventListener("popstate",dismiss);
    document.addEventListener("keydown",keydown);
    return () => {
      clearTimers();
      document.removeEventListener("click",click,true);
      window.removeEventListener("pageshow",dismiss);
      window.removeEventListener("popstate",dismiss);
      document.removeEventListener("keydown",keydown);
    };
  },[]);

  return visible ? <BrandLoading fullScreen/> : null;
}
