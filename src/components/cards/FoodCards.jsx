import { Component } from "react";
class FoodCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props)
        return <div  className="food_card" >
            <img src={this.props.img} alt={this.props.title}  />
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
            <strong>PRICE:{this.props.price}</strong>
            <p>Rating:{this.props.rating}</p>

        </div>
    }
}
export default FoodCards