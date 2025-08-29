
import { useState } from 'react';
import { Shop } from './component/Shop';
import { NewMedicine } from './component/NewMedicine';
import { More } from './component/More';
import React from 'react';
function App() {
  const [mag,setMag]=useState([
    {id:1,name:"nurofen",price:1000,count:50,quantity:12,description:'6-8 hour in warmth',company:'British multinational Reckit',done:false},
    {id:2,name:"tempalgin",price:850,count:100,quantity:8,description:'6-8 hour when head pain', company:'Proxoft systems',done:false},
    {id:3,name:"vitamin D3",price:20000,count:55,quantity:60,description:'accept every day in one month',company:'7-dehydrocholesterol by UV irradiation',done:false},
    {id:4,name:"ketonal",price:100,count:1000,quantity:10,description:'when you have somewhere in your body pain',company:'Sandoz',done:false},
    {id:5,name:"cinnarizine",price:1500,count:60,quantity:5,description:' Блокатор кальциевых каналов с преимущественным влиянием на сосуды головного мозга',company:'ДОМИНАНТА-СЕРВИС',done:false},
    {id:6,name:"traneksam",price:2500,count:700,quantity:10,description:' Краткосрочное лечение кровотечений, обусловленных повышенным фибринолизом.',company:'Обнинская ХФК, Россия',done:false},
    {id:7,name:"Stressovit",price:3700,count:300,quantity:9,description:'комплекс растительных экстрактов,  витамина В6 и магния, обладающий мягким успокоительным действием.',company:'Грокам ГБЛ , Польша',done:false},

  ])
  const search=(name)=>{
    setMag([...mag.filter(elm=>elm.name.includes(name))])
    setMag([...clone.filter(elm=>elm.name.includes(name))])
  }
  const add=(data)=>{
    setMag([...mag,{...data,id:Date.now(),done:false}])
    setClone([...clone,{...data,id:Date.now(),done:false}])
  }
  const [clone,setClone]=useState([...mag])

const selec=(data)=>{
  setMag([...mag.filter(elm=>elm.company.includes(data))])
  setMag([...clone.filter(elm=>elm.company.includes(data))])



}
  const change=(obj,done)=>{
    obj.done=!obj.done
    setClone([...mag.filter(elm=>elm.done==!done)])

    
  }

  const company=['British multinational Reckit','Proxoft systems','7-dehydrocholesterol by UV irradiation','Sandoz','ДОМИНАНТА-СЕРВИС',
  'Обнинская ХФК, Россия','Грокам ГБЛ , Польша']
  return (
    <div className="container">
     
      <div className='row'>
        <div className='col border bordered-3'>
          <h1>New Medicine</h1>
          <NewMedicine   add={add}  company={company}/>
        </div>
        <div className='col border bordered-3'>
          <h1>Shop</h1>
          <Shop mag={mag} selec={selec} search={search} company={company} change={change}  />
        </div>
        <div className='col border bordered-2'>
          <More clone={clone} />
        </div>
      
      </div>

     </div>

  );
}

export default App;
