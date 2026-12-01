import { HandTracker } from "./hand-tracker.js";
import { Camera } from "./camera.js";
import { drawHands, resizeCanvasToVideo } from "./drawing.js";
import { UI } from "./ui.js";

const ui=new UI(), camera=new Camera(ui.video), tracker=new HandTracker();
let rafId=0, lastVideoTime=-1, lastTimestamp=-1, frameCounter=0, fpsStart=performance.now(), currentFps=0, busy=false, shuttingDown=false;

function updateFps(now){
  frameCounter++;
  const elapsed=now-fpsStart;
  if(elapsed>=1000){currentFps=frameCounter*1000/elapsed;frameCounter=0;fpsStart=now;ui.setFPS(currentFps);}
}
function loop(now){
  if(shuttingDown||!camera.active)return;
  rafId=requestAnimationFrame(loop);
  if(ui.video.readyState<2||ui.video.currentTime===lastVideoTime||busy)return;
  lastVideoTime=ui.video.currentTime;
  if(!resizeCanvasToVideo(ui.canvas,ui.video))return;
  busy=true;
  try{
    // timestamp monotónico requerido por VIDEO; se fuerza incremento si el reloj coincide.
    const timestamp=Math.max(now,lastTimestamp+0.001);lastTimestamp=timestamp;
    const result=tracker.detect(ui.video,timestamp);
    drawHands(ui.ctx,ui.canvas,result,true);
    ui.setTracking(result.landmarks?.length??0);
    ui.updateHandPanels(result);
    ui.setProcess("Detectando");
    updateFps(now);
  }catch(error){
    console.error("Error durante detección:",error);
    ui.setProcess("Error de detección");
    ui.setStatus("Error de detección","error");
  }finally{busy=false;}
}
async function start(){
  ui.startBtn.disabled=true;ui.setStatus("Solicitando cámara","idle");ui.setProcess("Inicializando");
  try{
    ui.setModel("Cargando MediaPipe");
    await tracker.initialize();
    ui.setModel("Modelo listo");
    await camera.open();
    shuttingDown=false;lastVideoTime=-1;lastTimestamp=-1;frameCounter=0;fpsStart=performance.now();
    ui.setRunning(true);ui.setStatus("Cámara activa","ready");ui.setProcess("Detectando");ui.clearPanels();
    cancelAnimationFrame(rafId);rafId=requestAnimationFrame(loop);
  }catch(error){
    console.error(error);tracker.close();camera.close();ui.setRunning(false);ui.error(error?.message??"No fue posible iniciar");
    ui.setModel("No inicializado");
  }finally{ui.startBtn.disabled=camera.active;}
}
function stop(){
  shuttingDown=true;cancelAnimationFrame(rafId);camera.close();tracker.close();
  ui.setRunning(false);ui.setStatus("Cámara apagada","idle");ui.setModel("Sin inicializar");ui.setProcess("En espera");ui.clearPanels();
}
ui.startBtn.addEventListener("click",start);ui.stopBtn.addEventListener("click",stop);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&camera.active)stop();});
window.addEventListener("pagehide",stop);
