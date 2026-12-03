

function ReadingList(){


    return(

            <div className="bg-gray-100 h-40 rounded-lg flex flex-row gap-1 justify-center items-center">
                <div className=" h-full w-[60%] flex justify-center items-center">
                    <div className="w-[98%] h-[95%] bg-white/70 rounded-l-lg p-2 content-center">
                        <div className="w-[90%] h-[90%]  flex flex-col justify-evenly items-start gap-3">
                            <span className="material-symbols-outlined person bg-gray-300 rounded-full w-12 p-2">person</span>
                            <h1 className="text-xl font-bold ">Reading List</h1>
                            <div className="flex flex-row justify-end gap-1 w-full">
                                <div className="bg-gray-300 rounded-full w-2 h-2"></div>
                                <div className="bg-gray-300 rounded-full w-2 h-2"></div>
                                <div className="bg-gray-300 rounded-full w-2 h-2"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-200 w-[15%] h-[95%]"></div>
                <div className="bg-gray-200 w-[15%] h-[95%]"></div>
                <div className="bg-gray-200 w-[7%] h-[95%]"></div>
            </div>

    )
}


export default ReadingList