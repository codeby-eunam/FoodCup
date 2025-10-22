import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FloatingEmojiProps {
	emoji: string;
	delay: number;
}

export function FloatingEmoji({ emoji, delay }: FloatingEmojiProps) {
	const [position] = useState({
		x: Math.random() * 100,
		y: Math.random() * 100,
	});

	return (
		<motion.div
			className="absolute"
			initial={{ x: `${position.x}vw`, y:`${position.y}vh` }}
			animate={{
				x: [`${position.x}vw`, `${(position.x + 20) % 100}vw`, `${position.x}vw`],
				y: [`${position.y}vh`, `${(position.y + 30) % 100}vh`, `${position.y}vh`],
			}}
			transition={{
				duration: 15 + Math.random() * 10,
				repeat: Infinity,
				delay: delay,
				ease: "linear",
			}}
		>
			{emoji}
		</motion.div>
	);
}

export function FloatingFoodEmojis() {
	const foodEmojis = ['🍕', '🍔', '🌭', '🍿', '🧇', '🥞', '🍞', '🥐', '🥨', '🥯', '🥖', '🧀', '🥗', '🥙', '🥪', '🌮', '🍖', '🍗', '🥩', '🍠', '🥟', '🍱', '🍙', '🍚', '🍜', '🍣', '🍤', '🍦', '🍝', '🍨', '🍩', '🍪', '🎂', '🍰'];

	return (
		<div className='fixed inset-0 pointer-events-none'>
			{foodEmojis.map((emoji, index) => (
				<FloatingEmoji key={index} emoji={emoji} delay={index * 0.5} />
			))}
		</div>
	);
}