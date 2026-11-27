import { createContext } from "react";
import { Options, Size, Difficulty } from "../types";

export const OptionsContext = createContext<Options>({
	width: Size.LARGE,
	heigth: Size.AVERAGE,
	difficulty: Difficulty.VERYHARD,
});
export const SetOptionsContext = createContext<
	React.Dispatch<React.SetStateAction<Options>>
>(() => void {});
