import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Megaminx,FACE_ORDER,NORMALS,FACE_NAMES,COLORS,PIECES,parseMove,dot,cross,norm,scale} from './megaminx-engine.js';
import {TeachingView,createRenderer} from './puzzle-view.js';
import {JourneyPlayer} from './player.js';
import data from './manifest.json';
import {visibleFaceLabels} from './label-layout.js';
import {lessons, formulaParts} from './lesson-guide.js';
const VERTICES=Object.fromEntries(PIECES.filter(p=>p.kind==='corner').map(p=>[p.home,p.anchor])),axisKeys=FACE_ORDER;
const $=id=>document.getElementById(id),svgNS='http://www.w3.org/2000/svg';
const readable=text=>text.replace(/\. (?=Góc |Tâm )/g,'.\n');
function node(tag,text,className){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(className)e.className=className;return e;}
function svgNode(tag,attrs){const e=document.createElementNS(svgNS,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);return e;}
try{
 const scene=new THREE.Scene();scene.background=new THREE.Color('#13283b');
 const camera=new THREE.PerspectiveCamera(38,1,.1,100),host=$('viewport'),view=new TeachingView({scale:1.45});scene.add(view.root);
 const focus=new THREE.Vector3(0,.1,0);let renderer,rendererMode,controls,selectedCamera='stage',followStage=true,lastStage=-1,resizeObserver,lastTime=performance.now();
 let stagePreview=null;
 const labelElements=new Map(axisKeys.map(axis=>{const e=node('span',axis,'axis-label');$('axisLabels').append(e);return[axis,e];}));
 const player=new JourneyPlayer(data,{onChange:(kind)=>{
  if(['seek','cancel','commit'].includes(kind)){rebuild();renderText();if(followStage)setCamera('stage');lastStage=player.stageIndex;}
  else if(kind==='motion'){const q=player.fraction;view.previewMove(player.motion.token,q*q*(3-2*q));} else if(kind==='motion-start'){view.setArrow(player.motion.token);renderControls();}
  else renderControls();
 }});
 function activateRenderer(forceSVG){const oldElement=renderer?.domElement;controls?.dispose();renderer?.dispose?.();oldElement?.remove();const created=createRenderer(host,{forceSVG});renderer=created.renderer;rendererMode=created.mode;view.mode=rendererMode;controls=new OrbitControls(camera,renderer.domElement);controls.target.copy(focus);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=5;controls.maxDistance=16;controls.addEventListener('start',()=>{selectedCamera='free';followStage=false;cameraButtons();});
  renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();activateRenderer(true);rebuild();if(player.motion){const p=player.fraction;view.previewMove(player.motion.token,p*p*(3-2*p));}renderControls();},{once:true});
  $('rendererMode').textContent=rendererMode==='svg'?'SVG · màu nguyên bản':'3D · màu nguyên bản';$('rendererMode').title=rendererMode==='svg'?'Trình duyệt không dùng WebGL; hình SVG vẫn dùng đúng hình học và nước xoay Megaminx.':'Mô hình 3D dùng màu phẳng để giữ đúng màu các mảnh.';resize();
 }
 function resize(){if(!renderer)return;const rect=host.getBoundingClientRect(),width=Math.max(1,rect.width),height=Math.max(1,rect.height);renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();if(followStage)setCamera('stage');}
 function fitCamera(position){camera.position.set(...position);camera.lookAt(focus);camera.updateMatrixWorld();const extent=()=>Math.max(...Object.values(VERTICES).map(v=>{const p=new THREE.Vector3(...v).multiplyScalar(1.45).project(camera);return Math.max(Math.abs(p.x),Math.abs(p.y));}));for(let k=0;k<32;k++){const max=extent();if(max>.78){camera.position.sub(focus).multiplyScalar(1.045).add(focus);}else if(max<.71&&camera.position.distanceTo(focus)>5.4){camera.position.sub(focus).multiplyScalar(.96).add(focus);}else break;camera.updateMatrixWorld();}controls.target.copy(focus);controls.update();}
 function cameraButtons(){for(const b of document.querySelectorAll('[data-camera]')){const active=b.dataset.camera===selectedCamera;b.setAttribute('aria-pressed',String(active));b.classList.toggle('active',active);}}
 function setCamera(name){selectedCamera=name;followStage=name==='stage';const options={stage:previewing()?stagePreview.stage.camera:data.frames[player.index].camera,front:[0,0,8],left:[-8,0,0],right:[8,0,0],back:[0,0,-8],top:[0,8,.02],bottom:[0,-8,.02]};fitCamera(options[name]||(NORMALS[name]?scale(NORMALS[name],8):options.stage));cameraButtons();}
 function renderFaceMaps(){const stickers=view.puzzle.renderData({inset:.955,offset:0}),selected=new Set(highlightIds());
  $('faceMaps').replaceChildren(...FACE_ORDER.map(face=>{const button=node('button',undefined,'face-map');button.type='button';button.setAttribute('aria-label',`Nhìn mặt ${FACE_NAMES[face]}`);button.onclick=()=>setCamera(face);const svg=svgNode('svg',{viewBox:'0 0 120 120',role:'img','aria-label':`Mặt ${face} tại trạng thái ${player.index}`}),n=NORMALS[face],u=norm(cross(n,Math.abs(n[1])>.9?[1,0,0]:[0,1,0])),v=cross(n,u);
   for(const st of stickers.filter(s=>s.face===face)){const coords=st.vertices.map(p=>[60+69*dot(p,u),60-69*dot(p,v)]);svg.append(svgNode('polygon',{points:coords.map(x=>x.join(',')).join(' '),fill:st.hex,stroke:selected.has(st.pieceId)?'#ffffff':'#0c1927','stroke-width':selected.has(st.pieceId)?2.1:1.3,'stroke-linejoin':'round'}));}button.append(svg,node('span',FACE_NAMES[face]));return button;}));
 }
 function previewing(){return stagePreview && player.index===stagePreview.stage.end && !player.running && !player.motion;}
 function highlightIds(){return previewing()?stagePreview.stage.targetPieceIds:data.frames[player.index].highlightPieceIds;}
 function rebuild(){view.setState(new Megaminx(data.frames[player.index].state),{highlightPieceIds:highlightIds(),nextMove:previewing()?null:data.frames[player.index].nextMove});renderFaceMaps();}
 function renderControls(){$('playStage').textContent=player.running?'Ⅱ Tạm dừng':player.paused&&stagePreview?'▶ Xem tiếp chặng':'▶ Xem xoay chặng này';const done=player.index===player.count&&!player.motion,paused=player.paused;$('play').textContent=player.running?'Ⅱ Tạm dừng':paused?'▶ Tiếp tục':'▶ Phát';$('play').setAttribute('aria-label',player.running?'Tạm dừng chuyển động':paused?'Tiếp tục chuyển động':'Phát đến hết hành trình');$('play').setAttribute('aria-pressed',String(player.running));$('play').disabled=done;$('prev').disabled=player.index===0;$('next').disabled=player.index===player.count;$('prevGroup').disabled=player.index===0;$('nextGroup').disabled=player.index===player.count;$('seek').value=player.index;$('position').textContent=`${player.index} / ${player.count}`;
  $('playbackStatus').textContent=previewing()?'Mô hình đang hiển thị cuối chặng.':done?'Đã hoàn thành: cả 12 mặt khớp tâm.':paused?'Đang tạm dừng giữa nước. Bấm Tiếp tục để hoàn tất; chọn mốc khác sẽ trở về trạng thái đúng tại mốc đó.':player.running?'Đang phát. Có thể tạm dừng, đổi tốc độ hoặc chọn một mốc bất kỳ.':`Đang ở trạng thái dừng ${player.index}. Mỗi số liệu và hình 12 mặt được tính từ đúng trạng thái này.`;
 }
 function renderText(){
  const frame=data.frames[player.index];
  const result=previewing();
  const s=result?stagePreview.stage:data.stages[frame.stageIndex];
  const final=player.index===player.count&&!result;
  const [title,goal,why,check]=lessons[s.index];
  $('visualStage').textContent=final?'Đã hoàn thành':`Chặng ${s.index+1} / ${data.stages.length}`;
  $('visualTitle').textContent=final?'Đã giải xong Megaminx':title;
  $('visualGoal').textContent=final?'Hãy nhìn thêm mặt sau và mặt đáy để kiểm tra.':goal;
  $('visualResult').textContent=final?lessons.at(-1)[3]:check;
  $('visualFormula').textContent=final?'Đã xoay xong':s.algorithm.replaceAll("'", '′');
  $('viewState').textContent=result?`Đang xem kết quả của chặng ${s.index+1}. Các mảnh vừa xử lý có viền trắng.`:'';
  $('viewState').hidden=!result;
  $('showResult').hidden=final||!!result;
  $('playStage').hidden=final||!!result;
  $('backBefore').hidden=!result;
  $('continueStage').hidden=!result||s.index===data.stages.length-1;
  $('stageNumber').textContent=final?'Hoàn tất hành trình':`Chặng ${s.index+1} / ${data.stages.length}`;
  $('stepCounter').textContent=final?`${player.count} / ${player.count} nước`:`${player.index-s.start} / ${s.moves.length} nước`;
  $('stageSelect').value=s.index;
  $('stageTitle').textContent=final?'Đã giải xong Megaminx':title;
  $('nextMove').textContent=result||final?'✓':frame.nextMove;
  if(result||final)$('moveExplanation').textContent=result?'Đã đến cuối chặng. Hãy so mô hình với dấu hiệu bên dưới.':'Không còn nước phải xoay.';
  else {
   const m=parseMove(frame.nextMove);
   $('moveExplanation').textContent=`Xoay mặt ${m.face} (tâm ${COLORS[m.face].name}) ${Math.abs(m.power)===2?'hai nấc, tổng cộng 144°':'một nấc, tức 72°'} ${m.power>0?'theo':'ngược'} chiều kim đồng hồ, khi nhìn thẳng vào mặt đó.`;
  }
  $('why').textContent=why;
  $('endCheck').textContent=check;
  $('find').textContent=result||final?check:readable(frame.find);
  $('frameMap').textContent='Ký hiệu trong sách → ký hiệu trên mô hình: '+FACE_ORDER.map(f=>`${f} → ${s.frameMap[f]}`).join(' · ');
  $('localAlgorithm').textContent='Công thức trong sách: '+s.localAlgorithm;
  let j=0;
  $('moveRail').replaceChildren(...formulaParts(s).map(part=>{
   const block=node('div',undefined,'formula-part');
   const buttons=node('div',undefined,'formula-turns');
   for(const move of part.moves){
    const i=s.start+j++;
    const b=node('button',move,player.index===i?'current':player.index>i?'done':'');
    b.type='button'; b.title=`Xem vị trí trước nước ${move}`;
    b.setAttribute('aria-label',`Xem vị trí trước nước ${j}: ${move}`);
    if(player.index===i)b.setAttribute('aria-current','step');
    b.onclick=()=>seek(i);
    buttons.append(b);
   }
   block.append(node('strong',part.label),buttons);return block;
  }));
  $('metrics').replaceChildren(...[['Cạnh trắng đúng',frame.metrics.whiteEdges.length,5],['Cạnh đúng',frame.metrics.solvedEdges.length,30],['Góc đúng',frame.metrics.solvedCorners.length,20]].map(([title,n,total])=>{const box=node('div',undefined,'metric'+(n===total?' full':''));box.append(node('strong',`${n}/${total}`),node('span',title));return box;}));
  for(const b of $('checkpointRow').children){const i=Number(b.dataset.index);b.classList.toggle('current',final?i===player.count:i===s.start);b.classList.toggle('completed',i<player.index);}renderControls();
 }
 function seek(i){stagePreview=null;player.seek(i);}
 function getStage(){return previewing()?stagePreview.stage:data.stages[player.stageIndex];}
 $('showResult').onclick=()=>{const stage=getStage();stagePreview={stage,back:player.index};player.seek(stage.end);};
 $('backBefore').onclick=()=>{if(stagePreview)seek(stagePreview.back);};
 $('continueStage').onclick=()=>{if(stagePreview)seek(stagePreview.stage.end);};
 $('playStage').onclick=()=>{
  if(player.running){player.pause();return;}
  if(player.paused&&stagePreview){player.play();return;}
  const stage=getStage();seek(stage.start);stagePreview={stage,back:stage.start};player.go(stage.end);
 };
 $('stageSelect').replaceChildren(...data.stages.map(s=>{const o=node('option',`${s.index+1}. ${lessons[s.index][0]}`);o.value=s.index;return o;}));
 $('stageSelect').onchange=()=>{const i=Number($('stageSelect').value);followStage=true;seek(data.stages[i].start);setCamera('stage');};
 $('checkpointRow').replaceChildren(...[...data.stages.map(s=>({index:s.start,label:String(s.index+1),title:s.title})),{index:data.moves.length,label:'✓',title:'Kết quả đã giải'}].map(s=>{const b=node('button',s.label);b.dataset.index=s.index;b.title=s.title;b.setAttribute('aria-label',`Đến ${s.title}`);b.onclick=()=>seek(s.index);return b;}));
 $('play').onclick=()=>{if(previewing())seek(player.index);player.toggle();};$('prev').onclick=()=>{stagePreview=null;player.step(-1);};$('next').onclick=()=>{stagePreview=null;player.step(1);};$('prevGroup').onclick=()=>{stagePreview=null;player.group(-1);};$('nextGroup').onclick=()=>{stagePreview=null;player.group(1);};$('reset').onclick=()=>{followStage=true;seek(0);setCamera('stage');};$('speed').onchange=()=>player.setSpeed(Number($('speed').value));$('seek').max=data.moves.length;$('seek').oninput=()=>seek(Number($('seek').value));
 for(const b of document.querySelectorAll('[data-camera]'))b.onclick=()=>setCamera(b.dataset.camera);
 $('disclosure').textContent=data.disclosure;$('notation').textContent=data.notation;$('scramble').textContent='Từ khối đã giải, dùng chuỗi sau để tạo đúng trạng thái đầu: '+data.scrambleAlgorithm;$('branches').replaceChildren(...data.branchNotes.map(b=>node('li',`${b.condition}: ${b.action}`)));$('sources').replaceChildren(...data.sources.map(s=>{const li=node('li'),a=node('a',s.title);a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);return li;}));
 document.addEventListener('keydown',event=>{if(event.target.closest('input,select,button,a,summary,[contenteditable]')||event.altKey||event.ctrlKey||event.metaKey)return;const actions={' ':()=>player.toggle(),ArrowRight:()=>event.shiftKey?player.group(1):player.step(1),ArrowLeft:()=>event.shiftKey?player.group(-1):player.step(-1),Home:()=>seek(0),End:()=>seek(player.count)};if(actions[event.key]){event.preventDefault();actions[event.key]();}});
 activateRenderer(new URLSearchParams(location.search).get('renderer')==='svg');rebuild();renderText();setCamera('stage');lastStage=player.stageIndex;resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);
 function updateLabels(){const token=player.motion?.token||data.frames[player.index].nextMove,active=token?parseMove(token).face:null,labels=visibleFaceLabels(camera,host.clientWidth,host.clientHeight,{activeFace:active}),shown=new Map(labels.map(p=>[p.face,p]));for(const[face,e]of labelElements){const p=shown.get(face);e.hidden=!p;if(p){e.style.left=`${p.x}px`;e.style.top=`${p.y}px`;}e.classList.toggle('active',active===face);}
  $('visibleFaces').textContent='Nhìn: '+labels.map(p=>p.face).join(' / ')+' · Tên mặt không đổi khi kéo camera';
  $('motionBadge').textContent=player.motion?`${player.motion.token} · ${player.paused?'tạm dừng · ':''}${Math.round(player.fraction*100)}%`:'';
 }
 function draw(now){const dt=now-lastTime;lastTime=now;player.tick(dt);controls.update();updateLabels();view.updateForCamera(camera);renderer.render(scene,camera);requestAnimationFrame(draw);}requestAnimationFrame(draw);
 // Read-only inspection plus the same permitted transport operations as the UI.
 window.megaminxQA={get stateIndex(){return player.index;},get solved(){return view.puzzle.isSolved();},get signature(){return view.puzzle.signature();},get renderer(){return rendererMode;},get running(){return player.running;},get fraction(){return player.fraction;},get motion(){return player.motion?{...player.motion}:null;},get data(){return data;},seek:i=>seek(i),play:()=>player.play(),pause:()=>player.pause(),next:()=>player.step(1),previous:()=>player.step(-1),nextGroup:()=>player.group(1),previousGroup:()=>player.group(-1)};
}catch(error){console.error(error);$('fatalError').hidden=false;$('fatalError').textContent='Mô hình chưa khởi động được. Hãy tải lại trang. Nếu lỗi tiếp diễn, quay lại CLB Rubik để đọc tài liệu; không coi màn hình trống là một bài đã hoàn tất.';}

