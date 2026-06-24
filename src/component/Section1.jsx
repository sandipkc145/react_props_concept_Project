import Navbar from "./Navbar"
import Page1content from "./Page1content"

const Section1 = (props) => {
 
  return (
    <div className='h-screen w-full '>
        <Navbar/>
       

        <Page1content data={props.customer}/>
    </div>

  )
}

export default Section1  // there the Page1Content is acting as the middle man just to pass the props forward to child component.