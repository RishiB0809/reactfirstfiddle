// import React, { Fragment } from 'react'
// import Home from './componant/Home'
// import Footer from './componant/Footer'
// import Header from './componant/Header'
// import Slider from './componant/slider'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Mainlayout from './Layouts/Mainlayout'
// import About from './componant/About'
// import Brand from './componant/Brand'
// import Contact from './componant/Contact'
// import Ourteam from './componant/Ourteam'
// import Pressrelease from './componant/Pressrelease'
// import Carrers from './componant/Carrers'
// import Franchise from './componant/Franchise'

// const Approuter= createBrowserRouter([
//   {
//     path: "*",
//     element: <h1>404 Not Found</h1>
//       }, 
//   {
//    path:"/",
//    element:<Mainlayout/>,
//    children:[
//     {
//       path:"/",
//       element:<Home/>
//     },
//     {
//       path:"About",
//       element:<About/>
//     },
//     {
//       path:"Brand",
//       element:<Brand/>
//     },
//     {
//       path:"Ourteam",
//       element:<Ourteam/>
//     },

//     {
//       path:"Pressrelease",
//       element:<Pressrelease/>
//     },
//     {
//       path:"Contact",
//       element:<Contact/>
//     },
//     {
//       path:"Carrers",
//       element:<Carrers/>
//     },
//     {
//       path:"Franchise",
//       element:<Franchise/>
//     },
//    ]
//   }
// ])
// function App() {
//   return (
//     <>
//       <RouterProvider router={Approuter}/>
//     </>
//   )
// }


// export default App
import React, { useEffect, useState } from 'react'


function App() {
  const [post, setPost] = useState({
    title: "",
    body: ""
  });
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")

      .then((response) => response.json())
      .then((data) => {
        setPost({
          title: data.title, body:
            data.body
        });
      });
  }, []);


  return (
    <>
      <div>
        <h2>{post.title}</h2>
        <p>{post.body}</p>
      </div>
    </>
  );
}

export default App
