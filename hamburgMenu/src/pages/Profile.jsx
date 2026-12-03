import Discount from "../components/Discount"
import ReadingList from "../components/ReadingList"
function Profile(){

    const profileArr = ['Home', 'Reposts', 'Activity', 'About']

    return(
        <>
        
            <Discount/>
            <div className="w-full h-150  content-center ">

            <div className=" flex flex-col gap-15 w-[60%] h-[80%] mr-auto ml-auto">
                <div>
                    <h1 className="font-bold text-3xl">Profile:</h1>                    
                </div>
                <div className="flex flex-col gap-3 w-full">
                    <ul className="flex gap-10">
                        {profileArr.map((profileItems)=>{
                            return(
                                <li>{profileItems}</li>
                            )
                        })}                    
                    </ul>     
                    <div className="w-[80%] border border-gray-300"></div>               
                </div>
                <div className="w-[80%]">
                    <ReadingList/>                    
                </div>


            </div>

            </div>

        </>
    )

}


export default Profile