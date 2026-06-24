import Rightcard from "./Rightcard";

const Rightcontent = (props) => {
 
  return (
    <div id="scroll" className="overflow-x-auto h-full p-4 w-7/10 flex flex-nowrap justify-between gap-7">
   {props.data.map((item, index) => (
  <Rightcard
    key={index}
    id={index}
    img={item.img}
    intro={item.intro}
    tag={item.tag}
    color={item.color}
  />
))}
    </div>
  );
};

// Here we use the .map() function to loop over all items in props.data. 

//Thanks to the arrow function's implicit return, each item is automatically returned as JSX without needing an explicit `return` statement.


export default Rightcontent;
