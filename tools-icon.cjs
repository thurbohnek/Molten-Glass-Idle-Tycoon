/* Makes every app icon from app-assets/icon.svg:  node tools-icon.cjs   (then look at the pictures and commit)
   1) icon-1024.png  2) studio-kit/tools/app-icons.py (iOS, launch screens, background colour)
   3) the Android icons again in full colour; the adaptive layer is drawn to its edges instead of as a small square
   4) app-assets/android/play-icon-512.png for the Play Console listing */
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const A=path.join(__dirname,'app-assets'),R=path.join(A,'android/res'),svg=fs.readFileSync(path.join(A,'icon.svg'),'utf8');
(async()=>{const b=await chromium.launch();
 const shot=async(px,file,{full,round}={})=>{const p=await b.newPage({viewport:{width:px,height:px}});
  const s=svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/,`viewBox="${full?'-256 -256 1536 1536':'0 0 1024 1024'}" width="${px}" height="${px}" style="display:block${round?';border-radius:50%':''}"`);
  await p.setContent(`<body style="margin:0;background:transparent">${s}`);await p.screenshot({path:file,omitBackground:!!round});await p.close()};
 await shot(1024,path.join(A,'icon-1024.png'));
 execFileSync('python3',[path.join(__dirname,'studio-kit/tools/app-icons.py')],{cwd:__dirname,stdio:'inherit'});
 for(const[d,k]of[['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]]){const m=path.join(R,'mipmap-'+d);
  await shot(48*k,path.join(m,'ic_launcher.png'));await shot(48*k,path.join(m,'ic_launcher_round.png'),{round:1});await shot(108*k,path.join(m,'ic_launcher_foreground.png'),{full:1})}
 await shot(512,path.join(A,'android/play-icon-512.png'));await b.close()})();
