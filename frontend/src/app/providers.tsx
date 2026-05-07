import { useEffect }
from "react";

import {
  useAuthStore
}
from "../store/authStore";


export default function Providers({

  children

}: {

  children: React.ReactNode

}) {

  const setAuth =
    useAuthStore(
      (state) => state.setAuth
    );


  useEffect(() => {

    const token =
      localStorage.getItem(
        "token"
      );

    const user =
      localStorage.getItem(
        "user"
      );

    if (token && user) {

      setAuth(

        JSON.parse(user),

        token

      );

    }

  }, []);


  return children;

}