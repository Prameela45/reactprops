import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import FoodCards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovieCards";
import { cardDetails } from "./data";
import { hotelCards } from "./data";
import { foodCards } from "./data";
import { movieCards } from "./data";
export default class Cards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(cardDetails);
        console.log(hotelCards);
        console.log(this.props)
        return <>
        {/* <div>
            <img src={this.props.imgSrc}
            alt={this.props.imgAlt} style={{width:"200px"}}></img>
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
            </div> */}
        <div id="hotel_cards_container">
            {hotelCards.map(hotelCard =>{
            return <HotelCards title={hotelCard.title}
            src={hotelCard.imgSrc}
            description={hotelCard.description}
            price={hotelCard.pricePerNight}
            rating={hotelCard.rating}
            location={hotelCard.location}
            amenities={hotelCard.amenities}
            />
        })}
        </div>
        <div id="food_cards_container" >
            {foodCards.map(foodcard=>{
            return <FoodCards img={foodcard.imgSrc}
             title={foodcard.title} 
             description={foodcard.description} 
             price={foodcard.price}
             rating={foodcard.rating}
            />
        })}
        </div>
        <div id="movie_cards_container" >
            {movieCards.map(moviecard=>{
            return <MovieCards img={moviecard.imgSrc}
             title={moviecard.title} 
             description={moviecard.description} 
             genre={moviecard.genre}
             rating={moviecard.rating}
             duration={moviecard.duration}
            />
        })}
        </div>
        </>
    }
}