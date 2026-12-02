
import { useState } from "react"
import { useNavigate} from "react-router-dom"

function Posts ({userId, title, body, liked_num, onDelete}){

    const [twoIconDisplay, setTwoIconDisplay] = useState('hidden')
    const navigate = useNavigate()
    let count = 0

    function IconToggle(){
        
        if(count % 2 === 0){
            setTwoIconDisplay('block')            
            console.log("YES")
        }else{
            setTwoIconDisplay('hidden')            
        }

        count++
        console.log(count)

    }


    function UpdatePost(){
        navigate('/update-post', {
            state: {
                post: {
                    title,
                    body
                }
            }
        })

    }


    return(

        <>
            <article className=" flex flex-col h-full gap-3 w-full p-3 bg-white border-2 border-solid border-white border-b-gray-200 hover:bg-gray-100 hover:cursor-pointer">
                <div className="h-10 w-full flex flex-row justify-end">
                    <div className="flex flex-row justify-center items-center gap-1.5 w-20 h-8 active:bg-mist-600 rounded-xl" 
                    onClick={()=>{IconToggle()}}
                    >
                        <div className="bg-mist-400 rounded-full h-3 w-3"></div>
                        <div className="bg-mist-400 rounded-full h-3 w-3"></div>
                        <div className="bg-mist-400 rounded-full h-3 w-3"></div>                        
                    </div>

                </div>
                <div className={` xl:ml-150 lg:ml-100 md:ml-50 w-30 ${twoIconDisplay} flex flex-row gap-2`}>
                    <span className="material-symbols-outlined bg-red-300 hover:bg-red-400 p-2 rounded-full"
                    onClick={()=>{
                        onDelete() 
                    }}
                    >delete</span>
                    <span className="material-symbols-outlined bg-orange-300 hover:bg-orange-400 p-2 rounded-full"
                    onClick={()=>{
                        UpdatePost()
                    }}
                    >edit</span>

                </div>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-row gap-5 items-center">
                        <div className="rounded-full h-10 w-10 bg-gray-300"></div>
                        <h1>Profile: {userId}</h1>

                    </div>
                    <h1 className="text-xl font-boldTitle font-extrabold text-gray-700">{title}</h1>
                    <p className="font-roboto text-gray-600">{body}</p>                    
                </div>

                <div className="flex flex-row justify-between">
                    <div className="flex flex-row gap-2">
                        <span className="material-symbols-outlined">favorite</span>
                        <p>{liked_num}</p>
                        <span className="material-symbols-outlined">comment</span>
                    </div>

                    <div>
                        <span className="material-symbols-outlined">thumb_down</span>
                        <span className="material-symbols-outlined">bookmark_add</span>

                    </div>

                </div>

                <div></div>


            </article>
        </>
    )


}


export default Posts