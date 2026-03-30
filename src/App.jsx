import React from "react"
import "./App.css"
import { useState } from 'react'


function App(){

const[name, setName] = useState("")
const[phone, setPhone] = useState("")
const[ism, setIsm] = useState("")
const[raqam, setRaqam] = useState("")

function click(){
   setIsm(name);
   setRaqam(phone);
}

  return(
    <div className="d1">
    <header className="d2">
        <h1>Beauty Salon</h1>
     <div className="d3">
        <h3>XIZMATLAR</h3>
     <ul>
        <li>SOCH TURMAKLASH</li>
        <li>MANIKYUR & PEDIKYUR</li>
        <li>YUZ PARVARISHI</li> 
        <li>PROFESSIONAL MAKE-UP</li> 
     </ul>
     </div>

     <div className="d4">
        <h3>BIZ HAQIMIZDA</h3>
        <p>BIZNING GO'ZALLIK SALONIMIZDA MALAKALI USTALAR SIZNI YANADA CHIROYLI QILISHGA TAYYOR. SIFATLI XIZMAT VA QULAY NARXLAR!</p>
     </div>
     <div className="d5">
        <h3>BIZ BILAN BOG'LANING</h3>
        <div>
            <input className="dd" type="text" placeholder="ISMINGIZ" onChange={(e)=>setPhone(e.target.value)}/>
            <input className="dd" type="text" placeholder="TELEFON RAQAMINGIZ" onChange={(e)=>setName(e.target.value)}/>
            <button onClick={()=>click(setName)} type="submit">YUBORISH</button>
         
       <h3>{ism}</h3>
       <h3>{raqam}</h3>
        </div>
     </div>
    </header>
</div>
  )
}


export default App
