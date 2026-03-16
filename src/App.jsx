import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";

export default function App() {
  const [isLogin, setIsLogin] = useState(false);

  const setToggle = () => setIsLogin((prev) => !prev);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {isLogin ? (
        <Login setToggle={setToggle} />
      ) : (
        <Register setToggle={setToggle} />
      )}
    </div>
  );
}
