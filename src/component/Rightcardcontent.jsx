import React from 'react'

const Rightcardcontent = (props) => {
  console.log(props.color)
  return (
    <div>        
        <div className="absolute top-0 left-0 h-full w-full p-6 flex flex-col justify-between">
            <h1 className="flex justify-center pt-0.5  font-medium text-2xl bg-white rounded-full h-10 w-10 ">{props.id}</h1>
            <div>
                <p className="text-lg leading-relaxed text-white py-10 px-5"> {props.intro}</p>

                <div className="flex justify-evenly font-medium text-white py-2 ">
                    <button style={{backgroundColor:props.color}} className="border-none text-xl p-3 rounded-[10px]"> {props.tag}</button>
                    <button className="bg-blue-600 h-10 w-10 rounded-full text-2xl"><i className="ri-arrow-right-up-line"></i></button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Rightcardcontent;