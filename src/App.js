import './App.css';
import Header from './components/headr';
import TodoList from './components/todolist';
import { ToastContainer } from 'react-toastify';
import Auth from "./components/Auth";
import Home from "./components/Home";
import Profile from './components/Profile';
import { Route, Routes } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import { AppContext } from "../src/context/AppContext";
import { useContext } from "react";
import Spinner from "../src/components/Spinner"

function App() {

    const { loading } = useContext(AppContext);

  return (
    <div>
     
    <div className="App">
      <Header />
       {
        loading && <Spinner/>
      }
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />

        

        {/* Protected Routes */}
        <Route 
          path="/profile" 
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } 
        />

        <Route 
          path="/todos" 
          element={
            <PrivateRoute>
              <TodoList />
            </PrivateRoute>
          } 
        />
      </Routes>
      <ToastContainer />
    </div>
    </div>
  );
}

export default App;