import { useEffect, useState } from 'react'
import Posts from '../components/Posts';
import { useOutletContext } from 'react-router-dom';

function Home(){

    const [postData, setPostData] = useState([])
    const {posts, deletePost} = useOutletContext()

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
            <div className='bg-amber-400 border-2 border-solid border-x-black h-12 w-full flex flex-row justify-center items-center gap-2'>
                <div className='rounded-md bg-white h-8 w-35 content-center text-center'><h1>Welcome Offer</h1></div>
                <p>Access to Everything. Now 30% off.</p>
                <p className='hover:cursor-pointer underline decoration-1 underline-offset-3'>Upgrade Now</p>
            </div>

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
                                    userId={post.userId}
                                    title={post.title}
                                    body={post.body}
                                    liked_num={post.liked_num}
                                    onDelete={() => deletePost(post.postId)}


                                />
                            ))} 
                        

                        {postData.map((postContent) => (

                            <Posts
                                key={postContent.id}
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