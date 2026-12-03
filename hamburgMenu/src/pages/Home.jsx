import { useEffect, useState } from 'react'
import Posts from '../components/Posts';
import Discount from '../components/Discount';
import { useOutletContext } from 'react-router-dom';

function Home(){

    const [postData, setPostData] = useState([])
    const {posts, deletePost, updatePost} = useOutletContext()

    useEffect(()=>{

        async function postInfo(){

            try{
                const response = await fetch(`https://dummyjson.com/posts?limit=5`)

                const data = await response.json()
                setPostData(data.posts)
                

            }
            catch(error){
                console.log(error)
            }
            
        }

        

        postInfo()
        
    }, []);


 

    return(

        <>
        <title>Medium Home</title>
        <div className='flex flex-col gap-10'>
            <Discount/>

            <div className='flex flex-row h-full justify-center'>


                <section className='bg-white h-lvh w-[75%] flex flex-col gap-10'>
                    <div className='bg-white h-10 p-2 w-[65%] flex flex-row gap-10 border-solid border border-white border-b-gray-300 mx-auto items-center'>
                        <h1>For you</h1>

                        <h1>Featured</h1>
                       
                    </div>
                    <div className='flex flex-col gap-5 w-[65%] mx-auto'>

                            {posts.map((post) => (
                                <Posts
                                    key={post.postId}
                                    id={post.userId}
                                    title={post.title}
                                    body={post.body}
                                    liked_num={post.liked_num}
                                    onDelete={() => deletePost(post.postId)}
                                    onUpdate={()=> updatePost(post.postId)}


                                />

                            ))} 
                        

                        {postData.map((postContent) => (

                            <Posts
                                key={postContent.id}
                                id={postContent.id}
                                userId={postContent.userId}
                                title={postContent.title}
                                body={postContent.body}
                                liked_num={postContent.reactions.likes}
                                onDelete={async () => {
                                    await deletePost(postContent.id)

                                    setPostData(p =>
                                        p.filter(post => post.id != postContent.id)
                                    )
                                }}

                                onUpdate={()=>updatePost(postContent.id)}
                            />

                        ))}
                    </div>
                </section>




            </div>

        </div>  
        
          
        
        </>
    )

}

export default Home