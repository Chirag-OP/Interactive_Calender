import { useState } from "react";
export default function Calender(props){
    const firstDay = (new Date(props.year, props.month, 1).getDay()+6)%7;
    const numberOfDays = new Date(props.year, props.month+1,0).getDate();
    const today=new Date().getDate();
    const thisMonth=new Date().getMonth();
    const thisYear=new Date().getFullYear();
    const days=[];
    const d=["Mon","Tues","Wed","Thurs","Fri","Sat","Sun"];
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    function handleClick(day){
        if(!startDate || startDate && endDate){
            setStartDate(day);
            setEndDate(null);
        }
        else{
            if(day<startDate){
                setEndDate(startDate);
                setStartDate(day);
            }
            else{
                setEndDate(day);
            }
        }
    }
    function handleDoubleClick(){
        setStartDate(null);
        setEndDate(null);
    }
    function inRange(day){
        if(!endDate && day==startDate) return true;
        if(!endDate)  return false;
        if(day>=startDate && day<=endDate) return true;
        return false;
    }
    for(let i=0;i<firstDay;i++){
        days.push(null);
    }
    for(let i=1; i<=numberOfDays; i++){
        days.push(i);
    }
    return(
        <div className="grid grid-cols-7 w-full m-1 p-1 gap-2">
            {d.map((a,index)=>{
                return (
                    <div key={index} className={(index===5 || index===6) ? "text-red-500" : ""} >{a}
                    </div>
                )
            })}
            {days.map((day,index)=>{
                return(
                <div key={index} onClick={()=>day && handleClick(day)} onDoubleClick={handleDoubleClick} className={`${(index%7===5 || index%7===6) ? "text-red-500" : ""} 
                ${(day===today && thisMonth===props.month && thisYear===props.year) ? "border border-red-500" : ""}
                ${(startDate) && inRange(day) ? "bg-amber-100 " : ""} ${(startDate && day===startDate || endDate && day===endDate) ? "bg-amber-200" : ""} h-7 w-7 rounded-full flex items-center justify-center ${day!==null ? "hover:cursor-pointer" : "" }`}>
                    {day || ""}
                </div>)
})}
        </div>
    )
}