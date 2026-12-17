(() => {
  const canvas = document.getElementById('celebration');
  const ctx = canvas.getContext('2d');
  let w=0,h=0,dpr=1, particles=[], rockets=[];
  const palette=['#45f1e2','#a5fff4','#e9d59a','#ffffff','#68c9c8','#d4fbef'];

  function resize(){
    dpr=Math.min(window.devicePixelRatio||1,2); w=innerWidth; h=innerHeight;
    canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
    canvas.style.width=w+'px'; canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  addEventListener('resize',resize,{passive:true}); resize();

  class Spark {
    constructor(x,y,color,a,speed){
      this.x=x;this.y=y;this.color=color;this.vx=Math.cos(a)*speed;
      this.vy=Math.sin(a)*speed;this.life=55+Math.random()*40;this.max=this.life;
      this.size=.8+Math.random()*1.9;this.gravity=.035+Math.random()*.035;
    }
    update(){
      this.vx*=.986;this.vy=this.vy*.986+this.gravity;
      this.x+=this.vx;this.y+=this.vy;this.life--;this.alpha=Math.max(0,this.life/this.max);
    }
    draw(){
      ctx.globalAlpha=this.alpha;ctx.fillStyle=this.color;ctx.shadowBlur=10;
      ctx.shadowColor=this.color;ctx.beginPath();ctx.arc(this.x,this.y,this.size,0,Math.PI*2);ctx.fill();
    }
  }
  function explode(x,y,scale=1){
    const count=Math.floor(75*scale);
    for(let i=0;i<count;i++){
      const a=(Math.PI*2*i/count)+(Math.random()-.5)*.13;
      const speed=(1.2+Math.random()*4.4)*scale;
      particles.push(new Spark(x,y,palette[Math.floor(Math.random()*palette.length)],a,speed));
    }
  }
  function launch(x,y){
    rockets.push({x:x??w*(.15+Math.random()*.7),y:h+5,target:y??h*(.12+Math.random()*.4),
      vy:-(7+Math.random()*3),color:palette[Math.floor(Math.random()*palette.length)]});
  }
  function animate(){
    ctx.globalCompositeOperation='destination-out';ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    rockets=rockets.filter(r=>{
      r.y+=r.vy;r.vy+=.06;ctx.globalAlpha=.9;ctx.fillStyle=r.color;
      ctx.beginPath();ctx.arc(r.x,r.y,2,0,Math.PI*2);ctx.fill();
      if(r.y<=r.target||r.vy>0){explode(r.x,r.y,.85+Math.random()*.5);return false;}return true;
    });
    particles=particles.filter(p=>p.life>0);
    particles.forEach(p=>{p.update();p.draw();});
    ctx.globalAlpha=1;ctx.shadowBlur=0;ctx.globalCompositeOperation='source-over';
    requestAnimationFrame(animate);
  }
  animate();

  // Bienvenida festiva y ráfagas suaves durante la visita.
  setTimeout(()=>{launch(w*.27,h*.27);launch(w*.73,h*.23);},500);
  setTimeout(()=>launch(w*.5,h*.17),1250);
  setInterval(()=>{if(document.visibilityState==='visible')launch();},2400);
  addEventListener('pointerdown',e=>launch(e.clientX,e.clientY),{passive:true});
})();