/* VELA ATELIER — interactive 3D spatial model.
   Procedural Three.js interior (no external model files). Three.js is pinned
   via CDN; if WebGL or the CDN is unavailable a fallback image + message is
   shown and the rest of the page remains fully usable. */
(function(){
"use strict";
var roots=Array.prototype.slice.call(document.querySelectorAll("[data-scene-root]"));
if(!roots.length)return;
var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;

var WALLS={plaster:{name:"Warm plaster",color:0xece4d4},stone:{name:"Stone grey",color:0xb9b2a4},
  clay:{name:"Clay wash",color:0xbf8663},sage:{name:"Sage",color:0x9aa184},ink:{name:"Ink",color:0x35312c}};
var FLOORS={oak:{name:"Pale oak"},walnut:{name:"Walnut"},travertine:{name:"Travertine"},concrete:{name:"Polished concrete"}};
var PALETTES={
  linen:{name:"Linen & oak",sofa:0xddd2bd,chair:0xc9b48f,cushion:0xa15c3b,wood:0xb98d5f,metal:0xa8824f,rug:0xe6ddcb,accent:0x5d6248},
  terracotta:{name:"Terracotta",sofa:0xb06a45,chair:0x8f4f30,cushion:0xe8dcc4,wood:0x7a5236,metal:0x3a362f,rug:0xd9c3a5,accent:0x6a7052},
  olive:{name:"Olive & brass",sofa:0x6a7052,chair:0x4f5540,cushion:0xd9c9a3,wood:0x8a6a44,metal:0xa8824f,rug:0xcfc7ae,accent:0xa15c3b},
  charcoal:{name:"Charcoal",sofa:0x3c3a37,chair:0x2c2a28,cushion:0xc9b48f,wood:0x5a4632,metal:0x8d8471,rug:0x8f897c,accent:0xa15c3b}};
var LIGHTING={day:"Day",sunset:"Sunset",night:"Night"};
var VIEWS={entry:{theta:0.62,phi:1.13,radius:16.8,target:[0,1.05,0]},
  aerial:{theta:0.48,phi:0.52,radius:19.5,target:[0,0.6,0]},
  detail:{theta:-0.28,phi:1.24,radius:8.6,target:[-1.1,0.9,-0.4]}};

function fail(root,reason){
  var stage=root.querySelector("[data-scene]");
  if(stage)stage.classList.add("failed");
  var msg=root.querySelector("[data-fallback-reason]");
  if(msg&&reason)msg.textContent=reason;
  root.querySelectorAll("button,input").forEach(function(el){
    if(el.closest(".stage-bar")||el.closest(".panel")){el.disabled=true;el.style.opacity=".45";}
  });
}
function webglOK(){
  try{var c=document.createElement("canvas");
    return !!(window.WebGLRenderingContext&&(c.getContext("webgl2")||c.getContext("webgl")));}
  catch(e){return false;}
}
if(!webglOK()){roots.forEach(function(r){fail(r,"WebGL is not available in this browser, so the interactive model cannot start. The still above shows the same concept room.");});return;}

import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js")
.then(function(THREE){roots.forEach(function(root){initScene(THREE,root);});window.__vela3dReady=true;})
.catch(function(){roots.forEach(function(r){fail(r,"The 3D library could not be loaded (network or CDN unavailable). The still above shows the same concept room, and every other part of the site works as normal.");});});

function initScene(THREE,root){
  var stage=root.querySelector("[data-scene]");
  var frame=root.querySelector(".stage-frame");
  var state={wall:"plaster",floor:"oak",palette:"linen",lighting:"day",
    layers:{seating:true,dining:true,lighting:true,decor:true},view:"entry",auto:!reduced};
  /* restore a saved configuration if requested */
  var wanted=new URLSearchParams(location.search).get("config");
  if(wanted&&window.VelaData){
    var saved=window.VelaData.store("vela_configs",[]).filter(function(c){return c.id===wanted;})[0];
    if(saved){state.wall=saved.wall;state.floor=saved.floor;state.palette=saved.palette;
      state.lighting=saved.lighting;state.layers=Object.assign({},state.layers,saved.layers);
      var nameInput=root.querySelector("[data-config-name]");if(nameInput)nameInput.value=saved.name;}
  }

  var renderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true});}
  catch(e){fail(root,"WebGL could not be initialised on this device. The still above shows the same concept room.");return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.06;
  renderer.domElement.setAttribute("role","img");
  renderer.domElement.setAttribute("aria-label","Interactive 3D model of a concept living space. Drag to orbit, scroll or pinch to zoom. Use the view buttons below for preset camera positions.");
  frame.appendChild(renderer.domElement);

  var scene=new THREE.Scene();
  scene.background=new THREE.Color(0xe8e2d2);
  scene.fog=new THREE.Fog(0xe8e2d2,34,72);
  var camera=new THREE.PerspectiveCamera(42,16/9,0.1,140);

  /* lights */
  var hemi=new THREE.HemisphereLight(0xfff6e6,0xb8a888,0.95);scene.add(hemi);
  var sun=new THREE.DirectionalLight(0xffffff,2.6);
  sun.position.set(7,11,-13);sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.camera.left=-16;sun.shadow.camera.right=16;
  sun.shadow.camera.top=16;sun.shadow.camera.bottom=-16;
  sun.shadow.camera.far=46;sun.shadow.bias=-0.0004;
  scene.add(sun);scene.add(sun.target);
  var fill=new THREE.DirectionalLight(0xfff2df,0.35);fill.position.set(10,8,14);scene.add(fill);

  /* material helpers */
  function mat(color,rough,metal){return new THREE.MeshStandardMaterial({color:color,roughness:rough==null?0.85:rough,metalness:metal||0});}
  var wallMat=mat(WALLS[state.wall].color,0.96);
  var trimMat=mat(0x3a362f,0.6,0.15);
  var stoneMat=mat(0xd8d0bf,0.9);
  var beamMat=mat(0x8a6a44,0.8);
  var glassMat=new THREE.MeshStandardMaterial({color:0xcfe0e2,roughness:0.08,metalness:0.1,transparent:true,opacity:0.18});
  var pal=PALETTES[state.palette];
  var sofaMat=mat(pal.sofa,0.98),chairMat=mat(pal.chair,0.98),cushionMat=mat(pal.cushion,0.95),
      woodMat=mat(pal.wood,0.72),metalMat=mat(pal.metal,0.38,0.75),rugMat=mat(pal.rug,1),accentMat=mat(pal.accent,0.95);
  var leafMat=mat(0x5d6b45,0.95),leaf2Mat=mat(0x77825a,0.95),potMat=mat(0xa15c3b,0.9);
  var shadeMat=new THREE.MeshStandardMaterial({color:0xf3e6cc,roughness:0.9,emissive:0xffca7a,emissiveIntensity:0});
  var bulbMat=new THREE.MeshStandardMaterial({color:0xfff3d6,roughness:0.4,emissive:0xffd9a0,emissiveIntensity:0.15});

  function box(parent,w,h,d,material,x,y,z,ry){
    var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
    m.position.set(x,y,z);if(ry)m.rotation.y=ry;
    m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function cyl(parent,rt,rb,h,material,x,y,z,seg){
    var m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||24),material);
    m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function sph(parent,r,material,x,y,z,sy){
    var m=new THREE.Mesh(new THREE.SphereGeometry(r,24,18),material);
    m.position.set(x,y,z);if(sy)m.scale.y=sy;
    m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }

  /* procedural floor textures */
  function floorTexture(kind){
    var c=document.createElement("canvas");c.width=c.height=512;
    var g=c.getContext("2d");var seed=7;
    function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
    if(kind==="oak"||kind==="walnut"){
      var base=kind==="oak"?[200,169,126]:[107,74,51];
      for(var row=0;row<6;row++){
        var y=row*512/6;
        for(var col=0;col<2;col++){
          var x=col*256+((row%2)?-90:40),v=(rnd()-0.5)*26;
          g.fillStyle="rgb("+(base[0]+v)+","+(base[1]+v*0.8)+","+(base[2]+v*0.6)+")";
          g.fillRect(x,y,256,512/6);
          g.strokeStyle="rgba(60,40,20,.35)";g.lineWidth=2;g.strokeRect(x,y,256,512/6);
          g.strokeStyle="rgba(90,60,30,.16)";g.lineWidth=1;
          for(var i=0;i<7;i++){g.beginPath();var gy=y+rnd()*512/6;g.moveTo(x,gy);
            g.bezierCurveTo(x+80,gy+rnd()*6-3,x+170,gy+rnd()*6-3,x+256,gy);g.stroke();}
        }
      }
    }else if(kind==="travertine"){
      g.fillStyle="#dccdb2";g.fillRect(0,0,512,512);
      for(var i=0;i<2600;i++){g.fillStyle="rgba("+(150+rnd()*70)+","+(125+rnd()*55)+","+(90+rnd()*40)+","+(0.05+rnd()*0.12)+")";
        g.fillRect(rnd()*512,rnd()*512,2+rnd()*22,1+rnd()*2);}
      g.strokeStyle="rgba(120,100,70,.5)";g.lineWidth=3;
      for(var t=0;t<=2;t++){g.beginPath();g.moveTo(t*256,0);g.lineTo(t*256,512);g.stroke();
        g.beginPath();g.moveTo(0,t*256);g.lineTo(512,t*256);g.stroke();}
    }else{
      g.fillStyle="#a9a49a";g.fillRect(0,0,512,512);
      for(var j=0;j<5200;j++){var s=140+rnd()*60;g.fillStyle="rgba("+s+","+s+","+(s-6)+","+(0.05+rnd()*0.1)+")";
        g.fillRect(rnd()*512,rnd()*512,2+rnd()*8,2+rnd()*8);}
      g.strokeStyle="rgba(80,78,72,.45)";g.lineWidth=3;
      g.strokeRect(0,0,256,256);g.strokeRect(256,0,256,256);g.strokeRect(0,256,256,256);g.strokeRect(256,256,256,256);
    }
    var tex=new THREE.CanvasTexture(c);
    tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(3,2);
    tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
    return tex;
  }
  var floorMat=new THREE.MeshStandardMaterial({map:floorTexture(state.floor),roughness:0.78});

  /* ---------- architecture shell ---------- */
  var shell=new THREE.Group();scene.add(shell);
  var ground=new THREE.Mesh(new THREE.PlaneGeometry(90,64),mat(0xb7ad97,1));
  ground.rotation.x=-Math.PI/2;ground.position.y=-0.32;ground.receiveShadow=true;scene.add(ground);
  box(shell,16.4,0.32,12,stoneMat,0,-0.16,0);                       /* terrace plinth */
  var floor=new THREE.Mesh(new THREE.BoxGeometry(15,0.08,10.5),floorMat);
  floor.position.y=0.04;floor.receiveShadow=true;shell.add(floor);
  /* window wall (back, z=-5.25): sill, lintel, pillars between 3 tall windows */
  box(shell,15,0.5,0.28,wallMat,0,0.25,-5.25);
  box(shell,15,0.95,0.28,wallMat,0,4.12,-5.25);
  [[-6.65,1.7],[-2.2,1.6],[2.2,1.6],[6.65,1.7]].forEach(function(p){
    box(shell,p[1],3.15,0.28,wallMat,p[0],2.07,-5.25);});
  [-4.4,0,4.4].forEach(function(cx){
    var glass=new THREE.Mesh(new THREE.PlaneGeometry(2.8,3.15),glassMat);
    glass.position.set(cx,2.07,-5.25);shell.add(glass);
    box(shell,0.07,3.15,0.1,trimMat,cx,2.07,-5.2);
    box(shell,2.8,0.07,0.1,trimMat,cx,2.07,-5.2);
    box(shell,2.9,0.09,0.34,woodMat,cx,0.53,-5.18);               /* window seat ledge */
  });
  /* left wall with panel grooves */
  box(shell,0.28,4.6,10.5,wallMat,-7.5,2.3,0);
  for(var gz=-4;gz<=4;gz+=1.6)box(shell,0.05,4.6,0.06,trimMat,-7.34,2.3,gz);
  /* partial right wall, low, so the model stays open to view */
  box(shell,0.28,1.05,10.5,wallMat,7.5,0.52,0);
  box(shell,0.4,0.09,10.6,woodMat,7.5,1.09,0);
  /* columns + ceiling beams */
  [-4.3,4.3].forEach(function(cx){cyl(shell,0.17,0.19,4.6,stoneMat,cx,2.3,1.6,28);
    cyl(shell,0.26,0.3,0.14,stoneMat,cx,0.07,1.6,28);});
  for(var bz=-4.4;bz<=4.4;bz+=2.2)box(shell,15,0.24,0.3,beamMat,0,4.48,bz);
  box(shell,15,0.14,1.6,wallMat,0,4.66,-4.45);                    /* ceiling band over windows */
  /* staircase + mezzanine slab (right, rising to the back) */
  var stair=new THREE.Group();shell.add(stair);
  for(var s=0;s<9;s++){
    box(stair,2.1,0.14,0.66,woodMat,6.15,0.32+s*0.29,2.5-s*0.66);
    box(stair,2.1,0.3+s*0.29,0.1,wallMat,6.15,(0.3+s*0.29)/2,2.78-s*0.66);
  }
  box(stair,2.3,0.16,2.6,woodMat,6.15,2.95,-4.0);
  for(var rp=0;rp<6;rp++)cyl(stair,0.025,0.025,0.95,metalMat,5.18,0.85+rp*0.42,2.4-rp*1.05,10);
  var rail=cyl(stair,0.035,0.035,6.4,metalMat,5.18,2.15,-0.25,10);
  rail.rotation.x=Math.PI/2-0.4;
  /* outside: pavilion volumes + trees seen through glass */
  var out=new THREE.Group();scene.add(out);
  box(out,7,2.6,3,mat(0xd9cfb8,0.95),-8,1.0,-13);
  box(out,5,3.6,3,mat(0xcabfa4,0.95),7.5,1.5,-15);
  box(out,10,0.3,4,mat(0x8a6a44,0.85),-8,2.45,-13);
  [[-6,-9.5],[5.8,-9],[-1.5,-11],[10,-10.5],[-11,-10]].forEach(function(t,i){
    cyl(out,0.09,0.13,1.5,mat(0x6b4a33,0.9),t[0],0.45,t[1],10);
    sph(out,1.05+i*0.12,i%2?leaf2Mat:leafMat,t[0],1.9,t[1],1.15);
    sph(out,0.7,leafMat,t[0]+0.6,1.45,t[1]+0.3,1);
  });

  /* ---------- furniture layers ---------- */
  var layers={};
  ["seating","dining","lighting","decor"].forEach(function(k){layers[k]=new THREE.Group();scene.add(layers[k]);});

  /* seating: rug, sofa, armchairs, coffee table */
  (function(){
    var g=layers.seating;
    var rug=new THREE.Mesh(new THREE.PlaneGeometry(6.2,4.1),rugMat);
    rug.rotation.x=-Math.PI/2;rug.position.set(-1.1,0.1,0.35);rug.receiveShadow=true;g.add(rug);
    var rugIn=new THREE.Mesh(new THREE.PlaneGeometry(5.7,3.6),accentMat);
    rugIn.rotation.x=-Math.PI/2;rugIn.position.set(-1.1,0.105,0.35);rugIn.receiveShadow=true;
    rugIn.material=accentMat;g.add(rugIn);
    var sofa=new THREE.Group();sofa.position.set(-1.1,0,-1.55);g.add(sofa);
    box(sofa,3.6,0.52,1.2,sofaMat,0,0.42,0);
    box(sofa,3.6,0.95,0.3,sofaMat,0,0.95,-0.48);
    box(sofa,0.32,0.72,1.2,sofaMat,-1.72,0.72,0);
    box(sofa,0.32,0.72,1.2,sofaMat,1.72,0.72,0);
    [-1.08,0,1.08].forEach(function(cx){
      box(sofa,1.02,0.2,0.92,chairMat,cx,0.74,0.08);
      var bc=box(sofa,1.02,0.62,0.2,chairMat,cx,1.12,-0.32);bc.rotation.x=-0.14;
    });
    var p1=box(sofa,0.46,0.46,0.16,cushionMat,-1.25,0.98,-0.14);p1.rotation.set(-0.2,0.25,0.12);
    var p2=box(sofa,0.46,0.46,0.16,accentMat,1.25,0.98,-0.14);p2.rotation.set(-0.2,-0.25,-0.1);
    [[-1.6,-0.45],[1.6,-0.45],[-1.6,0.45],[1.6,0.45]].forEach(function(l){
      cyl(sofa,0.035,0.03,0.2,metalMat,l[0],0.1,l[1],10);});
    function armchair(x,z,ry){
      var a=new THREE.Group();a.position.set(x,0,z);a.rotation.y=ry;g.add(a);
      box(a,0.98,0.44,0.92,chairMat,0,0.4,0);
      var bk=box(a,0.98,0.85,0.24,chairMat,0,0.92,-0.38);bk.rotation.x=-0.1;
      box(a,0.2,0.58,0.92,chairMat,-0.56,0.66,0);
      box(a,0.2,0.58,0.92,chairMat,0.56,0.66,0);
      box(a,0.78,0.16,0.72,sofaMat,0,0.68,0.05);
      var cp=box(a,0.4,0.4,0.14,cushionMat,0,0.92,-0.2);cp.rotation.x=-0.18;
      [[-0.42,-0.36],[0.42,-0.36],[-0.42,0.36],[0.42,0.36]].forEach(function(l){
        cyl(a,0.03,0.025,0.2,woodMat,l[0],0.1,l[1],10);});
    }
    armchair(-3.85,0.95,0.72);
    armchair(1.65,0.95,-0.72);
    var table=new THREE.Group();table.position.set(-1.1,0,0.35);g.add(table);
    cyl(table,0.88,0.88,0.07,woodMat,0,0.44,0,36);
    cyl(table,0.07,0.09,0.42,metalMat,0,0.21,0,14);
    cyl(table,0.34,0.38,0.04,metalMat,0,0.03,0,24);
    box(table,0.44,0.05,0.32,accentMat,-0.3,0.5,0.12,0.3);
    box(table,0.38,0.045,0.28,cushionMat,-0.28,0.55,0.12,0.12);
    cyl(table,0.09,0.13,0.34,potMat,0.38,0.65,-0.18,18);
    sph(table,0.2,leaf2Mat,0.38,0.95,-0.18,1.1);
    /* side table */
    cyl(g,0.34,0.34,0.05,woodMat,1.15,0.58,-1.6,26);
    cyl(g,0.04,0.05,0.56,metalMat,1.15,0.29,-1.6,10);
  })();

  /* dining: table, chairs, bench, island + stools */
  (function(){
    var g=layers.dining;
    var t=new THREE.Group();t.position.set(3.35,0,3.1);g.add(t);
    box(t,2.7,0.09,1.18,woodMat,0,0.78,0);
    [[-1.22,-0.48],[1.22,-0.48],[-1.22,0.48],[1.22,0.48]].forEach(function(l){
      box(t,0.09,0.76,0.09,trimMat,l[0],0.38,l[1]);});
    sph(t,0.3,accentMat,0,0.88,0,0.42);
    sph(t,0.13,cushionMat,-0.12,0.95,0.05);sph(t,0.11,potMat,0.14,0.94,-0.06);
    function chair(x,z,ry){
      var c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry;t.add(c);
      box(c,0.52,0.07,0.5,chairMat,0,0.47,0);
      var bk=box(c,0.52,0.62,0.07,chairMat,0,0.86,-0.24);bk.rotation.x=-0.08;
      [[-0.22,-0.2],[0.22,-0.2],[-0.22,0.2],[0.22,0.2]].forEach(function(l){
        cyl(c,0.025,0.02,0.47,woodMat,l[0],0.23,l[1],8);});
    }
    chair(-0.85,-0.92,0);chair(0.1,-0.92,0);chair(1.0,-0.92,0);
    box(t,2.3,0.1,0.42,woodMat,0,0.46,0.95);
    box(t,0.08,0.44,0.36,trimMat,-1.0,0.22,0.95);box(t,0.08,0.44,0.36,trimMat,1.0,0.22,0.95);
    box(t,0.7,0.12,0.38,cushionMat,-0.55,0.57,0.95);
    box(t,0.7,0.12,0.38,accentMat,0.55,0.57,0.95);
    /* kitchen island, front-left */
    var isl=new THREE.Group();isl.position.set(-4.7,0,3.5);g.add(isl);
    box(isl,2.9,0.92,1.05,wallMat,0,0.46,0);
    box(isl,3.1,0.09,1.24,stoneMat,0,0.97,0);
    for(var d=-1;d<=1;d++)box(isl,0.78,0.68,0.04,woodMat,d*0.92,0.46,0.55);
    cyl(isl,0.16,0.2,0.3,potMat,-0.9,1.17,-0.1,18);
    sph(isl,0.24,leafMat,-0.9,1.5,-0.1,1.05);
    box(isl,0.5,0.04,0.36,accentMat,0.55,1.04,0.12,-0.2);
    [-0.95,0,0.95].forEach(function(sx){
      cyl(isl,0.27,0.27,0.07,chairMat,sx,0.68,1.05,22);
      cyl(isl,0.035,0.035,0.66,metalMat,sx,0.33,1.05,10);
      cyl(isl,0.2,0.22,0.03,metalMat,sx,0.02,1.05,18);
    });
  })();

  /* lighting fixtures (lights themselves stay, glow toggles with mode/layer) */
  var lampLights=[];
  (function(){
    var g=layers.lighting;
    function point(x,y,z,intensity){
      var p=new THREE.PointLight(0xffc98a,0,10,2);p.position.set(x,y,z);
      p.userData.max=intensity;scene.add(p);lampLights.push(p);return p;
    }
    /* arc floor lamp by the sofa */
    cyl(g,0.3,0.34,0.05,metalMat,-3.35,0.05,-1.9,24);
    cyl(g,0.03,0.03,1.9,metalMat,-3.35,0.98,-1.9,10);
    var arm=cyl(g,0.025,0.025,1.15,metalMat,-2.95,1.95,-1.72,10);
    arm.rotation.z=1.15;arm.rotation.y=0.4;
    var shade=cyl(g,0.17,0.3,0.42,shadeMat,-2.55,1.78,-1.55,26);
    sph(g,0.09,bulbMat,-2.55,1.66,-1.55);
    point(-2.55,1.6,-1.55,14);
    /* pendants over dining table */
    [-0.85,0,0.85].forEach(function(dx){
      cyl(g,0.012,0.012,2.1,trimMat,3.35+dx,3.35,3.1,6);
      sph(g,0.17,bulbMat,3.35+dx,2.28,3.1);
      cyl(g,0.05,0.09,0.12,metalMat,3.35+dx,2.46,3.1,14);
    });
    point(3.35,2.15,3.1,16);
    /* pendants over island */
    [-0.8,0.8].forEach(function(dx){
      cyl(g,0.012,0.012,2.2,trimMat,-4.7+dx,3.3,3.5,6);
      var s=cyl(g,0.09,0.24,0.3,shadeMat,-4.7+dx,2.12,3.5,24);
      sph(g,0.07,bulbMat,-4.7+dx,2.02,3.5);
    });
    point(-4.7,1.95,3.5,12);
    /* table lamp */
    cyl(g,0.05,0.07,0.34,metalMat,1.15,0.78,-1.6,12);
    cyl(g,0.16,0.22,0.3,shadeMat,1.15,1.08,-1.6,24);
    point(1.15,1.05,-1.6,7);
  })();

  /* decor: bookshelf, art, plants, sculpture */
  (function(){
    var g=layers.decor;
    var shelf=new THREE.Group();shelf.position.set(-7.05,0,-1.4);g.add(shelf);
    box(shelf,0.42,3.3,0.08,woodMat,0,1.65,-1.55);
    box(shelf,0.42,3.3,0.08,woodMat,0,1.65,1.55);
    var bookCols=[0xa15c3b,0x5d6248,0x35312c,0xc9b48f,0x8f4f30,0x77825a,0xd9c9a3];
    var seed=13;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
    for(var lvl=0;lvl<5;lvl++){
      var y=0.28+lvl*0.68;
      box(shelf,0.42,0.06,3.18,woodMat,0,y,0);
      var z=-1.42;
      while(z<1.3){
        if(rnd()<0.14){z+=0.34;continue;}
        var bw=0.05+rnd()*0.05,bh=0.34+rnd()*0.2;
        box(shelf,0.3,bh,bw,mat(bookCols[Math.floor(rnd()*bookCols.length)],0.9),0,y+0.03+bh/2,z+bw/2);
        z+=bw+0.012;
      }
    }
    box(shelf,0.42,0.08,3.18,woodMat,0,3.36,0);
    /* artwork with procedural canvas */
    function artTexture(){
      var c=document.createElement("canvas");c.width=512;c.height=640;
      var x=c.getContext("2d");
      x.fillStyle="#efe7d6";x.fillRect(0,0,512,640);
      x.fillStyle="#a15c3b";x.beginPath();x.arc(256,300,150,Math.PI,0);x.fill();
      x.fillStyle="#5d6248";x.fillRect(96,300,320,180);
      x.strokeStyle="#35312c";x.lineWidth=5;
      x.beginPath();x.arc(256,300,205,Math.PI,0);x.stroke();
      x.fillStyle="#35312c";x.beginPath();x.arc(368,168,34,0,Math.PI*2);x.fill();
      var t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
    }
    var art=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.88),
      new THREE.MeshStandardMaterial({map:artTexture(),roughness:0.92}));
    art.position.set(-7.32,2.35,2.6);art.rotation.y=Math.PI/2;g.add(art);
    box(g,0.06,2.0,1.62,trimMat,-7.37,2.35,2.6);
    /* plants */
    function plant(x,z,scale){
      var p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(scale||1);g.add(p);
      cyl(p,0.34,0.26,0.62,potMat,0,0.31,0,22);
      cyl(p,0.04,0.06,0.9,mat(0x6b4a33,0.9),0,1.0,0,10);
      sph(p,0.62,leafMat,0,1.85,0,1.18);
      sph(p,0.44,leaf2Mat,0.42,1.5,0.18,1);
      sph(p,0.4,leafMat,-0.4,1.55,-0.15,1);
    }
    plant(-6.3,-4.2,1.15);plant(2.9,-4.35,0.9);plant(-6.5,4.5,0.85);
    /* sculpture on plinth + floor cushions */
    box(g,0.55,1.05,0.55,stoneMat,5.6,0.52,4.55);
    var torus=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.1,18,40),metalMat);
    torus.position.set(5.6,1.52,4.55);torus.rotation.y=0.6;
    torus.castShadow=true;g.add(torus);
    var fc1=cyl(g,0.42,0.46,0.24,cushionMat,-3.3,0.2,2.3,24);
    var fc2=cyl(g,0.42,0.46,0.24,accentMat,-2.45,0.2,2.75,24);
    /* vases by the window seat */
    cyl(g,0.13,0.18,0.55,potMat,-5.9,0.85,-5.0,18);
    cyl(g,0.09,0.13,0.4,accentMat,-5.45,0.78,-5.0,18);
  })();

  /* ---------- apply state ---------- */
  function applyWall(){wallMat.color.setHex(WALLS[state.wall].color);}
  function applyFloor(){
    var old=floorMat.map;floorMat.map=floorTexture(state.floor);floorMat.needsUpdate=true;
    if(old)old.dispose();
  }
  function applyPalette(){
    var p=PALETTES[state.palette];
    sofaMat.color.setHex(p.sofa);chairMat.color.setHex(p.chair);
    cushionMat.color.setHex(p.cushion);woodMat.color.setHex(p.wood);
    metalMat.color.setHex(p.metal);rugMat.color.setHex(p.rug);accentMat.color.setHex(p.accent);
  }
  function applyLayers(){
    Object.keys(layers).forEach(function(k){layers[k].visible=!!state.layers[k];});
    refreshLampGlow();
  }
  function refreshLampGlow(){
    var on=state.layers.lighting;
    var strength=state.lighting==="night"?1:state.lighting==="sunset"?0.55:0.08;
    lampLights.forEach(function(p){p.intensity=on?p.userData.max*strength:0;});
    shadeMat.emissiveIntensity=on?strength*0.85:0;
    bulbMat.emissiveIntensity=on?0.15+strength*1.6:0.05;
  }
  function applyLighting(){
    var m=state.lighting;
    if(m==="day"){
      scene.background.setHex(0xe8e2d2);scene.fog.color.setHex(0xe8e2d2);
      hemi.color.setHex(0xfff6e6);hemi.groundColor.setHex(0xb8a888);hemi.intensity=0.95;
      sun.color.setHex(0xffffff);sun.intensity=2.6;sun.position.set(7,11,-13);
      fill.intensity=0.35;glassMat.opacity=0.16;renderer.toneMappingExposure=1.06;
      ground.material.color.setHex(0xb7ad97);
    }else if(m==="sunset"){
      scene.background.setHex(0xe9c096);scene.fog.color.setHex(0xe9c096);
      hemi.color.setHex(0xffd9ae);hemi.groundColor.setHex(0x8a6a52);hemi.intensity=0.55;
      sun.color.setHex(0xff9a4d);sun.intensity=2.9;sun.position.set(-11,3.4,-12);
      fill.intensity=0.16;glassMat.opacity=0.22;renderer.toneMappingExposure=1.02;
      ground.material.color.setHex(0xa98a6d);
    }else{
      scene.background.setHex(0x141a24);scene.fog.color.setHex(0x141a24);
      hemi.color.setHex(0x8fa3c4);hemi.groundColor.setHex(0x2c2a26);hemi.intensity=0.22;
      sun.color.setHex(0x9db8dd);sun.intensity=0.35;sun.position.set(-6,12,-9);
      fill.intensity=0.05;glassMat.opacity=0.3;renderer.toneMappingExposure=1.0;
      ground.material.color.setHex(0x33383f);
    }
    refreshLampGlow();
    var hud=root.querySelector("[data-hud-lighting]");
    if(hud)hud.textContent=LIGHTING[m]+" light";
  }

  /* ---------- camera orbit ---------- */
  var cam={theta:VIEWS.entry.theta,phi:VIEWS.entry.phi,radius:VIEWS.entry.radius,
    target:new THREE.Vector3().fromArray(VIEWS.entry.target)};
  var anim=null;
  function placeCamera(){
    var sp=Math.sin(cam.phi);
    camera.position.set(
      cam.target.x+cam.radius*sp*Math.sin(cam.theta),
      cam.target.y+cam.radius*Math.cos(cam.phi),
      cam.target.z+cam.radius*sp*Math.cos(cam.theta));
    camera.lookAt(cam.target);
  }
  function goView(name){
    state.view=name;
    var v=VIEWS[name];if(!v)return;
    var from={theta:cam.theta,phi:cam.phi,radius:cam.radius,target:cam.target.clone()};
    var to={theta:v.theta,phi:v.phi,radius:v.radius,target:new THREE.Vector3().fromArray(v.target)};
    if(reduced){cam.theta=to.theta;cam.phi=to.phi;cam.radius=to.radius;cam.target.copy(to.target);placeCamera();return;}
    anim={from:from,to:to,start:performance.now(),dur:1250};
  }
  var pointers=new Map(),pinchDist=0,userMoved=false;
  var el=renderer.domElement;
  el.addEventListener("pointerdown",function(e){
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    el.setPointerCapture(e.pointerId);anim=null;userMoved=true;
    if(pointers.size===2){
      var pts=Array.from(pointers.values());
      pinchDist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
    }
  });
  el.addEventListener("pointermove",function(e){
    if(!pointers.has(e.pointerId))return;
    var prev=pointers.get(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size===1){
      cam.theta-=(e.clientX-prev.x)*0.0052;
      cam.phi=Math.max(0.22,Math.min(1.42,cam.phi-(e.clientY-prev.y)*0.0042));
      placeCamera();
    }else if(pointers.size===2){
      var pts=Array.from(pointers.values());
      var d=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      if(pinchDist>0)cam.radius=Math.max(6.5,Math.min(24,cam.radius*pinchDist/d));
      pinchDist=d;placeCamera();
    }
  });
  function endPointer(e){pointers.delete(e.pointerId);}
  el.addEventListener("pointerup",endPointer);
  el.addEventListener("pointercancel",endPointer);
  el.addEventListener("wheel",function(e){
    e.preventDefault();anim=null;userMoved=true;
    cam.radius=Math.max(6.5,Math.min(24,cam.radius*(e.deltaY>0?1.09:0.92)));
    placeCamera();
  },{passive:false});

  /* ---------- UI binding ---------- */
  function pressGroup(attr,value){
    root.querySelectorAll("["+attr+"]").forEach(function(b){
      b.setAttribute("aria-pressed",b.getAttribute(attr)===value?"true":"false");});
  }
  function nameEl(attr,text){var n=root.querySelector("["+attr+"]");if(n)n.innerHTML=text;}
  function syncUI(){
    pressGroup("data-wall",state.wall);pressGroup("data-floor",state.floor);
    pressGroup("data-palette",state.palette);pressGroup("data-lighting",state.lighting);
    pressGroup("data-view",state.view);
    nameEl("data-wall-name","Wall · <b>"+WALLS[state.wall].name+"</b>");
    nameEl("data-floor-name","Floor · <b>"+FLOORS[state.floor].name+"</b>");
    nameEl("data-palette-name","Palette · <b>"+PALETTES[state.palette].name+"</b>");
    root.querySelectorAll("[data-layer]").forEach(function(sw){
      sw.setAttribute("aria-checked",state.layers[sw.getAttribute("data-layer")]?"true":"false");});
    var autoBtn=root.querySelector("[data-auto-rotate]");
    if(autoBtn)autoBtn.setAttribute("aria-pressed",state.auto?"true":"false");
  }
  root.querySelectorAll("[data-wall]").forEach(function(b){b.addEventListener("click",function(){
    state.wall=b.getAttribute("data-wall");applyWall();syncUI();});});
  root.querySelectorAll("[data-floor]").forEach(function(b){b.addEventListener("click",function(){
    state.floor=b.getAttribute("data-floor");applyFloor();syncUI();});});
  root.querySelectorAll("[data-palette]").forEach(function(b){b.addEventListener("click",function(){
    state.palette=b.getAttribute("data-palette");applyPalette();syncUI();});});
  root.querySelectorAll("[data-lighting]").forEach(function(b){b.addEventListener("click",function(){
    state.lighting=b.getAttribute("data-lighting");applyLighting();syncUI();});});
  root.querySelectorAll("[data-view]").forEach(function(b){b.addEventListener("click",function(){
    goView(b.getAttribute("data-view"));syncUI();});});
  root.querySelectorAll("[data-layer]").forEach(function(sw){sw.addEventListener("click",function(){
    var k=sw.getAttribute("data-layer");state.layers[k]=!state.layers[k];applyLayers();syncUI();});});
  var autoBtn=root.querySelector("[data-auto-rotate]");
  if(autoBtn)autoBtn.addEventListener("click",function(){
    state.auto=!state.auto;userMoved=false;syncUI();});
  var resetBtn=root.querySelector("[data-reset-scene]");
  if(resetBtn)resetBtn.addEventListener("click",function(){
    state={wall:"plaster",floor:"oak",palette:"linen",lighting:"day",
      layers:{seating:true,dining:true,lighting:true,decor:true},view:"entry",auto:!reduced};
    userMoved=false;applyWall();applyFloor();applyPalette();applyLighting();applyLayers();
    goView("entry");syncUI();
    if(window.VelaData)window.VelaData.toast("Scene reset to warm plaster, pale oak, day light.");
  });
  var saveBtn=root.querySelector("[data-save-config]");
  if(saveBtn)saveBtn.addEventListener("click",function(){
    if(!window.VelaData)return;
    var input=root.querySelector("[data-config-name]");
    var name=(input&&input.value.trim())||(WALLS[state.wall].name+" · "+LIGHTING[state.lighting]+" light");
    var cfg={id:"CFG-"+Math.random().toString(36).slice(2,6).toUpperCase(),name:name,
      wall:state.wall,floor:state.floor,palette:state.palette,lighting:state.lighting,
      layers:Object.assign({},state.layers),view:state.view,createdAt:new Date().toISOString()};
    var all=window.VelaData.store("vela_configs",[]);all.unshift(cfg);
    window.VelaData.save("vela_configs",all);
    var fb=root.querySelector("[data-save-feedback]");
    if(fb){fb.innerHTML="Saved “"+window.VelaData.esc(name)+"” in this browser. "+
      '<a href="dashboard.html">View it in your dashboard →</a>';fb.classList.add("show");}
    window.VelaData.toast("Configuration saved — find it in the dashboard.");
  });

  /* ---------- resize + render loop ---------- */
  function resize(){
    var w=frame.clientWidth||800,h=frame.clientHeight||500;
    renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
  }
  if("ResizeObserver" in window)new ResizeObserver(resize).observe(frame);
  window.addEventListener("resize",resize);
  resize();

  applyWall();applyPalette();applyLighting();applyLayers();syncUI();placeCamera();
  var last=performance.now();
  function tick(now){
    requestAnimationFrame(tick);
    var dt=Math.min(0.05,(now-last)/1000);last=now;
    if(anim){
      var t=Math.min(1,(now-anim.start)/anim.dur);
      var e=1-Math.pow(1-t,3);
      cam.theta=anim.from.theta+(anim.to.theta-anim.from.theta)*e;
      cam.phi=anim.from.phi+(anim.to.phi-anim.from.phi)*e;
      cam.radius=anim.from.radius+(anim.to.radius-anim.from.radius)*e;
      cam.target.lerpVectors(anim.from.target,anim.to.target,e);
      if(t>=1)anim=null;
      placeCamera();
    }else if(state.auto&&!userMoved&&pointers.size===0){
      cam.theta+=dt*0.045;placeCamera();
    }
    renderer.render(scene,camera);
  }
  requestAnimationFrame(tick);
}
})();
