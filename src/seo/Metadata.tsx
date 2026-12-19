import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageView } from "../lib/searchAnalytics";
/**
 * Initial tags are generated at build time. Keep them accurate on client
 * navigation. The route table is imported on demand: it carries every search
 * page's title and FAQ, which would otherwise sit in the main bundle.
 */
export function Metadata() {
  const {pathname}=useLocation();
  useEffect(()=>{
    let live=true;
    void import("./routes").then(({SITE,SHARE_IMAGE,SHARE_IMAGE_ALT,routeMeta,structuredData})=>{
    if(!live)return;
    const meta=routeMeta(pathname);
    document.title=meta.title;
    const set=(selector:string,tag:string,attrs:Record<string,string>)=>{
      let el=document.head.querySelector(selector);
      if(!el){el=document.createElement(tag);document.head.appendChild(el);}
      for(const [key,value] of Object.entries(attrs)) el.setAttribute(key,value);
    };
    set('meta[name="description"]','meta',{name:'description',content:meta.description});
    set('meta[name="robots"]','meta',{name:'robots',content:meta.index?'index, follow, max-image-preview:large':'noindex, follow'});
    set('link[rel="canonical"]','link',{rel:'canonical',href:SITE+(meta.canonical??meta.path)});
    for(const [property,content] of Object.entries({'og:title':meta.title,'og:description':meta.description,'og:url':SITE+(meta.canonical??meta.path),'og:image':SHARE_IMAGE,'og:image:type':'image/png','og:image:width':'1200','og:image:height':'630','og:image:alt':SHARE_IMAGE_ALT,'og:site_name':'GrowthCred','og:locale':'en_ZA','og:type':meta.published?'article':'website'})) set(`meta[property="${property}"]`,'meta',{property,content});
    for(const [name,content] of Object.entries({'twitter:card':'summary_large_image','twitter:title':meta.title,'twitter:description':meta.description,'twitter:image':SHARE_IMAGE,'twitter:image:alt':SHARE_IMAGE_ALT})) set(`meta[name="${name}"]`,'meta',{name,content});
    for(const property of ['article:published_time','article:modified_time','article:author']){
      const selector=`meta[property="${property}"]`;
      if(!meta.published){document.head.querySelector(selector)?.remove();continue;}
      const content=property==='article:author'?'Phila Ngwenya':property==='article:published_time'?meta.published:(meta.modified??meta.published);
      set(selector,'meta',{property,content});
    }
    let json=document.getElementById('site-schema');
    if(!json){json=document.createElement('script');json.id='site-schema';json.setAttribute('type','application/ld+json');document.head.appendChild(json);}
    json.textContent=JSON.stringify(structuredData(meta));
    pageView(meta.title.startsWith("Page Not Found") ? "/404" : meta.path,meta.title);
    });
    return()=>{live=false;};
  },[pathname]);
  return null;
}
