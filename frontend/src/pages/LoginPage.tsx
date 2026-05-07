import { GoogleLogin }
from "@react-oauth/google";

import {
  loginWithGoogle
}
from "../features/auth/api/authApi";

import {
  useAuthStore
}
from "../store/authStore";


export default function LoginPage() {

  const setAuth =
    useAuthStore(
      (state) => state.setAuth
    );


  async function handleLogin(
    credential: string
  ) {

    const data =
      await loginWithGoogle(
        credential
      );

    setAuth(
      data.user,
      data.token
    );

    window.location.href = "/";

  }


  return (

    <div>

      <h1>
        Prep Ecosystem
      </h1>

      <GoogleLogin

        onSuccess={(response) => {

          handleLogin(
            response.credential!
          );

        }}

        onError={() => {

          console.log(
            "Login Failed"
          );

        }}

      />

    </div>

  );

}