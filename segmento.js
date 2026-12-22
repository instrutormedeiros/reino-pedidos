function segmentoDe(produto){
 const s=produto.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
 if(/\b(smart|smart ?watch(es)?|apple watch|galaxy watch|carregador(es)?|fones?|tasers?|power ?banks?|airpods?)\b/.test(s))return 'Imports'
 const rules=[
 ['Relojoaria',/\b(relojoaria|relogios?|roleks|rolequis|rolexs|omegga|cassio|g ?chock|tag ?hoyer|casio|g[ -]?shock|hublot|rolex|omega|tag ?heuer|cartier|tissot|richard mill[e]?r?|audemars|orient|seiko|invicta|citizen)\b/],
 ['Artigos Militares',/\b(militar(es)?|coturnos?|tatic[ao]s?|gandola|farda(mento)?|camuflad[oa]|cantil|ripstop|buff|lanterna de cabeca|joelheira|cotoveleira|saco de dormir|kit (termico|alimentacao|acampamento)|mosquetao|balaclava|gorro de selva|acampamento|repelente|toalha de microfibra|protetor solar|lenco umedecido)\b/],
 ['Imports',/\b(imports|iphone\d*|airpods?|perfumes?|fones?|ipad|macbook|carregador|power ?bank|jbl|playstation|celular|smartphone)\b/]]
 const hits=rules.filter(([,r])=>r.test(s))
 if(hits.length)return hits.length===1?hits[0][0]:'A revisar'
 const marcas='relogio casio gshock hublot rolex omega tagheuer cartier tissot richardmille audemars piguet orient seiko invicta citizen montblanc bvlgari bulgari patek philippe breitling longines panerai vacheron constantin jaeger lecoultre chopard iwc rado tudor zenith swatch fossil timex technos mondaine festina movado jacobandco speedmaster seamaster submariner daytona datejust nautilus royaloak aquanaut curren naviforce pagani victorinox diesel skmei luminox'.split(' ')
 function perto(a,b){
  if(a===b)return true
  const max=b.length>=8?2:1
  if(b.length<5||Math.abs(a.length-b.length)>max)return false
  const d=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i+j))
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
   d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]))
   if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)
  }
  return d[a.length][b.length]<=max
 }
 const palavras=s.split(' ')
 for(let i=0;i<palavras.length;i++){
  const palavra=palavras[i]
  if(marcas.some(m=>perto(palavra,m)))return 'Relojoaria'
  if(marcas.includes(palavra+palavras[i+1]))return 'Relojoaria'
 }
 return 'A revisar'
}
