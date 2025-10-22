import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/card.tsx';
import { Button } from './ui/button.tsx';
import { ImageWithFallback } from './ImageWithFallback';
import { Trophy, ArrowLeft } from 'lucide-react';

interface FoodItem {
	id: string;
	name: string;
	description: string;
	image: string,
}

interface FoodTournamentProps {
	foods: FoodItem[];
	categoryName: string;
	onBack: () => void;
}

export function FoodTournament({foods, categoryName, onBack}: FoodTournamentProps) {
	const [round, setRound] = useState(1);
	const [currentMatch, setCurrentMatch] = useState(0);
	const [winners, setWinners] = useState<FoodItem[]>([]);
	const [currentRoundFoods, setCurrentRoundFoods] = useState<FoodItem[]>(foods);
	const [finalWinner, setFinalWinner] = useState<FoodItem | null>(null);

	const totalRounds = Math.ceil(Math.log2(foods.length));
	const matchesInRound = Math.floor(currentRoundFoods.length / 2);

	const handleChoice = (selectedFood: FoodItem) => {
		const newWinners = [...winners, selectedFood];
		setWinners(newWinners);

		if (currentMatch + 1 < matchesInRound) {
			setCurrentMatch(currentMatch + 1);
		} else {
			// 라운드 종료
			if (newWinners.length === 1) {
				// 토너먼트 종료
				setFinalWinner(newWinners[0]);
			} else {
				// 다음 라운드 시작
				setCurrentRoundFoods(newWinners);
				setWinners([]);
				setCurrentMatch(0);
				setRound(round + 1);
			}
		}
	};

	const resetTournament = () => {
		setRound(1);
		setCurrentMatch(0);
		setWinners([]);
		setCurrentRoundFoods(foods);
		setFinalWinner(null);
	};

	if (finalWinner) {
		return (
			<div className='screen'>
				<motion.div
					initial={{ scale:0, rotate: -100 }}
					animate={{ scale:1, rotate: 0 }}
					transition={{ type: 'spring', duration: 0.8 }}
					className="max-w-2xl w-full"
				>
					<Card className="text-center">
						<motion.div
							animate={{
								scale: [1, 1.2, 1],
								rotate: [0, 10, -10, 0]
							}}
							transition={{
								duration: 2,
								repeat: Infinity,
								repeatDelay: 1
							}}
						>
							<Trophy className='w-24 h-24 mx-auto'/>
						</motion.div>
						<h2 className='mb-4'>🎉 우승! 🎉</h2>
						<h3 className='mb-6'>{finalWinner.name}</h3>
						<div className='mb-6'>
							<ImageWithFallback
								src={finalWinner.image}
								alt={finalWinner.name}
								className="w-full h-64 object-cover"
							/>
							<p className='text-gray-600'>{finalWinner.description}</p>
						</div>
						<div className='flex gap-4 justify-center'>
							<Button onClick={resetTournament} variant="outline">
								다시 하기
							</Button>
							<Button onClick={onBack}>
								<ArrowLeft className='w-4 h-4 mr-2' />
								카테고리 선택으로
							</Button>
						</div>
					</Card>
				</motion.div>
			</div>
		);
	}

	const food1 = currentRoundFoods[currentMatch * 2];
	const food2 = currentRoundFoods[currentMatch * 2 + 1];

	return (
		<div className='min-h-screen bg-gradient-to-br'>
			<div className='max-w-6xl mx-auto'>
				<div className='mb-8 text-center'>
					<Button onClick={onBack} variant="outline" className="mb-4">
						<ArrowLeft className='w-4 h-4 mr-2' />
						뒤로가기
					</Button>
					<h2 className='text-black mb-2'>{categoryName} 토너먼트</h2>
					<div className='text-black'>
						<p>라운드 {round} / {totalRounds}</p>
						<p>매치 {currentMatch + 1} / {matchesInRound}</p>
					</div>
				</div>

				<div className='grid md:grid-cols-2 gap-8'>
					<motion.div
						initial={{ x: -100, opacity: 0}}
						animate={{ x: 0, opacity: 1}}
						transition={{ duration: 0.5 }}
					>
						<Card
							className="p-6 cursor-pointer"
							onClick={() => handleChoice(food1)}
						>
							<ImageWithFallback
								src={food1.image}
								alt={food1.name}
								className="w-full h-64 object-cover"
							/>
							<h3 className='mb-2'>{food1.name}</h3>
							<p className='text-gray-600'>{food1.description}</p>
						</Card>
					</motion.div>

					<motion.div
						initial={{ x: -100, opacity: 0}}
						animate={{ x: 0, opacity: 1}}
						transition={{ duration: 0.5 }}
					>
						<Card
							className="p-6 cursor-pointer"
							onClick={() => handleChoice(food2)}
						>
							<ImageWithFallback
								src={food2.image}
								alt={food2.name}
								className="w-full h-64 object-cover"
							/>
							<h3 className='mb-2'>{food2.name}</h3>
							<p className='text-gray-600'>{food2.description}</p>
						</Card>
					</motion.div>
				</div>

				<div className='mt-8 text-center'>
					<p>어떤 음식이 더 먹고 싶으신가요? 🤔</p>
				</div>
			</div>
		</div>
	);
}