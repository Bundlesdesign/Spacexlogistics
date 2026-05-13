import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDDytOvlqQPBi0g3yyrHeMU7JPTM_hoBX0",
  authDomain: "spacex-8282f.firebaseapp.com",
  projectId: "spacex-8282f",
  storageBucket: "spacex-8282f.firebasestorage.app",
  messagingSenderId: "41334071638",
  appId: "1:41334071638:web:153c3288c6f168390336f7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
