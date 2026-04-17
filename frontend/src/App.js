import "./App.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { useEffect } from "react";
// import { useDispatch } from "react-redux";



import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import { Toaster } from "react-hot-toast";

import useUserRoutes from "./components/routes/userRoutes";
import adminRoutes from "./components/routes/adminRoutes";

// import ChatBox from "./components/chat/ChatBox";



function App() {

  // const dispatch = useDispatch();

  // useEffect(() => {
  //   dispatch(authApi.endpoints.getMe.initiate());
  // }, [dispatch]);

  const userRoutes = useUserRoutes();
  // const adminRoutes = useAdminRoutes();

  return (
    <Router>
      <div className="App">
        <Toaster position="top-center" />
        <Header />

        <div className="container">
          <Routes>
              {userRoutes}
              {adminRoutes()}
          </Routes>
          {/* <ChatBox />  */}
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
