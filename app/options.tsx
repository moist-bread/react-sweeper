"use client";
import { useContext } from "react";
import {
	Select,
	Button,
	useToast,
	WindowFrame,
	IconLayers,
} from "@frutiger.js/react";
import { OptionsContext, SetOptionsContext } from "./contexts/optionsContext";
import { Options, Size, Difficulty } from "./types";

export default function OptionsPopUp({
	setOptPopVisible,
	handleGameRestart,
}: {
	setOptPopVisible: React.Dispatch<React.SetStateAction<boolean>>;
	handleGameRestart: (o: Options) => void;
}) {
	const { toast } = useToast();

	return (
		<WindowFrame
			title="Edit Mine Field Options"
			icon={<IconLayers size={20} variant="aero" />}
			onClose={() => setOptPopVisible(false)}
			onMinimize={() => setOptPopVisible(false)}
			onMaximize={() => {
				return;
			}}
			className="absolute! left-5! z-3! w-2xs!"
		>
			<OptionsForm
				handleOptionSubmit={(o: Options) => {
					handleGameRestart(o);
					setOptPopVisible(false);
					toast({
						title: "Mine Field Options Change",
						description: `New Game board dimentions are now ${o.width} (w) by ${o.heigth} (h) with a difficulty of ${Difficulty[o.difficulty]}`,
						variant: "success",
						icon: <IconLayers size={20} />,
					});
				}}
			/>
		</WindowFrame>
	);
}

function OptionsForm({
	handleOptionSubmit,
}: {
	handleOptionSubmit: (o: Options) => void;
}) {
	const options = useContext(OptionsContext);
	const setOptions = useContext(SetOptionsContext);

	return (
		<form
			className="flex flex-col gap-5 text-left!"
			method="post"
			onSubmit={(e: React.SubmitEvent) => {
				e.preventDefault();
				const newOptions: Options = {
					width: parseInt(e.target.width.value),
					heigth: parseInt(e.target.heigth.value),
					difficulty: parseInt(e.target.difficulty.value),
				};
				setOptions(newOptions);
				handleOptionSubmit(newOptions);
			}}
		>
			<Select
				id="heigth"
				name="heigth"
				label="HEIGTH:"
				defaultValue={options.heigth}
				required
				options={[
					{
						value: String(Size.EXTRASMALL),
						label: String(Size.EXTRASMALL),
					},
					{
						value: String(Size.SMALL),
						label: String(Size.SMALL),
					},
					{
						value: String(Size.AVERAGE),
						label: String(Size.AVERAGE),
					},
					{
						value: String(Size.LARGE),
						label: String(Size.LARGE),
					},
				]}
			/>
			<Select
				id="width"
				name="width"
				label="WIDTH:"
				defaultValue={options.width}
				required
				options={[
					{
						value: String(Size.EXTRASMALL),
						label: String(Size.EXTRASMALL),
					},
					{
						value: String(Size.SMALL),
						label: String(Size.SMALL),
					},
					{
						value: String(Size.AVERAGE),
						label: String(Size.AVERAGE),
					},
					{
						value: String(Size.LARGE),
						label: String(Size.LARGE),
					},
					{
						value: String(Size.EXTRALARGE),
						label: String(Size.EXTRALARGE),
					},
				]}
			/>
			<Select
				id="difficulty"
				name="difficulty"
				label="DIFFICULTY:"
				defaultValue={options.difficulty}
				required
				options={[
					{
						value: String(Difficulty.VERYEASY),
						label: "VERY EASY",
					},
					{
						value: String(Difficulty.EASY),
						label: "EASY",
					},
					{
						value: String(Difficulty.MEDIUM),
						label: "MEDIUM",
					},
					{
						value: String(Difficulty.HARD),
						label: "HARD",
					},
					{
						value: String(Difficulty.VERYHARD),
						label: "VERY HARD",
					},
				]}
			/>
			<Button type="submit">SUBMIT</Button>
		</form>
	);
}
