import { Component } from "react";

class MovieCards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props)
        return <>
        <div className="movie_card">
            <img src={this.props.img} alt={this.props.title} />
            <h1>{this.props.title}</h1>
            <p>{this.props.description}</p>
            <strong>{this.props.genre}</strong>
            <p>Rating:{this.props.rating}</p>
            <strong>Duration:{this.props.duration}</strong>
        </div>
        </>
    }
}
export default MovieCards