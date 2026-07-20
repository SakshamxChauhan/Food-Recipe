// import logo from './rlogo.png';
import './App.css';
import Main from './Component/Main';
import {Route, Routes} from 'react-router-dom';
import Mealinfo from './Component/Mealinfo';

function App() {
  return (
      // <Main />
      <Routes>
        <Route path='/' element={<Main />}/>
        <Route path='/:mealid' element={<Mealinfo/>}/>
      </Routes>

  );
}

export default App;
