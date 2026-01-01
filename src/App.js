import React, {Component} from 'react';
import './Css/style.css';
//Components 
import Form from './components/Form';
import Error from './components/Error';
import Weather from './components/Weather';
import Loading from './components/Loading';
//initial api call
const Api_key="b16ba2e3a36a98da318cff7fca290e96"

export default class  App extends Component {
  // state
  state ={
    city:'tunis',
    country:'Tunisia',
    icon :'',
    temp:0,
    temp_max:0,
    temp_min:0,
    description:'',
    status:false,
    error:false,
    Loading:false
  }
  //api call function
  getdata = async(e)=>{
    e.preventDefault();
    const city = e.target.elements.City.value;
    const country = e.target.elements.Cauntry.value;
    const responce = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${Api_key}`);
    const data = await responce.json();
    console.log(data);
    await this.setState({Loading:true});

    if (responce.status === 200){
      this.setState({
      city:city,
      country:country,
      temp:this.convertToCelsius(data.main.temp),
      temp_max:this.convertToCelsius(data.main.temp_max),
      temp_min:this.convertToCelsius(data.main.temp_min),
      description:data.weather[0].description,
      icon:data.weather[0].icon,
      status:true,
      error:false,
      Loading:false
         });
    }
    else{
      this.setState({
        error:true,
        status:false,
        Loading:false
      })
    }
// state update
    
  }

  convertToCelsius(temp){
    return Math.round(temp - 273.15);
  }

  render(){
  return(
    <div className='app'>
      <div className='overlay'>
      <Form getdata={this.getdata}/>
      {this.state.Loading? <Loading /> :''}
      {this.state.error ? <Error /> :''}
      {this.state.status ? <Weather data ={this.state}/>:''}
      </div>
    </div>
  );
} 
} 
