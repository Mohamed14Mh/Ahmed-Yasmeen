(()=>{
 const field=document.getElementById('dust');
 const small=matchMedia('(max-width: 960px)').matches;
 for(const edge of ['left','right']){
  const right=edge==='right';
  const count=small?6:10;
  for(let n=0;n<count+14;n++){
   const bloom=n<count, el=document.createElement('span');
   const pos=bloom?n:n-count;
   const y=(pos+(right ? .87 : .42))*100/(bloom?count:14);
   const x=bloom?(small?1+pos%2*2:2+(pos*7+(right?3:0))%19):1+Math.random()*(small?18:36);
   const size=bloom?(small?17:23)+(pos*7%11):5+Math.random()*8;
   el.className=bloom?'bud '+['rose','blue','ivory'][(pos+Number(right))%3]:'star';
   el.style.cssText=edge+':'+x+'%;top:'+y+'%;width:'+size+'px;--speed:'+((bloom?10:3)+Math.random()*4)+'s;animation-delay:-'+Math.random()*16+'s';
   field.append(el);
  }
 }
})();
