
import {BrowserRouter, Route, Routes} from "react-router-dom"
import NavBar from "./Components/NavBar";
import CreateBlog from "./Components/CreateBlog";
import Home from "./Components/Home";
import { BlogProvider } from "./store/BlogContext";

function App() {
  return (
    
    <BrowserRouter>
    <BlogProvider>
    <NavBar/>
    <div className="min-h-screen bg-gray-100 py-8"
    >
      <Routes>
        <Route path="/" element ={<Home/>}/>
        <Route path="/create-blog" element ={<CreateBlog/>}/>
      </Routes>
     </div>
     </BlogProvider>
    </BrowserRouter>
  
    

)
  }

export default App;
