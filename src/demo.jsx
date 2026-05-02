function Demo(props){
    if(props.age>=18){
return(
        <>
         <h1>Hey you are  eligible for voting beacause you are 18</h1>
     <h2>{props.name}</h2>
        </>
    
    );
    }
    else{
        return(
 <>
         <h1>Hey you are not eligible for voting beacause you are not 18</h1>
     <h2>{props.name}</h2>
        </>);
    }
    
}
export default Demo;