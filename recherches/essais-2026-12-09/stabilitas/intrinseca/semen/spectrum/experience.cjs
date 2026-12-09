const S=require('./spectrum.js');
console.log('experience,parameter,value,quantity');
for(const g of [.01,.05,.1,.5,1,Math.PI])console.log(`pair,${g},${S.pair(1,g,0).max},max_action_B`);
for(const t of [0,5,10,15,20,30])console.log(`triplet,${t},${S.triplet(.2,t).fraction},side_action`);
for(const T of [.25,.5,1,1.5,2])console.log(`receiver,${T},${S.receiver(1,T).power},normalized_power`);
for(const M of [1,1.5,2,4,8])console.log(`diatomic,${M},${S.bands(1,M).gap},angular_gap`);
