/* Evolução visual por XP: não altera estado, XP ou armazenamento. */
(()=>{
 const tiers=[
 {min:0,name:'Sung Jinwoo',phase:'Iniciante · Solo Leveling',emoji:'🥷',aura:'#5d91e8',hair:'black'},
 {min:200,name:'Goku',phase:'Médio · Dragon Ball Z',emoji:'🥋',aura:'#ffad3d',hair:'gold'},
 {min:500,name:'Naruto',phase:'Forte · Modo Sábio',emoji:'🦊',aura:'#f97316',hair:'gold'},
 {min:1000,name:'Ichigo',phase:'Muito forte · Bleach',emoji:'⚔️',aura:'#a855f7',hair:'orange'},
 {min:2000,name:'PRF',phase:'Muito avançado · Elite',emoji:'👮',aura:'#facc15',hair:'black'}
 ];
 avatar=()=>{
  const xp=Math.max(0,Number(state.xp)||0);
  const tier=[...tiers].reverse().find(t=>xp>=t.min)||tiers[0];
  const next=tiers.find(t=>t.min>xp);
  const pct=next?Math.round((xp-tier.min)/(next.min-tier.min)*100):100;
  return '<div class="anime-evolution" style="--anime-aura:'+tier.aura+'" role="img" aria-label="'+tier.name+', '+tier.phase+', '+xp+' pontos de experiência">'+
  '<div class="anime-energy"><span class="anime-particle p1">✦</span><span class="anime-particle p2">✧</span><span class="anime-particle p3">✦</span>'+
  '<span class="anime-hero">'+tier.emoji+'</span><span class="anime-flare">⚡</span></div>'+
  '<div class="anime-label"><strong>'+tier.name+'</strong><small>'+tier.phase+'</small><small>'+xp+' XP · '+(next?'Próxima evolução: '+next.min+' XP':'Evolução máxima')+'</small></div>'+
  '<div class="anime-meter" aria-hidden="true"><i style="width:'+pct+'%"></i></div></div>';
 };
})();
