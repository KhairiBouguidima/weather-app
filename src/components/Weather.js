import React from 'react' 

export default function Weather(props){
    const {city,country,temp,temp_max,temp_min,description,icon}=props.data
    return (
        <div className='container'>
            <div className='row'>
                <div className='col-sm-12'>
                    <div className='cont-data border mg-4'>
                            <h1 className='text-center'>{city}.{country}</h1>
                            <h5 className='text-center'>
                                <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt='weather icon'/>
                            </h5>
                            <h2 className='text-center display-3'>
                                {temp} &deg;
                            </h2>
                             <h3 className='text-center display-3'>
                               <span className='display-6 mx-3 bg-warning'>Max Degre</span>
                               <span className='display-6 mx-3 bg-warning'>Min Degre</span>
                            </h3>
                             <h3 className='text-center display-3'>
                               <span className='display-4 mx-3'>{temp_max}&deg;</span>
                               <span className='display-4 mx-3'>{temp_min} &deg;</span>
                            </h3>
                            <h5 className=' text-center display-2 bg-warning'>
                                {description}
                            </h5>
                    </div>
                </div>
            </div>
        </div>
    );
} 