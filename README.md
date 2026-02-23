# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



import { use, useEffect, useState } from "react";
 
const App = () => {
 
const url =  "https://jsonplaceholder.typicode.com/posts"
const[data, setData] = useState({})
const[count, setCount] = useState(0)
 
 
const fetchData = async()=>{
  try {
    const response = await fetch(url)
    const jsonData = await response.json()
    setData(jsonData)
  } catch (error) {
    console.log(error)
  }
}
 
 

 
useEffect(()=>{
  fetchData()
  console.log("this use effect")
 
 
},[])
 
// console.log(data)
 
// for(let key in data){
//   console.log(key)
// }
 
 
 
  return (
 
    <>
 
    <h1>
 
   {   data ? "Data Fetched" : "Loading..."}
      {
 
        data && data?.map((item,i)=>{
        let{title} = item
 
        return(
 
          <div key={i}>
 
            <h1>{title}</h1>
          </div>
     
 
        )
       })
 
      }  
    </h1>
 
    
     </>
  );
};
 
export default App;
 

 https://ghibliapi.vercel.app/films