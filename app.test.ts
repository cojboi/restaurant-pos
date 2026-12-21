import {test} from 'node:test';
import assert from 'node:assert/strict';
import {menu,checkout,fresh} from './app.tsx';
const stock=menu.map(m=>m.stock);
test('cashier total and remaining stock',()=>{
  const cart=fresh(); cart[0]=2; cart[4]=1;
  const sale=checkout(stock,cart);
  assert.equal(sale.total,7300);
  assert.equal(sale.left[0],10);
  assert.equal(stock[0],12);
  cart[0]=0;
  assert.equal(sale.items[0],2);
});
test('invalid orders never post',()=>{
  for(const q of [0,13,-1,1.2,NaN]){
    const cart=fresh(); cart[0]=q;
    assert.throws(()=>checkout(stock,cart));
  }
});
test('sold out items cannot sell twice',()=>{
  const cart=fresh(); cart[1]=8;
  const sale=checkout(stock,cart);
  assert.throws(()=>checkout(sale.left,cart));
});
