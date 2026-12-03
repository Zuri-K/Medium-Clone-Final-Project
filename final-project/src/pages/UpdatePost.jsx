
import { useNavigate, useOutletContext, useLocation} from "react-router-dom"
import { useState } from "react"

function UpdatePost(){


    const [titleErrorContent, setTitleErrorContent] = useState('')
    const [bodyErrorContent, setBodyErrorContent] = useState('')
    const navigate = useNavigate()


    const location = useLocation()

    const post = location.state?.post
    console.log(post)
    const {updatePost} = useOutletContext()

    const [titleContent, setTitleContent] = useState(post.title)
    const [bodyContent, setBodyContent] = useState(post.body)

    function PostSubmit(){


        setTitleErrorContent("")
        setBodyErrorContent("")    
        
             
        navigate('/')

        updatePost(post.id, titleContent, bodyContent)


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

                    }}
                    />
                    <h3 className="text-red-500 font-bold font-roboto">{titleErrorContent}</h3>
                    <textarea className="bg-white hover:bg-gray-100 p-3 border border-solid border-gray-300 text-lg h-60 w-[90%] rounded-xl rounded-br-none" 
                    type="text" 
                    placeholder="Body" 
                    value={bodyContent} 
                    onChange={(e)=>{
                        setBodyContent(e.target.value)
                    }}
                    ></textarea>
                    <h3 className="text-red-500 font-bold font-roboto">{bodyErrorContent}</h3>
                    <div className="w-[90%] text-right">
                        <button 
                        className="bg-yellow-300 hover:bg-yellow-400 active:bg-yellow-500 w-30 h-10 p-px rounded-xl hover:cursor-pointer"
                        type="submit" 
                        >Update Post</button>

                    </div>

                </form>

            </div> 
        </>
    )

}


export default UpdatePost