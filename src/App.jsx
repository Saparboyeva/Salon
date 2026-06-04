import React from "react"
import "./App.css"
import { useState } from 'react'

function App() {
  // Inputlardagi joriy qiymatni saqlash uchun
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")

  // Tugma bosilganda ekranga chiqariladigan qiymatni saqlash uchun
  const [ism, setIsm] = useState("")
  const [raqam, setRaqam] = useState("")

  function handleClick() {
    setIsm(name);
    setRaqam(phone);
    
    // Ixtiyoriy: Tugma bosilgandan keyin inputlarni tozalash (agar xohlasangiz)
    // setName("");
    // setPhone("");
  }

  return (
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
            {/* value={name} va onChange to'g'rilandi */}
            <input 
              className="dd" 
              type="text" 
              placeholder="ISMINGIZ" 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {/* value={phone} va onChange to'g'rilandi */}
            <input 
              className="dd" 
              type="text" 
              placeholder="TELEFON RAQAMINGIZ" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {/* onClick hodisasi to'g'rilandi */}
            <button onClick={handleClick} type="button">YUBORISH</button>
          
            {/* Agar ma'lumot kiritilgan bo'lsagina ekranda sarlavhalar ko'rinadi */}
            {ism && <h3>Ism: {ism}</h3>}
            {raqam && <h3>Telefon: {raqam}</h3>}
          </div>
        </div>
      </header>
    </div>
  )
}

export default App