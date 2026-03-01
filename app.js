import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut }
from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc }
from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAzjOstC9vxFJT4aRWI0kK2hDcE82GbjAo",
  authDomain: "ruang-nyata.firebaseapp.com",
  projectId: "ruang-nyata",
  storageBucket: "ruang-nyata.firebasestorage.app",
  messagingSenderId: "992610072129",
  appId: "1:992610072129:web:4deb0540900db1817ff8c0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

window.register = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);

    await setDoc(doc(db, "users", userCred.user.uid), {
      coins: 100
    });

    alert("Register berhasil! Dapat 100 koin 🔥");

  } catch (error) {
    alert(error.message);
  }
};

window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);

    document.getElementById("auth").style.display = "none";
    document.getElementById("dashboard").style.display = "block";

    const docSnap = await getDoc(doc(db, "users", userCred.user.uid));
    document.getElementById("coins").innerText = docSnap.data().coins;

  } catch (error) {
    alert(error.message);
  }
};

window.logout = async function () {
  await signOut(auth);
  location.reload();
};
