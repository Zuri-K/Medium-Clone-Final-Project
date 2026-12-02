
import { createRoot} from 'react-dom/client'
import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router';
import Navigation from './components/Navigation.jsx';
import Home from './pages/Home.jsx';
import NewPost from './pages/NewPost.jsx';
import UpdatePost from './pages/UpdatePost.jsx';

createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <Routes>

      <Route element={<Navigation/>}>
        <Route index element={<Home/>}/>    
        <Route path='/new-post' element={<NewPost/>}/>
        <Route path='/update-post' element={<UpdatePost/>}/>
      </Route>

      
    </Routes>

  </BrowserRouter>
)
