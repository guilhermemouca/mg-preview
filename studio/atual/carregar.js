// Stable entry for both installation addresses. Resolve the release at editor startup.
const directory=new URL("./",import.meta.url);
const bundled="1.44.0";
export async function start(editor,...args){
 let version=bundled;
 try{
  const manifest=new URL("plugin.json",directory);
  manifest.searchParams.set("release",Date.now());
  const response=await fetch(manifest,{cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(4500)});
  if(response.ok){
   const info=await response.json();
   if(info.name==="MicroGlyphs Studio"&&/^\d+\.\d+\.\d+$/.test(info.version)&&
      info.version.localeCompare(bundled,"en",{numeric:true})>=0)version=info.version;
  }
 }catch{}
 const load=v=>import(new URL("studio-"+v+".js",directory).href);
 let release;
 try{release=await load(version)}catch(error){
  if(version===bundled)throw error;
  release=await load(bundled);
 }
 return release.start(editor,...args);
}
