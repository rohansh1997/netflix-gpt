import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { useEffect } from "react";
import { APP_LOGO } from "../utils/constants";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User sign's up or sign's in
        const { uid, displayName, email, photoURL } = user;
        dispatch(addUser({ uid, displayName, email, photoURL }));
        navigate("/browse");
      } else {
        // User is signed out
        dispatch(removeUser());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  const signOutClickHandler = () => {
    signOut(auth).catch(() => {
      alert("An error occurred");
    });
  };

  return (
    <div className="absolute w-screen py-2 px-8 bg-gradient-to-b from-black z-50 flex justify-between">
      <img className="w-44" src={APP_LOGO} alt="logo" />

      {user && (
        <div className="flex items-center gap-3">
          <img className="w-12 h-12" src={user?.photoURL} alt="user-icon" />
          <button
            className="font-bold text-white"
            onClick={signOutClickHandler}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
