import Section1 from './component/section1'


const App = () => {
const user = [
  {
    img: "https://plus.unsplash.com/premium_photo-1661762742902-11e0bbc0b863?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    intro: "Hello, I’m Aisha, passionate about how digital banking transforms financial access and simplifies mobile transactions daily.",
    tag: "Satisfied",
    color: "DarkOrange"
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1661645312997-53c1204fae36?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    intro: "Hi, I’m Emma, a finance student exploring how digital banking makes saving and payments smarter online.",
    tag: "Underserved",
    color: "DarkBlue"
  },
  {
    img: "https://www.wowkeren.com/display/images/photo/2021/11/29/00397958.jpg",
    intro: "Hello, I’m Ahn Eun ji, passionate about fintech solutions that help small businesses manage payments efficiently.",
    tag: "Entrepreneur",
    color: "DarkGreen"
  },
  {
    img: "https://images.unsplash.com/photo-1713627855755-26dfe855fff3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
    intro: "I’m Sofia, a tech enthusiast excited to discuss digital banking’s security, innovation, and user-friendly experience.",
    tag: "Underbanked",
    color: "Indigo"
  },
  {
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687",
    intro: "Hi, I’m Liam, exploring how mobile banking apps can enhance financial literacy for everyone.",
    tag: "New User",
    color: "Teal"
  },
  {
    img: "https://vcdn1-english.vnecdn.net/2025/02/11/476369692-1145323823627795-638-6835-4014-1739248242.jpg?w=680&h=0&q=100&dpr=2&fit=crop&s=AurPhH1n-VloETyvXjzDPA",
    intro: "I’m Noah, a tech advocate focused on secure and fast online transactions for everyday users.",
    tag: "Tech-Savvy",
    color: "DarkCyan"
  },
  {
    img: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687",
    intro: "Hi, I’m Ava, interested in how AI can optimize personal finance and digital banking experiences.",
    tag: "Innovator",
    color: "MediumPurple"
  },
  {
    img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687",
    intro: "I’m Ethan, exploring ways digital wallets can simplify daily payments for students and young professionals.",
    tag: "Student",
    color: "DarkMagenta"
  },
  {
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687",
    intro: "Hello, I’m Isabella, keen on discussing digital banking accessibility and improving underbanked communities’ financial inclusion.",
    tag: "Community Advocate",
    color: "Maroon"
  },
  {
    img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=687",
    intro: "Hi, I’m Mason, passionate about how fintech innovation can create smarter, safer, and faster banking experiences worldwide.",
    tag: "Innovator",
    color: "ForestGreen"
  }
];

// In this part we are using array so, that data can be passed from the parents to the child component. Here the whole array of objects is passed as property with the help of the props drilling concept.


  return (
    <div>
      
      <Section1 customer={user}/>

     
    </div>
  )
}

export default App