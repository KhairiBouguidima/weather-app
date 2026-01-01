
export default function Form(props){
    return(
    <div className="container">
        <form className='py-5' onSubmit={props.getdata}>
            <div className='row'>
                <div className='col-md-4'>
                    <input type='text' placeholder='City' className='form-control' name='City' autoComplete='yes'/>
                </div>
                <div className='col-md-4'>
                    <input type='text' placeholder='Cauntry' className='form-control' name='Cauntry' autoComplete='yes'/>
                    
                </div>
                <div className='col-md-4'>
                    <button className='btn btn-warning btn-black' > Get Weather</button>
                </div>
            </div>
        </form>
    </div>
    );
}
