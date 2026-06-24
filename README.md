# 🚀 Customer Segmentation Dashboard (React + Tailwind)


    A modern **React interface** to display prospective customer segmentation for a digital banking platform.  
    It dynamically shows user profiles with images, intros, tags, and interactive elements using **React** and **Tailwind CSS**.

---

## 🎯 What I Learned

    1. 🧩 **Component-Based Architecture** = Learned to split the UI into modular and reusable components (App.js, Section1, Page1content, Rightcontent, Rightcard, Rightcardcontent) to make the code cleaner and maintainable.

    2. 🔗 **Props & Props Drilling** = Learned to pass data from parent to child across multiple levels: App.js → Section1 → Page1content → Rightcontent → Rightcard → Rightcardcontent. This helps in dynamic rendering and communication between components.

    3. 📜 **Dynamic Rendering using .map()** = Learned to use the `.map()` function to render a list of users dynamically. Each user object becomes a Rightcard component with its props. Learned to handle unique keys and pass props correctly.

    4. 🎨 **Tailwind CSS Styling** = Learned responsive design, flex layouts, spacing, and horizontal scrollable cards. Used Tailwind classes for quick, consistent styling.

    5. 🎭 **Passing Dynamic Styles via Props** = Learned to dynamically style components, e.g., tag background colors, making components reusable for any data.

    ---

## 🛠️ Tech Stack

    - **React.js** → For building reusable UI components  
    - **Tailwind CSS** → For fast and responsive styling  
    - **JavaScript (ES6)** → For logic, dynamic rendering, and props management  
    - **React Icons** → For arrow icons and UI decorations  

---



## ⚡ Props Drilling & Data Flow with .map()

    Props Drilling = Passing data from parent to child components through multiple levels while keeping it dynamic and reusable.  

    .map() usage = Loops through the `user` array in `Rightcontent` to create a **Rightcard** for each user automatically. 

    Example flow:  
    App.js → Section1 → Page1content → Rightcontent → Rightcard → Rightcardcontent



## 🙏 Thank you for visiting!

