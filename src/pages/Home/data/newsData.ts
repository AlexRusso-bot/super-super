import img_1 from './imgs/1.jpg'
import img_10 from './imgs/10.jpg'
import img_11 from './imgs/11.jpg'
import img_12 from './imgs/12.jpg'
import img_2 from './imgs/2.jpg'
import img_3 from './imgs/3.jpg'
import img_4 from './imgs/4.jpg'
import img_5 from './imgs/5.jpg'
import img_6 from './imgs/6.jpg'
import img_7 from './imgs/7.jpg'
import img_8 from './imgs/8.jpg'
import img_9 from './imgs/9.jpg'

interface NewsItem {
	id: string
	title: string
	content: string
	size: 'large' | 'medium' | 'small'
	date: string
	type: string
	img: string
}

export const getNewsData = (isMobile: boolean): NewsItem[] => [
	{
		id: '1',
		title: '😎 Вы что, пропускаете вебинары? ',
		content:
			'Не волнуйтесь, мы не ругаться собрались! Уточняем на случай, если вебинары пропускаете, а записи на MyAcademy — не смотрите. Да-да, мы всё записываем, чтобы вы всегда могли вернуться к полезным материалам 🙂',
		size: isMobile ? 'small' : 'large',
		date: '08.08.2025',
		type: 'Корпоративные события',
		img: img_1,
	},
	{
		id: '2',
		title: '🎮 Шоу-матч провели — победу одержали!',
		content:
			'19 июля наша сборная Gen5 сыграла против команды стримеров в шоу-матче по CS2. Коллеги уверенно обыграли соперников со счётом 2:1, продемонстрировав слаженную игру, стратегию и крепкий командный дух. ',
		size: isMobile ? 'small' : 'medium',
		date: '07.08.2025',
		type: 'Достижения и награды',
		img: img_2,
	},
	{
		id: '3',
		title: '🏃‍ Получаем максимум пользы от курса LANIT Product Manager ️',
		content:
			'Как закреплять знания, чтобы они не забывались и не лежали без дела на задворках памяти, а работали на улучшение ваших бизнес-результатов? Проходить курс LANIT Product Manager!',
		size: 'small',
		date: '06.08.2025',
		type: 'Бизнес-новости',
		img: img_3,
	},
	{
		id: '4',
		title: '🎮 Weekend Tournament Day продолжается!',
		content:
			'Уже в эти выходные, 2 и 3 августа, играем в Dota 2 и PUBG! Сбор заявок пройдёт до 30 июля — успеваем заявиться со своими друзьями! ',
		size: 'small',
		date: '01.08.2025',
		type: 'Бизнес-новости',
		img: img_4,
	},
	{
		id: '5',
		title: 'Пятая новость',
		content: 'Краткое содержание пятой новости.',
		size: isMobile ? 'small' : 'medium',
		date: '08.07.2025',
		type: 'Бизнес-новости',
		img: img_5,
	},
	{
		id: '6',
		title: 'Шестая новость',
		content: 'Краткое содержание четвертой новости.',
		size: 'small',
		date: '08.05.2025',
		type: 'Бизнес-новости',
		img: img_6,
	},
	{
		id: '7',
		title: 'Седьмая новость',
		content: 'Краткое содержание четвертой новости.',
		size: 'small',
		date: '03.05.2025',
		type: 'Бизнес-новости',
		img: img_7,
	},
	{
		id: '8',
		title: 'Восьмая новость',
		content: 'Краткое содержание четвертой новости.',
		size: 'small',
		date: '02.05.2025',
		type: 'Бизнес-новости',
		img: img_8,
	},
	{
		id: '9',
		title: 'Девятая новость',
		content: 'Краткое содержание четвертой новости.',
		size: 'small',
		date: '01.05.2025',
		type: 'Бизнес-новости',
		img: img_9,
	},
	{
		id: '10',
		title: 'Десятая новость',
		content: 'Краткое содержание четвертой новости.',
		size: 'small',
		date: '01.05.2025',
		type: 'Бизнес-новости',
		img: img_10,
	},
	{
		id: '11',
		title: 'Одиннадцатая новость',
		content: 'Краткое содержание второй новости. Занимает место не много и не мало.',
		size: isMobile ? 'small' : 'medium',
		date: '07.08.2025',
		type: 'Бизнес-новости',
		img: img_11,
	},
	{
		id: '12',
		title: 'Двенадцатая новость',
		content: 'Краткое содержание четвертой новости.',
		size: isMobile ? 'small' : 'large',
		date: '01.05.2025',
		type: 'Бизнес-новости',
		img: img_12,
	},
]
