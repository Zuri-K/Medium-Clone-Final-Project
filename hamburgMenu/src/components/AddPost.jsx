



function AddPost({userId, title, body, liked_num}){


    return(

        <>
        
            <article className=" flex flex-col h-full gap-3 w-full p-3 bg-white border-2 border-solid border-white border-b-gray-200 hover:bg-gray-100 hover:cursor-pointer">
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


            </article>
        
        </>
    )


}


export default AddPost