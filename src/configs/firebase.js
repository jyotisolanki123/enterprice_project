import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadBytesResumable, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyAxMP240O90ccI29fLVRjkyD6MLJzjEEcI",
  authDomain: "marketing-73621.firebaseapp.com",
  projectId: "marketing-73621",
  storageBucket: "marketing-73621.firebasestorage.app",
  messagingSenderId: "914342461695",
  appId: "1:914342461695:web:2c163d7c85b8520ebc0cca",
  measurementId: "G-7TRXYEWK4T"
};

const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

export { storage, ref, uploadBytesResumable, uploadBytes, getDownloadURL, deleteObject };

