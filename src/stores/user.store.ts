import { User } from "firebase/auth";
import { create } from "zustand";

type UserType = User | null;

interface UserInitialStateType {
  user: UserType;
  setUser: (user: UserType) => void;
}

export const useUserState = create<UserInitialStateType>((set) => ({
  user: null,
  setUser: (user: UserType) =>
    set({
      user,
    }),
}));
