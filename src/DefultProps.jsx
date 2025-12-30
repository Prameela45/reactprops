import { Component } from "react";

export default class DefultProps extends Component{
    constructor(props){
        super(props);
    }
    static defultProps={
        email:"princebabu23@gmail.com",
        gender:"M"
    }
    render(){
        console.log(this.props);
            return <div>{this.props.gender}</div>
    }
}