"use client";
import { useState, useRef, useEffect } from "react";
import { GameStates, Row, Options } from "./types";

export function Background({ gameStatus }: { gameStatus: GameStates }) {
	const [frame, setFrame] = useState<number>(0);

	const maxFrame: number = 2;
	useEffect(() => {
		let id: NodeJS.Timeout | null = null;
		if (gameStatus !== "before" && gameStatus !== "during")
			id = setInterval(() => {
				setFrame((f) => (f >= maxFrame ? 0 : f + 1));
			}, 200);
		return () => {
			if (id !== null) clearInterval(id);
		};
	}, [gameStatus]);

	const srcClouds =
		gameStatus !== "lose" ? "bg_top_clouds.png" : "bg_rainy_top_clouds.png";

	const pos = usePointerPosition();
	return (
		<div className="absolute h-dvh min-h-160 w-full min-w-7xl overflow-hidden">
			<img
				src="bg_sky.png"
				className="pixelArt absolute top-0 left-0 w-full"
				style={{
					transform: `translate(${0}px, -${(pos.y - 100) / 5}px)`,
				}}
			/>

			<img
				src="bg_bottom_clouds.png"
				className="pixelArt absolute -bottom-55 left-0 w-full"
				style={{
					transform: `translate(${0}px, -${pos.y / 8}px)`,
				}}
			/>
			<img
				src={srcClouds}
				className="pixelArt absolute top-0 -left-10 w-full"
				style={{
					transform: `translate(${pos.x / 18}px, -${pos.y / 10}px)`,
				}}
			/>

			<img
				src="bg_back_grass.png"
				className="pixelArt absolute -bottom-50 left-0 w-full"
				style={{
					transform: `translate(${0}px, -${pos.y / 15}px)`,
				}}
			/>
			<img
				src="bg_front_grass.png"
				className="pixelArt absolute -bottom-25 left-0 w-full"
				style={{
					transform: `translate(${0}px, -${pos.y / 20}px)`,
				}}
			/>
			{gameStatus === "lose" && (
				<img
					src="bg_rainy_filter.png"
					className="pixelArt absolute top-0 left-0 w-full"
				/>
			)}
			{gameStatus === "lose" && (
				<img
					src={"bg_rain_" + frame + ".png"}
					className="pixelArt absolute top-0 -left-10 w-full"
					style={{
						transform: `translate(${pos.x / 18}px, -${pos.y / 10}px)`,
					}}
				/>
			)}
			{gameStatus === "win" && (
				<img
					src={"bg_bubbles_" + frame + ".png"}
					className="pixelArt absolute top-0 -left-10 w-full"
					style={{
						transform: `translate(${pos.x / 18}px, -${pos.y / 10}px)`,
					}}
				/>
			)}
		</div>
	);
}

function usePointerPosition() {
	const [position, setPosition] = useState({ x: 0, y: 0 });
	useEffect(() => {
		function handleMove(e: PointerEvent) {
			setTimeout(() => setPosition({ x: e.clientX, y: e.clientY }), 100);
		}
		window.addEventListener("pointermove", handleMove);
		return () => window.removeEventListener("pointermove", handleMove);
	}, []);
	return position;
}

export function getTimer(status: GameStates) {
	const [seconds, setSeconds] = useState<number>(0);

	const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
	if (seconds !== 0 && status === "before") {
		setSeconds(0);
	}
	if (timerIntervalRef.current !== null && status !== "during") {
		clearInterval(timerIntervalRef.current);
		timerIntervalRef.current = null;
	} else if (timerIntervalRef.current === null && status === "during") {
		timerIntervalRef.current = setInterval(() => {
			setSeconds((s) => {
				if (s + 1 == 6000) {
					if (timerIntervalRef.current !== null)
						clearInterval(timerIntervalRef.current);
					return 5999;
				}
				return s + 1;
			});
		}, 1000);
	}

	const mins = Math.floor(seconds / 60);
	const secs = seconds - mins * 60;

	return (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
}

export function bombCounter(options: Options, mineField: Array<Row>) {
	const flaggedTiles: number = mineField.reduce(
		(total, row) =>
			total +
			row.reduce(
				(total, t) => (t.mask === "flag" ? total + 1 : total),
				0,
			),
		0,
	);
	const counter: number =
		Math.floor((options.width * options.heigth) / options.difficulty) -
		flaggedTiles;
	return (counter < 100 ? "0" : "") + (counter < 10 ? "0" : "") + counter;
}
