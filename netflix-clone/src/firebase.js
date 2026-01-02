import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyDyMM0gwi5szSTwOHyRgWWnSuKwt7ASu-o",
  authDomain: "netflix-clone-a7648.firebaseapp.com",
  projectId: "netflix-clone-a7648",
  storageBucket: "netflix-clone-a7648.firebasestorage.app",
  messagingSenderId: "864447859004",
  appId: "1:864447859004:web:3cbf0f777c104830a0f639",
  measurementId: "G-23N425PK1Y"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);



export {auth,db};