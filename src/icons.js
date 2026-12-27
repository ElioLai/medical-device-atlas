// Original 24 px line symbols shared by the lab, library and component chain.
const drawings={
 lab:'M12 2 2.8 7.4V17L12 22l9.2-5V7.4ZM3 7.4l9 5 9-5M12 22v-9.6M7.5 4.8l9.3 5.1',
 catalog:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 compare:'M4 4h6v16H4zM14 4h6v16h-6zM6.5 9h1M16.5 15h1',
 quality:'M22 12A10 10 0 1 1 12 2M18 12a6 6 0 1 1-6-6m0 6L21 3M17 3v4h4',
 globe:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 left:'M14.5 5 8 12l6.5 7', right:'M9.5 5 16 12l-6.5 7',arrow:'M3 12h17m-6-6 6 6-6 6',
 down:'m6 9 6 6 6-6',close:'M5 5l14 14M19 5 5 19',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 external:'M10 4H4v16h16v-6M14 3h7v7M21 3 10 14',
 next:'M6 5v14l10-7ZM19 5v14',play:'M7 4v16l13-8z',pause:'M8 5v14M16 5v14',reset:'M3 10A9 9 0 1 1 6 19M3 4v6h6',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 shrink:'M9 3v6H3M15 3v6h6M3 15h6v6m12-6h-6v6',
 rotate:'M3 11c0-6 18-6 18 1 0 3-6 5-11 4M3 7v5h5M8 13l-3 3 3 3',
 home:'M4 10 12 3l8 7v10H4zM9 20v-7h6v7',
 trace:'M2 12h5l3-9 4 18 3-9h5',
 light:'M9 17c0-3-4-3-4-8a7 7 0 0 1 14 0c0 5-4 5-4 8ZM10 21h4',
 eye:'M2 12Q12-3 22 12 12 27 2 12M15.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 0 0 7 0',
 panel:'M3 4h18v13H3zM12 17v4M8 21h8M6 11h3l2-4 3 7 2-4h2',
 cpu:'M5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z',
 math:'M3 20h18M5 16v-5m5 5V5m5 11V9m5 7V3',
 scan:'M3 9V3h6m6 0h6v6m0 6v6h-6M3 15v6h6M2 12h20M7 8h10M7 16h10',
 sensor:'M4 15a8 8 0 0 1 16 0M7 15a5 5 0 0 1 10 0M12 14v6M9 20h6',
 cable:'M2 7h4v4H2zM18 13h4v4h-4zM6 9h2a4 4 0 0 1 4 4v1a1 1 0 0 0 1 1h5',
 lens:'M3 12h18M12 2q-9 10 0 20 9-10 0-20M4 6l4 2M4 18l4-2',
 pressure:'M3 18a10 10 0 1 1 18 0ZM12 15l5-6M6 12l1 1M9 8l1 2',
 bolt:'M13 2 4 14h7l-1 8 10-12h-8z',
 drop:'M12 2C9 7 5 10 5 14a7 7 0 1 0 14 0c0-4-4-7-7-12M9 14q0 3 3 3',
 magnet:'M4 3h5v11a3 3 0 0 0 6 0V3h5v11a8 8 0 0 1-16 0ZM4 7h5m6 0h5',
 temp:'M10 13V5a2 2 0 0 1 4 0v8a5 5 0 1 1-4 0ZM12 10v8M17 5h3m-3 4h2',
 tube:'M7 3h10M9 3v14a3 3 0 1 0 6 0V3M9 12h6',
 motor:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M12 3v6M4 16l5-3m6 0 5 3',
 wind:'M3 8h11a3 3 0 1 0-3-3M3 12h16a2 2 0 1 0-2-2M3 16h11a3 3 0 1 1-3 3',
 check:'m4 12 5 5L20 6',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 info:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 11v6M12 7v.2',
 baseline:'M2 8h4m4 0h4m4 0h4M2 17h5l4-4 4 5 4-5 3 1',
 stack:'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
 list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11'
}
const symbols={
 pulse:'light eye cpu math panel',ecg:'sensor cable cpu math panel',patch:'sensor cable trace cpu panel',
 monitor:'sensor trace cpu math panel',cuff:'pressure motor sensor trace math',probe:'temp bolt cable cpu panel',infrared:'eye lens sensor cpu panel',
 ultrasound:'bolt sensor stack trace panel',xray:'light scan lab sensor panel',ct:'rotate lab sensor stack panel',mri:'magnet sensor cable trace panel',
 chemistry:'light lens tube sensor math',glucose:'tube bolt trace temp panel',counter:'drop lens bolt trace math',pump:'motor rotate magnet cable drop',ventilator:'wind cable lab pressure panel'
}
function icon(name,size=19){
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(name==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(name==='pause'?3.1:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+drawings[name]+'"/></svg>'
}
