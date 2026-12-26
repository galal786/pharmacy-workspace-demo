(function(root){
 function percentDiscountCents(subtotalCents,percent){
  const p=Number(percent);
  if(!Number.isFinite(p)||p<0||p>100||Math.abs(p*100-Math.round(p*100))>1e-7)throw Error('نسبة الخصم يجب أن تكون بين 0 و100 بمنزلتين عشريتين كحد أقصى');
  return Math.round(subtotalCents*Math.round(p*100)/10000);
 }
 function calculate(a,op,b){
  let n;
  switch(op){
   case '+':n=a+b;break;
   case '−':n=a-b;break;
   case '×':n=a*b;break;
   case '÷':if(b===0)throw Error('Division by zero');n=a/b;break;
   case '^':n=Math.pow(a,b);break;
   case 'mod':if(b===0)throw Error('Division by zero');n=a%b;break;
   default:n=b;
  }
  if(!Number.isFinite(n))throw Error('Invalid result');
  return n;
 }
 function unary(n,op,angle='DEG'){
  const rad=angle==='DEG'?n*Math.PI/180:n;
  const fromRad=x=>angle==='DEG'?x*180/Math.PI:x;
  let v;
  switch(op){
   case 'sqrt':v=Math.sqrt(n);break;
   case 'square':v=n*n;break;
   case 'inverse':v=1/n;break;
   case 'ln':v=Math.log(n);break;
   case 'log':v=Math.log10(n);break;
   case 'exp':v=Math.exp(n);break;
   case 'sin':v=Math.sin(rad);break;
   case 'cos':v=Math.cos(rad);break;
   case 'tan':if(Math.abs(Math.cos(rad))<1e-14)throw Error('Invalid result');v=Math.tan(rad);break;
   case 'asin':v=fromRad(Math.asin(n));break;
   case 'acos':v=fromRad(Math.acos(n));break;
   case 'atan':v=fromRad(Math.atan(n));break;
   case 'factorial':
    if(!Number.isInteger(n)||n<0||n>170)throw Error('Invalid factorial');
    v=1;for(let i=2;i<=n;i++)v*=i;break;
   default:throw Error('Unknown operation');
  }
  if(!Number.isFinite(v))throw Error('Invalid result');
  return ['sin','cos','tan'].includes(op)&&Math.abs(v)<1e-14?0:v;
 }
 function evaluateExpression(input,angle='DEG'){
  const source=String(input).replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'pi').trim();
  if(!source||source.length>300)throw Error('Invalid expression');
  const tokens=source.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[()+\-*/^%!]/gi)||[];
  if(tokens.join('').toLowerCase()!==source.replace(/\s/g,'').toLowerCase())throw Error('Invalid expression');
  let i=0,depth=0;
  const peek=()=>tokens[i]?.toLowerCase();
  function primary(){
   if(++depth>60)throw Error('Expression too deep');
   let t=peek(),v;
   if(t==='('){i++;v=sum();if(peek()!==')')throw Error('Missing parenthesis');i++}
   else if(t==='pi'||t==='e'){i++;v=t==='pi'?Math.PI:Math.E}
   else if(t&&/^[a-z]+$/.test(t)){
    i++;if(peek()!=='(')throw Error('Expected function argument');i++;
    const arg=sum();if(peek()!==')')throw Error('Missing parenthesis');i++;
    v=t==='abs'?Math.abs(arg):unary(arg,({sqrt:'sqrt',sin:'sin',cos:'cos',tan:'tan',asin:'asin',acos:'acos',atan:'atan',ln:'ln',log:'log',exp:'exp'})[t],angle);
   }else if(t&&/^(?:\d|\.)/.test(t)){i++;v=Number(t)}
   else throw Error('Expected number');
   while(peek()==='!'||peek()==='%'){const op=peek();i++;v=op==='!'?unary(v,'factorial'):v/100}
   depth--;if(!Number.isFinite(v))throw Error('Invalid result');return v;
  }
  function power(){let v=primary();if(peek()==='^'){i++;v=calculate(v,'^',signed())}return v}
  function signed(){if(peek()==='+'||peek()==='-'){const op=peek();i++;const v=signed();return op==='-'?-v:v}return power()}
  function product(){let v=signed();while(['*','/'].includes(peek())||peek()==='mod'){const op=peek();i++;v=calculate(v,op==='*'?'×':op==='/'?'÷':'mod',signed())}return v}
  function sum(){let v=product();while(peek()==='+'||peek()==='-'){const op=peek();i++;v=calculate(v,op==='+'?'+':'−',product())}return v}
  const result=sum();if(i!==tokens.length||!Number.isFinite(result))throw Error('Invalid expression');return result;
 }
 function financial(mode,amount,rate){
  const a=Number(amount),r=Number(rate);
  if(!Number.isFinite(a)||!Number.isFinite(r)||a<0||r<0)throw Error('Invalid amount');
  if((mode==='discount'||mode==='margin')&&r>100||mode==='margin'&&r===100)throw Error('Invalid rate');
  const adjustment=a*r/100;
  switch(mode){
   case 'discount':return a-adjustment;
   case 'tax':case 'markup':return a+adjustment;
   case 'margin':return a/(1-r/100);
   default:throw Error('Unknown mode');
  }
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={percentDiscountCents,calculate,unary,financial,evaluateExpression};return}
 root.percentDiscountCents=percentDiscountCents;
 let current='0',stored=null,operator=null,fresh=true,memory=0,angle='DEG',history=[],expression='',panel='standard';
 const by=id=>document.getElementById(id);
 const tidy=n=>{if(!Number.isFinite(n))throw Error('Invalid result');return String(Number(n.toPrecision(13)))};
 const tr=s=>typeof root.translateUI==='function'?root.translateUI(s):s;
 function paint(){
  by('calculatorDisplay').textContent=current;
  by('calculatorExpression').textContent=expression||' ';
  by('calculatorMemory').textContent=memory!==0?'M: '+tidy(memory):'';
  by('calculatorAngleValue').textContent=angle;
  document.querySelectorAll('.calc-angle-value').forEach(n=>n.textContent=angle);
 }
 function record(expr,result){
  history.unshift({expr,result});history=history.slice(0,40);renderHistory();
 }
 function renderHistory(){
  const list=by('calculatorHistoryList');if(!list)return;
  list.replaceChildren();
  if(!history.length){const p=document.createElement('p');p.textContent=tr('لا توجد حسابات بعد');list.append(p);return}
  for(const h of history){
   const b=document.createElement('button');b.type='button';b.className='calc-history-item';
   const e=document.createElement('small');e.textContent=h.expr;
   const v=document.createElement('strong');v.textContent=h.result;
   b.append(e,v);b.onclick=()=>{current=h.result;stored=null;operator=null;fresh=true;expression=h.expr;showPanel('standard');paint()};list.append(b);
  }
 }
 function showPanel(p){
  panel=p;
  by('calculatorStandard').hidden=['history','finance','expression'].includes(p);
  by('calculatorScientific').hidden=p!=='scientific';
  by('calculatorHistory').hidden=p!=='history';
  by('calculatorFinance').hidden=p!=='finance';
  by('calculatorExpressionPanel').hidden=p!=='expression';
  document.querySelectorAll('[data-calc-panel]').forEach(b=>b.classList.toggle('active',b.dataset.calcPanel===p));
  if(p==='history')renderHistory();
 }
 function key(k){
  try{
   if(/^\d$/.test(k)){
    current=fresh||current==='Error'?k:current==='0'?k:current.length<18?current+k:current;
    fresh=false;if(operator===null)expression='';
   }else if(k==='.'){
    if(fresh||current==='Error'){current='0';fresh=false}
    if(!current.includes('.')&&!current.includes('e'))current+='.';
   }else if(k==='C'){current='0';stored=null;operator=null;fresh=true;expression=''}
   else if(k==='CE'){current='0';fresh=false}
   else if(k==='⌫'){if(!fresh){current=current.slice(0,-1)||'0';if(current==='-')current='0'}}
   else if(k==='±'){current=tidy(-Number(current));fresh=false}
   else if(k==='%'){
    let n=Number(current)/100;
    if(stored!==null&&['+','−'].includes(operator))n=stored*n;
    current=tidy(n);fresh=false;
   }else if(k==='angle'){angle=angle==='DEG'?'RAD':'DEG'}
   else if(k==='MC'){memory=0}
   else if(k==='MR'){current=tidy(memory);fresh=true}
   else if(k==='M+'){memory=Number(tidy(memory+Number(current)));fresh=true}
   else if(k==='M−'){memory=Number(tidy(memory-Number(current)));fresh=true}
   else if(k==='pi'||k==='e'){current=tidy(k==='pi'?Math.PI:Math.E);fresh=false}
   else if(['sqrt','square','inverse','ln','log','exp','sin','cos','tan','asin','acos','atan','factorial'].includes(k)){
    const before=current;current=tidy(unary(Number(current),k,angle));expression=k+'('+before+')';fresh=operator===null;
    record(expression,current);
   }else if(['+','−','×','÷','^','mod','='].includes(k)){
    if(operator!==null&&!fresh){
     const expr=stored+' '+operator+' '+current;
     current=tidy(calculate(stored,operator,Number(current)));
     if(k==='='){expression=expr;record(expr,current)}
    }
    if(k==='='){stored=null;operator=null;fresh=true}
    else{stored=Number(current);operator=k;expression=stored+' '+k;fresh=true}
   }
  }catch{current='Error';stored=null;operator=null;fresh=true;expression=''}
  paint();
 }
 function makeKey(label,k,cls=''){
  const b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.addEventListener('click',()=>key(k));return b;
 }
 function init(){
  const add=(id,keys)=>{const box=by(id);for(const item of keys){const [label,k,cls]=Array.isArray(item)?item:[item,item,''];box.append(makeKey(label,k,cls))}};
  add('calculatorMemoryKeys',['MC','MR','M+','M−']);
  add('calculatorKeys',['C','CE','⌫','÷','7','8','9','×','4','5','6','−','1','2','3','+','±','0','.',['=','=','calc-equals'], '%']);
  // Percent sits with the scientific controls to keep the keypad rectangular.
  by('calculatorKeys').lastElementChild.remove();
  add('calculatorScientificKeys',[
   ['π','pi'],['e','e'],['x²','square'],['√x','sqrt'],
   ['1/x','inverse'],['xʸ','^'],['n!','factorial'],['mod','mod'],['%','%'],
   ['sin','sin'],['cos','cos'],['tan','tan'],['sin⁻¹','asin'],['cos⁻¹','acos'],
   ['tan⁻¹','atan'],['ln','ln'],['log','log'],['eˣ','exp']
  ]);
  by('calculatorPercent').onclick=()=>key('%');
  by('calculatorAngle').onclick=()=>key('angle');
  by('calcExpressionAngle').onclick=()=>key('angle');
  document.querySelectorAll('[data-calc-panel]').forEach(b=>b.onclick=()=>showPanel(b.dataset.calcPanel));
  by('calculatorClearHistory').onclick=()=>{history=[];renderHistory()};
  by('calculatorExpressionForm').onsubmit=e=>{
   e.preventDefault();
   const expr=by('calcExpressionInput').value;
   try{
    current=tidy(evaluateExpression(expr,angle));expression=expr;stored=null;operator=null;fresh=true;
    by('calcExpressionResult').textContent=current;record(expr,current);paint();
   }catch{by('calcExpressionResult').textContent=tr('تعبير غير صالح')}
  };
  by('calculatorFinanceForm').onsubmit=e=>{
   e.preventDefault();
   try{
    const mode=by('calcFinanceMode').value,a=by('calcFinanceAmount').value,r=by('calcFinanceRate').value;
    if(a===''||r==='')throw Error();
    const result=tidy(financial(mode,a,r));by('calcFinanceResult').textContent=result;
    record(mode+' '+a+' / '+r+'%',result);
   }catch{by('calcFinanceResult').textContent=tr('راجع المبلغ والنسبة')}
  };
  by('calculatorModal').addEventListener('keydown',e=>{
   if(e.target.matches('input,select,textarea'))return;
   const map={'*':'×','/':'÷','-':'−','Enter':'=','Backspace':'⌫','Delete':'CE','^':'^'};
   const k=map[e.key]||e.key;
   if(/^\d$/.test(k)||['.','+','−','×','÷','=','⌫','%','CE','^'].includes(k)){
    if(e.key==='Enter'&&e.target.tagName==='BUTTON')return;
    e.preventDefault();key(k)
   }
  });
 }
 root.openCalculator=function(){
  const modal=by('calculatorModal');
  if(!modal.dataset.ready){init();modal.dataset.ready='1'}
  showPanel('standard');paint();modal.showModal();
 };
})(typeof window==='undefined'?globalThis:window);
