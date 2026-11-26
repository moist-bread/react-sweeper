"use client";
import { useState } from "react";
import { ToastProvider, Button, IconFish } from "@frutiger.js/react";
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
import useUndoRedo from "./useUndoRedo";
import { checkWinCondition } from "./changeMineField";
import OptionsPopUp from "./options";
import { Device, SideButtons, Display } from "./device";
import { getTimer, bombCounter, Background } from "./visualInformation";
import GameBoard from "./gameBoard";

// !! TO-DO
// -- re-add the :hover bg-linear for the fish button (device.tsx)

export default function Home() {
	const [showGame, setShowGame] = useState<boolean>(false);

	return (
		<div className="flex h-full w-full place-items-center justify-center-safe bg-(--foreground)">
			<ToastProvider>
				{showGame && <MineSweeper />}
				{!showGame && <Background gameStatus="before" />}
				{!showGame && (
					<div className="flex h-full w-full flex-col place-items-center justify-center-safe">
						<Button
							size="lg"
							leftIcon={<IconFish size={30} variant="outline" />}
							onClick={() => setShowGame(true)}
						>
							START GAME
						</Button>
					</div>
				)}
			</ToastProvider>
		</div>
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

	function handleGameRestart(o: Options) {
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

	return (
		<>
			{optPopVisible && (
				<OptionsPopUp
					options={options}
					setOptions={setOptions}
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
						options={options}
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
		</>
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
