import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  doc, setDoc,onSnapshot, arrayUnion, arrayRemove
} from "firebase/firestore";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [myList, setMyList] = useState([]);

  //signup
  const signup = async (name, email, password) => {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      const user = res.user;
      await setDoc(doc(db, "user", user.uid), {
        uid: user.uid,
        name,
        authProvider: "local",
        email,
        myList: [],
      })
  }
  //login
  const login = async (email, password) => {
      await signInWithEmailAndPassword(auth, email, password);
  };
  //logout
  const logout = () => {
    signOut(auth)
  }

  //function to add or remove movie from list
  const toggleWatchLater = async (movie) => {
    if (!currentUser) return toast.error("Please login first");

    const userRef = doc(db, "user", currentUser.uid);
    const isAlreadyAdded = myList.some((item) => item.id === movie.id);
    try {
      if (isAlreadyAdded) {
        await setDoc(userRef, { 
                myList: arrayRemove(movie) 
            }, { merge: true });
            toast.success("Removed from My List");
      } else {
        await setDoc(userRef, { 
                myList: arrayUnion(movie) 
            }, { merge: true });
            toast.success("Added to My List");
      }
    } catch (error) {
      console.error("Error updating list:", error);
    }
  }

  //track auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
  let unsubList;

  if (currentUser) {
    const userRef = doc(db, "user", currentUser.uid);
    unsubList = onSnapshot(userRef, (docSnap) => {
      if (docSnap.exists()) {
        setMyList(docSnap.data().myList || []);
      }
    }, (error) => {
      console.error("Firestore List Error:", error);
    });
  } else {
    setMyList([]);
  }

  // Proper cleanup for the listener
  return () => {
    if (unsubList) unsubList();
  };
}, [currentUser]);

  const value = {
    currentUser,
    signup,
    login,
    logout,
    myList,
    toggleWatchLater,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

