"use client";

import { useState, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

function getMessageForName(name: string, messages: string[]) {
	let hash = 0;
	for (let i = 0; i < name.length; i++) {
		hash = name.charCodeAt(i) + ((hash << 5) - hash);
	}
	return messages[Math.abs(hash) % messages.length];
}
export default function NewYearGreetingCard() {
	const [opened, setOpened] = useState(false);
	const searchParams = useSearchParams();
	const audioRef = useRef<HTMLAudioElement | null>(null);
	const name = searchParams.get("name") || "Friend";
	const [playConfetti, setPlayConfetti] = useState(false);

	const customMessages: Record<string, string> = {
		Riya: "Wishing you a very Happy New Year, Miss Rapunzel. May this new year be bright and radiant as your smile, and warm like you are. May you be able to visit every place that you would want to and get many more amazing travel stories.",
	};

	const defaultMessages = [
		"May this new year bring you calm mornings, happy surprises, and lots of moments that make you smile without even realizing it.",
		"Wishing you a year where things fall into place gently, and even the hard days teach you something beautiful.",
		"Here’s to a year filled with small wins, quiet joys, and people who make life feel lighter.",
		"May this year be kind to you — giving you reasons to laugh more, worry less, and believe in yourself a little deeper.",
		"Wishing you a year where you grow in ways you didn’t expect and find happiness in places you weren’t looking for.",
		"May the coming year bring you peace when you need rest, courage when you need strength, and joy in everyday moments.",
		"Here’s to a new year that feels a little softer, a little brighter, and a lot more meaningful for you.",
	];

	const message = customMessages[name]
		? customMessages[name]
		: getMessageForName(name, defaultMessages);

	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6 overflow-hidden">
			{!opened && (
				<motion.div
					onClick={() => {
						setOpened(true);
						audioRef.current?.play();
					}}
					whileHover={{ scale: 1.05 }}
					className="relative w-80 h-52 cursor-pointer"
				>
					<div className="absolute inset-0 bg-white rounded-xl shadow-xl tranlate-y-1" />

					<motion.div
						className="absolute top-0 left-0 w-full h-1/2 bg-gray-100 origin-top rounded-t-xl"
						style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
						animate={{ rotateX: opened ? -180 : 0 }}
						transition={{ duration: 0.8 }}
						onAnimationComplete={() => setPlayConfetti(true)}
					/>

					<div className="absolute inset-0 flex items-center justify-center text-gray-600 font-semibold">
						Open with a smile 😊😁
					</div>
				</motion.div>
			)}
			{playConfetti && (
				<div className="fixed inset-0 pointer-events-none z-50 text-center text-4xl animate-pulse">
					🎊🎉✨🎉🎊
				</div>
			)}
			{opened && (
				<motion.div
					initial={{ y: 220, opacity: 0, rotate: -3 }}
					animate={{ y: 0, opacity: 1, rotate: 0 }}
					transition={{ duration: 1, ease: "easeOut" }}
				>
					<Card className="max-w-md w-full rounded-2xl shadow-2xl bg-white">
						<CardContent className="p-6 text-center space-y-6">
							<motion.h1
								initial={{ opacity: 0, y: -10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.2 }}
								className="text-2xl font-semibold text-gray-700"
							>
								Dear {decodeURIComponent(name)},
							</motion.h1>

							<motion.h2
								initial={{ opacity: 0, y: -10 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.4 }}
								className="text-2xl font-bold text-gray-800"
							>
								🎉 Happy New Year 2026 🎉
							</motion.h2>

							<motion.p
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: 0.6 }}
								className="text-lg text-gray-600"
							>
								{message}
							</motion.p>

							{name === "Riya" && (
								<motion.div
									initial={{
										scale: 0.9,
										rotate: -2,
										opacity: 0,
									}}
									animate={{
										scale: 1,
										rotate: [-2, 2, -2],
										opacity: 1,
									}}
									transition={{
										scale: { duration: 0.6 },
										rotate: {
											repeat: Infinity,
											duration: 4,
										},
									}}
									className="space-y-3"
								>
									<div className="flex justify-center">
										<Image
											src="/bouquet.png"
											alt="Bouquet of flowers"
											width={200}
											height={200}
											className="rounded-xl"
										/>
									</div>
									<p className="text-sm text-gray-500 italic">
										I didn’t know what your favorite flower
										is, so here’s the prettiest image I
										could find.
									</p>
								</motion.div>
							)}

							<motion.div
								initial={{ scale: 0.8, opacity: 0 }}
								animate={{ scale: 1, opacity: 1 }}
								transition={{ delay: 1 }}
								className="text-sm text-gray-500"
							>
								With warm wishes, Subham
							</motion.div>
						</CardContent>
					</Card>
				</motion.div>
			)}
			<audio ref={audioRef} src="/open.mp3" preload="auto" />
		</div>
	);
}
