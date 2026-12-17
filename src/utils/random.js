export function pickPrizeByRate(prizes){
  const r = Math.random() * 100;
  let acc = 0;
  for(const p of prizes){
    acc += p.rate;
    if(r <= acc) return p;
  }
  return prizes[prizes.length - 1];
}