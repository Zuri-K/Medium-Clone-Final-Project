

function Discount(){



    return(

        <div className='bg-amber-400 border-2 border-solid border-x-black h-12 w-full flex flex-row justify-center items-center gap-2'>
            <div className='rounded-md bg-white h-8 w-35 content-center text-center'><h1>Welcome Offer</h1></div>
            <p>Access to Everything. Now 30% off.</p>
            <p className='hover:cursor-pointer underline decoration-1 underline-offset-3'>Upgrade Now</p>
        </div>
    )

}

export default Discount