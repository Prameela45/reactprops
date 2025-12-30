import { Component } from "react";
import Child from "./Child";
// import cardDetails from "./data";
import Cards from "./Cards";
import DefultProps from "./DefultProps";

export default class App extends Component{
  render(){
    return <>
     {/* <Child 
     ename="prami" 
     age={22}
     present={true}
     otherdetails={null}
     skills={["java","python"]}
     empaddress={{area:"kphb",street:"brandfactory"}}
     empdate={function(){console.log("hello")}}
     />   */}
    {/* <Child ename="Anitha" age={24} />
    <Child ename="Tulasi" age={22} />  */}
    {/* <Cards 
    imgSrc={cardDetails[0].imgSrc}
    imgAlt={cardDetails[0].imgAlt}
    title={cardDetails[0].title}
    description={cardDetails[0].description}
    />
    <Cards 
    imgSrc={cardDetails[1].imgSrc}
    imgAlt={cardDetails[1].imgAlt}
    title={cardDetails[1].title}
    description={cardDetails[1].description}
    />
    <Cards 
    imgSrc={cardDetails[2].imgSrc}
    imgAlt={cardDetails[2].imgAlt}
    title={cardDetails[2].title}
    description={cardDetails[2].description}
    /> */}
    {/* {cardDetails.map(res=>(<Cards imgSrc={res.imgSrc} imgAlt={res.imgAlt} title={res.title} description={res.description} />))} */}
    {/* <Cards/> */}
    <DefultProps mobileNo={7591837472} name="prince_babu" />
    </>
  }
}