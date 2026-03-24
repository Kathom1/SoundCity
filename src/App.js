import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import SignIn from './Components/SignIn';
import SignUp from './Components/SignUp';
import Navbar from './Components/Navbar';
import MpesaPayment from './Components/MpesaPayment';
import AddProduct from './Components/AddProduct';
import GetProduct from './Components/GetProduct';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header p-3">
        <h1 className='text-center head'>SoundCity Core</h1>
      </header>
      <Navbar/>
      <Routes>
        <Route path='/addproduct' element={<AddProduct/>}/>
        <Route path='/' element={<GetProduct/>}/>
        <Route path='/mpesapayment' element={<MpesaPayment/>}/>
        <Route path='/signin' element={<SignIn/>}/>
        <Route path='/signup' element={<SignUp/>}/>
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
