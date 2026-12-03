import { useState } from "react"
import ReadingList from "../components/ReadingList"


function Library(){

    const libraryArr = ['Your lists', 'Saved List', 'Highlights', 'Reading history', 'Responses']

    const [display, setDisplay] = useState('block')

    return(
        <>
            <title>Library</title>
            <div className="w-full h-200 bg-white content-center">
                <div className="flex flex-col bg-white ml-auto mr-auto h-[80%] w-[80%] gap-10">
                    <div className="flex flex-row w-full justify-between">
                        <h1 className="font-bold font-roboto text-4xl">Your Library</h1>
                        <button className="bg-black text-white rounded-3xl w-25 p-2">New list</button>
                    </div>
                    <div className="w-full">
                        <ul className="w-full flex gap-7 justify-start">
                            {libraryArr.map((libItems) =>{
                                return(
                                    <li className="text-sm text-gray-500">{libItems}</li>                                    
                                )

                            })}
                        </ul>
                        <div className="w-full h-2 border border-solid border-white border-b-gray-200"></div>
                    </div>
                    <div className={`bg-green-600 h-50 rounded-lg flex flex-row overflow-hidden ${display}`}>
                        <div className="w-[70%] h-full flex flex-col gap-5 justify-center p-3">
                            
                            <h1 className="text-white font-bold text-xl font-roboto w-70">Create a list to easily organize and share stories</h1>
                            <button className="bg-black text-white rounded-3xl p-2 w-25">Start a list</button>
                        </div>
                        <div className="w-[30%] h-50 ">
                            <div className="w-full h-5 text-end">
                                <button 
                                className=" text-white text-xl h-12 w-12 p-3 hover:bg-gray-300/50 hover:text-white rounded-full duration-200 ease-in-out hover:cursor-pointer"
                                onClick={()=>{
                                    setDisplay('hidden')
                                }}
                                >X</button>
                            </div>                            
                            <div className="bg-green-200/20 w-80 h-70 rounded-full flex justify-center items-center">

                                <div className="bg-white/80 rounded-full w-20 h-20 flex justify-center items-center">
                                    <span className="material-symbols-outlined book">book</span>                                

                                </div>
                            </div>

                        </div>
                    </div>
                    <ReadingList/>
                </div>
            </div>
        </>
    )
}


export default Library