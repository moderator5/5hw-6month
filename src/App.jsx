import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './detail/Home';
import Detail from './detail/Detail';
import './App.css';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/detail/:id' element={<Detail/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App