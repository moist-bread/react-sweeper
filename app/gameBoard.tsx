"use client";
import { useRef, useContext } from "react";
import useSound from "use-sound";
import { IconStar, IconZap } from "@frutiger.js/react";
import {
	GameStates,
	ClickType,
	Tile,
	Row,
	Field,
	Options,
	Size,
} from "./types";
import { OptionsContext } from "./contexts/optionsContext";
import { SfxContext } from "./contexts/sfxContext";
import {
	generateMineField,
	floodMaskField,
	toggleFlagAt,
	exposeNeighours,
} from "./changeMineField";

export default function GameBoard({
	gameStatus,
	mineField,
	setMineField,
}: {
	gameStatus: GameStates;
	mineField: Field;
	setMineField: (f: Field) => void;
}) {
	const options: Options = useContext(OptionsContext);
	const sfx = useContext(SfxContext);
	const [playBeep] = useSound("/sound/beep.mp3", {
		soundEnabled: sfx,
		volume: 0.1,
	});
	const [playClick] = useSound("/sound/click.mp3", {
		soundEnabled: sfx,
		volume: 0.1,
	});

	function handleClick(
		tile: Tile,
		y: number,
		x: number,
		clickType: ClickType,
	) {
		if (gameStatus === "lose" || gameStatus === "win") return;
		if (clickType === "left") {
			if (tile.mask !== false) return;
			playBeep();
			let newGen: Field | null = null;
			if (gameStatus === "before")
				newGen = generateMineField(options, y, x);
			setMineField(
				floodMaskField(newGen ?? mineField, options.width, y, x),
			);
		} else if (clickType === "right") {
			if (tile.mask !== true) {
				playClick();
				setMineField(toggleFlagAt(mineField, y, x));
			}
		} else if (tile.mask === true) {
			playBeep();
			setMineField(exposeNeighours(mineField, options.width, y, x));
		}
	}

	const rows = mineField.map((r, i) => {
		return <BoardRow key={i} row={r} handleClick={handleClick} y={i} />;
	});

	return (
		<div
			className="m-5 flex flex-col gap-1 p-2"
			onContextMenu={(e) => {
				e.preventDefault();
			}}
		>
			{rows}
		</div>
	);
}

function BoardRow({
	row,
	handleClick,
	y,
}: {
	row: Row;
	handleClick: (
		tile: Tile,
		y: number,
		x: number,
		clickType: ClickType,
	) => void;
	y: number;
}) {
	const tiles = row.map((t, i) => {
		return (
			<BoardTile key={i} tile={t} handleClick={handleClick} y={y} x={i} />
		);
	});
	return <div className="flex flex-row gap-1">{tiles}</div>;
}

function BoardTile({
	tile,
	handleClick,
	y,
	x,
}: {
	tile: Tile;
	handleClick: (
		tile: Tile,
		y: number,
		x: number,
		clickType: ClickType,
	) => void;
	y: number;
	x: number;
}) {
	const options = useContext(OptionsContext);
	const leftActive = useRef<boolean>(false);
	const rightActive = useRef<boolean>(false);

	function handleMouseDown(e: React.MouseEvent) {
		if (e.button === 0) {
			leftActive.current = true;
		} else if (e.button === 2) {
			rightActive.current = true;
		}
	}

	function handleMouseUp() {
		if (leftActive.current && rightActive.current) {
			handleClick(tile, y, x, "both");
		} else if (leftActive.current) handleClick(tile, y, x, "left");
		else if (rightActive.current) handleClick(tile, y, x, "right");
		leftActive.current = false;
		rightActive.current = false;
	}

	let content = <></>;
	let style: string =
		"flex select-none cursor-pointer place-items-center justify-center-safe rounded-sm font-mono font-bold text-(--foreground) shadow-lg shadow-[#0d2a60]/60 text-shadow-lg";

	if (options.heigth >= Size.LARGE) style += " size-4.5 text-xs rounded-xs!";
	else if (options.width === Size.EXTRALARGE) style += " size-5 text-sm";
	else if (options.heigth === Size.AVERAGE || options.width === Size.LARGE)
		style += " size-6 text-lg";
	else style += " size-9 text-2xl";

	if (tile.mask === true) {
		content =
			tile.type === "B" ? (
				<IconZap size={27} variant="outline" />
			) : (
				<p>{tile.type}</p>
			);
		style +=
			" border-2! border-(--foreground)! " +
			(tile.type === "B" ? "bg-[#cfd439]" : "bg-transparent");
	} else if (tile.mask === "flag") {
		content = <IconStar size={27} variant="outline" color="#5cbc2a" />;
		style += " bg-[#e6eff4]";
	} else {
		style += " bg-(--foreground)";
	}

	return (
		<div
			className={style}
			onMouseDown={(e) => handleMouseDown(e)}
			onMouseUp={() => handleMouseUp()}
		>
			{content}
		</div>
	);
}
