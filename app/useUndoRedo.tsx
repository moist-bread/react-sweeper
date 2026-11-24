import { useEffect, useEffectEvent } from "react";
import { History } from "./types";

export default function useUndoRedo(
	fieldHistory: History,
	setFieldHistory: React.Dispatch<React.SetStateAction<History>>,
) {
	const handleUndoField = useEffectEvent(() => {
		if (fieldHistory.past === null) return;
		setFieldHistory({
			past: null,
			present: fieldHistory.past,
			future: fieldHistory.present,
		});
	});

	const handleRedoField = useEffectEvent(() => {
		if (fieldHistory.future === null) return;
		setFieldHistory({
			past: fieldHistory.present,
			present: fieldHistory.future,
			future: null,
		});
	});

	useEffect(() => {
		let zActive = false;
		let controlActive = false;
		let shiftActive = false;

		function handleUndoDown(event: KeyboardEvent) {
			switch (event.key) {
				case "z":
				case "Z":
					zActive = true;
					break;
				case "Control":
					controlActive = true;
					break;
				case "Shift":
					shiftActive = true;
					break;
				default:
					zActive = false;
					controlActive = false;
					shiftActive = false;
					break;
			}

			if (zActive && controlActive && shiftActive) {
				handleRedoField();
				zActive = false;
				shiftActive = false;
			} else if (zActive && controlActive) {
				handleUndoField();
				zActive = false;
			}
		}

		function handleUndoUp(event: KeyboardEvent) {
			switch (event.key) {
				case "z":
				case "Z":
					zActive = false;
					break;
				case "Control":
					controlActive = false;
					break;
				case "Shift":
					shiftActive = false;
					break;
				default:
					break;
			}
		}
		document.addEventListener("keydown", handleUndoDown);
		document.addEventListener("keyup", handleUndoUp);

		return () => {
			document.removeEventListener("keydown", handleUndoDown);
			document.removeEventListener("keyup", handleUndoUp);
		};
	}, []);
}
