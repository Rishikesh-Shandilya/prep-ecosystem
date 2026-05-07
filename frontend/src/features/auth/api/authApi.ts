import api from "../../../api/axios";

import type {
  AuthResponse
} from "../../../types/auth";

export async function loginWithGoogle(
  token: string
) {
  const response = await api.post<AuthResponse>("/auth/google", { token });
  return response.data;
}
