import Rightcardcontent from "./Rightcardcontent"

const Rightcard = (props) => {
 
  return (
    <div className="h-full shrink-0 w-80 overflow-hidden relative rounded-4xl">
        <img className="h-full object-cover " src={props.img} alt="working professional a girl photo" />
        <Rightcardcontent id={props.id} tag={props.tag} intro={props.intro} color={props.color}/>
    </div>

  )
}
// finaly here we can the use of the data which have been kept inside the array named user in the App.jsx
export default Rightcard;