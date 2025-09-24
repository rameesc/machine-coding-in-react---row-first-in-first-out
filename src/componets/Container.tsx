import { useEffect, useState } from "react"
import { Row } from "./Row"


export const Container = () => {

    const ROWvALUE=3

    const [rows,setRows]=useState(Array(ROWvALUE * ROWvALUE).fill(null))

    const [stack,setStack]=useState<number[]>([])




    useEffect(()=>{
        if(stack.length==rows.length){
           
            const clearTime=setInterval(()=>{

                console.log(stack)

                 if(stack.length <=0){
                    clearInterval(clearTime)
                }

                  const firstIndex=stack.shift()
                  
                 

                  setRows((pre)=>{
                     let copy=pre;
                    copy[firstIndex as number]=null;

                    return [...copy]

                  })
               

            },300)
        }
    },[stack])

  


    const addColores=(i:number)=>{
      
               rows[i]=i
               setStack((pre)=>[...pre,i])
        
   

    }
  return (
    <div className="conatiner">

        <div style={{gridTemplateColumns:`repeat(${ROWvALUE},1fr)`}} className="rows-conatiner">
           {rows.map((item,index)=>(
            <Row
              key={`inde-${index}`}
              isClicked={item!==null}
              onClicked={()=>addColores(index)}
              
            />
           ))}
        </div>

    </div>
  )
}
