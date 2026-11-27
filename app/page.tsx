"use client";
import { useEffect, useState, useContext } from "react";
import useSound from "use-sound";
import { ToastProvider, Button } from "@frutiger.js/react";
import {
	GameStates,
	Tile,
	Row,
	Field,
	History,
	Options,
	Difficulty,
	Size,
} from "./types";
import { OptionsContext, SetOptionsContext } from "./contexts/optionsContext";
import { SfxContext, SetSfxContext } from "./contexts/sfxContext";
import useUndoRedo from "./useUndoRedo";
import OptionsPopUp from "./options";
import { Device, SideButtons, Display } from "./device";
import GameBoard from "./gameBoard";
import { getTimer, bombCounter, Background } from "./visualInformation";
import { checkWinCondition } from "./changeMineField";

export default function Home() {
	const [showGame, setShowGame] = useState<boolean>(false);
	const [sfx, setSfx] = useState<boolean>(true);
	const [playStartUp] = useSound("/sound/start-up.mp3", {
		soundEnabled: sfx,
		volume: 0.1,
	});
	const [playBeep] = useSound("/sound/beep.mp3", {
		soundEnabled: sfx,
		volume: 0.15,
	});

	return (
		<div className="flex h-full w-full place-items-center justify-center-safe bg-(--foreground)">
			<ApplyContexts sfx={sfx} setSfx={setSfx}>
				{showGame && <MineSweeper />}
				{!showGame && (
					<div className="flex h-full w-full flex-col place-items-center justify-center-safe gap-15">
						<Background gameStatus="before" />
						<img
							src="fish_logo.png"
							className="pixelArt z-2 w-4xl"
						/>
						<Button
							size="lg"
							onClick={() => {
								setShowGame(true);
								playBeep();
								playStartUp();
							}}
						>
							START GAME
						</Button>
					</div>
				)}
			</ApplyContexts>
		</div>
	);
}

function ApplyContexts({
	children,
	sfx,
	setSfx,
}: {
	children: Array<false | React.JSX.Element>;
	sfx: boolean;
	setSfx: React.Dispatch<React.SetStateAction<boolean>>;
}) {
	return (
		<ToastProvider>
			<SfxContext value={sfx}>
				<SetSfxContext value={setSfx}>{children}</SetSfxContext>
			</SfxContext>
		</ToastProvider>
	);
}

function MineSweeper() {
	const [options, setOptions] = useState<Options>({
		width: Size.LARGE,
		heigth: Size.AVERAGE,
		difficulty: Difficulty.VERYHARD,
	});
	const [fieldHistory, setFieldHistory] = useState<History>({
		past: null,
		present: Array<Row | null>(options.heigth)
			.fill(null)
			.map((r) =>
				new Array<Tile>(options.width).fill({ type: "X", mask: false }),
			),
		future: null,
	});
	const [optPopVisible, setOptPopVisible] = useState<boolean>(false);

	const sfx = useContext(SfxContext);
	const [playChimes] = useSound("/sound/chimes.mp3", {
		soundEnabled: sfx,
		volume: 0.15,
	});
	const [playParty, { sound }] = useSound("/sound/party.mp3", {
		soundEnabled: sfx,
		interrupt: true,
		volume: 0.15,
	});
	const [playChord] = useSound("/sound/chord.mp3", {
		soundEnabled: sfx,
		volume: 0.15,
	});

	function handleGameRestart(o: Options) {
		playChimes();
		setFieldHistory({
			past: null,
			present: Array<Row | null>(o.heigth)
				.fill(null)
				.map((r) =>
					new Array<Tile>(o.width).fill({
						type: "X",
						mask: false,
					}),
				),
			future: null,
		});
	}

	useUndoRedo(fieldHistory, setFieldHistory);
	const gameStatus: GameStates = detectGameState(fieldHistory.present);

	useEffect(() => {
		switch (gameStatus) {
			case "win":
				playParty();
				break;
			case "lose":
				playChord();
				break;
			default:
				sound?.stop();
				break;
		}
	}, [gameStatus]);

	return (
		<OptionsContext value={options}>
			<SetOptionsContext value={setOptions}>
				{optPopVisible && (
					<OptionsPopUp
						setOptPopVisible={setOptPopVisible}
						handleGameRestart={handleGameRestart}
					/>
				)}
				<Device>
					<SideButtons
						timer={getTimer(gameStatus)}
						bombs={bombCounter(options, fieldHistory.present)}
						setPopVisibility={setOptPopVisible}
						handleGameRestart={() => handleGameRestart(options)}
					/>
					<Display>
						<GameBoard
							gameStatus={gameStatus}
							mineField={fieldHistory.present}
							setMineField={(f: Field) =>
								setFieldHistory({
									past: fieldHistory.present,
									present: f,
									future: null,
								})
							}
						/>
					</Display>
				</Device>
				<Background gameStatus={gameStatus} />
			</SetOptionsContext>
		</OptionsContext>
	);
}

function detectGameState(mineField: Field): GameStates {
	if (mineField.length > 0 && mineField[0][0].type === "X") return "before";

	if (checkWinCondition(mineField)) return "win";

	for (let y = 0; y < mineField.length; y++) {
		const row = mineField[y];
		for (let x = 0; x < row.length; x++) {
			const tile = row[x];
			if (tile.type === "B" && tile.mask === true) return "lose";
		}
	}
	return "during";
}
