import {useState, useRef} from 'react';
import {NavLink, Outlet, Link} from 'react-router-dom';



function Navigation(){


    const [posts, setPosts] = useState([])

    const sideNavList = [
        {
            id: 'home',
            title: "Home",
            iconName: 'home',
            Routepath: '/'
        },

        {
            id: 'library',
            title: 'Library',
            iconName: 'bookmarks',
            Routepath: '/library'
        },

        {
            id: 'profile',
            title: 'Profile',
            iconName: 'account_circle',
            Routepath: '/profile'
        },

        {
            id: 'stories',
            title: 'Stories',
            iconName: 'article',
            Routepath: '/stories'
        },

        {
            id: 'stats',
            title: 'Stats',
            iconName: 'leaderboard',
            Routepath: '/stats'
        }
    ]





    //Adding Posts
    async function addPost(title, body){
        const response = await fetch('https://dummyjson.com/posts/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title,
                body,
                userId: 5

            })
            
        })

        const created = await response.json()

        setPosts(p => [{...created, reactions: {likes:0}}, ...p])
    }

    //Updating Posts
    async function updatePost(id, title, body) {

        const response = await fetch(`https://dummyjson.com/posts/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title,
                body
            }
        )

    
        })

        const updated = await response.json()

        setPosts(p =>
            p.map(post =>
                post.id === id
                    ? { ...post, title: updated.title, body: updated.body }
                    : post
            )
        )
    }

    //Deleting Posts
    async function deletePost(id){
        console.log('deleting', id, typeof id)

        try{
            const response = await fetch(
                `https://dummyjson.com/posts/${id}`, 
                { method: 'DELETE' }
            )
            
            console.log('delete status', response.status)
        }
        
        catch(error){
            console.log('delete failed', error)
        }

        setPosts(p => p .filter(post => post.id && post.postId !== id))
    }

  



    const [menuClassToggle, setMenuClassToggle] = useState('h-full w-0 border-white  text-lg flex flex-col justify-baseline overflow-hidden duration-300 ease-in');


    const clickCount = useRef(0)    
    const menuRef = useRef(false) 

    const [mainSideWidth, setMainSideWidth] = useState("w-full")
    const [mainMarginWidth, setMainMarginWidth] = useState('0')

    
    function clicked(){


       
        
        
        if(clickCount.current % 2 === 0){
            setMainSideWidth('w-[calc(100%-200px)]')
            menuRef.current = true
            setMenuClassToggle(`h-full w-50 border-2 border-white border-r-zinc-200 text-lg flex flex-col justify-baseline overflow-hidden duration-300 ease-in`)
            setMainMarginWidth('ml-50')


        }else{
            menuRef.current = false
            setMainSideWidth("w-full")
            setMainMarginWidth('ml-0')
            setMenuClassToggle(`h-full w-0 border-white  text-lg flex flex-col justify-baseline overflow-hidden duration-300 ease-in`)




        }
    
            clickCount.current++      
    }



    
    return(

        <>

            <header className='w-full h-17 flex flex-row justify-between fixed top-0 border border-white border-b-gray-300 bg-white '>
                
                
                <div className='flex flex-row justify-end gap-5 w-110 h-full items-center'>
                    
                    <div className='hover:cursor-pointer w-10 flex justify-center' onClick={clicked}>
                        <span className='material-symbols-outlined menu text-gray-300 hover:text-black'>menu</span>
                    </div>

                    <div className=''>
                        <h1 className='text-4xl font-serif hover:cursor-pointer'>MEDIUM</h1>
                    </div>

                    <div>
                        <input className='bg-gray-100 p-1 rounded-xl' type='text' placeholder='Search'></input>
                    </div>   

                </div>

                <div className='flex flex-row gap-10 bg-white h-full w-120 items-center'>
                    <div className='bg-white rounded-3xl border border-solid border-gray-300 hover:bg-gray-100 flex flex-row justify-center gap-2 p-1.5 hover:cursor-pointer '>
                        <span className='material-symbols-outlined'>casino</span>
                        <button className='hover:cursor-pointer'>Play Games</button>
                    </div>
                    <Link to={'/new-post'} className='flex flex-row justify-center gap-2 hover:cursor-pointer bg-black p-1.5 rounded-3xl w-25'>
                        <span className='material-symbols-outlined write'>edit_square</span>
                        <button className='hover:cursor-pointer text-white'>Write</button>
                    </Link>
                    <div className='hover:cursor-pointer'>
                        <span className='material-symbols-outlined notif'>notifications</span>
                    </div>
                    <div className='bg-gray-200 rounded-full h-10 w-10 flex justify-center items-center hover:cursor-pointer'>
                        <span className='material-symbols-outlined person'>person</span>
                    </div>                    
                </div>


            </header>

            <nav className={`${menuClassToggle} my-17 fixed top-0 bg-white`}>
                    <ul className='flex flex-col gap-5 w-full  '>

                        {sideNavList.map(item =>

                                <NavLink to={item.Routepath}>
                                    <div className='flex flex-row hover:bg-gray-100 h-10 text-gray-500 font-serif hover:text-black active:border-amber-200 cursor-pointer w-full mt-2'  
                                        id={item.id}>
                                        <div className='mx-5'>
                                            <span className='material-symbols-outlined' key={item.id}>{item.iconName}</span>
                                        </div>
                                        <li key={item.title}>{item.title}</li>
                                    </div>
                                </NavLink>
                        )}
                    </ul>

                <div className='w-full h-2 flex justify-center'>

                    <div className='h-2 w-45 border-t border-zinc-300'></div>

                </div>
                <div className='h-95 overflow-hidden'>
                    <ul className='flex flex-row gap-5 hover:bg-gray-100 h-10 text-gray-500 font-serif hover:text-black-200 cursor-pointer w-full'>
                        <span className='material-symbols-outlined ml-4'>group</span>
                        <li>Following</li>
                    </ul>
                </div>
            </nav>



            <main className={`${mainMarginWidth}  my-17 ${mainSideWidth} duration-300 ease-in-out text-wrap`}>
                <Outlet context={{posts, addPost, updatePost, deletePost}}/>
            </main>
        </>

    )


}


export default Navigation