export class UI {
  constructor(){
    this.video=document.querySelector("#cameraVideo"); this.canvas=document.querySelector("#overlay"); this.ctx=this.canvas.getContext("2d");
    this.startBtn=document.querySelector("#startBtn"); this.stopBtn=document.querySelector("#stopBtn"); this.placeholder=document.querySelector("#placeholder");
    this.appStatus=document.querySelector("#appStatus"); this.appStatusText=document.querySelector("#appStatusText");
    this.trackingText=document.querySelector("#trackingText"); this.fps=document.querySelector("#fps"); this.modelStatus=document.querySelector("#modelStatus");
    this.handsCount=document.querySelector("#handsCount"); this.processStatus=document.querySelector("#processStatus");
    this.leftPanel=document.querySelector("#leftHand"); this.rightPanel=document.querySelector("#rightHand");
  }
  setStatus(text,state="idle"){this.appStatusText.textContent=text;this.appStatus.dataset.state=state;}
  setModel(text){this.modelStatus.textContent=text;}
  setTracking(count){this.trackingText.textContent=count?`${count} ${count===1?"mano detectada":"manos detectadas"}`:"Buscando manos…";this.handsCount.textContent=`${count} ${count===1?"mano":"manos"}`;}
  setFPS(value){this.fps.textContent=value?Math.round(value):"—";}
  setRunning(running){this.startBtn.disabled=running;this.stopBtn.disabled=!running;this.placeholder.hidden=running;}
  setProcess(text){this.processStatus.textContent=text;}
  updateHandPanels(results){
    const handedness=results?.handedness??results?.handednesses??[];
    const labels=[];
    for(let i=0;i<(results?.landmarks?.length??0);i++){
      const category=handedness[i]?.[0]?.categoryName??handedness[i]?.[0]?.displayName??"Mano";
      labels.push(category.toLowerCase().includes("left") ? "Right" : category.toLowerCase().includes("right") ? "Left" : category);
    }
    this.updatePanel(this.leftPanel,labels.some(v=>v.toLowerCase().includes("left")),"Mano izquierda");
    this.updatePanel(this.rightPanel,labels.some(v=>v.toLowerCase().includes("right")),"Mano derecha");
  }
  updatePanel(panel,detected,title){panel.classList.toggle("detected",detected);panel.querySelector(".hand-state").textContent=detected?"Detectada":"No detectada";}
  clearPanels(){this.updatePanel(this.leftPanel,false,"Mano izquierda");this.updatePanel(this.rightPanel,false,"Mano derecha");this.setTracking(0);this.setFPS(0);this.ctx.clearRect(0,0,this.canvas.width,this.canvas.height);}
  error(message){this.setStatus("Error de cámara o modelo","error");this.trackingText.textContent=message;this.setProcess("Error");}
}
