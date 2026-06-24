import Leftcontent from "./Leftcontent"
import Rightcontent from "./Rightcontent"

const Page1content = (props) => {
 
 
 
  return (
    <div className=" py-10 px-5 h-[90vh]  flex items-center justify-between">
        <Leftcontent />
        <Rightcontent data={props.data}/>
    </div>
  )
}

export default Page1content