import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';

export const menu = [
  {name:'Smoky jollof', price:3200, stock:12},
  {name:'Grilled chicken', price:2800, stock:8},
  {name:'Fried plantain', price:1200, stock:15},
  {name:'Coconut rice', price:3500, stock:10},
  {name:'Zobo', price:900, stock:16},
  {name:'Lime cooler', price:1400, stock:9},
];
const money = (n:number) => '₦'+n.toLocaleString('en-NG');
export const fresh = () => menu.map(()=>0);
export function checkout(stock:number[], cart:number[]){
  if(cart.length!==menu.length || stock.length!==menu.length) throw Error('Menu mismatch');
  const left=menu.map((_,i)=>{
    if(!Number.isSafeInteger(cart[i]) || cart[i]<0 || !Number.isSafeInteger(stock[i]) || stock[i]<cart[i])
      throw Error('Invalid quantity');
    return stock[i]-cart[i];
  });
  const total=menu.reduce((sum,item,i)=>sum+item.price*cart[i],0);
  if(!total || !Number.isSafeInteger(total)) throw Error('Invalid order');
  return {left,total,items:cart.slice()};
}

function Lines({items}:{items:number[]}){
  return <>{menu.map((item,i)=>items[i]>0 &&
    <p key={item.name}>{items[i]} × {item.name} <b>{money(items[i]*item.price)}</b></p>)}</>;
}

function App(){
  const [stock,setStock]=useState(menu.map(m=>m.stock));
  const [cart,setCart]=useState(fresh);
  const [orders,setOrders]=useState<ReturnType<typeof checkout>[]>([]);
  const last=orders.at(-1);
  const total=cart.reduce((n,q,i)=>n+q*menu[i].price,0);
  function adjust(i:number,delta:number){
    setCart(c=>c.map((q,j)=>i===j?Math.min(stock[i],Math.max(0,q+delta)):q));
  }
  function complete(){
    const order=checkout(stock,cart);
    setOrders([...orders,order]);
    setStock(order.left);
    setCart(fresh());
  }
  return <>
    <header><strong>PALM / Kitchen</strong><span>{orders.length} {orders.length===1?'order':'orders'} · {money(orders.reduce((s,o)=>s+o.total,0))} this session</span></header>
    <main><section><h1>Counter service</h1><div className="menu">{menu.map((m,i)=>
      <article key={m.name}><small>{stock[i]-cart[i]} available</small>
      <h3>{m.name}</h3><p>{money(m.price)}</p>
      <div className="qty"><button aria-label={'Remove '+m.name} disabled={!cart[i]} onClick={()=>adjust(i,-1)}>−</button>
      {cart[i]}<button aria-label={'Add '+m.name} disabled={cart[i]>=stock[i]} onClick={()=>adjust(i,1)}>+</button></div>
      </article>)}</div></section>
    <aside><h2>Order #{orders.length+1}</h2>
    {!total && <p>Choose a dish to start.</p>}<Lines items={cart}/>
    <h2 aria-live="polite">{money(total)}</h2>
    <button disabled={!total} onClick={complete}>Complete demo order</button>
    <button disabled={!total} onClick={()=>setCart(fresh())}>Clear</button>
    {last && <div id="receipt"><h3>Receipt #{orders.length}</h3><Lines items={last.items}/>
    <p>Total <b>{money(last.total)}</b></p><button onClick={()=>window.print()}>Print receipt</button></div>}
    </aside></main><footer>Training example · No payments · Refresh to reset</footer></>;
}
if(typeof document!=='undefined') createRoot(document.getElementById('root')!).render(<App/>);
