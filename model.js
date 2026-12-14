import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
try {
 const host=document.querySelector('#view');const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));host.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color('#15151b');
 const camera=new THREE.PerspectiveCamera(36,1,.1,200);camera.position.set(13,10,31);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,8.2,0);controls.enableDamping=true;
 scene.add(new THREE.HemisphereLight(0xe6eeff,0x302e32,2));const light=new THREE.DirectionalLight(0xffffff,3);light.position.set(8,20,15);scene.add(light);const rim=new THREE.DirectionalLight(0xa7baff,2);rim.position.set(-10,7,-8);scene.add(rim);
 const data=await(await fetch('assets/kunai-geometry.json')).json();
 const display=data.flatMap(e=>{
  if(!e.bands)return [e];
  const w=e.to[0]-8;
  const x=[8-w,8-w*e.bands,8+w*e.bands,8+w];
  return ['#d2d1d6','#fcfdfd','#aeadb5'].map((color,i)=>({...e,color,from:[x[i],...e.from.slice(1)],to:[x[i+1],...e.to.slice(1)]}));
 });
 const groups=new Map();for(const e of display){const list=groups.get(e.color)||[];list.push(e);groups.set(e.color,list);}
 const box=new THREE.BoxGeometry(1,1,1),dummy=new THREE.Object3D();
 for(const [color,es] of groups){const mesh=new THREE.InstancedMesh(box,color==='#fcfdfd'?new THREE.MeshBasicMaterial({color}):new THREE.MeshStandardMaterial({color,metalness:.35,roughness:.55}),es.length);es.forEach((e,i)=>{dummy.position.set((e.from[0]+e.to[0])/2-8,(e.from[1]+e.to[1])/2,(e.from[2]+e.to[2])/2-8);dummy.rotation.z=(e.angle||0)*Math.PI/180;dummy.position.y-=8;dummy.position.applyQuaternion(dummy.quaternion);dummy.position.y+=8;dummy.scale.set(e.to[0]-e.from[0],e.to[1]-e.from[1],e.to[2]-e.from[2]);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);});scene.add(mesh);}
 function resize(){renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(host);resize();
 for(const [id,pos] of [['front',[0,8.2,34]],['side',[34,8.2,0]],['angle',[13,10,31]]])document.getElementById(id).onclick=()=>{camera.position.set(...pos);controls.target.set(0,8.2,0);controls.update();};
 renderer.setAnimationLoop(()=>{controls.update();renderer.render(scene,camera);});window.modelReady=true;
} catch(e){document.querySelector('#error').textContent='3D 표시를 시작하지 못했습니다: '+e.message;throw e;}
