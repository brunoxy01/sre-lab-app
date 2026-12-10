export const products=[
 {id:'cerrado',name:'Cerrado Clássico',origin:'Cerrado Mineiro',notes:'Chocolate, caramelo e castanhas',category:'chocolate',roast:'Torra média',price:3490,color:'#66764e',wash:'#e4e8d9'},
 {id:'mantiqueira',name:'Mantiqueira Mel',origin:'Serra da Mantiqueira',notes:'Mel, amêndoas e final delicado',category:'suave',roast:'Torra média clara',price:4290,color:'#b78a4e',wash:'#f0e4ce'},
 {id:'caparao',name:'Caparaó Frutado',origin:'Caparaó',notes:'Frutas vermelhas e doçura intensa',category:'frutado',roast:'Torra clara',price:4590,color:'#a65f58',wash:'#f1ded7'},
 {id:'mogiana',name:'Mogiana Intenso',origin:'Alta Mogiana',notes:'Cacau, nozes e corpo marcante',category:'chocolate',roast:'Torra média escura',price:3290,color:'#6c4d3e',wash:'#e6dad0'},
 {id:'bahia',name:'Chapada Floral',origin:'Chapada Diamantina',notes:'Flores, cítricos e açúcar mascavo',category:'floral',roast:'Torra clara',price:4890,color:'#8e819c',wash:'#e9e1ed'},
 {id:'sul',name:'Sul de Minas',origin:'Sul de Minas Gerais',notes:'Caramelo, avelã e equilíbrio',category:'suave',roast:'Torra média',price:3690,color:'#bb7952',wash:'#f2e0d1'},
 {id:'espresso',name:'Espresso da Casa',origin:'Blend brasileiro',notes:'Chocolate amargo e final cremoso',category:'chocolate',roast:'Torra média escura',price:3890,color:'#3f615c',wash:'#dce9e3'},
 {id:'tropical',name:'Tropical Bourbon',origin:'Montanhas de Minas',notes:'Frutas amarelas, mel e acidez viva',category:'frutado',roast:'Torra clara',price:4690,color:'#c09a3b',wash:'#f2eacb'}
];
export const grinds=['Em grãos','Moagem para coado','Moagem para espresso','Moagem para prensa'];
export function priceOrder(items,delivery='standard'){
 if(!Array.isArray(items)||!items.length||items.length>32)throw new Error('Adicione cafés à sacola.');
 if(!['standard','pickup'].includes(delivery))throw new Error('Entrega inválida.');
 const lines=items.map(item=>{const product=products.find(p=>p.id===item.id);if(!product||!Number.isInteger(item.qty)||item.qty<1||item.qty>20||!grinds.includes(item.grind))throw new Error('Item ou quantidade inválida.');return {...item,price:product.price,name:product.name};});
 const subtotal=lines.reduce((total,item)=>total+item.price*item.qty,0),shipping=delivery==='pickup'||subtotal>=15000?0:1200;
 return {items:lines,subtotal,shipping,total:subtotal+shipping};
}
