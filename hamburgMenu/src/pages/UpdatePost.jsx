
import { useNavigate, useOutletContext, useLocation} from "react-router-dom"
import { useState } from "react"

function UpdatePost(){


    const [titleErrorContent, setTitleErrorContent] = useState('')
    const [bodyErrorContent, setBodyErrorContent] = useState('')
    const [isError, setIsError] = useState(false)
    const navigate = useNavigate()


    const location = useLocation()

    const post = location.state?.post

    const [titleContent, setTitleContent] = useState(post?.title || '')
    const [bodyContent, setBodyContent] = useState(post?.body || '')


    const {updatePost} = useOutletContext()

    function PostSubmit(){

        if(titleContent.trim() === ""){
            setTitleErrorContent('Please input title')
            setIsError(true)
        }else if(bodyContent.trim === ""){
            setBodyErrorContent('Please input body')     
            setIsError(true) 
        }else{
            setTitleErrorContent("")
            setBodyErrorContent("")    
            updatePost(post.id, titleContent, bodyContent)
            navigate('/')                    
        }


    }


    return(

        <>
            <title>Update Post</title>
            <div className="w-full h-120 bg-white content-center text-center">
                <h1 className="text-3xl font-roboto">Update Post</h1>
                <form 
                    onSubmit={(e)=>{
                        e.preventDefault()
                        PostSubmit()
                    }} className="flex flex-col gap-5 justify-center w-[75%] h-[75%] p-3 bg-white mr-auto ml-auto rounded-2xl items-center">
                    <input className="bg-white hover:bg-gray-100 p-3 h-[15%] w-[75%] text-lg font-bold border border-solid border-gray-300 rounded-xl" 
                    type="text" 
                    placeholder="Title*" 
                    value={titleContent} 
                    onChange={(e)=>{
                        setTitleContent(e.target.value)
                        setIsError(false)
                    }}
                    />
                    <h3 className="text-red-500 font-bold font-roboto">{titleErrorContent}</h3>
                    <textarea className="bg-white hover:bg-gray-100 p-3 border border-solid border-gray-300 text-lg h-60 w-[90%] rounded-xl rounded-br-none" 
                    type="text" 
                    placeholder="Body" 
                    value={bodyContent} 
                    onChange={(e)=>{
                        setBodyContent(e.target.value)
                        setIsError(false)
                    }}
                    ></textarea>
                    <h3 className="text-red-500 font-bold font-roboto">{bodyErrorContent}</h3>
                    <div className="w-[90%] text-right">
                        <button 
                        className="bg-yellow-300 hover:bg-yellow-400 active:bg-yellow-500 w-30 h-10 p-px rounded-xl hover:cursor-pointer"
                        type="submit" 
                        disabled={isError}
                        >Update Post</button>

                    </div>

                </form>

            </div> 
        </>
    )

}


export default UpdatePost