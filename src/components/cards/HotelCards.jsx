import { Component } from "react";

// class HotelCards extends Component{
//     constructor(props){
//         super(props)
//     }
//     render(){
//         console.log(this.props)
//         return (
//             <div id="hotelCards" style={{border:"3px solid",padding:"10px",float:"left",display:"flex",flexDirection:"column",flexWrap:"wrap",backgroundColor:"lightpink"}}>
//             <h1 style={{color:"darkblue"}}>{this.props.title} </h1>
//             <img src={this.props.src} alt={this.props.title} style={{width:"200px"}} />
//             <p style={{color:"red",fo}}>{this.props.description}</p>
//             <span>🚏{this.props.location}</span>
//             <strong>&#8377;{this.props.price}</strong>
//             <p>Rating <span>{this.props.rating}</span></p>
//             <strong>amenities</strong>
//             <ul>{this.props.amenities.map(amenitie=>(<li>{amenitie}</li>))}</ul>
//         </div>)
//     }
// }
// 

export default class HotelCards extends Component{
    render(){
        return <>
            <div className="hotel_card">
                <h1>{this.props.title}</h1>
                <img src={this.props.src} alt={this.props.title} style={{width:"200px"}} />
                <p>{this.props.description}</p>
                <span>📍{this.props.location}</span><br/>
                <strong className="price">💰{this.props.price}</strong>
                <p>Rating <span className="rating">{this.props.rating}</span></p>
                {/* <p>amenities{this.props.amenities.join(",")}</p> */}
                <strong>amenities
                <ul>
                    {this.props.amenities.map(amenitie =>(
                        <li>{amenitie}</li>
                    ))}
                </ul>
                </strong>
            </div>
        </>
    }
}