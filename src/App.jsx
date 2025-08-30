import { useState, useEffect, useRef } from 'react'

import './App.css'

function App(){

const inputRef = useRef(null)
const [text, setText] = useState("") // length 
const [password, setPassword] = useState("") // password text 
const [copy, SetCopy] = useState(false) // copy 
const [savepass, setSavepass] = useState([]) // savepass

// checkbox option 
const [option, SetOption] = useState({
uper: false,
lper: false,
num: false,
sym: false,
})
// checkbox option 



// checkbox handler 
const checkbochandle = (e) => {
  SetOption({...option, [e.target.name] : e.target.checked})
}



const handlechange = (e) => {

// Number
let value = e.target.value.replace(/\D/g, "")

if(Number(value)>32) value = "32"

if(value !== "" && Number(value)<4) value = "4"

setText(value)
}



// password
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS =  "!@#$%^&*()_+-=[]{}|;:,.<>?";

const generatepass = () => {
  let chart = "" ;
  if(option.uper) chart += UPPERCASE;
  if(option.lper) chart += LOWERCASE;
  if(option.num)  chart += NUMBERS;
  if(option.sym)  chart += SYMBOLS;

  if(!chart) return "";

  const len = Number(text)
  let result = ""
  for (let i = 0; i <len; i++) {
    const index = Math.floor(Math.random()* chart.length)
    result += chart[index]
  }
  return result;
}




const handlegenaret = () => {
if(!text){
   alert("Please Enter The Value")
}

const passnew  = generatepass();

if(!passnew){
  return
}

setPassword(passnew)
SetCopy(false)
setSavepass((pre) => [...pre, passnew])
setText("")
}




const exportpass = () =>{
  if(savepass.length === 0){
    alert("No Password")
    return
  }

  let csvString = "Rank,Password\n";
  savepass.forEach((s,i)=>{
    csvString += `${i+1},${s}\n`;
  });

  const blob = new Blob([csvString], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'passwords.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};   // ✅ only one closing brace


// keydown 
const keypress = (e) =>{
if(e.key === "Enter"){
  handlegenaret()
}
}

useEffect(()=>{
  inputRef.current.focus()
})





return(

// body 
<div className='' style={{backgroundColor: "#040D22", color: "white" , width: "100%", maxHeight: "1150vh", minHeight: "100vh"}}>

{/* box */}
<div className='p-8 flex flex-col lg:flex lg:flex-row gap-5 lg:p-10'>




{/* first div start */}
<div>
{/* main box */}
<div className='p-7 w-full rounded-md lg:w-150 lg:h-120'
style={{backgroundColor: "transparent" ,
 backdropFilter: "blur(8px)",
  boxShadow: "0 0px 20px #114"}}>
<h2 className='font-black text-2xl' style={{userSelect: "none"}}>Password Generator</h2>


{/* login */}
<div className="mt-3">
<label htmlFor="pass" style={{fontSize: "10px"}}>Password Length :</label> <br />


<input type="text" name='pass' id='pass'
ref={inputRef}
value={text}
onKeyDown={keypress}
onChange={handlechange}
className='w-full mt-2 mb-2 h-15 rounded-md p-4 outline-0 text-blue-400 font-bold gap-5 '
style={{background: "rgba(255, 255, 255, 0.1)" ,
 backdropFilter: "blur(8px)",
  letterSpacing: "5px",
  userSelect: "none",
  fontSize: "20px"
}}
placeholder='4 ~ 32'
/>


</div>


{/* checkbox  */}

<div className='mt-5' style={{userSelect: "none"}}>

 {/* checkbox */}
<div className='gap-2 flex'>
    <input type="checkbox"
    onChange={checkbochandle}
      className="" name="uper" id="uper" />
 <label htmlFor="uper" className='font-bold'>Uppercase</label>     
</div>
 {/* checkbox */}


  {/* checkbox */}
   <div className='gap-2 flex'>
 <input type="checkbox"
    onChange={checkbochandle}
  name="lper" id="lper" />  
 <label htmlFor="lper" className='font-bold'>Lowercase</label> 
   </div>
  {/* checkbox */}


  {/* checkbox */}
    <div className='gap-2 flex'>
<input type="checkbox" 
  onChange={checkbochandle}
name="num" id="num" />     
<label htmlFor="num" className='font-bold'>Numbers</label>
      </div>  
  {/* checkbox */}



  {/* checkbox */}
<div className='gap-2 flex'>
<input type="checkbox" 
  onChange={checkbochandle}
 name="sym" id="sym" />  
 <label htmlFor="sym" className='font-bold'>Symbols</label>
</div>
  {/* checkbox */}


</div>

{/* generate */}
<button onClick={handlegenaret}
className='hover:scale-95  transition-transform duration-200 w-full mt-10 bg-blue-900 text-center font-bold h-10 cursor-pointer rounded-md'>
Generate Passowrd
</button>
{/* generate */}



{/* password */}
<div
className="mt-4 h-10 flex justify-between items-center p-3 bg-white/10 rounded cursor-pointer hover:bg-white/20 transition"
onClick={()=> {
  if(!password) return;
  navigator.clipboard.writeText(password)
  SetCopy(true);
  setTimeout(() => SetCopy(false), 2000)
}}>

<span className='font-bold'>{password}</span>
<span className='ml-2 text-lg'>{copy ? "✔️"  : "📋"}</span>
</div>
{/* password */}


</div>
{/* first box end */}
</div>
{/* first div end */}















{/* second div start  */}
<div className='p-7 w-full rounded-md lg:w-150 lg:h-120' 
style={{backgroundColor: "transparent" ,
 backdropFilter: "blur(8px)",
  boxShadow: "0 0px 20px #114"}}> 
  
<h1 className='font-black text-2xl' style={{userSelect: "none"}}>Export Passwords</h1>
  
  
{/* box start  */}
<div className="p-5 flex justify-center">
<table className="w-full  border-white max-w-lg  overflow-hidden shadow-lg">

 {/* Header */}
<thead>
  <tr className="bg-white/20 backdrop-blur-md text-black">
  <th className="text-white px-6 py-3 border border-white/30 text-lg font-bold">Rank</th>
  <th className="text-white px-6 py-3 border border-white/30 text-lg font-bold">Password</th>
  </tr>
</thead>
 {/* Header */}


{/* Body */} 
<tbody>
{
  savepass.map((x, i)=>(
    <tr key={i} className="backdrop-blur-md hover:bg-white/20 transition">
      <td className="border border-white/30 px-6 py-3 text-center font-semibold">{i+1}</td>
      <td className="border border-white/30 px-6 py-3 font-mono">{x}</td>
    </tr>
  ))
}
</tbody>
{/* Body */}


</table>
</div>
{/* box end  */} 



{/* export button  */}
<button onClick={exportpass}
className='hover:scale-95  transition-transform duration-200 w-full mt-5 bg-blue-900 text-center font-bold h-10 cursor-pointer rounded-md'>
Export to CSV
</button>
{/* export button  */}



  {/* delete button  */}
<button onClick={()=> setSavepass([])}
className='hover:scale-95  transition-transform duration-200 w-full mt-5 bg-red-600 text-center font-bold h-10 cursor-pointer rounded-md'>
  Delete Data
</button>
  {/* delete button  */}

</div>
{/* second div end  */}








</div>

</div>
)}


export default App