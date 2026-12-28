import { signInWithPopup} from 'firebase/auth';
import react from 'react';
import { auth, googleProvider } from '../../utils/firebase';
import api from '../../utils/axios';

const Home = () => {
    const handleLogin = async (token) => {
    try {
      const {data} = await api.post("/auth/login", {token});
      console.log(data);
    } catch (error){
      console.error("Error during login:", error);
    }
  }

  const googleLogin = async () => {
   const data = await signInWithPopup(auth, googleProvider);
   const token =await data.user.getIdToken();
   await handleLogin(token);
   console.log(data);
  }
  return (
    <div>
      Home page
    </div>
  )
}

export default Home
