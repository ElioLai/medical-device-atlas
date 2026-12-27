// Available only in the local rendering harness, never shipped in release pages.
window.testAtlas={
 get ready(){return ready&&started},
 get id(){return id},
 get parts(){return anchors.map(m=>m&&m.userData.part)},
 snapshot(){
  if(!ready)throw Error('No WebGL')
  paused=true;time=.67;part=-1;fault=0;resetView()
  zoom=1.047;fit();renderModel()
  return renderer.domElement.toDataURL('image/webp',.90)
 }
}
