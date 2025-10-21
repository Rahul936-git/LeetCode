import { Routes, Route } from "react-router";

import Homepage from "./pages/homepage";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Homepage from "./pages/homepage";
import { checkAuth } from "./authslice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

function App() {

  // to check isAuthentication

  const { isAuthentication } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuth());
  }, [isAuthentication]);

  return(
    <>
    <Routes>
      <Route path="/" element={<Homepage></Homepage>}></Route>
      <Route path="/login" element={<Login></Login>}></Route>
      <Route path="/signup" element={<Signup></Signup>}></Route>
    </Routes>
    </>
  )
}

export default App;

