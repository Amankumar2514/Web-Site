import { createBrowserRouter } from "react-router";
import App from "./App";
import Home from "./Component/Pages/Home";
import About from "./Component/Pages/About";
import Services from "./Component/Pages/Services";
import Blog from "./Component/Pages/Blog";
import Contact from "./Component/Pages/Contact";
import NotFound from "./Component/Pages/NotFound";
import LandinPage from "./Component/Pages/LandinPage";

const router = createBrowserRouter([
          {
            path:"/",
            element:<App/>,
            children: [
                {
                path:"",
                index:true,
                element:<LandinPage/>
            },
               {
                path:"home",
                element:<Home/>
            },
             {
                path:"about",
                element:<About/>
            },
             {
                path:"services",
                element:<Services/>
            },
             {
                path:"blog",
                element:<Blog/>
            },
             {
                path:"contact",
                element:<Contact/>
            },
             {
                path:"*",
                element:<NotFound/>
            },  
        ]}
]);
export default router