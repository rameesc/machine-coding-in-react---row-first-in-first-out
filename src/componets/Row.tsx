

type RowType={
    isClicked:boolean, 
    onClicked:()=>void
}
export const Row = ({ isClicked, onClicked}:RowType) => {
  return (
    <button 
     disabled={isClicked} 
     style={{backgroundColor:isClicked?"green":"red"}} 
     className='row'
     onClick={onClicked}
     >
      

    </button>
  )
}
