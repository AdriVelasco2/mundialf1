export const CIRCUITS_2025 = [
 ['Australia','Albert Park','Melbourne','🇦🇺','#40b7a3'],['China','Shanghai International Circuit','Shanghái','🇨🇳','#df4444'],['Japón','Suzuka','Suzuka','🇯🇵','#ef797b'],['Baréin','Bahrain International Circuit','Sakhir','🇧🇭','#d7a663'],['Arabia Saudí','Jeddah Corniche Circuit','Yeda','🇸🇦','#51bc87'],['Miami','Miami International Autodrome','Miami','🇺🇸','#eb73b4'],['Emilia-Romaña','Autodromo Enzo e Dino Ferrari','Imola','🇮🇹','#6bb183'],['Mónaco','Circuit de Monaco','Montecarlo','🇲🇨','#d96665'],['España','Circuit de Barcelona-Catalunya','Montmeló','🇪🇸','#e5b85c'],['Canadá','Circuit Gilles-Villeneuve','Montreal','🇨🇦','#df5f65'],['Austria','Red Bull Ring','Spielberg','🇦🇹','#85b889'],['Gran Bretaña','Silverstone','Silverstone','🇬🇧','#7295c6'],['Bélgica','Spa-Francorchamps','Stavelot','🇧🇪','#b4c85e'],['Hungría','Hungaroring','Mogyoród','🇭🇺','#7fb38d'],['Países Bajos','Zandvoort','Zandvoort','🇳🇱','#ee9d52'],['Italia','Autodromo Nazionale Monza','Monza','🇮🇹','#5fa98b'],['Azerbaiyán','Baku City Circuit','Bakú','🇦🇿','#65b6c4'],['Singapur','Marina Bay Street Circuit','Singapur','🇸🇬','#ab83d9'],['Estados Unidos','Circuit of the Americas','Austin','🇺🇸','#7695cc'],['Ciudad de México','Autódromo Hermanos Rodríguez','Ciudad de México','🇲🇽','#74b989'],['São Paulo','Interlagos','São Paulo','🇧🇷','#e5c968'],['Las Vegas','Las Vegas Strip Circuit','Las Vegas','🇺🇸','#b784d9'],['Qatar','Lusail International Circuit','Lusail','🇶🇦','#d18fa9'],['Abu Dhabi','Yas Marina Circuit','Abu Dhabi','🇦🇪','#63c7cd']
];
const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
export function circuitFor(name){const key=normalize(name);return CIRCUITS_2025.find(c=>key.includes(normalize(c[0])))||null}
export const TROPHIES=[
 {id:'debut',title:'Semáforos apagados',description:'Disputa tu primer GP',key:'starts',target:1,icon:'🚦'},
 {id:'win',title:'Sabor a victoria',description:'Gana una carrera',key:'wins',target:1,icon:'🏆'},
 {id:'wins5',title:'Mano de campeón',description:'Gana 5 carreras',key:'wins',target:5,icon:'👑'},
 {id:'podium',title:'Al cajón',description:'Consigue un podio',key:'podiums',target:1,icon:'🥉'},
 {id:'podiums5',title:'Habitual del podio',description:'Consigue 5 podios',key:'podiums',target:5,icon:'🥇'},
 {id:'pole',title:'Vía libre',description:'Consigue una pole',key:'poles',target:1,icon:'⏱'},
 {id:'poles5',title:'A una vuelta',description:'Consigue 5 poles',key:'poles',target:5,icon:'⚡'},
 {id:'fastest',title:'Vuelta de oro',description:'Consigue una vuelta rápida',key:'fastestLaps',target:1,icon:'🟣'},
 {id:'fastest5',title:'Contra el crono',description:'Consigue 5 vueltas rápidas',key:'fastestLaps',target:5,icon:'🔥'},
 {id:'points100',title:'Centenario',description:'Suma 100 puntos',key:'points',target:100,icon:'💯'},
 {id:'starts10',title:'Veterano',description:'Disputa 10 GP',key:'starts',target:10,icon:'🏁'},
 {id:'sprint',title:'Salida explosiva',description:'Gana un sprint',key:'sprintWins',target:1,icon:'🚀'}
];
export function achievements(championshipId, season, calculate){
 const unlocked=new Map();
 for(let index=0;index<season.races.length;index++){
  for(const p of calculate(season.players,season.races.slice(0,index+1))){
   for(const t of TROPHIES){const id=JSON.stringify([championshipId,p.id,t.id]);if(p[t.key]>=t.target&&!unlocked.has(id))unlocked.set(id,{...t,id,playerId:p.id,playerName:p.name,championshipId,season:season.season,race:season.races[index].name,raceIndex:index,date:season.races[index].date||''})}
  }
 }
 if(season.finishedAt&&season.finalStandings?.[0]){const p=season.finalStandings[0],id=JSON.stringify([championshipId,p.id,'champion']);unlocked.set(id,{id,title:'Campeón del mundial',description:'Termina primero en el mundial',icon:'👑',playerId:p.id,playerName:p.name,championshipId,season:season.season,race:'Clasificación final',raceIndex:season.races.length,date:season.finishedAt})}
 return [...unlocked.values()].reverse();
}
export function headToHead(races,a,b,key){let left=0,right=0,ties=0;for(const race of races){const x=(race[key]||[]).find(r=>r.playerId===a),y=(race[key]||[]).find(r=>r.playerId===b);if(!x||!y)continue;const px=x.position==='DNF'?21:Number(x.position),py=y.position==='DNF'?21:Number(y.position);if(px<py)left++;else if(py<px)right++;else ties++}return {left,right,ties,total:left+right+ties}}
