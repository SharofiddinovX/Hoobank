
import './App.css'
import { Card } from './Companents/Card/Card'
import { Com } from './Companents/Com/Com'
import { Foter } from './Companents/Foter/Foter'
import { Header2 } from './Companents/Header2/Header2'
import { Hozr } from './Companents/Hozr/Hozr'
import { Hozr2 } from './Companents/Hozr2/Hozr2'
import { Hozr3 } from './Companents/Hozr3/Hozr3'
import { PayPal } from './Companents/PayPal/PayPal'
import { Raqam } from './Companents/Raqam/Raqam'
import { Rasm } from './Companents/rasmlar/Rasm'
import { Text123 } from './Companents/Text123/Text123'
import { Text2 } from './Companents/Text2/Text2'
import { Header } from './Header/Header'
import { Navbar } from './Navbar/Navbar'


function App() {


  return (
    <>
     <div className="App">
      <Navbar />
      <Header />
      <Raqam />
      <Header2/>
      <PayPal/>
      <Hozr/>
      <Hozr2/>
      <Hozr3/>
      <Text123/>
      <Text2/>
      <Card/>
       
      <div className="peaple">
        <Card img='./img/im.png' text='Money is only a tool. It will take you wherever you wish, but it will not replace you as the driver.' img2='./img/img2.png' text2='Herman Jensen' text3='Founder & Leader' />
        <Card img='./img/im.png' text='Money makes your life easier. If youre lucky to have it, youre lucky.' img2='./img/img.png' text2='Steve Mark' text3='Founder & Leader' />
        <Card img='./img/im.png' text='It is usually people in the money business, finance, and international trade that are really rich.' img2='./img/123.png' text2='Kenn Gallagher' text3='Founder & Leader' />
      </div>
       
         
          
     
    </div>
    <Rasm/>
<Com/>
<Foter/>
    </>
  )
}

export default App
