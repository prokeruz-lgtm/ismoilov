const Storage = (() => {
  const ORDERS_KEY="stadionda_orders_v2";
  const THEME_KEY="stadionda_theme";
  const read=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch(error){console.error(`Storage read error (${key})`,error);return fallback}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch(error){console.error(`Storage write error (${key})`,error);return false}};
  if(!localStorage.getItem(ORDERS_KEY))write(ORDERS_KEY,INITIAL_ORDERS);
  return {
    getOrders(){return read(ORDERS_KEY,[]).sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));},
    addOrder(order){const orders=read(ORDERS_KEY,[]);orders.push(order);return write(ORDERS_KEY,orders);},
    cancelOrder(id){const orders=read(ORDERS_KEY,[]);const order=orders.find(item=>item.id===id);if(!order)return false;order.status="cancelled";return write(ORDERS_KEY,orders);},
    isSlotBooked(stadiumId,date,slot){return this.getOrders().some(order=>order.status=== "active"&&order.stadiumId===stadiumId&&order.date===date&&order.slots.includes(slot));},
    hasDoubleBooking(stadiumId,date,slots){return this.getOrders().some(order=>order.status=== "active"&&order.stadiumId===stadiumId&&order.date===date&&order.slots.some(slot=>slots.includes(slot)));},
    getTheme(){return read(THEME_KEY,null);},setTheme(theme){return write(THEME_KEY,theme);},
    createId(){const used=new Set(this.getOrders().map(order=>order.id));let number;do{number=Math.floor(1000+Math.random()*9000)}while(used.has(`STD-${new Date().getFullYear()}-${number}`));return `STD-${new Date().getFullYear()}-${number}`;}
  };
})();
