import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase, ref } from "firebase/database";
import firebaseConfigData from "../../firebase-applet-config.json";

const app = initializeApp(firebaseConfigData);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

// RTDB Refs
export const usersRef = ref(rtdb, 'users');
export const logsRef = ref(rtdb, 'logs');
export const alertRef = ref(rtdb, 'alert');
export const enrollmentRef = ref(rtdb, 'enrollment');

export default app;
