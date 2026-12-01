import {useState,useEffect,useRef} from 'react';
import {supabase,isSupabaseConfigured} from './lib/supabase';

export function useStored<T>(key:string, initial:T){
  const k='exploradores-v2:'+key;
  const [value,setValue]=useState<T>(()=>{
    try{return JSON.parse(localStorage.getItem(k)||'null')??initial}
    catch{return initial}
  });
  const loadedFromRemote=useRef(false);

  useEffect(()=>{
    if(!isSupabaseConfigured||!supabase)return;
    let active=true;
    supabase.from('app_state').select('value').eq('key',k).maybeSingle().then(({data})=>{
      if(active&&data&&data.value!==undefined){
        loadedFromRemote.current=true;
        setValue(data.value as T);
        try{localStorage.setItem(k,JSON.stringify(data.value))}catch{}
      }else{
        loadedFromRemote.current=true;
      }
    });
    return ()=>{active=false};
  },[k]);

  useEffect(()=>{
    try{localStorage.setItem(k,JSON.stringify(value))}
    catch{alert('No se pudo guardar: almacenamiento lleno. Reduce los archivos.')}
    if(isSupabaseConfigured&&supabase&&loadedFromRemote.current){
      supabase.from('app_state').upsert({key:k,value,updated_at:new Date().toISOString()},{onConflict:'key'}).then(()=>{});
    }
  },[k,value]);

  return [value,setValue] as const;
}
