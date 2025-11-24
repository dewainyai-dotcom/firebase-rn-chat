import { PropsWithChildren } from "react";
import { getApp, getApps, initializeApp } from "@firebase/app";
import { initializeAuth } from "@firebase/auth";
import { FirebaseAppProvider, AuthProvider } from "reactfire";

import { getMmkvPersistence } from "@/modules/firebase/utils/auth-mmkv-persistence";

const firebaseConfig = {
  apiKey: "AIzaSyALCnbwSJCJnUs1lxP9CtXbaNTPmLWbV-M",
  authDomain: "studio-3954462211-7b8e4.firebaseapp.com",
  projectId: "studio-3954462211-7b8e4",
  storageBucket: "studio-3954462211-7b8e4.firebasestorage.app",
  messagingSenderId: "458499460543",
  appId: "1:458499460543:web:d21ceb541e8a96f113e50a"
};

export const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const fireBaseAuth = initializeAuth(firebaseApp, {
  persistence: getMmkvPersistence(), // required: persist auth token in mmkv
});

const FirebaseProviders = ({ children }: PropsWithChildren) => (
  <FirebaseAppProvider firebaseConfig={firebaseConfig}>
    <AuthProvider sdk={fireBaseAuth}>{children}</AuthProvider>
  </FirebaseAppProvider>
);

export default FirebaseProviders;
