import { useState } from 'react'
import './App.css'
import Calender from './components/calender'
import Hero from './components/hero_img'
import Notes from './components/notes'
function App() {
  const date=new Date();
  const currMonth=date.getMonth();
  const currYear=date.getFullYear();
  const [month, setMonth] = useState(currMonth);
  const [year, setYear] = useState(currYear);
  const [direction, setDirection] = useState(null);
  function handleClick(val){
    setDirection(val);
    setTimeout(() => {
      if(val===1 && month===11){
      setMonth(0);
      setYear(year+1);
      }
      else if(val===0 && month===0){
        setYear(year-1);
        setMonth(11);
      }
      else{
        if(val===0) setMonth(month-1);
        else setMonth(month+1);
      }
      setDirection(null);
    }, 200);
  }
  return(
  <div className='flex h-screen max-w-full'>
    <div className='flex items-center justify-center w-full'>
      <div className={`flex-col max-w-3xl shadow-lg shadow-gray-500 transition-all duration-200 ${direction===1 ? "translate-x-full opacity-0 rotate-y-90": ""} ${direction===0 ? "-translate-x-full opacity-0 -rotate-y-90": ""}`}>
        <Hero month={month} year={year}></Hero>
        <div className='flex flex-col-reverse md:flex-row'>
          <Notes></Notes>
          <Calender month={month} year={year}></Calender>
        </div>
        <div className='flex w-full justify-between'>
          <button className='border bg-amber-200 m-1 p-1 pe-2 pl-2 rounded-xl hover:cursor-pointer  hover:bg-amber-100 transition-all duration-200 ease-in-out' onClick={()=>handleClick(0)}>prev</button>
          <button className='border bg-amber-200 m-1 p-1 pe-2 pl-2 rounded-xl hover:cursor-pointer hover:bg-amber-100 transition-all duration-200 ease-in-out' onClick={()=>handleClick(1)}>next</button>
        </div>
      </div>
    </div>
  </div>
  )
}

export default App
