import { useState } from "react";


// Fix 1: Rename the function to start with an uppercase letter

// doing update of gitHub 
function GameFun({value , onclickValue}) {

  
    return (
        <>
  <button className="bg-white border border-gray-400 landing-9 w-12 h-12 m-1"
  
  
  
  onClick={onclickValue}>{value}



  </button>
        </>
    );
}


export default function GameBod() {

const[squres , setSqures]=useState(Array(9).fill(null))
const[xIsnext , setXisnext]=useState(true)
    
       function handleClick(i){

        const nextSquers = squres.slice()
        if(squres[i]){
            return 
        };
      if(xIsnext){
        nextSquers[i]="X";
      }else{
        nextSquers[i]="O";
      }
        setSqures(nextSquers)
      setXisnext(!xIsnext)
       }


   
    return (
        <>
            <div className="flex">
                 <GameFun value={squres[0]}  onclickValue={()=>handleClick(0)}/>
                  <GameFun value={ squres[1]}  onclickValue={()=>handleClick(1)} />
                   <GameFun value={ squres[2]}  onclickValue={()=>handleClick(2)} />
            </div>
             <div className="flex">
                 <GameFun value={ squres[3]}  onclickValue={()=>handleClick(3)}  />
                  <GameFun value={ squres[4]}  onclickValue={()=>handleClick(4)} />
                   <GameFun value={ squres [5]}  onclickValue={()=>handleClick(5)} />
            </div>
             <div className="flex">
                 <GameFun value={ squres [6]}  onclickValue={()=>handleClick(6)} />
                  <GameFun value={ squres [7]}  onclickValue={()=>handleClick(7)} />
                   <GameFun value={ squres [8]}  onclickValue={()=>handleClick(8)} />
            </div>
        </>
    );
}