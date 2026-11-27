import { createContext } from "react";

export const SfxContext = createContext<boolean>(true);
export const SetSfxContext = createContext<
	React.Dispatch<React.SetStateAction<boolean>>
>(() => void {});
