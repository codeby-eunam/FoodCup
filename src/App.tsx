import { useState } from 'react';
import { motion } from 'framer-motion';
import { FloatingFoodEmojis } from './components/FloatingFoodEmoji';
import { FoodTournament } from './components/FoodTournament';
import { Card } from "./components/ui/card.tsx";
import { Button } from "./components/ui/button.tsx";

interface FoodCategory {
	id: number;
	name: string;
	emoji: string;
	foods: Array<{
		id: string;
		name: string;
		description: string;
		image: string;
	}>;
}

const FoodCategories: FoodCategory[] = [
	{
		id: 1,
		name: '42근처 맛집',
		emoji: '🧡',
		foods: [
			{
				id: 'jjamppong',
				name: '고기짬뽕',
				description: '고기짬뽕',
				image: '/imgs/고기짬뽕.jpg'
			},
			{
				id: 'goindol',
				name: '고인돌',
				description: '고인돌',
				image: '/imgs/고인돌.jpg'
			},
			{
				id: 'ginjaryoko',
				name: '긴자료코',
				description: '돈까스, 덮밥 등 일식 맛집',
				image: '/imgs/긴자료코.jpg'
			},
			{
				id: 'manbog-i_jjukkumi',
				name: '만복이 쭈꾸미',
				description: '쭈꾸미 볶음',
				image: '/imgs/만복이 쭈꾸미.jpg'
			},
			{
				id: 'samdongsoba',
				name: '삼동소바',
				description: '줄 서는 소바 맛집',
				image: '/imgs/삼동소바.jpg'
			},
			{
				id: 'yukhuibibimbab',
				name: '육회비빔밥',
				description: '영천 축협 육회비빔밥',
				image: '/imgs/영천 축협.jpg'
			},
			{
				id: 'janchigugsu',
				name: '잔치국수',
				description: '잔치국수',
				image: '/imgs/잔치국수.jpg'
			},
			{
				id: 'jjodark',
				name: '쪼닭',
				description: '정문 찜닭',
				image: '/imgs/쪼닭.jpg'
			},
			{
				id: 'quida',
				name: '퀴다',
				description: '하양 양식',
				image: '/imgs/퀴다.jpg'
			},
			{
				id: 'taiyo',
				name: '타이요',
				description: '하양 일식 맛집',
				image: '/imgs/타이요.jpg'
			},
			{
				id: 'hwandone',
				name: '환도네',
				description: '구워져나오는 고깃집',
				image: '/imgs/환도네.jpg'
			}
		]
	}
];

function App() {

	const [selectedCategory, setSelectedCategory] = useState<FoodCategory | null>(null);

	if (selectedCategory) {
		return (
			<FoodTournament
				foods={selectedCategory.foods}
				categoryName={selectedCategory.name}
				onBack={() => setSelectedCategory(null)}
			/>
		);
	}

	return (
	<div className="bgscreen">
		<FloatingFoodEmojis />
		
		<div className="container">
			<motion.div
				initial={{ y: -50, opacity: 0 }}
				animate={{ y: 0, opacity: 1 }}
				transition={{ duration: 0.8 }}
				className="text-center mb-12"
			>
			
			<h1 className='text-white'>🍽️ 음식 토너먼트 🍽️</h1>
			<p></p>
			</motion.div>

			<div className='grid'>
				{
					FoodCategories.map((category, index) => (
						<motion.div
							key={category.id}
							initial={{ scale: 0, rotate: -180 }}
							animate={{ scale: 1, rotate: 0 }}
							transition={{
								type: 'spring',
								stiffness: 260,
								damping: 20,
								delay: index * 0.1,
							}}
							>
								<Card className="pointer" onClick={() => setSelectedCategory(category)}>
									<div className='text-center'>
										<div className='text mb-4'>{category.emoji}</div>
										<h3 className='mb-2'>{category.name}</h3>
										<p className='text-gray mb-4'>{category.foods.length}개의 메뉴</p>
										<button className='w-full'>시작하기</button>
									</div>
								</Card>
						</motion.div>
					))}
			</div>

			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 1 }}
				className="text-center mt-12 text-white"
			>
				<p>✨ 토너먼트를 통해 오늘의 메뉴를 결정하세요! ✨</p>
			</motion.div>
		</div>
	</div>
	);
}

export default App