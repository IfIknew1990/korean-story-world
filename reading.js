/* 이야기 페이지의 핵심 표현(연습 영상), 단어 목록, 번역. 이야기 본문은 data.js에 있어요.
   p: e 표현, s 타겟 문장, v 영상 id, t 영상 제목, ev 그 영상 대본의 증거 문장(화면에는 안 나와요). v가 없으면 빈 칸.
   w: [단어, 뜻], s: [한국어, Natural, Literal(있을 때만)] */
var READING = {
"티나 이야기 1": {
"s": [
[
"티나가 미국 사람이에요.",
"Tina is American."
],
[
"그런데 지금 미국에 안 살아요.",
"But she doesn't live in America now."
],
[
"한국에 살아요.",
"She lives in Korea."
],
[
"아빠하고 엄마는 지금 미국에 있어요.",
"Her dad and mom are in America now."
],
[
"티나가 고모 집에서 살아요.",
"Tina lives at her aunt's house."
],
[
"고모 집이 수원에 있어요.",
"Her aunt's house is in Suwon."
],
[
"티나가 BTS를 좋아해요.",
"Tina likes BTS."
],
[
"BTS 회사 빌딩이 서울에 있어요.",
"The BTS company building is in Seoul."
],
[
"그래서 자주 서울에 가요.",
"So she often goes to Seoul."
],
[
"매주 일요일에 서울에 가요.",
"She goes to Seoul every Sunday."
],
[
"버스로 서울에 가요.",
"She goes to Seoul by bus."
],
[
"오늘 일요일이에요.",
"Today is Sunday."
],
[
"티나가 아침 다섯 시에 일어났어요.",
"Tina woke up at five in the morning."
],
[
"\"어? 다섯 시네.\"",
"\"Huh? It's five.\"",
"\"Huh? It's five o'clock, I see.\""
],
[
"너무 일찍 일어났어요.",
"She woke up too early."
],
[
"그래서 다시 잤어요.",
"So she went back to sleep."
],
[
"그리고 일곱 시에 다시 일어났어요.",
"Then she woke up again at seven."
],
[
"\"티나야, 밥 먹어!\"",
"\"Tina, come eat!\"",
"\"Tina, eat your meal!\""
],
[
"고모가 토스트를 만들었어요.",
"Her aunt made toast."
],
[
"티나가 토스트를 좋아해요.",
"Tina likes toast."
],
[
"그래서 토스트를 다섯 개 먹었어요.",
"So she ate five pieces of toast.",
"So she ate toast, five pieces."
],
[
"많이 먹었어요.",
"She ate a lot."
],
[
"티나가 콜라도 좋아해요.",
"Tina likes cola too."
],
[
"그래서 콜라도 마셨어요.",
"So she drank cola too."
],
[
"그런데 티나가 다이어트를 해요.",
"But Tina is on a diet."
],
[
"그래서 제로 콜라를 마셨어요.",
"So she drank Coke Zero."
],
[
"제로 콜라를 다섯 캔 마셨어요.",
"She drank five cans of Coke Zero.",
"She drank Coke Zero, five cans."
],
[
"\"아, 배 아파.\"",
"\"Ugh, my stomach hurts.\""
],
[
"티나가 배가 아팠어요.",
"Tina had a stomachache.",
"Tina, her stomach hurt."
],
[
"그래서 화장실에 갔어요.",
"So she went to the bathroom."
],
[
"그런데 배가 또 아팠어요.",
"But her stomach hurt again."
],
[
"그래서 또 화장실에 갔어요.",
"So she went to the bathroom again."
],
[
"그런데 배가 또 아팠어요.",
"But her stomach hurt again."
],
[
"그래서 또 화장실에 갔어요.",
"So she went to the bathroom again."
],
[
"티나가 오늘 아침에 화장실에 세 번 갔어요.",
"Tina went to the bathroom three times this morning."
],
[
"티나가 계속 배가 아팠어요.",
"Her stomach kept hurting."
],
[
"그래서 오늘 서울에 안 갔어요.",
"So she didn't go to Seoul today."
]
],
"w": [
[
"미국 사람",
"American (person)"
],
[
"그런데",
"but"
],
[
"살아요",
"live"
],
[
"아빠 / 엄마",
"dad / mom"
],
[
"고모",
"aunt (dad's sister)"
],
[
"집",
"house, home"
],
[
"좋아해요",
"like"
],
[
"회사",
"company"
],
[
"그래서",
"so"
],
[
"자주",
"often"
],
[
"매주",
"every week"
],
[
"일요일",
"Sunday"
],
[
"버스로",
"by bus"
],
[
"아침",
"morning"
],
[
"다섯 시 / 일곱 시",
"5 o'clock / 7 o'clock"
],
[
"일어났어요",
"woke up"
],
[
"너무 일찍",
"too early"
],
[
"다시",
"again"
],
[
"잤어요",
"slept"
],
[
"밥 먹어!",
"Come eat!"
],
[
"만들었어요",
"made"
],
[
"다섯 개",
"five (pieces)"
],
[
"많이",
"a lot"
],
[
"마셨어요",
"drank"
],
[
"다이어트를 해요",
"is on a diet"
],
[
"캔",
"can"
],
[
"배가 아팠어요",
"(her) stomach hurt"
],
[
"화장실",
"bathroom"
],
[
"또",
"again, once more"
],
[
"세 번",
"three times"
],
[
"계속",
"kept (~ing)"
],
[
"안 갔어요",
"didn't go"
]
],
"p": [
{
"e": "가요 / 갔어요",
"s": "매주 일요일에 서울에 가요.",
"v": "1uyrHo_GPY4",
"t": "티나가 고모 집에서 살아요 (Part 2/2)",
"ev": "그래서 자주 서울에 가요. 매주 일요일에 버스로 서울에 가요."
},
{
"e": "아파요 / 아팠어요",
"s": "티나가 배가 아팠어요.",
"v": "jede514O3Yg",
"t": "아, 배 아파",
"ev": "티나가 배가 아팠어요."
},
{
"e": "좋아해요 / 좋아했어요",
"s": "티나가 BTS를 좋아해요.",
"v": "1uyrHo_GPY4",
"t": "티나가 고모 집에서 살아요 (Part 2/2)",
"ev": "티나가 BTS를 좋아해요. BTS 회사 빌딩이 서울에 있어요."
},
{
"e": "마셔요 / 마셨어요",
"s": "제로 콜라를 다섯 캔 마셨어요.",
"v": "W4vVRS5oCGw",
"t": "티나가 몇 시에 일어났어요 (Part 3/3)",
"ev": "티나가 다이어트를 해요. 그래서 제로 콜라를 마셨어요."
},
{
"e": "먹어요 / 먹었어요",
"s": "그래서 토스트를 다섯 개 먹었어요.",
"v": "W4vVRS5oCGw",
"t": "티나가 몇 시에 일어났어요 (Part 3/3)",
"ev": "티나가 토스트를 다섯 개 먹었어요. 많이 먹었어요."
},
{
"e": "살아요 / 살았어요",
"s": "티나가 고모 집에서 살아요.",
"v": "BQSi9yKcR24",
"t": "티나가 고모 집에서 살아요 (Part 1/2)",
"ev": "티나가 고모 집에서 살아요"
}
]
},
"우리 사이, 괜찮지 않아요 1": {
"s": [
[
"지수가 오늘 새 직장에 첫 출근을 했다.",
"Today was Jisu's first day at her new job.",
"Today Jisu did her first going-to-work at a new workplace."
],
[
"너무 긴장해서 아침을 못 먹었다.",
"She was so nervous that she couldn't eat breakfast.",
"Being too nervous, she could not eat breakfast."
],
[
"밥을 먹으려고 했는데 입이 안 열렸다.",
"She tried to eat, but she couldn't get her mouth to open.",
"She tried to eat a meal, but her mouth did not open."
],
[
"위장도 꽉 닫혀 있는 것 같았다.",
"Even her stomach felt shut tight."
],
[
"지하철을 타고 가는데 갑자기 배가 고팠다.",
"On the subway, she suddenly got hungry.",
"While she was riding the subway, suddenly her stomach was hungry."
],
[
"긴장할 때는 안 고프다가, 지하철에 앉으니까 갑자기 허기가 몰려왔다.",
"She hadn't been hungry while she was nervous, but once she sat down on the subway, hunger suddenly hit her.",
"When she was nervous she was not hungry, and then, because she sat down on the subway, hunger suddenly rushed in."
],
[
"가방 안에서 아까 편의점에서 산 샌드위치를 꺼냈다.",
"She took out of her bag the sandwich she had bought earlier at a convenience store."
],
[
"'조금만 먹자. 첫날인데 배고프면 안 되지.'",
"'I'll just have a little. I can't be hungry on my first day.'",
"'Let's eat just a little. It's the first day, so being hungry won't do.'"
],
[
"그 순간 지하철이 흔들렸다.",
"At that moment, the subway shook."
],
[
"샌드위치가 손에서 날아갔다.",
"The sandwich flew out of her hand."
],
[
"지수의 시간이 느려졌다.",
"Time slowed down for Jisu.",
"Jisu's time became slow."
],
[
"샌드위치가 공중에서 한 바퀴 돌더니, 옆에 서 있던 남자의 흰색 양복 위에 그대로 떨어졌다.",
"The sandwich spun once in the air, then landed right on the white suit of the man standing next to her.",
"The sandwich turned one circle in the air, and then fell just as it was onto the white suit of the man who had been standing beside her."
],
[
"\"아!\"",
"\"Ah!\""
],
[
"지수가 소리를 질렀다.",
"Jisu cried out."
],
[
"남자가 천천히 아래를 내려다봤다.",
"The man slowly looked down."
],
[
"흰 양복에 샌드위치 자국이 선명하게 남아 있었다.",
"A sandwich stain stood out clearly on his white suit."
],
[
"지수가 가방에서 휴지를 꺼내서 닦으려고 했다.",
"Jisu took a tissue from her bag and tried to wipe it off."
],
[
"그런데 닦을수록 더 번졌다.",
"But the more she wiped, the more it spread."
],
[
"\"죄송합니다. 죄송합니다.\"",
"\"I'm sorry. I'm sorry.\""
],
[
"손이 떨렸다.",
"Her hands shook."
],
[
"얼굴이 뜨거워졌다.",
"Her face became hot."
],
[
"남자가 지수를 봤다.",
"The man looked at Jisu."
],
[
"화를 내지 않았다.",
"He didn't get angry.",
"He did not let out anger."
],
[
"소리를 지르지도 않았다.",
"He didn't yell either."
],
[
"그냥 조용히 말했다.",
"He just said quietly:"
],
[
"\"됐어요.\"",
"\"Never mind.\"",
"\"It's done.\""
],
[
"딱 한 마디였다.",
"It was just one word."
],
[
"그런데 그 한 마디가 화를 내는 것보다 훨씬 무거웠다.",
"But that one word felt much heavier than anger."
],
[
"지수는 그 남자의 눈을 똑바로 볼 수가 없었다.",
"Jisu couldn't look him in the eye."
],
[
"다음 역에서 그 남자가 내렸다.",
"The man got off at the next station."
],
[
"남자는 한 번도 뒤를 돌아보지 않았다.",
"He didn't look back even once."
],
[
"지수는 빈 자리에 주저앉았다.",
"Jisu sank into an empty seat."
],
[
"심장이 아직도 두근거렸다.",
"Her heart was still pounding."
],
[
"손에는 반쯤 뭉개진 휴지만 남아 있었다.",
"All that was left in her hand was a half-crushed tissue.",
"Only a half-crushed tissue remained in her hand."
],
[
"'다시는 안 볼 사람이지만 미안하네.'",
"'I'll never see him again, but I still feel bad.'",
"'He is a person I won't see again, but I feel sorry.'"
],
[
"지수는 그렇게 생각했다.",
"That's what Jisu thought."
],
[
"그 생각이 완전히 틀렸다는 걸 그 때는 몰랐다.",
"She had no idea then how wrong she was.",
"She did not know at that time that this thought was completely wrong."
]
],
"w": [
[
"직장",
"workplace"
],
[
"첫 출근",
"first day at work"
],
[
"긴장하다",
"to be nervous"
],
[
"위장",
"stomach"
],
[
"꽉",
"tightly"
],
[
"허기",
"hunger"
],
[
"몰려오다",
"to rush in"
],
[
"편의점",
"convenience store"
],
[
"꺼내다",
"to take out"
],
[
"흔들리다",
"to shake"
],
[
"날아가다",
"to fly away"
],
[
"공중",
"the air"
],
[
"양복",
"suit"
],
[
"소리를 지르다",
"to shout"
],
[
"내려다보다",
"to look down"
],
[
"자국",
"stain, mark"
],
[
"선명하게",
"clearly"
],
[
"휴지",
"tissue"
],
[
"닦다",
"to wipe"
],
[
"번지다",
"to spread"
],
[
"떨리다",
"to shake, to tremble"
],
[
"화를 내다",
"to get angry"
],
[
"한 마디",
"one word"
],
[
"무겁다",
"to be heavy"
],
[
"똑바로",
"straight"
],
[
"돌아보다",
"to look back"
],
[
"주저앉다",
"to sink down"
],
[
"두근거리다",
"to pound (heart)"
],
[
"뭉개지다",
"to be crushed"
],
[
"틀리다",
"to be wrong"
]
],
"p": [
{
"e": "-(으)려고 했는데",
"s": "밥을 먹으려고 했는데 입이 안 열렸다.",
"v": "N0S2GY1TdA0",
"t": "돈이 2천원 밖에 없었어요 (Part 1/2)",
"ev": "김치김밥을 사려고 했는데, (김치김밥이) 2500원이었어요."
},
{
"e": "-(으)ㄹ수록",
"s": "그런데 닦을수록 더 번졌다."
},
{
"e": "-(으)ㄹ 수가 없다",
"s": "지수는 그 남자의 눈을 똑바로 볼 수가 없었다."
}
]
},
"금고 1": {
"s": [
[
"\"너 지나 분식이라고 알아?\" 민수가 물었다.",
"\"Do you know Jina Bunsik?\" Minsu asked.",
"\"You, do you know a place called Jina Bunsik?\" Minsu asked."
],
[
"\"어, 알아.\"",
"\"Yeah, I know it.\""
],
[
"\"거기 내 중학교 때 친구가 하는 가게인데, 이 동네에서 장사가 제일 잘되는 식당이야.\"",
"\"It's run by a friend of mine from middle school, and it's the most successful restaurant in this neighborhood.\"",
"\"That place is a shop my friend from middle school runs, and it's the restaurant where business goes best in this neighborhood.\""
],
[
"\"동창 누구? 지훈이?\"",
"\"Which classmate? Jihun?\""
],
[
"\"어. 걔네 은근히 부자야.\"",
"\"Yeah. His family is quietly rich.\""
],
[
"\"근데 그게 왜?\"",
"\"But why do you ask?\"",
"\"But that, why?\""
],
[
"\"재미있는 게 말이야… 걔네 집은 금고가 가게에 있어. 집이 아니고.\"",
"\"Here's the funny thing... their safe is at the shop, not at home.\"",
"\"The interesting thing is... his family, the safe is at the shop. Not the house.\""
],
[
"민수와 태호는 백수였다.",
"Minsu and Taeho were jobless."
],
[
"얼마 전에 두 사람은 회사에서 잘렸다.",
"Not long ago, the two of them were fired from their company."
],
[
"그동안 모은 돈은 카지노에서 다 잃었다.",
"They had lost all the money they had saved at a casino."
],
[
"빚도 있었다.",
"They had debts too."
],
[
"민수는 2천만 원, 태호는 천만 원이었다.",
"Minsu owed 20 million won, and Taeho owed 10 million won.",
"Minsu was 20 million won, and Taeho was 10 million won."
],
[
"두 사람은 지금 당장 돈이 필요했다.",
"The two of them needed money right now."
],
[
"\"돈이 다 가게 금고에 있을 거야.\" 민수가 말했다.",
"\"The money is probably all in the store's safe,\" Minsu said."
],
[
"\"왜 은행이 아니고 가게에 있어?\"",
"\"Why is it in the store and not in a bank?\""
],
[
"\"걔네 부모님이 이상하게 은행을 싫어해.\"",
"\"His parents, strangely, hate banks.\""
],
[
"\"금고에 돈이 많아?\"",
"\"Is there a lot of money in the safe?\""
],
[
"\"많을 거야. 지훈이 엄마 가게도 잘되고, 지훈이 아빠도 사업이 잘되거든.\"",
"\"There probably is. Jihun's mom's shop does well, and his dad's business does well too.\"",
"\"It's probably a lot. Jihun's mom's shop goes well too, and Jihun's dad, his business goes well too, you see.\""
],
[
"\"가게를 털자고?\"",
"\"You're saying we should rob the store?\""
],
[
"\"응.\"",
"\"Yeah.\""
],
[
"중학교 때 민수와 지훈이는 진짜 친했다.",
"In middle school, Minsu and Jihun were really close."
],
[
"민수는 그 가게에서 매일 김밥을 먹었다.",
"Minsu ate gimbap at that shop every day."
],
[
"부엌 안에 있는 작은 금고도 그때 봤다.",
"He had also seen the small safe in the kitchen back then."
],
[
"태호가 잠깐 생각했다.",
"Taeho thought for a moment."
],
[
"\"근데 걔네 집, 가게 바로 위 아니야?\"",
"\"But isn't their house right above the shop?\""
],
[
"지훈이네 집은 2층집이었다.",
"Jihun's family lived in a two-story house.",
"Jihun's family's house was a two-story house."
],
[
"1층은 가게고, 2층은 지훈이네가 사는 집이었다.",
"The first floor was the shop, and the second floor was where Jihun's family lived."
],
[
"\"맞아.\"",
"\"That's right.\""
],
[
"\"그럼 안 되지. 밤에도 같은 건물에 있을 거 아냐.\"",
"\"Then it won't work. They'll be in the same building at night too.\"",
"\"Then it's no good. They'll be in the same building at night too, won't they?\""
],
[
"\"그래서 다음 주에 털 생각이야.\"",
"\"That's why I'm thinking of doing it next week.\"",
"\"So my thought is to rob it next week.\""
],
[
"\"왜? 다음 주에는 집에 사람이 없어?\"",
"\"Why? Will nobody be home next week?\"",
"\"Why? Next week, are there no people at home?\""
],
[
"\"어, 다음 주에 지훈이네가 시골 할머니 집에 가.\"",
"\"Yeah, next week Jihun's family is going to his grandmother's house in the country.\""
],
[
"\"니가 어떻게 알아?\"",
"\"How do you know?\""
],
[
"\"지난주에 지훈이를 만났어. 다 같이 할머니 집에 간다고 했어.\"",
"\"I met Jihun last week. He said they're all going to his grandmother's house together.\""
],
[
"\"다 가? 지훈이 부모님도?\"",
"\"Are they all going? His parents too?\""
],
[
"\"응, 다 가. 다음 주에는 지훈이네 집에 아무도 없을 거야.\"",
"\"Yeah, all of them. Next week nobody will be at Jihun's house.\""
],
[
"태호가 씩 웃었다.",
"Taeho grinned."
],
[
"\"좋아. 그럼 니가 가서 금고 한번 보고 와.\"",
"\"Good. Then go take a look at the safe.\"",
"\"Good. Then you go, take one look at the safe, and come back.\""
],
[
"\"알았어.\"",
"\"Got it.\""
],
[
"아직 8시 30분이라 지훈이네 가게가 영업 중이었다.",
"It was only 8:30, so Jihun's family's shop was still open.",
"Because it was still 8:30, Jihun's family's shop was in the middle of business."
],
[
"\"어머, 민수야! 이게 얼마 만이야?\"",
"\"Oh my, Minsu! It's been so long!\"",
"\"Oh my, Minsu! How long has this been?\""
],
[
"아주머니가 웃으면서 나왔다.",
"Jihun's mother came out smiling."
],
[
"민수도 어색하게 웃었다.",
"Minsu smiled awkwardly too."
],
[
"자연스러운 척하려고 했지만 쉽지 않았다.",
"He tried to act natural, but it wasn't easy."
],
[
"\"안녕하세요, 어머니.\"",
"\"Hello, ma'am.\"",
"\"Hello, Mother.\""
],
[
"\"너희 엄마는 잘 계셔?\"",
"\"How's your mom doing?\"",
"\"Is your mom staying well?\""
],
[
"\"네. 엄마는 요즘 좀 바쁘세요.\"",
"\"Yes. My mom is a little busy these days.\""
],
[
"\"동생은?\"",
"\"And your younger sibling?\""
],
[
"\"고3이라서 요즘에 공부 열심히 해요. 지금도 학교에서 공부하고 있을 거예요.\"",
"\"My sibling is in the last year of high school, so they study hard these days. They're probably studying at school even now.\""
],
[
"\"그래? 우리 지훈이도 지금 회사에서 일하고 있을 거야. 요즘에 야근을 많이 해. 너는 어때? 많이 바쁘지?\"",
"\"Really? Our Jihun is probably at work right now too. He works late a lot these days. How about you? Very busy, right?\""
],
[
"민수는 웃으면서 \"네\"라고 했다.",
"Minsu smiled and said, \"Yes.\""
],
[
"사람들은 민수가 회사에서 잘린 걸 몰랐다.",
"People didn't know that Minsu had been fired."
],
[
"\"아버님은요?\"",
"\"And your husband?\"",
"\"And Father?\""
],
[
"\"지훈이 아빠는 사업 때문에 일본에 가. 지금쯤 공항에 도착했을 거야.\"",
"\"Jihun's dad is going to Japan for business. He has probably arrived at the airport by now.\""
],
[
"\"아… 네…\"",
"\"Oh... yes...\""
],
[
"민수는 대화를 하는 척하면서 가게 안을 구석구석 봤다.",
"Pretending to chat, Minsu looked over every corner of the shop.",
"While pretending to have a conversation, Minsu looked at every corner inside the shop."
],
[
"부엌 안에 그 금고가 아직 있었다.",
"The safe was still in the kitchen."
],
[
"'돈이 다 저 금고 안에 있을 거야.' 민수가 속으로 생각했다.",
"'The money is probably all in that safe,' Minsu thought to himself."
]
],
"w": [
[
"분식",
"Korean snack food"
],
[
"금고",
"safe"
],
[
"동창",
"classmate from school"
],
[
"장사가 잘되다",
"business goes well"
],
[
"은근히",
"quietly, secretly"
],
[
"백수",
"jobless person"
],
[
"잘리다",
"to get fired"
],
[
"모으다",
"to save up"
],
[
"잃다",
"to lose"
],
[
"빚",
"debt"
],
[
"당장",
"right now"
],
[
"사업",
"business"
],
[
"털다",
"to rob"
],
[
"친하다",
"to be close (friends)"
],
[
"부엌",
"kitchen"
],
[
"시골",
"the countryside"
],
[
"씩 웃다",
"to grin"
],
[
"영업 중",
"open for business"
],
[
"어색하게",
"awkwardly"
],
[
"~인 척하다",
"to pretend to ~"
],
[
"자연스럽다",
"to be natural"
],
[
"고3",
"last year of high school"
],
[
"야근",
"working late"
],
[
"도착하다",
"to arrive"
],
[
"구석구석",
"every corner"
],
[
"속으로",
"to oneself, inwardly"
]
],
"p": [
{
"e": "-(으)ㄹ 거예요 / -(으)ㄹ 거야 (guessing)",
"s": "돈이 다 가게 금고에 있을 거야."
},
{
"e": "-았/었을 거예요 / -았/었을 거야 (guessing)",
"s": "지금쯤 공항에 도착했을 거야."
}
]
},
"우리 사이, 괜찮지 않아요 2": {
"s": [
[
"회사 인사팀 앞에서 기다리는 동안 지수는 심호흡을 세 번 했다.",
"While waiting outside the company's HR team, Jisu took three deep breaths."
],
[
"'오늘부터 진짜 시작이다. 잘할 수 있다.'",
"'It really starts today. I can do this.'",
"'From today it's the real start. I can do well.'"
],
[
"속으로 계속 생각했지만 가슴이 조금 떨렸다.",
"She kept telling herself that, but her chest trembled a little.",
"She kept thinking it inside, but her chest trembled a little."
],
[
"그 때 복도에서 발소리가 들렸다.",
"Just then, she heard footsteps in the hallway.",
"At that moment, footsteps were heard from the hallway."
],
[
"지수가 고개를 들었다.",
"Jisu looked up.",
"Jisu lifted her head."
],
[
"심장이 내려앉았다.",
"Her heart sank."
],
[
"아까 지하철에서 만난 그 남자였다.",
"It was the man she had met on the subway earlier."
],
[
"흰 양복은 이미 다른 옷으로 갈아입었지만, 그 얼굴은 틀림없었다.",
"He had already changed out of the white suit, but there was no mistaking that face."
],
[
"차갑고 표정이 없는, 그 얼굴.",
"That cold, expressionless face."
],
[
"남자가 지수 앞에서 멈췄다.",
"The man stopped in front of Jisu."
],
[
"\"오늘부터 일하는 신입이에요?\"",
"\"Are you the new hire starting today?\"",
"\"Are you the newcomer who works from today?\""
],
[
"지수는 입이 안 열렸다.",
"Jisu couldn't open her mouth.",
"Jisu, her mouth did not open."
],
[
"뭐라고 말해야 할지 몰랐다.",
"She didn't know what she should say."
],
[
"머릿속이 하얘졌다.",
"Her mind went blank.",
"The inside of her head turned white."
],
[
"옆에서 인사팀 직원이 말했다.",
"An HR employee next to her said:"
],
[
"\"네, 이지수씨예요. 지수씨, 이분이 우리 회사 대표님이에요. 강하준 대표님.\"",
"\"Yes, this is Lee Jisu. Jisu, this is our company's CEO, Mr. Kang Hajun.\""
],
[
"사장님이었다.",
"He was the boss."
],
[
"지수는 그 자리에서 조용히 죽고 싶었다.",
"Jisu wanted to quietly die on the spot."
],
[
"첫날부터, 사장님 양복에 샌드위치를 던진 것이다.",
"On her very first day, she had thrown a sandwich at the boss's suit.",
"From the first day, it was that she threw a sandwich onto the boss's suit."
],
[
"강하준이 지수를 봤다.",
"Kang Hajun looked at Jisu."
],
[
"딱 한 번 봤다.",
"He looked just once."
],
[
"그리고 말했다.",
"Then he said:"
],
[
"\"열심히 해요.\"",
"\"Work hard.\""
],
[
"그게 다였다.",
"That was all."
],
[
"강하준은 지나갔다.",
"Kang Hajun walked past."
],
[
"지수는 그 뒷모습을 보면서 생각했다.",
"Watching his back, Jisu thought:"
],
[
"'나 잘릴 수도 있겠다.'",
"'I might get fired.'"
]
],
"w": [
[
"인사팀",
"HR team"
],
[
"심호흡",
"deep breath"
],
[
"속으로",
"inwardly, to oneself"
],
[
"떨리다",
"to tremble"
],
[
"복도",
"hallway"
],
[
"발소리",
"footsteps"
],
[
"고개를 들다",
"to look up"
],
[
"심장이 내려앉다",
"one's heart sinks"
],
[
"양복",
"suit"
],
[
"갈아입다",
"to change clothes"
],
[
"틀림없다",
"to be certain, no mistake"
],
[
"표정",
"facial expression"
],
[
"멈추다",
"to stop"
],
[
"신입",
"new employee"
],
[
"머릿속이 하얘지다",
"one's mind goes blank"
],
[
"직원",
"employee"
],
[
"대표님",
"CEO"
],
[
"사장님",
"boss, company owner"
],
[
"첫날",
"the first day"
],
[
"던지다",
"to throw"
],
[
"지나가다",
"to pass by"
],
[
"뒷모습",
"someone's back, view from behind"
],
[
"잘리다",
"to get fired"
]
],
"p": [
{
"e": "-아/어야 할지 모르다",
"s": "뭐라고 말해야 할지 몰랐다."
},
{
"e": "-(으)ㄹ 수도 있다",
"s": "'나 잘릴 수도 있겠다.'",
"v": "xZN67cYyIQs",
"t": "S040 제리가 앉을 수 있게 아버지가 가방을 뒷자석으로 옮겼어요",
"ev": "오늘 눈이 와서 차가 막힐 수도 있으니까 콘서트 시간에 늦지 않게 두 사람이 일찍 집에서 나왔어요."
},
{
"e": "-(으)면서",
"s": "지수는 그 뒷모습을 보면서 생각했다.",
"v": "yub5cU9E3oI",
"t": "어제 가족들이랑 다 같이 햄버거를 시켜서 먹었는데 엘리스가 또 햄버거를 다 안 먹고 남긴 거야",
"ev": "그래서 엄마가 엘리스한테 막 짜증내면서 왜 음식을 다 안 먹고 남기냐고 했어."
}
]
},
"우리 사이, 괜찮지 않아요 3": {
"s": [
[
"일주일이 지났다.",
"A week passed."
],
[
"지수는 조금씩 회사에 익숙해졌다.",
"Jisu gradually got used to the company."
],
[
"그러면서 한 가지를 알게 됐다.",
"Along the way, she came to realize one thing.",
"And while doing that, she came to know one thing."
],
[
"대표님은 좀 이상한 사람이었다.",
"The CEO was a bit of a strange person."
],
[
"매일 아침 7시에 출근하고 밤 11시에 퇴근했다.",
"He came to work at 7 every morning and left at 11 at night."
],
[
"밥은 항상 혼자 먹었다.",
"He always ate alone."
],
[
"웃는 걸 거의 본 적이 없었다.",
"She had almost never seen him smile.",
"She had almost no experience of seeing him smile."
],
[
"직원들은 그를 무서워했고, 지수도 처음에는 무서웠다.",
"The employees were afraid of him, and at first Jisu was scared too."
],
[
"그런데 어느 날 밤, 지수가 야근을 하고 있을 때였다.",
"But it was one night, when Jisu was working late."
],
[
"밤 9시였다.",
"It was 9 p.m."
],
[
"사무실에 지수 혼자 남아 있었다.",
"Jisu was the only one left in the office."
],
[
"눈이 뻑뻑하고 배가 고팠지만, 일이 아직 끝나지 않았다.",
"Her eyes were dry and she was hungry, but the work wasn't finished yet."
],
[
"그 때 강하준이 지수 자리 옆을 지나갔다.",
"Just then, Kang Hajun walked past Jisu's desk."
],
[
"그리고 멈췄다.",
"And he stopped."
],
[
"\"저녁 먹었어요?\"",
"\"Have you had dinner?\""
],
[
"지수가 고개를 들었다.",
"Jisu looked up.",
"Jisu lifted her head."
],
[
"강하준이 자신을 보고 있었다.",
"Kang Hajun was looking at her."
],
[
"지수는 순간 무슨 말인지 못 알아들었다.",
"For a moment, Jisu didn't understand what he meant.",
"For a moment, Jisu could not catch what words they were."
],
[
"\"네?\"",
"\"Sorry?\"",
"\"Yes?\""
],
[
"\"밥 먹었냐구요\"",
"\"I asked if you've eaten.\"",
"\"I'm saying, did you eat a meal.\""
],
[
"\"아, 아직요.\"",
"\"Oh, not yet.\""
],
[
"강하준이 뭔가를 지수 책상 위에 놓았다.",
"Kang Hajun put something on Jisu's desk."
],
[
"그리고 아무 말 없이 자기 방으로 들어갔다.",
"Then he went into his office without a word."
],
[
"편의점 삼각김밥이었다.",
"It was a convenience store triangle kimbap."
],
[
"지수는 삼각김밥을 한참 봤다.",
"Jisu looked at the triangle kimbap for a long time."
],
[
"그리고 웃음이 나왔다.",
"Then she started to laugh.",
"And a laugh came out."
],
[
"저도 모르게 나온 웃음이었다.",
"It was a laugh that came out without her realizing it."
],
[
"'이상한 사람이네.' 지수가 생각했다.",
"'What a strange person,' Jisu thought."
],
[
"그런데 기분이 나쁘지 않았다.",
"But she didn't feel bad."
],
[
"오히려 배가 고픈 것도 잠깐 잊었다.",
"In fact, she even forgot for a moment that she was hungry."
]
],
"w": [
[
"익숙해지다",
"to get used to"
],
[
"출근하다",
"to go to work"
],
[
"퇴근하다",
"to leave work"
],
[
"무서워하다",
"to be afraid of"
],
[
"야근",
"working late"
],
[
"사무실",
"office"
],
[
"뻑뻑하다",
"to feel dry (eyes)"
],
[
"자리",
"seat, desk"
],
[
"지나가다",
"to pass by"
],
[
"알아듣다",
"to understand (by hearing)"
],
[
"책상",
"desk"
],
[
"아무 말 없이",
"without a word"
],
[
"편의점",
"convenience store"
],
[
"삼각김밥",
"triangle kimbap"
],
[
"한참",
"for a long time"
],
[
"웃음",
"a laugh, a smile"
],
[
"저도 모르게",
"without realizing it"
],
[
"기분",
"feeling, mood"
],
[
"오히려",
"rather, in fact"
],
[
"잠깐",
"for a moment"
]
],
"p": [
{
"e": "-(으)ㄴ 적이 없다",
"s": "웃는 걸 거의 본 적이 없었다.",
"v": "GUfca0jK-cA",
"t": "한 번도 돈을 안 내는 거야 (Part 1/3)",
"ev": "어… 저는 데이트할 때 한번도 돈을 내본 적이 없는데요?"
},
{
"e": "-고 있을 때",
"s": "그런데 어느 날 밤, 지수가 야근을 하고 있을 때였다."
},
{
"e": "저도 모르게",
"s": "저도 모르게 나온 웃음이었다."
}
]
},
"우리 사이, 괜찮지 않아요 4": {
"s": [
[
"한 달이 지났다.",
"A month passed."
],
[
"지수는 강하준이 조금씩 궁금해졌다.",
"Jisu grew more and more curious about Kang Hajun."
],
[
"왜 항상 혼자인지, 왜 그렇게 오래 일하는지, 집에는 가는지.",
"Why he was always alone, why he worked so long, whether he ever went home."
],
[
"어느 날 지수가 자료를 찾으러 문서 보관실에 들어갔다.",
"One day Jisu went into the document room to find some materials."
],
[
"그런데 자료실 한쪽에 그림들이 세워져 있었다.",
"But some paintings had been stood up on one side of the room."
],
[
"지수가 가까이 가서 봤다.",
"Jisu went closer to look.",
"Jisu went close and looked."
],
[
"숨이 멈출 정도로 아름다운 그림들이었다.",
"They were paintings so beautiful they took her breath away.",
"They were paintings beautiful to the degree that her breath would stop."
],
[
"온기가 느껴지는 그림들이었다.",
"They were paintings that felt warm.",
"They were paintings in which warmth was felt."
],
[
"그림 속 사람들이 살아있는 것 같았다.",
"The people in the paintings seemed alive."
],
[
"지수가 그림을 보면서 혼자 중얼거렸다.",
"Looking at the paintings, Jisu muttered to herself."
],
[
"'누구 그림이지?'",
"'Whose paintings are these?'"
],
[
"갑자기 뒤에서 목소리가 들렸다.",
"Suddenly she heard a voice behind her.",
"Suddenly a voice was heard from behind."
],
[
"\"내 그림이에요.\"",
"\"They're my paintings.\""
],
[
"지수가 깜짝 놀라서 뒤를 돌아봤다.",
"Jisu was startled and turned around."
],
[
"강하준이었다.",
"It was Kang Hajun."
],
[
"\"죄송해요! 자료 찾으러 왔다가…\"",
"\"I'm sorry! I came to find some materials and...\""
],
[
"지수가 다시 그림을 봤다.",
"Jisu looked at the paintings again."
],
[
"그리고 강하준을 봤다.",
"Then she looked at Kang Hajun."
],
[
"이 차갑고 말이 없는 사람이, 이렇게 따뜻한 그림을 그렸다는 게 잘 믿기지 않았다.",
"She could hardly believe that this cold, quiet man had painted such warm pictures.",
"That this cold, wordless person painted such warm paintings was hard to believe."
],
[
"\"이렇게 아름다운 그림들을 왜 여기 숨겨놨어요?\"",
"\"Why have you hidden such beautiful paintings here?\""
],
[
"강하준이 그림들을 바라봤다.",
"Kang Hajun gazed at the paintings."
],
[
"잠시 동안 아무 말도 없었다.",
"For a while, he said nothing.",
"For a while, there were no words at all."
],
[
"주변이 조용해졌다.",
"Everything around them went quiet."
],
[
"지수는 그 침묵이 어색했다.",
"Jisu felt awkward in that silence.",
"For Jisu, that silence was awkward."
],
[
"\"아무한테도 말하지 마요.\"",
"\"Don't tell anyone.\""
],
[
"그가 나갔다.",
"He left."
],
[
"지수는 혼자 남아서 그림들을 다시 둘러봤다.",
"Left alone, Jisu looked around at the paintings again.",
"Jisu remained alone and looked around at the paintings again."
],
[
"그림 속 여자가 웃고 있었다.",
"The woman in the painting was smiling."
],
[
"왜 숨겨놨을까.",
"Why had he hidden them?"
],
[
"궁금했다.",
"She was curious."
],
[
"그리고 왠지 모르게 신경이 쓰였다.",
"And for some reason, it kept bothering her.",
"And for some unknown reason, her nerves were used on it."
]
],
"w": [
[
"궁금하다",
"to be curious"
],
[
"자료",
"materials, documents"
],
[
"문서 보관실",
"document storage room"
],
[
"세워져 있다",
"to be standing (set up)"
],
[
"가까이",
"close, nearby"
],
[
"숨이 멈추다",
"one's breath stops"
],
[
"온기",
"warmth"
],
[
"느껴지다",
"to be felt"
],
[
"살아있다",
"to be alive"
],
[
"중얼거리다",
"to mutter"
],
[
"목소리",
"voice"
],
[
"깜짝 놀라다",
"to be startled"
],
[
"돌아보다",
"to look back"
],
[
"믿기지 않다",
"to be hard to believe"
],
[
"숨기다",
"to hide"
],
[
"바라보다",
"to gaze at"
],
[
"잠시",
"for a while"
],
[
"침묵",
"silence"
],
[
"어색하다",
"to be awkward"
],
[
"둘러보다",
"to look around"
],
[
"왠지 모르게",
"for some reason"
],
[
"신경이 쓰이다",
"to be bothered by, to keep thinking about"
]
],
"p": [
{
"e": "-지 마요",
"s": "\"아무한테도 말하지 마요.\"",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "먹지 마 그거 상했어"
},
{
"e": "-(으)ㄹ 정도로",
"s": "숨이 멈출 정도로 아름다운 그림들이었다.",
"v": "A2YDpJ89nNw",
"t": "민수가 젤 좋아하는 영화라고도 말하고 염정아랑 문근영 같은 유명한 배우들도 나온다고도 말해서 좀 기대감이 생겼어 (Part 4/4)",
"ev": "처음 시작 부분은 ‘이게 공포영화라고?’ 싶을 정도로 약간 지브리 영화 도입부랑 비슷하다 싶었는데 (계속 보니까) 아니더라?….."
},
{
"e": "-아/어 놓다",
"s": "왜 숨겨놨을까."
}
]
},
"우리 사이, 괜찮지 않아요 5": {
"s": [
[
"다음 날 아침, 지수가 회사 로비를 지나 엘리베이터를 타려고 할 때였다.",
"The next morning, Jisu was crossing the company lobby to take the elevator.",
"It was the next morning, when Jisu passed the company lobby and was about to take the elevator."
],
[
"지수보다 먼저 엘리베이터를 기다리고 있던 어떤 남자와 눈이 마주쳤다.",
"Her eyes met those of a man who was already waiting for the elevator.",
"Her eyes met with a certain man who had been waiting for the elevator before Jisu."
],
[
"1년 전에 헤어진 전 남자친구 서준이었다.",
"It was Seojun, the ex-boyfriend she had broken up with a year ago."
],
[
"엘리베이터 문이 열렸는데도 지수는 그 자리에서 꼼짝할 수 없었다.",
"Even though the elevator door opened, Jisu couldn't move from that spot."
],
[
"머릿속이 혼란스러웠다.",
"Her mind was in chaos.",
"The inside of her head was confused."
],
[
"어느 날 갑자기 이유도 제대로 말하지 않고 헤어지자고 했던 이 사람을 지수는 지금 어떻게 대해야 할지 몰랐다.",
"One day he had suddenly said they should break up, without even properly giving a reason, and now Jisu didn't know how to treat him.",
"Jisu now did not know how she should treat this person who one day suddenly, without properly saying even a reason, said let's break up."
],
[
"\"오랜만이다.\" 서준이 웃으면서 말했다.",
"\"Long time no see,\" Seojun said with a smile.",
"\"It's been a long time,\" Seojun said while smiling."
],
[
"지수는 웃지 않았다.",
"Jisu didn't smile."
],
[
"\"어, 오랜만이네. 우리 회사엔 무슨 일로?\"",
"\"Yeah, it's been a while. What brings you to our company?\""
],
[
"\"나 이번에 이 회사에 컨설팅 들어왔어. 한 달 동안 여기서 일해.\"",
"\"I came to this company for a consulting job this time. I'll be working here for a month.\""
],
[
"한 달.",
"A month."
],
[
"지수는 속으로 한숨을 쉬었다.",
"Jisu sighed inwardly."
],
[
"한 달이나 이 사람 얼굴을 봐야 한다는 게 너무 싫었다.",
"She really hated that she'd have to see this person's face for a whole month.",
"The fact that she had to see this person's face for as much as a month was so hateful."
],
[
"그 때 뒤에서 강하준이 걸어왔다.",
"Just then, Kang Hajun walked up from behind."
],
[
"서준이 강하준을 보고 먼저 인사를 했다.",
"Seojun saw Kang Hajun and greeted him first."
],
[
"\"안녕하십니까, 대표님\"",
"\"Good morning, sir.\"",
"\"Hello, CEO.\""
],
[
"\"네, 안녕하세요\"",
"\"Yes, hello.\""
],
[
"강하준의 목소리는 언제나 그렇듯이 차가웠다.",
"As always, Kang Hajun's voice was cold."
],
[
"강하준이 지수를 봤다.",
"Kang Hajun looked at Jisu."
],
[
"지수는 표정 관리를 못 하고 있었다.",
"Jisu couldn't hide her expression.",
"Jisu was not managing her facial expression."
],
[
"눈동자는 불안했고 얼굴은 굳어 있었다.",
"Her eyes were uneasy and her face was stiff."
],
[
"강하준은 그걸 봤지만 아무 말도 하지 않았다.",
"Kang Hajun saw that, but he didn't say anything."
],
[
"그날 지수는 하루 종일 모니터가 눈에 안 들어왔다.",
"All day, Jisu couldn't focus on her monitor.",
"That day, for the whole day, the monitor did not come into Jisu's eyes."
],
[
"화면을 보면서도 머릿속에는 온통 다른 생각들뿐이었다.",
"Even while looking at the screen, her head was full of other thoughts."
],
[
"지수는 아직도 서준이 왜 헤어지자고 했는지 모른다.",
"Jisu still doesn't know why Seojun wanted to break up."
],
[
"분명 서로 사랑하고 있다고 생각했고 영원할 거라고 믿었다.",
"She had been sure they loved each other, and she had believed it would last forever."
],
[
"헤어진 후 힘들었던 날이 머릿속에 계속 떠올랐다.",
"The hard days after their breakup kept coming back to her."
],
[
"이 남자는 왜 이제 와서 내 앞에 나타난 걸까?",
"Why has this man shown up in front of me now?"
]
],
"w": [
[
"로비",
"lobby"
],
[
"눈이 마주치다",
"eyes meet"
],
[
"헤어지다",
"to break up"
],
[
"전 남자친구",
"ex-boyfriend"
],
[
"꼼짝할 수 없다",
"cannot move at all"
],
[
"혼란스럽다",
"to be confused"
],
[
"제대로",
"properly"
],
[
"대하다",
"to treat (a person)"
],
[
"오랜만이다",
"it's been a long time"
],
[
"컨설팅",
"consulting"
],
[
"한숨을 쉬다",
"to sigh"
],
[
"인사를 하다",
"to greet"
],
[
"언제나 그렇듯이",
"as always"
],
[
"표정 관리",
"controlling one's expression"
],
[
"눈동자",
"eyes, pupils"
],
[
"불안하다",
"to be uneasy"
],
[
"굳다",
"to harden, to stiffen"
],
[
"하루 종일",
"all day"
],
[
"온통",
"entirely"
],
[
"영원하다",
"to be forever"
],
[
"떠오르다",
"to come to mind"
],
[
"나타나다",
"to appear"
]
],
"p": [
{
"e": "-는데도",
"s": "엘리베이터 문이 열렸는데도 지수는 그 자리에서 꼼짝할 수 없었다."
},
{
"e": "-다는 게",
"s": "한 달이나 이 사람 얼굴을 봐야 한다는 게 너무 싫었다."
},
{
"e": "-(으)면서",
"s": "\"오랜만이다.\" 서준이 웃으면서 말했다.",
"v": "yub5cU9E3oI",
"t": "어제 가족들이랑 다 같이 햄버거를 시켜서 먹었는데 엘리스가 또 햄버거를 다 안 먹고 남긴 거야",
"ev": "그래서 엄마가 엘리스한테 막 짜증내면서 왜 음식을 다 안 먹고 남기냐고 했어."
}
]
},
"우리 사이, 괜찮지 않아요 6": {
"s": [
[
"며칠이 지났다.",
"A few days passed."
],
[
"공교롭게도 서준은 지수와 같은 층에서 일을 했다.",
"As luck would have it, Seojun worked on the same floor as Jisu."
],
[
"지수는 서준을 최대한 피하려고 했다.",
"Jisu tried to avoid Seojun as much as possible."
],
[
"사무실에서 서준이 말을 걸면 짧게 대답하고 자리를 피했다.",
"When Seojun spoke to her at the office, she answered briefly and walked away.",
"When Seojun started talking at the office, she answered briefly and avoided the spot."
],
[
"그게 지수가 할 수 있는 최선이었다.",
"That was the best she could do."
],
[
"어느 날 점심시간에 지수는 옥상으로 올라갔다.",
"One day at lunchtime, Jisu went up to the rooftop."
],
[
"팀원들이 같이 밥을 먹자고 했지만 지수는 혼자 밥을 먹는 게 좋았다.",
"Her teammates asked her to eat together, but Jisu liked eating alone.",
"Her teammates said let's eat together, but for Jisu, eating alone was good."
],
[
"가끔은 아무도 없는 곳에서 쉬고 싶었다.",
"Sometimes she wanted to rest somewhere with nobody around."
],
[
"그런데 강하준이 거기 있었다.",
"But Kang Hajun was there."
],
[
"혼자 도시락을 먹고 있었다.",
"He was eating a packed lunch alone."
],
[
"'뭐야? 회사 대표가 혼자 옥상에서 도시락을 먹는다고?'",
"'What? The CEO is eating a packed lunch alone on the roof?'",
"'What? You're saying the company CEO eats a packed lunch alone on the roof?'"
],
[
"지수는 이 광경이 너무 낯설었다.",
"This sight felt very strange to Jisu."
],
[
"두 사람이 서로를 봤다.",
"The two of them looked at each other."
],
[
"\"맛있게 드세요. 제가 다른 데로 갈게요.\" 지수가 말했다.",
"\"Enjoy your meal. I'll go somewhere else,\" Jisu said.",
"\"Please eat deliciously. I will go to another place,\" Jisu said."
],
[
"\"여기 넓어요.\" 강하준이 말했다.",
"\"There's plenty of room here,\" Kang Hajun said.",
"\"It's wide here,\" Kang Hajun said."
],
[
"지수는 멀리 떨어져 앉았다.",
"Jisu sat far away from him."
],
[
"두 사람이 말없이 밥을 먹었다.",
"The two of them ate without a word."
],
[
"어색했다.",
"It was awkward."
],
[
"그런데 이상하게, 그 침묵이 불편하지 않았다.",
"But strangely, the silence wasn't uncomfortable."
],
[
"사무실에서 다른 사람들과 억지로 웃으며 대화하는 것보다 오히려 편했다.",
"It was actually more comfortable than forcing smiles and chatting with people at the office."
],
[
"\"손서준씨 알아요?\" 강하준이 갑자기 물었다.",
"\"Do you know Son Seojun?\" Kang Hajun suddenly asked."
],
[
"지수가 젓가락질을 멈췄다.",
"Jisu stopped moving her chopsticks."
],
[
"\"네…아는 사람이에요.\"",
"\"Yes... he's someone I know.\""
],
[
"\"많이 힘들어 보였어요. 며칠 동안.\"",
"\"You looked like you were having a hard time. These past few days.\"",
"\"You looked very tired. For several days.\""
],
[
"지수가 강하준을 봤다.",
"Jisu looked at Kang Hajun."
],
[
"강하준은 지수를 보지 않고 도시락만 쳐다보면서 먹었다.",
"Without looking at her, Kang Hajun ate, staring only at his lunch."
],
[
"\"괜찮아요.\" 지수가 말했다.",
"\"I'm okay,\" Jisu said."
],
[
"\"그 말은 괜찮지 않을 때 하는 말이에요.\" 강하준이 조용히 말했다.",
"\"That's what people say when they're not okay,\" Kang Hajun said quietly.",
"\"Those words are words you say when you are not okay,\" Kang Hajun said quietly."
],
[
"지수는 아무 말도 하지 못했다.",
"Jisu couldn't say anything."
],
[
"맞는 말이었다.",
"He was right.",
"They were correct words."
],
[
"지수 자신도 알고 있었다.",
"Jisu knew it herself."
],
[
"괜찮지 않다는 걸.",
"That she wasn't okay."
],
[
"그냥 괜찮다고 말하는 게 편해서 그렇게 말하고 있었다는 걸.",
"That she had just been saying it because saying she was okay was easier."
],
[
"바람이 불었다.",
"The wind blew."
],
[
"지수는 하늘을 봤다.",
"Jisu looked at the sky."
]
],
"w": [
[
"공교롭게도",
"as luck would have it"
],
[
"층",
"floor"
],
[
"최대한",
"as much as possible"
],
[
"피하다",
"to avoid"
],
[
"말을 걸다",
"to speak to someone"
],
[
"최선",
"the best one can do"
],
[
"옥상",
"rooftop"
],
[
"팀원",
"teammate"
],
[
"도시락",
"packed lunch"
],
[
"광경",
"sight, scene"
],
[
"낯설다",
"to be unfamiliar"
],
[
"넓다",
"to be wide, spacious"
],
[
"떨어져 앉다",
"to sit apart"
],
[
"말없이",
"without a word"
],
[
"불편하다",
"to be uncomfortable"
],
[
"억지로",
"by force, unwillingly"
],
[
"오히려",
"rather, in fact"
],
[
"편하다",
"to be comfortable"
],
[
"젓가락질",
"using chopsticks"
],
[
"쳐다보다",
"to stare at"
],
[
"바람이 불다",
"the wind blows"
]
],
"p": [
{
"e": "-(으)ㄹ 때",
"s": "\"그 말은 괜찮지 않을 때 하는 말이에요.\"",
"v": "z17MG6ybAbk",
"t": "S037 배우는 연기를 잘 해야 돼요.",
"ev": "요즘에는 여행갈 때 종이 지도가 없어도 돼요."
},
{
"e": "-아/어 보이다",
"s": "\"많이 힘들어 보였어요. 며칠 동안.\"",
"v": "7ATCg2jnxRY",
"t": "토를 하고 나니까 속이 좀 시원해졌어요 (Part 2/2)",
"ev": "민수가 운동을 하고 나니까 기분이 좋아 보였어요."
},
{
"e": "-고 싶었다",
"s": "가끔은 아무도 없는 곳에서 쉬고 싶었다.",
"v": "5Xb6YVbz3zA",
"t": "수영을 배우고 싶어요 (Part 2/2)",
"ev": "어제 갑자기 짜장면이 너무 먹고 싶었어요. 그래서 한국 식당에 갔어요."
}
]
},
"우리 사이, 괜찮지 않아요 7": {
"s": [
[
"퇴근 시간에 지수가 엘리베이터를 기다리고 있었다.",
"After work, Jisu was waiting for the elevator."
],
[
"그 때 서준이 엘리베이터 쪽으로 걸어왔다.",
"Just then, Seojun walked toward the elevator."
],
[
"지수의 표정이 굳어졌다.",
"Jisu's face stiffened."
],
[
"\"지수야, 우리 얘기 좀 할까? 잠깐이면 돼\"",
"\"Jisu, can we talk? It'll only take a moment.\"",
"\"Jisu, shall we talk a little? If it's a moment, that's enough.\""
],
[
"\"나 바빠.\" 지수가 말했다.",
"\"I'm busy,\" Jisu said."
],
[
"물론 바쁘지 않았다.",
"Of course, she wasn't busy."
],
[
"간신히 지운 과거로 다시 돌아가고 싶지 않았다.",
"She didn't want to go back to a past she had barely managed to erase."
],
[
"\"딱 5분만.\" 서준이 말했다.",
"\"Just five minutes,\" Seojun said."
],
[
"지수가 대답하지 않았다.",
"Jisu didn't answer."
],
[
"서준은 그걸 허락으로 받아들이고 지수 옆에 서서 말했다.",
"Seojun took that as a yes, stood next to her, and said:"
],
[
"\"나 다시 시작하고 싶어.\"",
"\"I want to start over.\""
],
[
"엘리베이터 문이 열렸다.",
"The elevator door opened."
],
[
"지수가 들어갔다.",
"Jisu got in."
],
[
"서준도 따라 들어왔다.",
"Seojun followed her in."
],
[
"\"지수야…\"",
"\"Jisu...\""
],
[
"\"됐어. 다 끝난 일이잖아.\" 지수가 말했다.",
"\"Forget it. It's all over,\" Jisu said.",
"\"It's done. It's a thing that's all finished, you know,\" Jisu said."
],
[
"지수의 목소리는 차가웠다.",
"Jisu's voice was cold."
],
[
"서준은 어떤 말을 하려고 하다가 한숨을 쉬며 입을 닫았다.",
"Seojun was about to say something, but he sighed and closed his mouth."
],
[
"문이 열렸다.",
"The door opened."
],
[
"지수가 나갔다.",
"Jisu walked out."
],
[
"뒤를 돌아보지 않았다.",
"She didn't look back."
],
[
"건물 밖으로 나오니까 11월 밤공기가 차가웠다.",
"When she stepped outside, the November night air was cold.",
"As she came outside the building, she found the November night air cold."
],
[
"지수가 크게 숨을 들이쉬었다.",
"Jisu took a deep breath."
],
[
"기분이 이상했다.",
"She felt strange."
],
[
"슬프지 않았다.",
"She wasn't sad."
],
[
"더 이상 답답하지도 않았다.",
"She didn't feel stifled anymore either."
],
[
"오히려 몸이 가벼웠다.",
"In fact, her body felt light."
],
[
"오랫동안 들고 있던 무거운 걸 내려놓은 것 같은 느낌이었다.",
"It felt like she had put down something heavy she'd been carrying for a long time."
],
[
"그 시각, 서준은 회사 근처 작은 술집 구석 자리에 혼자 앉아 있었다.",
"At that moment, Seojun was sitting alone in a corner seat of a small bar near the company."
],
[
"한 모금도 마시지 않은 맥주잔을 두 손으로 잡고만 있었다.",
"He was just holding, in both hands, a glass of beer he hadn't taken a sip of."
],
[
"형이 떠난 건 7년 전이었다.",
"It was seven years ago that his older brother left."
],
[
"교통사고였다.",
"It was a car accident."
],
[
"모두에게 너무 갑작스러운 일이었다.",
"It was so sudden for everyone."
],
[
"어머니는 한 달 동안 방에서 나오지 않았고, 아버지는 웃지 않았다.",
"His mother didn't come out of her room for a month, and his father didn't smile."
],
[
"형의 죽음은 서준에게 슬픔보다 압박감을 주었다.",
"His brother's death gave Seojun more pressure than sadness."
],
[
"'니 형이 되어줘.'",
"'Take your brother's place for us.'",
"'Become your older brother for us.'"
],
[
"아무도 서준에게 그 말을 하지 않았다.",
"No one said that to Seojun."
],
[
"그러나 서준은 자기가 무엇을 해야 하는지 알았다.",
"But Seojun knew what he had to do."
],
[
"서준은 원래 건축학과였다.",
"Seojun was originally an architecture major."
],
[
"공간을 설계하는 게 좋았다.",
"He liked designing spaces."
],
[
"사람들이 살아가는 장소를 만드는 일이 의미 있다고 생각했다.",
"He thought making places where people live was meaningful."
],
[
"그런데 형이 죽은 후, 그 꿈이 사치처럼 느껴지기 시작했다.",
"But after his brother died, that dream began to feel like a luxury."
],
[
"원래 부모님이 기대했던 건 서준이 아니라, 형이었다.",
"Originally, the one his parents had hopes for was not Seojun, but his brother."
],
[
"MBA를 따고 막 컨설팅 회사에 들어간 형.",
"His brother, who had gotten an MBA and just joined a consulting firm."
],
[
"이제 집안을 일으킬 형.",
"The brother who would now lift up the family."
],
[
"그러나 이제 형은 없다.",
"But now his brother was gone.",
"But now his brother does not exist."
],
[
"서준이 그 자리를 채워야 했다.",
"Seojun had to fill that place."
],
[
"그래서 건축을 포기했다.",
"So he gave up architecture."
],
[
"형처럼 MBA를 땄다.",
"Like his brother, he got an MBA."
],
[
"그리고 형처럼 컨설팅 회사에 들어갔다.",
"And like his brother, he joined a consulting firm."
],
[
"부모님이 조금씩 웃기 시작했다.",
"His parents began to smile little by little."
],
[
"이제 부모님은 서준에게 기대를 하기 시작했다.",
"Now his parents began to put their hopes on Seojun."
],
[
"지수를 만난 건 그 즈음이었다.",
"It was around then that he met Jisu."
],
[
"서준은 지수랑 있을 때만 숨이 쉬어졌다.",
"Seojun could breathe only when he was with Jisu.",
"Seojun's breath came only when he was with Jisu."
],
[
"지수는 서준에게 형 얘기도, 집안 얘기도 묻지 않았다.",
"Jisu didn't ask him about his brother or his family."
],
[
"그냥 옆에 있었다.",
"She was just there beside him."
],
[
"그게 좋았다.",
"He liked that."
],
[
"그런데 어느 순간부터 그 편안함이 두려워졌다.",
"But at some point, that comfort began to scare him."
],
[
"내가 다른 사람에게 이렇게 기대도 되나.",
"Is it okay for me to lean on someone like this?"
],
[
"이렇게 행복해도 되나.",
"Is it okay to be this happy?"
],
[
"나는 성공해야 되는데.",
"I have to succeed, though."
],
[
"결국 서준은 도망쳤다.",
"In the end, Seojun ran away."
],
[
"이유도 말하지 않고.",
"Without even saying why."
],
[
"변명도 없이.",
"Without any excuse."
],
[
"그냥 헤어지자고 했다.",
"He just said they should break up."
],
[
"이해할 수 없다는 지수의 표정을 지금도 기억한다.",
"Even now he remembers the look on Jisu's face, the look that said she couldn't understand."
],
[
"서준이 맥주잔을 들었다.",
"Seojun lifted his beer glass."
],
[
"한 모금 마셨다.",
"He took a sip."
],
[
"맥주가 더 이상 차갑지 않았다.",
"The beer was no longer cold."
],
[
"늦었다는 걸 알고 있었다.",
"He knew it was too late."
],
[
"알면서도 지수 옆에 있고 싶었다.",
"Even knowing that, he wanted to be by Jisu's side."
],
[
"서준은 자기가 지수한테 돌아가고 싶은 건지, 아니면 그 편안함으로 돌아가고 싶은 건지 혼란스러웠다.",
"Seojun was confused about whether he wanted to go back to Jisu or back to that comfort."
],
[
"잔을 내려놓았다.",
"He set the glass down."
],
[
"11월의 밤은 너무 쓸쓸했다.",
"The November night was so lonely."
]
],
"w": [
[
"퇴근",
"leaving work"
],
[
"굳어지다",
"to stiffen"
],
[
"간신히",
"barely"
],
[
"지우다",
"to erase"
],
[
"과거",
"the past"
],
[
"허락",
"permission"
],
[
"받아들이다",
"to accept"
],
[
"따라 들어오다",
"to follow in"
],
[
"밤공기",
"night air"
],
[
"숨을 들이쉬다",
"to breathe in"
],
[
"답답하다",
"to feel stifled"
],
[
"내려놓다",
"to put down"
],
[
"구석 자리",
"corner seat"
],
[
"한 모금",
"one sip"
],
[
"맥주잔",
"beer glass"
],
[
"교통사고",
"car accident"
],
[
"갑작스럽다",
"to be sudden"
],
[
"죽음",
"death"
],
[
"압박감",
"pressure"
],
[
"건축학과",
"architecture major"
],
[
"설계하다",
"to design"
],
[
"의미 있다",
"to be meaningful"
],
[
"사치",
"luxury"
],
[
"기대하다",
"to expect, to hope"
],
[
"집안",
"family"
],
[
"일으키다",
"to raise up"
],
[
"포기하다",
"to give up"
],
[
"즈음",
"around that time"
],
[
"편안함",
"comfort"
],
[
"두렵다",
"to be afraid"
],
[
"기대다",
"to lean on"
],
[
"성공하다",
"to succeed"
],
[
"도망치다",
"to run away"
],
[
"변명",
"excuse"
],
[
"쓸쓸하다",
"to be lonely"
]
],
"p": [
{
"e": "-(으)ㄹ까?",
"s": "\"지수야, 우리 얘기 좀 할까? 잠깐이면 돼\"",
"v": "qQyOSsu02p8",
"t": "헤어지자는 말이야 (Part 1/3)",
"ev": "\"우리 이제 그만할까?\" \"무슨 말이야?\" \"헤어지자는 말이야.\""
},
{
"e": "~처럼",
"s": "형처럼 MBA를 땄다."
},
{
"e": "-(으)ㄴ 것 같다",
"s": "오랫동안 들고 있던 무거운 걸 내려놓은 것 같은 느낌이었다.",
"v": "MOG9bBdz4Ik",
"t": "민수가 젤 좋아하는 영화라고도 말하고 염정아랑 문근영 같은 유명한 배우들도 나온다고도 말해서 좀 기대감이 생겼어 (Part 3/4)",
"ev": "아,나도 그 영화 OST 좋다고 들은 것 같아."
},
{
"e": "-(으)면서도",
"s": "알면서도 지수 옆에 있고 싶었다."
}
]
},
"시어머니와 주방 청소 1": {
"s": [
["어머니: 민지야, 식초 냄새(가) 나네.", "Minji, it smells like vinegar.", "Minji, a vinegar smell is coming out."],
["민지: 네, 어머니. 지금 청소하고 있어요.", "Yes, Mother. I'm cleaning right now."],
["어머니: 어, 물 끓였네. 나 커피 한 잔 마셔야겠다.", "Oh, you boiled some water. I think I'll have a cup of coffee.", "Oh, you boiled water. I must drink one cup of coffee."],
["민지: 어머니, 마시지 마세요! 그거 식초물이에요.", "Mother, please don't drink it! That's vinegar water."],
["어머니: 아이고, 식초(를) 마실 뻔했네. 포트에 식초는 왜 넣었어?", "Oh my, I almost drank vinegar. Why did you put vinegar in the kettle?"],
["민지: 식초(를) 넣고 끓여야 포트가 깨끗해져요.", "The kettle only gets clean if you boil it with vinegar.", "Only if you put in vinegar and boil it does the kettle become clean."],
["어머니: 그래? 그럼 이 물(은) 버려야겠다.", "Really? Then I'd better throw this water out."],
["민지: 버리지 마세요! 여기 큰 그릇에 부으면 돼요.", "Please don't throw it out! Just pour it into this big bowl.", "Don't throw it out! If you pour it into the big bowl here, it's fine."],
["어머니: 이걸로 뭐 하려고?", "What are you going to do with this?"],
["민지: 식으면 싱크대 위쪽 문(을) 닦으려고요.", "When it cools down, I'm going to wipe the upper cabinet doors."],
["어머니: 그 높은 데까지? 내가 할게.", "All the way up there? I'll do it."],
["민지: 아니에요, 앉아 계세요. 금방 끝나요.", "No, no, please stay seated. It'll be done in no time."]
],
"w": [
["식초", "vinegar"],
["냄새(가) 나다", "to smell (of)"],
["청소하다", "to clean"],
["끓이다", "to boil"],
["포트", "electric kettle"],
["식초물", "vinegar water"],
["마시다", "to drink"],
["-(으)ㄹ 뻔했다", "almost did"],
["깨끗해지다", "to get clean"],
["버리다", "to throw away"],
["그릇", "bowl, dish"],
["붓다", "to pour"],
["식다", "to cool down"],
["싱크대", "sink, kitchen counter"],
["위쪽 문", "upper door (cabinet)"],
["닦다", "to wipe"],
["높은 데", "a high place"],
["앉아 계세요", "please stay seated (honorific)"],
["금방", "in a moment, right away"],
["끝나다", "to be finished"]
],
"p": [
{
"e": "-지 마세요 / -지 마 (don't)",
"s": "어머니, 마시지 마세요!"
},
{
"e": "-(으)ㄹ 뻔했다 / -(으)ㄹ 뻔했어 (almost)",
"s": "아이고, 식초(를) 마실 뻔했네."
}
]
},
"시어머니와 주방 청소 2": {
"s": [
["어머니: 이거 시금치 데친 물이지? 내가 버릴게.", "This is the water from blanching spinach, right? I'll throw it out."],
["민지: 어머니, 버리지 마세요! 그 물(로) 후드(를) 닦으려고요.", "Mother, please don't throw it out! I'm going to wipe the hood with that water."],
["어머니: 시금치 물로? 후드는 세제로 닦아야지. 기름때가 얼마나 심한데.", "With spinach water? You should clean a hood with detergent. The grease is so bad!", "With spinach water? A hood, you must wipe with detergent. How serious the grease is!"],
["민지: 세제 안 써도 돼요. 이 물에 베이킹소다(를) 한 스푼 넣으면 돼요.", "You don't need detergent. Just add a spoonful of baking soda to this water.", "Even if I don't use detergent, it's fine. If you put one spoon of baking soda in this water, it's fine."],
["어머니: 그걸로 기름때가 닦여? 이리 줘. 내가 해 볼게.", "The grease comes off with that? Give it here. Let me try."],
["어머니: 어머, 진짜 깨끗해졌네!", "Oh my, it's really clean now!"],
["민지: 네, 진짜 잘 닦여요.", "Yes, the grease comes off really well."],
["어머니: 다음엔 나도 시금치 데친 물(은) 안 버려야겠다.", "Next time I'd better not throw out the spinach water either.", "Next time, I too must not throw away the blanched spinach water."],
["어머니: 어, 근데 이 행주(에서) 식초 냄새가 나네.", "Oh, by the way, this dishcloth smells like vinegar.", "Oh, but a vinegar smell is coming from this dishcloth."],
["민지: 베란다 건조대에 널려고요. 햇빛에 말려야 냄새가 안 나요.", "I'm going to hang it on the drying rack on the balcony. It only stops smelling once it dries in the sun.", "I'm going to hang it on the balcony drying rack. Only if I dry it in sunlight does the smell not come out."],
["어머니: 이제 청소 다 끝났지? 그럼 나 커피 마셔도 돼?", "The cleaning is all done now, right? Then can I have my coffee?"],
["민지: 아, 맞다! 잠깐만요, 새 물(로) 금방 끓일게요.", "Oh, right! Just a moment, I'll boil fresh water right away."]
],
"w": [
["시금치", "spinach"],
["데치다", "to blanch"],
["버리다", "to throw away"],
["후드", "range hood"],
["닦다 / 닦이다", "to wipe / to come off by wiping"],
["세제", "detergent"],
["기름때", "grease stains"],
["심하다", "to be severe, bad"],
["베이킹소다", "baking soda"],
["한 스푼", "one spoonful"],
["넣다", "to put in"],
["이리 줘", "give it here"],
["-아/어 보다", "to try ~ing"],
["깨끗해지다", "to get clean"],
["행주", "dishcloth"],
["식초 냄새가 나다", "to smell of vinegar"],
["베란다", "balcony"],
["건조대", "drying rack"],
["널다", "to hang out (to dry)"],
["햇빛", "sunlight"],
["말리다", "to dry"],
["끝나다", "to be finished"],
["새 물", "fresh water"],
["끓이다", "to boil"]
],
"p": [
{
"e": "-지 마세요 / -지 마 (don't)",
"s": "어머니, 버리지 마세요!"
},
{
"e": "-(으)려고요 / -(으)려고 (I'm going to)",
"s": "그 물(로) 후드(를) 닦으려고요."
}
]
},
"순두부 식당에서 1": {
"s": [
[
"안녕하세요. 예약하셨어요?",
"Host: Hello. Did you make a reservation?"
],
[
"아니요, 예약은 안 했어요.",
"James: No, I didn't make a reservation."
],
[
"몇 분이세요?",
"Host: How many in your party?"
],
[
"두 명이요.",
"James: Two people."
],
[
"지금 자리가 다 차서 10분 정도 기다리셔야 해요. 괜찮으세요?",
"Host: We're full right now, so you'll have to wait about 10 minutes. Is that okay?"
],
[
"네, 괜찮아요.",
"James: Sure, that's fine."
],
[
"성함이 어떻게 되세요?",
"Host: May I have your name?"
],
[
"제임스요.",
"James: It's James."
],
[
"자리 나면 불러 드릴게요.",
"Host: I'll call you when a table opens up."
],
[
"네, 감사합니다.",
"James: Okay, thank you."
],
[
"안녕하세요. 음료는 뭘로 드릴까요?",
"Waiter: Hello. What can I get you to drink?"
],
[
"저는 물 주세요. 얼음은 빼고 주세요.",
"James: Water for me, please. No ice."
],
[
"저는 따뜻한 보리차 주세요.",
"Friend: I'll have a warm barley tea, please."
],
[
"네, 금방 가져다 드릴게요. 메뉴 천천히 보세요.",
"Waiter: Sure, I'll bring them right out. Take your time with the menu."
],
[
"결정했어?",
"James: Did you decide?"
],
[
"응, 난 순두부 콤보로 할래. 너는?",
"Friend: Yeah, I'm getting the sundubu combo. What about you?"
],
[
"나도 순두부 콤보 할게. 그럼 주문할까?",
"James: Same here, the sundubu combo. Shall we order then?"
],
[
"응, 주문하자.",
"Friend: Yeah, let's order."
],
[
"주문하시겠어요?",
"Waiter: Are you ready to order?"
],
[
"순두부 콤보 두 개 주세요.",
"James: Two sundubu combos, please."
],
[
"순두부는 해물, 김치, 소고기, 야채 중에 어떤 걸로 하시겠어요?",
"Waiter: For the sundubu, which would you like: seafood, kimchi, beef, or vegetable?"
],
[
"저는 해물로 할게요.",
"James: I'll have the seafood."
],
[
"저는 김치로 할게요.",
"Friend: I'll have the kimchi."
],
[
"콤보에는 고기가 같이 나와요. 돼지 불고기, 제육볶음, 소불고기, 보쌈 중에 고르실 수 있어요.",
"Waiter: The combo comes with meat. You can choose pork bulgogi, spicy stir-fried pork, beef bulgogi, or bossam."
],
[
"저는 소불고기요.",
"James: Beef bulgogi for me."
],
[
"저는 보쌈으로 할게요.",
"Friend: I'll have the bossam."
],
[
"밥은 백미로 드릴까요, 잡곡밥으로 드릴까요?",
"Waiter: Would you like white rice or multigrain rice?"
],
[
"저는 백미요. 흰쌀밥이요.",
"James: White rice for me. Plain white rice."
],
[
"저는 잡곡밥으로 주세요.",
"Friend: Multigrain rice for me, please."
],
[
"맵기는 순한 맛, 보통 맛, 조금 매운 맛, 아주 매운 맛이 있어요.",
"Waiter: For spice level, we have mild, medium, a little spicy, and very spicy."
],
[
"저는 보통으로 해 주세요.",
"James: Medium for me, please."
],
[
"저는 조금 맵게 해 주세요.",
"Friend: For me, make it a little spicy, please."
]
],
"w": [
[
"예약하다",
"to make a reservation"
],
[
"예약은 안 했어요",
"I didn't make one"
],
[
"분",
"person (polite)"
],
[
"명",
"people (counting)"
],
[
"자리",
"seat, table"
],
[
"다 차다",
"to be all full"
],
[
"-아/어서",
"so, because"
],
[
"10분 정도",
"about 10 minutes"
],
[
"기다리다",
"to wait"
],
[
"성함",
"name (polite)"
],
[
"이름",
"name"
],
[
"자리(가) 나다",
"a table opens up"
],
[
"-(으)면",
"when, if"
],
[
"부르다",
"to call"
],
[
"음료 [음뇨]",
"drinks"
],
[
"얼음",
"ice"
],
[
"빼다",
"to leave out"
],
[
"따뜻하다",
"warm"
],
[
"보리차",
"barley tea"
],
[
"금방",
"soon, right away"
],
[
"가져다 드리다",
"to bring (polite)"
],
[
"천천히",
"slowly, take your time"
],
[
"결정하다",
"to decide"
],
[
"N(으)로 할래",
"I'll go with N"
],
[
"나도",
"me too"
],
[
"-(으)ㄹ게",
"I'll …"
],
[
"-(으)ㄹ까?",
"shall we…?"
],
[
"-자",
"let's …"
],
[
"반말",
"casual speech"
],
[
"존댓말",
"polite speech"
],
[
"-(으)셨어요?",
"did you…? (polite)"
],
[
"주문하다",
"to order"
],
[
"-(으)시겠어요?",
"would you…? (polite)"
],
[
"콤보",
"combo"
],
[
"한 개 · 두 개",
"one · two (items)"
],
[
"해물",
"seafood"
],
[
"김치",
"kimchi"
],
[
"소고기",
"beef"
],
[
"야채",
"vegetables"
],
[
"A, B, C 중에",
"among A, B, C"
],
[
"어떤 거",
"which one"
],
[
"돼지 불고기",
"pork bulgogi"
],
[
"제육볶음",
"spicy stir-fried pork"
],
[
"소불고기",
"beef bulgogi"
],
[
"보쌈",
"boiled pork slices"
],
[
"고르다",
"to choose"
],
[
"같이 나오다",
"to come with"
],
[
"밥",
"rice, meal"
],
[
"백미",
"white rice"
],
[
"흰쌀밥",
"white rice (everyday word)"
],
[
"잡곡밥",
"multigrain rice"
],
[
"맵기",
"spice level"
],
[
"순한 맛",
"mild"
],
[
"보통 맛",
"medium"
],
[
"조금 매운 맛",
"a little spicy"
],
[
"아주 매운 맛",
"very spicy"
],
[
"순하다",
"to be mild"
],
[
"맵다",
"to be spicy"
],
[
"-게 해 주세요",
"make it …, please"
]
],
"p": [
{
"e": "-(으)시겠어요? (would you…? polite)",
"s": "주문하시겠어요?",
"v": "TJon_61rQ2M",
"t": "상황별 미국 식당 1 순두부 식당 (Part 3/4)",
"ev": "주문하시겠어요?"
},
{
"e": "N(으)로 할게요 (I'll have N)",
"s": "저는 해물로 할게요.",
"v": "TJon_61rQ2M",
"t": "상황별 미국 식당 1 순두부 식당 (Part 3/4)",
"ev": "저는 해물로 할게요."
},
{
"e": "N은/는 빼고 주세요 (without N, please)",
"s": "얼음은 빼고 주세요.",
"v": "SYvnJEyFeG0",
"t": "상황별 미국 식당 1 순두부 식당 (Part 2/4)",
"ev": "얼음은 빼고 주세요."
},
{
"e": "-게 해 주세요 (make it …, please)",
"s": "저는 조금 맵게 해 주세요.",
"v": "EnGlIROnBnQ",
"t": "상황별 미국 식당 1 순두부 식당 (Part 4/4)",
"ev": "저는 조금 맵게 해 주세요."
}
]
},
"중국집에서 1": {
"s": [
[
"안녕하세요. 예약하셨어요?",
"Host: Hello. Did you make a reservation?"
],
[
"네, 6시에 예약했어요. 제임스라는 이름으로요.",
"James: Yes, I have a reservation at 6, under the name James."
],
[
"확인했습니다. 두 분이시죠? 이쪽으로 오세요.",
"Host: Got it. Two of you, right? This way, please."
],
[
"안녕하세요. 음료는 뭘로 드릴까요?",
"Waiter: Hello. What can I get you to drink?"
],
[
"따뜻한 보리차 있어요?",
"James: Do you have warm barley tea?"
],
[
"죄송해요, 보리차는 없어요. 물이랑 콜라, 사이다는 있어요.",
"Waiter: Sorry, we don't have barley tea. We have water, cola, and Sprite."
],
[
"그럼 그냥 물 주세요.",
"James: Then just water, please."
],
[
"저는 콜라 주세요.",
"Friend: I'll have a cola, please."
],
[
"네, 금방 가져다 드릴게요. 메뉴 천천히 보세요.",
"Waiter: Sure, I'll bring them right out. Take your time with the menu."
],
[
"결정했어?",
"James: Did you decide?"
],
[
"응, 나는 짬뽕 먹을래. 너는?",
"Friend: Yeah, I'm going to have jjamppong. What about you?"
],
[
"나도 짬뽕. 탕수육도 하나 주문할까? 탕수육은 내가 낼게.",
"James: Jjamppong for me too. Should we get a tangsuyuk too? I'll pay for the tangsuyuk."
],
[
"좋아, 그러자. 고마워, 다음엔 내가 살게.",
"Friend: Sounds good, let's do it. Thanks, next time it's on me."
],
[
"주문하시겠어요?",
"Waiter: Are you ready to order?"
],
[
"짬뽕 두 개랑 탕수육 하나 주세요.",
"James: Two jjamppong and one tangsuyuk, please."
],
[
"짬뽕은 맵기를 1에서 5까지 고르실 수 있어요. 1이 제일 순하고 5가 제일 매워요.",
"Waiter: For the jjamppong, you can choose a spice level from 1 to 5. 1 is the mildest, and 5 is the spiciest."
],
[
"저는 1로 주세요.",
"James: Level 1 for me, please."
],
[
"저는 2로 주세요.",
"Friend: Level 2 for me, please."
],
[
"알겠습니다.",
"Waiter: Got it."
],
[
"저기요, 투고 박스 좀 주세요.",
"James: Excuse me, could I get some to-go boxes?"
],
[
"몇 개 드릴까요?",
"Waiter: How many would you like?"
],
[
"두 개 주세요.",
"James: Two, please."
],
[
"네, 알겠습니다.",
"Waiter: Sure, got it."
],
[
"저기요, 계산서 좀 주세요. 그리고 따로 계산해 주세요.",
"James: Excuse me, could we get the check? And separate checks, please."
],
[
"네, 어떻게 나눠 드릴까요?",
"Waiter: Sure, how would you like to split it?"
],
[
"각자 먹은 걸로 해 주세요. 저는 짬뽕이랑 탕수육이요.",
"James: By what each of us ate, please. Mine is the jjamppong and the tangsuyuk."
],
[
"저는 짬뽕이랑 콜라요.",
"Friend: Mine is the jjamppong and the cola."
],
[
"네, 알겠습니다.",
"Waiter: Sure, got it."
],
[
"여기 카드요.",
"James: Here's my card."
],
[
"네, 잠시만요.",
"Waiter: Yes, just a moment."
],
[
"여기 카드랑 영수증 있습니다. 여기에 사인해 주세요.",
"Waiter: Here's your card and receipt. Please sign here."
]
],
"w": [
[
"6시에",
"at 6"
],
[
"확인하다",
"to check, confirm"
],
[
"두 분",
"two people (polite)"
],
[
"-(이)시죠?",
"…, right? (polite)"
],
[
"이쪽",
"this way"
],
[
"죄송해요",
"I'm sorry"
],
[
"A(이)랑 B",
"A and B"
],
[
"콜라",
"cola"
],
[
"사이다",
"lemon-lime soda (like Sprite)"
],
[
"그럼",
"then, in that case"
],
[
"그냥",
"just"
],
[
"금방",
"soon"
],
[
"천천히",
"slowly"
],
[
"짬뽕",
"spicy seafood noodle soup"
],
[
"탕수육",
"sweet and sour pork"
],
[
"N도",
"N too, also"
],
[
"그러자",
"let's do that"
],
[
"A에서 B까지",
"from A to B"
],
[
"제일",
"the most"
],
[
"순하다",
"to be mild"
],
[
"맵다 → 매워요",
"to be spicy"
],
[
"1로 [일로]",
"number 1"
],
[
"2로 [이로]",
"number 2"
],
[
"알겠습니다",
"understood (polite)"
],
[
"받침",
"final consonant"
],
[
"1 [일] · 해물",
"ㄹ받침 → 로"
],
[
"to go 박스",
"to-go box"
],
[
"좀",
"please (softener)"
],
[
"몇 개",
"how many (items)"
],
[
"계산서",
"the check, the bill"
],
[
"계산하다",
"to pay"
],
[
"따로",
"separately"
],
[
"나누다",
"to split, to divide"
],
[
"어떻게",
"how"
],
[
"각자",
"each person"
],
[
"먹은 거",
"what (I) ate"
],
[
"N이랑 M",
"N and M"
],
[
"N이요 / N요",
"(it's) N"
],
[
"한 카드로",
"on one card"
],
[
"스플릿",
"split (Konglish)"
],
[
"카드",
"card"
],
[
"잠시만요",
"one moment"
],
[
"영수증",
"receipt"
],
[
"사인하다",
"to sign"
]
],
"p": [
{
"e": "N 있어요? (Do you have N?)",
"s": "따뜻한 보리차 있어요?",
"v": "BfhatcTUeeo",
"t": "상황별 미국 식당 2 중국집 (Part 1/4)",
"ev": "따뜻한 보리차 있어요?"
},
{
"e": "A랑 B 주세요 (A and B, please)",
"s": "짬뽕 두 개랑 탕수육 하나 주세요.",
"v": "jIruQK6brFE",
"t": "상황별 미국 식당 2 중국집 (Part 2/4)",
"ev": "짬뽕 두 개랑 탕수육 하나 주세요."
},
{
"e": "따로 계산해 주세요 (separate checks, please)",
"s": "그리고 따로 계산해 주세요.",
"v": "DkqGHOKc3Gg",
"t": "상황별 미국 식당 2 중국집 (Part 4/4)",
"ev": "그리고 따로 계산해 주세요."
},
{
"e": "각자 먹은 걸로 해 주세요 (by what each of us ate)",
"s": "각자 먹은 걸로 해 주세요.",
"v": "DkqGHOKc3Gg",
"t": "상황별 미국 식당 2 중국집 (Part 4/4)",
"ev": "각자 먹은 걸로 해 주세요."
}
]
},
"골목 국밥집 1": {
"s": [
[
"수진이가 회사 앞 골목에 있는 작은 국밥집에 처음 가 봤어요.",
"Sujin went to the little gukbap place in the alley in front of her office for the first time."
],
[
"간판이 아주 낡았어요.",
"The sign was very old and worn out."
],
[
"다음 날 수진이가 민호한테 말했어요.",
"The next day, Sujin said to Minho:"
],
[
"야, 너 회사 앞 골목에 있는 국밥집 알지?",
"Sujin: Hey, you know that gukbap place in the alley in front of the office?"
],
[
"거기 보기보다 맛있더라고.",
"It's way better than it looks."
],
[
"같이 한번 가자.",
"Let's go together sometime."
],
[
"어, 알지.",
"Minho: Yeah, I know it."
],
[
"근데 거기 싫어.",
"But I don't like that place."
],
[
"거기 완전 더럽잖아.",
"It's totally filthy."
],
[
"나는 앞에만 지나가도 냄새 나던데.",
"It smells even when I just walk past."
],
[
"아니야, 들어가 보니까 의외로 깨끗하더라고.",
"Sujin: No, I went inside, and it was surprisingly clean."
],
[
"양도 엄청 넉넉해.",
"And the portions are huge."
],
[
"양이 아무리 넉넉해도 거기서는 먹기 싫은데.",
"Minho: I don't care how big the portions are. I don't want to eat there."
],
[
"너무 더러울 것 같아.",
"It's probably filthy."
],
[
"아니라니까, 진짜 깨끗하다니까.",
"Sujin: I'm telling you, it's really clean."
],
[
"아 그리고 우리 맨날 가는 회사 지하 국밥집 있지.",
"Oh, and you know the gukbap place in our office basement where we always go?"
],
[
"거기서 먹고 나면 항상 배가 고팠거든.",
"I was always still hungry after eating there."
],
[
"근데 이번에 골목 국밥집에서 먹어 보고 나서야 알았어.",
"But it wasn't until I ate at the alley place that I realized"
],
[
"지하 국밥집 양이 적다는 걸.",
"the basement place gives tiny portions."
],
[
"골목 국밥집은 지하 국밥집에 비해 양이 두 배야.",
"The alley place gives you twice as much as the basement place."
],
[
"그래도 거기는 너무 더러워.",
"Minho: Still, it's too dirty."
],
[
"가게만 봐도 알아.",
"You can tell just by looking at it."
],
[
"너는 맨날 겉만 보고 넘겨짚더라.",
"Sujin: You always judge by appearances."
],
[
"한 번 가 보고 말해.",
"Go there once, then tell me."
],
[
"민호가 대답 안 하고 커피만 마셨어요.",
"Minho didn't answer and just drank his coffee."
],
[
"그런데 며칠 뒤에 수진이가 그 국밥집에서 민호가 나오는 걸 봤어요.",
"But a few days later, Sujin saw Minho coming out of that gukbap place."
],
[
"민호가 이쑤시개를 물고 가게에서 나오다가 수진이한테 들켰어요.",
"Minho got caught by Sujin as he walked out with a toothpick in his mouth."
],
[
"수진이가 웃으면서 말했어요.",
"Sujin laughed and said:"
],
[
"맛있었냐?",
"Sujin: Was it good?"
],
[
"같이 가자니까 싫다며?",
"I asked you to come with me, and you said no!"
],
[
"민호가 눈을 피했어요.",
"Minho looked away."
],
[
"어? 아니… 그냥 지나가다가… 배가 고파서.",
"Minho: Huh? No… I was just walking by… and I got hungry."
],
[
"그래서 어땠어?",
"Sujin: So how was it?"
],
[
"민호가 한참 있다가 작게 말했어요.",
"After a long pause, Minho said quietly:"
],
[
"…은근히 괜찮더라고.",
"Minho: …It was actually kind of good."
],
[
"은근히 정도가 아니라 완전 맛있지?",
"Sujin: Not just \"kind of good.\" It's amazing, right?"
],
[
"…응.",
"Minho: …Yeah."
],
[
"내일 같이 갈래?",
"Wanna go together tomorrow?"
]
],
"w": [
[
"골목",
"alley"
],
[
"간판",
"shop sign"
],
[
"낡다",
"old, worn out"
],
[
"보기보다",
"than it looks"
],
[
"냄새(가) 나다",
"to smell"
],
[
"의외로",
"surprisingly"
],
[
"양",
"portion, amount"
],
[
"넉넉하다",
"generous, more than enough"
],
[
"지하",
"basement"
],
[
"두 배",
"twice as much"
],
[
"겉",
"outside, surface"
],
[
"넘겨짚다",
"to jump to conclusions"
],
[
"이쑤시개",
"toothpick"
],
[
"물다",
"to hold in the mouth"
],
[
"들키다",
"to get caught"
],
[
"눈을 피하다",
"to look away"
],
[
"한참",
"for quite a while"
],
[
"은근히",
"low-key, more than you'd think"
]
],
"p": [
{
"e": "-더라고 (I found that…)",
"s": "거기 보기보다 맛있더라고.",
"r": 1
},
{
"e": "-아/어 보니까 (when I tried…)",
"s": "들어가 보니까 의외로 깨끗하더라고.",
"r": 1
},
{
"e": "-고 나서야 (only after…)",
"s": "골목 국밥집에서 먹어 보고 나서야 알았어.",
"r": 2
},
{
"e": "-자니까 …다며? (I said let's…, and you said…?)",
"s": "같이 가자니까 싫다며?",
"r": 3
}
]
},
"수영 선생님은 수영을 할 수 있어요 1": {
"s": [
[
"민수가 수영을 할 수 있어요.",
"Minsu can swim."
],
[
"그런데 민지는 수영을 못 해요.",
"But Minji can't swim."
],
[
"그래서 민지가 수영을 배우고 싶어해요.",
"So Minji wants to learn how to swim."
],
[
"그래서 민지가 영어 선생님한테 수영을 배우러 갔어요.",
"So Minji went to an English teacher to learn how to swim.",
"So Minji went to the English teacher in order to learn swimming."
],
[
"그 영어 선생님이 영어를 할 수 있어요.",
"That English teacher can speak English.",
"That English teacher can do English."
],
[
"그런데 그 영어 선생님이 수영은 못 해요.",
"But that English teacher can't swim.",
"But that English teacher, swimming, can't do."
],
[
"그래서 민지가 실망했어요.",
"So Minji was disappointed."
],
[
"이번에는 민지가 피아노 선생님한테 수영을 배우러 갔어요.",
"This time, Minji went to a piano teacher to learn how to swim.",
"This time, Minji went to the piano teacher in order to learn swimming."
],
[
"그 피아노 선생님이 피아노를 칠 수 있어요.",
"That piano teacher can play the piano.",
"That piano teacher can hit the piano."
],
[
"수영도 할 수 있어요. 그렇지만 잘 못 해요.",
"She can swim too, but not very well.",
"Swimming too, she can do. But she can't do it well."
],
[
"그래서 민지가 이번에도 또 실망했어요.",
"So Minji was disappointed again this time.",
"So Minji, this time too, was disappointed again."
],
[
"드디어 민지가 수영 선생님한테 수영을 배우러 갔어요.",
"Finally, Minji went to a swimming teacher to learn how to swim.",
"Finally, Minji went to the swimming teacher in order to learn swimming."
],
[
"수영 선생님은 수영을 할 수 있어요.",
"The swimming teacher can swim."
],
[
"그래서 오늘 민지가 수영 선생님한테(서) 수영을 배웠어요.",
"So today Minji learned how to swim from the swimming teacher."
],
[
"그래서 민지가 기분이 좋았어요.",
"So Minji felt good.",
"So Minji's mood was good."
]
],
"w": [
[
"수영",
"swimming"
],
[
"수영(을) 하다",
"to swim"
],
[
"-(으)ㄹ 수 있어요",
"can (do)"
],
[
"못 해요",
"can't (do)"
],
[
"그런데",
"but"
],
[
"그래서",
"so"
],
[
"배우다",
"to learn"
],
[
"배우고 싶어해요",
"wants to learn"
],
[
"영어 선생님",
"English teacher"
],
[
"-한테",
"to (a person)"
],
[
"배우러 가다",
"to go (in order) to learn"
],
[
"실망하다",
"to be disappointed"
],
[
"이번에(는)",
"this time"
],
[
"피아노 선생님",
"piano teacher"
],
[
"피아노를 치다",
"to play the piano"
],
[
"-도",
"too, also"
],
[
"그렇지만",
"but"
],
[
"잘 못 해요",
"can't do it well, not good at"
],
[
"또",
"again"
],
[
"드디어",
"finally"
],
[
"수영 선생님",
"swimming teacher"
],
[
"-한테(서)",
"from (a person)"
],
[
"배웠어요",
"learned"
],
[
"기분이 좋다",
"to feel good"
]
],
"p": [
{
"e": "-(으)ㄹ 수 있어요 / 못 해요 (can / can't)",
"s": "민수가 수영을 할 수 있어요.",
"r": 1
},
{
"e": "N한테 -(으)러 갔어요 (went to someone to do ~)",
"s": "그래서 민지가 영어 선생님한테 수영을 배우러 갔어요.",
"r": 1
},
{
"e": "N한테(서) 배웠어요 (learned from someone)",
"s": "그래서 오늘 민지가 수영 선생님한테(서) 수영을 배웠어요."
}
]
},
"제리가 오늘 맥도날드에 갔어요 1": {
"s": [
[
"제리가 미국 사람이에요.",
"Jerry is American."
],
[
"제리가 한국 사람 아니에요.",
"Jerry is not Korean."
],
[
"요코가 일본 사람이에요.",
"Yoko is Japanese."
],
[
"요코가 한국 사람 아니에요.",
"Yoko is not Korean."
],
[
"요코가 비건이에요.",
"Yoko is vegan."
],
[
"(요코가) 햄버거를 안 좋아해요.",
"Yoko doesn't like hamburgers."
],
[
"(요코가) 햄버거를 싫어해요.",
"Yoko hates hamburgers."
],
[
"(요코가) 김밥을 좋아해요.",
"Yoko likes gimbap."
],
[
"제리는 비건(이) 아니에요.",
"Jerry is not vegan."
],
[
"햄버거를 좋아해요.",
"He likes hamburgers."
],
[
"많이 좋아해요.",
"He likes them a lot."
],
[
"진짜 좋아해요.",
"He really likes them."
],
[
"그래서 (제리가) 매일 햄버거를 먹어요.",
"So Jerry eats hamburgers every day."
],
[
"(제리가) 매일 맥도날드에서 햄버거를 먹어요.",
"Jerry eats hamburgers at McDonald's every day."
],
[
"토요일에 치즈 버거를 먹어요.",
"On Saturdays, he eats a cheeseburger."
],
[
"일요일에 불고기 버거를 먹어요.",
"On Sundays, he eats a bulgogi burger."
],
[
"제리가 매일 맥도날드에 가요.",
"Jerry goes to McDonald's every day."
],
[
"(제리가) 오늘도 맥도날드에 갔어요.",
"Jerry went to McDonald's today, too.",
"Today too, Jerry went to McDonald's."
],
[
"그런데 (오늘) 맥도날드에 요코가 있었어요.",
"But today, Yoko was at McDonald's.",
"But (today) at McDonald's, there was Yoko."
],
[
"요코가 레이디 가가랑 일요일에 맥도날드에서 일해요.",
"Yoko works at McDonald's on Sundays with Lady Gaga.",
"Yoko, with Lady Gaga, on Sundays, works at McDonald's."
],
[
"“어? 너 여기서 뭐 해?”",
"Jerry: \"Huh? What are you doing here?\"",
"Jerry: \"Huh? You, here, are doing what?\""
],
[
"“나 여기서 일해”",
"Yoko: \"I work here.\""
],
[
"맥도날드에 요코 언니도 있었어요.",
"Yoko's older sister was at McDonald's, too.",
"At McDonald's, Yoko's older sister was there too."
],
[
"“누나, 안녕하세요~”",
"Jerry: \"Hello~\" (to Yoko's older sister)",
"Jerry: \"Older sister, hello~\""
],
[
"제리가 요코 언니한테 인사했어요.",
"Jerry said hello to Yoko's older sister."
],
[
"“어, 안녕~”",
"Yoko's sister: \"Oh, hi~\""
],
[
"요코 언니도 제리한테 인사했어요.",
"Yoko's older sister said hi to Jerry, too."
]
],
"w": [
[
"미국 사람",
"American"
],
[
"일본 사람",
"Japanese"
],
[
"한국 사람",
"Korean"
],
[
"비건",
"vegan"
],
[
"아니에요",
"is not"
],
[
"좋아하다",
"to like"
],
[
"싫어하다",
"to dislike, to hate"
],
[
"안",
"not"
],
[
"김밥",
"gimbap (Korean rice roll)"
],
[
"많이",
"a lot"
],
[
"진짜",
"really"
],
[
"그래서",
"so"
],
[
"매일",
"every day"
],
[
"먹다",
"to eat"
],
[
"-에서",
"at (a place)"
],
[
"토요일에",
"on Saturday"
],
[
"일요일에",
"on Sunday"
],
[
"불고기",
"bulgogi (marinated beef)"
],
[
"가다",
"to go"
],
[
"갔어요",
"went"
],
[
"오늘도",
"today too"
],
[
"그런데",
"but"
],
[
"있었어요",
"was (there)"
],
[
"일하다",
"to work"
],
[
"-랑",
"with"
],
[
"너",
"you (casual)"
],
[
"나",
"I (casual)"
],
[
"여기서",
"here, at this place"
],
[
"언니",
"older sister (of a woman)"
],
[
"누나",
"older sister (of a man)"
],
[
"인사하다",
"to greet, to say hello"
],
[
"-한테",
"to (a person)"
],
[
"-도",
"too, also"
]
],
"p": [
{
"e": "N을/를 좋아해요 / 싫어해요 (like / hate)",
"s": "(요코가) 햄버거를 싫어해요.",
"r": 1
},
{
"e": "N에 갔어요 (went to N)",
"s": "(제리가) 오늘도 맥도날드에 갔어요.",
"r": 2
},
{
"e": "N에 N이/가 있었어요 (N was at a place)",
"s": "그런데 (오늘) 맥도날드에 요코가 있었어요.",
"r": 2
},
{
"e": "N(이)랑 (with N)",
"s": "요코가 레이디 가가랑 일요일에 맥도날드에서 일해요.",
"r": 3
}
]
},
"너 이 버스 타? 1": {
"s": [
[
"제리가 보통 동생이랑 버스로 학교에 가요.",
"Jerry usually goes to school by bus with his younger sibling.",
"Jerry usually, with his younger sibling, goes to school by bus."
],
[
"(제리가) 보통 버스에서 음악을 들어요.",
"He usually listens to music on the bus."
],
[
"“어? 너 이 버스(를) 타?”",
"Jerry: \"Oh? Do you take this bus?\"",
"Jerry: \"Huh? You take this bus?\""
],
[
"“어. 나 이 버스 타. 너도 이 버스 타?”",
"Yoko: \"Yeah, I take this bus. Do you take it too?\"",
"Yoko: \"Yeah. I take this bus. You take this bus too?\""
],
[
"“어. 나도 이 버스 타”",
"Jerry: \"Yeah. I take this bus too.\""
],
[
"오늘 버스에 요코가 있었어요.",
"Yoko was on the bus today.",
"Today, on the bus, there was Yoko."
],
[
"제리가 오늘은 버스에서 음악을 안 들었어요.",
"Today, Jerry didn't listen to music on the bus."
],
[
"(제리가) 요코랑 이야기했어요.",
"He talked with Yoko."
]
],
"w": [
[
"보통",
"usually"
],
[
"동생",
"younger sibling"
],
[
"-이랑",
"with"
],
[
"버스로",
"by bus"
],
[
"학교",
"school"
],
[
"버스에서",
"on the bus"
],
[
"음악",
"music"
],
[
"듣다",
"to listen"
],
[
"들어요",
"listens"
],
[
"안 들었어요",
"didn't listen"
],
[
"어?",
"huh? oh?"
],
[
"너",
"you (casual)"
],
[
"나",
"I (casual)"
],
[
"이 버스",
"this bus"
],
[
"타다",
"to take (a bus), to ride"
],
[
"타?",
"do you take? (casual)"
],
[
"어",
"yeah (casual)"
],
[
"-도",
"too, also"
],
[
"오늘은",
"today (at least)"
],
[
"있었어요",
"was (there)"
],
[
"이야기하다",
"to talk"
]
],
"p": [
{
"e": "N(으)로 (by ~)",
"s": "제리가 보통 동생이랑 버스로 학교에 가요.",
"r": 1
},
{
"e": "반말: 타? / 어, 타 (casual: Do you take…? / Yeah, I take…)",
"s": "어. 나도 이 버스 타",
"r": 1
},
{
"e": "안 + verb (didn't ~)",
"s": "제리가 오늘은 버스에서 음악을 안 들었어요.",
"r": 1
},
{
"e": "N(이)랑 이야기했어요 (talked with N)",
"s": "(제리가) 요코랑 이야기했어요.",
"v": "F0UEYuF6ngw",
"t": "S003-1 내가 매일 아침에 버스에서 음악을 듣잖아",
"ev": "그냥 요코랑 이야기했어요."
}
]
},
"제리가 강아지가 있어요 1": {
"s": [
[
"제리가 강아지가 있어요.",
"Jerry has a dog.",
"For Jerry, there is a dog."
],
[
"그 강아지가 진짜 커요.",
"That dog is really big."
],
[
"제리가 고양이도 있어요.",
"Jerry has a cat, too.",
"For Jerry, there is a cat too."
],
[
"그 고양이가 진짜 작아요.",
"That cat is really small."
],
[
"‘강아지하고 고양이’가 항상 싸워요.",
"The dog and the cat always fight."
],
[
"오늘도 싸웠어요.",
"They fought today, too.",
"Today too, they fought."
],
[
"제리가 동생이 있어요.",
"Jerry has a younger sibling."
],
[
"제리가 남동생이 있어요.",
"Jerry has a younger brother."
],
[
"여동생도 있어요.",
"He has a younger sister, too.",
"There is a younger sister, too."
],
[
"제리 남동생이 커요.",
"Jerry's younger brother is big."
],
[
"제리 여동생은 작아요.",
"Jerry's younger sister is small."
],
[
"남동생하고 여동생이 항상 싸워요.",
"His younger brother and sister always fight."
],
[
"오늘도 싸웠어요.",
"They fought today, too.",
"Today too, they fought."
]
],
"w": [
[
"강아지",
"dog, puppy"
],
[
"고양이",
"cat"
],
[
"있어요",
"has, there is"
],
[
"그",
"that, the"
],
[
"진짜",
"really"
],
[
"크다 / 커요",
"to be big / is big"
],
[
"작다 / 작아요",
"to be small / is small"
],
[
"-하고",
"and"
],
[
"항상",
"always"
],
[
"싸우다",
"to fight"
],
[
"싸웠어요",
"fought"
],
[
"오늘도",
"today too"
],
[
"동생",
"younger sibling"
],
[
"남동생",
"younger brother"
],
[
"여동생",
"younger sister"
],
[
"-도",
"too, also"
],
[
"제리 남동생",
"Jerry's younger brother"
]
],
"p": [
{
"e": "N이/가 N이/가 있어요 (someone has N)",
"s": "제리가 강아지가 있어요.",
"r": 1
},
{
"e": "그 N (that N, the N)",
"s": "그 강아지가 진짜 커요.",
"r": 1
},
{
"e": "A하고 B (A and B)",
"s": "남동생하고 여동생이 항상 싸워요.",
"r": 1
},
{
"e": "오늘도 (today too)",
"s": "오늘도 싸웠어요.",
"r": 1
}
]
},
"제리가 고양이가 한 마리 있어요 1": {
"s": [
[
"제리가 강아지가 한 마리 있어요.",
"Jerry has one dog.",
"For Jerry, there is one dog."
],
[
"그 강아지가 진짜 무거워요.",
"That dog is really heavy."
],
[
"제리가 고양이도 한 마리 있어요.",
"Jerry has one cat, too.",
"For Jerry, there is one cat too."
],
[
"그 고양이가 진짜 가벼워요.",
"That cat is really light."
],
[
"강아지하고 고양이가 항상 같이 놀아요.",
"The dog and the cat always play together."
],
[
"오늘도 같이 놀았어요.",
"They played together today, too.",
"Today too, they played together."
],
[
"제리가 동생이 두 명 있어요.",
"Jerry has two younger siblings.",
"For Jerry, there are two younger siblings."
],
[
"제리가 남동생이 한 명 있어요.",
"Jerry has one younger brother."
],
[
"제리가 여동생도 한 명 있어요.",
"Jerry has one younger sister, too."
],
[
"남동생하고 여동생이 같이 안 놀아요.",
"His younger brother and sister don't play together."
],
[
"오늘도 같이 안 놀았어요.",
"They didn't play together today, either.",
"Today too, they didn't play together."
]
],
"w": [
[
"마리",
"counter for animals"
],
[
"명",
"counter for people"
],
[
"한",
"one"
],
[
"두",
"two"
],
[
"무겁다 / 무거워요",
"to be heavy / is heavy"
],
[
"가볍다 / 가벼워요",
"to be light / is light"
],
[
"그",
"that, the"
],
[
"진짜",
"really"
],
[
"-도",
"too, also"
],
[
"-하고",
"and"
],
[
"항상",
"always"
],
[
"같이",
"together"
],
[
"놀다",
"to play, to hang out"
],
[
"놀았어요",
"played"
],
[
"안 놀아요",
"don't play"
],
[
"오늘도",
"today too"
],
[
"동생",
"younger sibling"
],
[
"남동생",
"younger brother"
],
[
"여동생",
"younger sister"
]
],
"p": [
{
"e": "[숫자] 마리 (counting animals)",
"s": "제리가 강아지가 한 마리 있어요.",
"r": 1
},
{
"e": "[숫자] 명 (counting people)",
"s": "제리가 동생이 두 명 있어요.",
"r": 1
},
{
"e": "같이 놀아요 (play together)",
"s": "강아지하고 고양이가 항상 같이 놀아요.",
"r": 1
},
{
"e": "같이 안 놀았어요 (didn't play together)",
"s": "오늘도 같이 안 놀았어요.",
"r": 1
}
]
},
"제리가 배가 아팠어요 2": {
"s": [
[
"제리가 학교에서 물을 많이 마셨어요.",
"Jerry drank a lot of water at school."
],
[
"(제리가) 물을 두 잔 마셨어요.",
"He drank two glasses of water."
],
[
"(제리가) 빵도 먹었어요.",
"He ate bread, too."
],
[
"(제리가) 빵을 네 개 먹었어요.",
"He ate four pieces of bread.",
"Bread, he ate four of them."
],
[
"그런데 (제리가) 또 배가 아팠어요.",
"But then he had a stomachache again.",
"But (Jerry's) stomach hurt again."
],
[
"그래서 (제리가) 학교에서도 화장실에 갔어요.",
"So he went to the bathroom even at school.",
"So (Jerry) at school too went to the bathroom."
],
[
"(제리가) 화장실에 세 번 갔어요.",
"He went to the bathroom three times."
]
],
"w": [
[
"학교에서",
"at school"
],
[
"물",
"water"
],
[
"많이",
"a lot"
],
[
"마시다",
"to drink"
],
[
"마셨어요",
"drank"
],
[
"잔",
"counter for cups, glasses"
],
[
"두",
"two"
],
[
"빵",
"bread"
],
[
"-도",
"too, also"
],
[
"먹었어요",
"ate"
],
[
"개",
"counter for things"
],
[
"네",
"four"
],
[
"그런데",
"but"
],
[
"배",
"stomach, belly"
],
[
"배가 아프다",
"to have a stomachache"
],
[
"아팠어요",
"hurt"
],
[
"그래서",
"so"
],
[
"-에서도",
"also at, even at"
],
[
"화장실",
"bathroom"
],
[
"갔어요",
"went"
],
[
"번",
"times"
],
[
"세",
"three"
]
],
"p": [
{
"e": "[숫자] 잔 마셨어요 (drank ~ cups/glasses)",
"s": "(제리가) 물을 두 잔 마셨어요.",
"v": "t4aILpXaFOU",
"t": "S035 제리가 매일 15번 버스를 타고 학교에 가요",
"ev": "제가 시험 때문에 3일 동안 커피를 매일 5잔 마셨어요."
},
{
"e": "[숫자] 개 먹었어요 (ate ~ pieces)",
"s": "(제리가) 빵을 네 개 먹었어요.",
"v": "W4vVRS5oCGw",
"t": "티나가 몇 시에 일어났어요 (Part 3/3)",
"ev": "티나가 토스트를 다섯 개 먹었어요."
},
{
"e": "배가 아팠어요 (had a stomachache)",
"s": "그런데 (제리가) 또 배가 아팠어요.",
"v": "w3W9819x3QU",
"t": "제리가 주로 8시에 학교에 가요 (Part 1/2)",
"ev": "그런데 오늘 아침에 배가 아팠어요."
},
{
"e": "화장실에 [숫자] 번 갔어요 (went to the bathroom ~ times)",
"s": "(제리가) 화장실에 세 번 갔어요.",
"v": "jede514O3Yg",
"t": "아, 배 아파",
"ev": "티나가 오늘 아침에 화장실에 세 번 갔어요."
}
]
},
"날씨가 좋으면 1": {
"s": [
[
"제리가 보통 여섯(6)시에 일어나요.",
"Jerry usually gets up at six."
],
[
"날씨가 좋으면 밖에서 요가를 해요.",
"If the weather is nice, he does yoga outside."
],
[
"그런데 날씨가 안 좋으면 집에서 요가를 해요.",
"But if the weather is bad, he does yoga at home.",
"But if the weather is not good, he does yoga at home."
],
[
"그리고 일곱(7)시에 아침(을) 먹어요.",
"And he eats breakfast at seven."
],
[
"보통 아침에 떡볶이를 먹어요.",
"He usually eats tteokbokki for breakfast.",
"Usually in the morning, he eats tteokbokki."
],
[
"그런데 떡볶이가 없으면 (제리가) 삼겹살을 먹어요.",
"But if there's no tteokbokki, he eats pork belly.",
"But if tteokbokki doesn't exist, (Jerry) eats pork belly."
],
[
"제리가 주로 8시에 학교에 가요.",
"Jerry usually goes to school at eight."
],
[
"비가 오면 아빠 차로 학교에 가요.",
"If it rains, he goes to school in his dad's car.",
"If rain comes, he goes to school by dad's car."
],
[
"비가 안 오면 탱크로 학교에 가요.",
"If it doesn't rain, he goes to school in a tank.",
"If rain doesn't come, he goes to school by tank."
]
],
"w": [
[
"보통",
"usually"
],
[
"주로",
"mostly, usually"
],
[
"여섯 시",
"six o'clock"
],
[
"일어나다",
"to get up"
],
[
"날씨",
"weather"
],
[
"좋다",
"to be good, nice"
],
[
"좋으면",
"if it's good"
],
[
"안 좋으면",
"if it's not good"
],
[
"밖에서",
"outside"
],
[
"집에서",
"at home"
],
[
"요가(를) 하다",
"to do yoga"
],
[
"그리고",
"and"
],
[
"일곱 시",
"seven o'clock"
],
[
"아침",
"breakfast; morning"
],
[
"떡볶이",
"tteokbokki (spicy rice cakes)"
],
[
"없다",
"to not exist, to not have"
],
[
"없으면",
"if there isn't"
],
[
"삼겹살",
"pork belly"
],
[
"학교",
"school"
],
[
"비",
"rain"
],
[
"비가 오다",
"to rain"
],
[
"오면",
"if (it) comes"
],
[
"아빠 차",
"dad's car"
],
[
"-(으)로",
"by (means)"
],
[
"탱크",
"tank"
]
],
"p": [
{
"e": "날씨가 좋으면 (if the weather is nice)",
"s": "날씨가 좋으면 밖에서 요가를 해요.",
"r": 1
},
{
"e": "N이/가 없으면 (if there's no N)",
"s": "그런데 떡볶이가 없으면 (제리가) 삼겹살을 먹어요.",
"r": 1
},
{
"e": "비가 오면 (if it rains)",
"s": "비가 오면 아빠 차로 학교에 가요.",
"r": 1
},
{
"e": "N(으)로 (by ~)",
"s": "비가 안 오면 탱크로 학교에 가요.",
"r": 1
}
]
},
"어제는 밖에서, 오늘은 집에서 1": {
"s": [
[
"제리가 어제 여섯(6)시에 일어났어요.",
"Jerry got up at six yesterday."
],
[
"어제 날씨가 좋아서 제리가 밖에서 요가를 했어요.",
"The weather was nice yesterday, so Jerry did yoga outside.",
"Yesterday, because the weather was nice, Jerry did yoga outside."
],
[
"그런데 오늘은 날씨가 안 좋아서 집에서 요가를 했어요.",
"But today the weather wasn't nice, so he did yoga at home.",
"But today, because the weather is not good, he did yoga at home."
],
[
"제리가 어제 아침에 떡볶이를 먹었어요.",
"Jerry ate tteokbokki yesterday morning."
],
[
"그런데 오늘 아침에는 떡볶이가 없어서 삼겹살을 먹었어요.",
"But this morning there was no tteokbokki, so he ate pork belly.",
"But this morning, because tteokbokki didn't exist, he ate pork belly."
],
[
"오늘 비가 와서 제리가 아빠 차로 학교에 갔어요.",
"It rained today, so Jerry went to school in his dad's car.",
"Today, because rain came, Jerry went to school by dad's car."
],
[
"어제는 비가 안 와서 탱크로 학교에 갔어요.",
"Yesterday it didn't rain, so he went to school in a tank.",
"Yesterday, because rain didn't come, he went to school by tank."
]
],
"w": [
[
"어제",
"yesterday"
],
[
"오늘",
"today"
],
[
"일어났어요",
"got up"
],
[
"날씨",
"weather"
],
[
"좋아서",
"because it was nice"
],
[
"안 좋아서",
"because it wasn't nice"
],
[
"밖에서",
"outside"
],
[
"집에서",
"at home"
],
[
"요가를 했어요",
"did yoga"
],
[
"아침에",
"in the morning"
],
[
"떡볶이",
"tteokbokki (spicy rice cakes)"
],
[
"먹었어요",
"ate"
],
[
"없어서",
"because there wasn't"
],
[
"삼겹살",
"pork belly"
],
[
"비가 와서",
"because it rained"
],
[
"비가 안 와서",
"because it didn't rain"
],
[
"아빠 차로",
"by dad's car"
],
[
"탱크로",
"by tank"
],
[
"학교에 갔어요",
"went to school"
],
[
"그런데",
"but"
],
[
"-은/는",
"as for (contrast)"
]
],
"p": [
{
"e": "날씨가 좋아서 (because the weather was nice)",
"s": "어제 날씨가 좋아서 제리가 밖에서 요가를 했어요.",
"r": 1
},
{
"e": "N이/가 없어서 (because there was no N)",
"s": "그런데 오늘 아침에는 떡볶이가 없어서 삼겹살을 먹었어요.",
"r": 1
},
{
"e": "비가 와서 / 안 와서 (because it rained / didn't rain)",
"s": "오늘 비가 와서 제리가 아빠 차로 학교에 갔어요.",
"r": 1
}
]
},
"제리가 배가 아팠어요 1": {
"s": [
[
"제리가 주로 여덟(8)시에 학교에 가요.",
"Jerry usually goes to school at eight."
],
[
"주로 버스 타고 학교에 가요.",
"He usually goes to school by bus.",
"He usually rides the bus and goes to school."
],
[
"그리고 보통 8시 반에 학교에 도착해요.",
"And he usually gets to school at 8:30."
],
[
"그런데 오늘 아침에 배가 많이 아팠어요.",
"But this morning he had a bad stomachache.",
"But this morning, his stomach hurt a lot."
],
[
"그래서 화장실에 네 번 갔어요.",
"So he went to the bathroom four times."
],
[
"그래서 시간이 없었어요.",
"So he didn't have enough time.",
"So there was no time."
],
[
"그래서 택시를 탔어요.",
"So he took a taxi."
],
[
"8시50분에 택시를 탔어요.",
"He took a taxi at 8:50."
],
[
"그리고 9시 5분에 학교에 도착했어요.",
"And he arrived at school at 9:05."
]
],
"w": [
[
"주로",
"mostly, usually"
],
[
"보통",
"usually"
],
[
"여덟 시",
"eight o'clock"
],
[
"학교",
"school"
],
[
"버스(를) 타고",
"by bus"
],
[
"타다",
"to ride, to take (a bus, taxi)"
],
[
"탔어요",
"took, rode"
],
[
"반",
"half (8시 반 = 8:30)"
],
[
"도착하다",
"to arrive"
],
[
"도착했어요",
"arrived"
],
[
"그런데",
"but"
],
[
"아침",
"morning"
],
[
"배가 아프다",
"to have a stomachache"
],
[
"많이",
"a lot"
],
[
"그래서",
"so"
],
[
"화장실",
"bathroom, restroom"
],
[
"네 번",
"four times"
],
[
"시간이 없다",
"to have no time"
],
[
"택시",
"taxi"
],
[
"분",
"minute(s)"
]
],
"p": [
{
"e": "N(을/를) 타고 (by bus, by taxi …)",
"s": "주로 버스 타고 학교에 가요.",
"r": 1
},
{
"e": "배가 아팠어요 (had a stomachache)",
"s": "그런데 오늘 아침에 배가 많이 아팠어요.",
"r": 1
},
{
"e": "시간이 없다 (to have no time)",
"s": "그래서 시간이 없었어요.",
"r": 1
},
{
"e": "N시 N분에 도착했어요 (arrived at ~:~)",
"s": "그리고 9시 5분에 학교에 도착했어요.",
"r": 2
}
]
},
"4시에 학교가 끝나요 1": {
"s": [
[
"보통 제리가 4시에 학교가 끝나요.",
"Jerry's school usually ends at four.",
"Usually, for Jerry, school ends at four."
],
[
"오늘도 4시에 학교가 끝났어요.",
"Today, too, school ended at four."
],
[
"보통 제리가 4시 반에 집에 도착해요.",
"Jerry usually gets home at 4:30."
],
[
"그런데 오늘은 친구들하고 축구를 했어요.",
"But today he played soccer with his friends."
],
[
"그래서 집에 6시에 왔어요.",
"So he came home at six."
],
[
"제리가 보통 9시부터 10시까지 넷플릭스를 봐요.",
"Jerry usually watches Netflix from nine to ten."
],
[
"그런데 오늘은 피곤했어요.",
"But today he was tired."
],
[
"그래서 넷플릭스를 안 봤어요.",
"So he didn't watch Netflix."
],
[
"그냥 8시에 잤어요.",
"He just went to bed at eight.",
"He just slept at eight."
]
],
"w": [
[
"보통",
"usually"
],
[
"학교가 끝나다",
"school ends"
],
[
"끝나다",
"to end, to finish"
],
[
"끝났어요",
"ended"
],
[
"오늘도",
"today, too"
],
[
"반",
"half (4시 반 = 4:30)"
],
[
"집에 도착하다",
"to get home"
],
[
"그런데",
"but"
],
[
"오늘은",
"today (unlike usual)"
],
[
"친구들",
"friends"
],
[
"-하고",
"with"
],
[
"축구(를) 하다",
"to play soccer"
],
[
"그래서",
"so"
],
[
"집에 오다",
"to come home"
],
[
"-부터 -까지",
"from ~ to ~"
],
[
"넷플릭스",
"Netflix"
],
[
"보다",
"to watch"
],
[
"피곤하다",
"to be tired"
],
[
"안 봤어요",
"didn't watch"
],
[
"그냥",
"just"
],
[
"자다",
"to sleep, to go to bed"
]
],
"p": [
{
"e": "보통 ~ / 그런데 오늘은 ~ (usually ~ / but today ~)",
"s": "그런데 오늘은 친구들하고 축구를 했어요.",
"v": "8FCa-GB_Qc4",
"t": "민수가 지금 서울에 살아요 전에는 부산에 살았어요",
"ev": "제리가 보통 아침을 안 먹어요. 그런데 오늘은 먹었어요."
},
{
"e": "N부터 N까지 (from ~ to ~)",
"s": "제리가 보통 9시부터 10시까지 넷플릭스를 봐요.",
"v": "8FCa-GB_Qc4",
"t": "민수가 지금 서울에 살아요 전에는 부산에 살았어요",
"ev": "제리가 월요일부터 금요일까지 학교에 가요."
},
{
"e": "축구(를) 하다 (to play soccer)",
"s": "그런데 오늘은 친구들하고 축구를 했어요.",
"v": "7vKKp75ZyJo",
"t": "제리가 오늘 비가 오는데 밖에서 축구를 해서 옷이 다 젖었어요. (Part 2/3)",
"ev": "옷이 다 젖어서 옷을 벗고 축구를 했어요."
},
{
"e": "피곤하다 (to be tired)",
"s": "그런데 오늘은 피곤했어요.",
"v": "zsbY6KNjdhg",
"t": "F004  거든요  잖아요 존댓말",
"ev": "제가 보통 7시에 일어나거든요. 근데 오늘은 피곤해서 8시에 일어났어요."
}
]
},
"제리가 넷플릭스를 봤어요 1": {
"s": [
[
"오늘(은) 수요일이에요.",
"Today is Wednesday."
],
[
"월요일에 넷플릭스에 사냥개들 시즌 2가 나왔어요.",
"Season 2 of Bloodhounds came out on Netflix on Monday.",
"On Monday, on Netflix, Bloodhounds Season 2 came out."
],
[
"그런데 제리가 월요일에 바빴어요.",
"But Jerry was busy on Monday."
],
[
"그래서 화요일에 봤어요.",
"So he watched it on Tuesday."
],
[
"너무 재미있어서 4화까지 봤어요.",
"It was so good that he watched up to episode 4.",
"It was so fun, so he watched until episode 4."
],
[
"너무 재미있어서 새벽 2시까지 봤어요.",
"It was so good that he watched until 2 a.m.",
"It was so fun, so he watched until 2 in the early morning."
],
[
"그래서 늦게 잤어요.",
"So he went to bed late."
],
[
"제리가 보통 오전에만 커피를 마셔요.",
"Jerry usually drinks coffee only in the morning.",
"Jerry usually, only in the morning, drinks coffee."
],
[
"오후에는 커피를 안 마셔요.",
"He doesn't drink coffee in the afternoon."
],
[
"그런데 어젯밤에 늦게까지 넷플릭스를 봐서 오늘 오후에 너무 졸렸어요.",
"But he watched Netflix late last night, so he was really sleepy this afternoon.",
"But because he watched Netflix until late last night, this afternoon he was so sleepy."
],
[
"그래서 오후에도 커피를 마셨어요.",
"So he drank coffee in the afternoon, too."
]
],
"w": [
[
"수요일",
"Wednesday"
],
[
"월요일",
"Monday"
],
[
"화요일",
"Tuesday"
],
[
"넷플릭스에 나오다",
"to come out on Netflix"
],
[
"사냥개들",
"Bloodhounds (lit. hunting dogs)"
],
[
"시즌",
"season"
],
[
"바쁘다",
"to be busy"
],
[
"바빴어요",
"was busy"
],
[
"너무",
"so, too"
],
[
"재미있다",
"to be fun, interesting"
],
[
"-아/어서",
"so, because"
],
[
"N화",
"episode N"
],
[
"-까지",
"until, up to"
],
[
"새벽",
"early morning (after midnight)"
],
[
"늦게",
"late"
],
[
"자다",
"to sleep"
],
[
"오전",
"morning (a.m.)"
],
[
"-만",
"only"
],
[
"커피",
"coffee"
],
[
"마시다",
"to drink"
],
[
"오후",
"afternoon (p.m.)"
],
[
"어젯밤",
"last night"
],
[
"늦게까지",
"until late"
],
[
"졸리다",
"to be sleepy"
],
[
"졸렸어요",
"was sleepy"
],
[
"-도",
"too, also"
]
],
"p": [
{
"e": "넷플릭스에 나오다 (to come out on Netflix)",
"s": "월요일에 넷플릭스에 사냥개들 시즌 2가 나왔어요.",
"v": "WZqrpOq2pn4",
"t": "여기요 주문할게요 (Part 2/3)",
"ev": "민수: 넷플릭스에 새로 나온 드라마인데, 진짜 재미있어. 너 액션 좋아하잖아. 한번 봐 봐. 제리: 그래? 어. 볼게."
},
{
"e": "-아/어서 (so, because)",
"s": "너무 재미있어서 4화까지 봤어요.",
"v": "zsbY6KNjdhg",
"t": "F004  거든요  잖아요 존댓말",
"ev": "제가 보통 7시에 일어나거든요. 근데 오늘은 피곤해서 8시에 일어났어요."
},
{
"e": "새벽 N시까지 (until N a.m.)",
"s": "너무 재미있어서 새벽 2시까지 봤어요.",
"v": "6C2cyqF93mY",
"t": "토니가 배고프다고 빵집에 가자는 거예요",
"ev": "제가 어제 새벽 3시까지 공부 하다(가) 잤거든요."
},
{
"e": "늦게까지 (until late)",
"s": "그런데 어젯밤에 늦게까지 넷플릭스를 봐서 오늘 오후에 너무 졸렸어요.",
"v": "QnVll_ZWJwM",
"t": "요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.",
"ev": "내일 시험이 있어서 늦게까지 공부했어요."
}
]
},
"제리하고 민수가 자고 있어요 1": {
"s": [
[
"지금 오후 11시예요.",
"It's 11 p.m. now."
],
[
"민수가 침대에서 자고 있어요.",
"Minsu is sleeping in the bed."
],
[
"제리는 바닥에서 자고 있어요.",
"Jerry is sleeping on the floor."
],
[
"지금 오후 10시예요.",
"It's 10 p.m. now."
],
[
"두 사람이 민수 집에서 맥주를 마시고 있어요.",
"The two of them are drinking beer at Minsu's place.",
"The two people are drinking beer at Minsu's house."
],
[
"민수가 테라(를) 마시고 있어요.",
"Minsu is drinking Terra."
],
[
"제리는 카스(를) 마시고 있어요.",
"Jerry is drinking Cass."
],
[
"지금 오후 9시예요.",
"It's 9 p.m. now."
],
[
"두 사람이 길에서 싸우고 있어요.",
"The two of them are fighting in the street."
],
[
"두 사람이 여자 때문에 싸우고 있어요.",
"They're fighting over a woman.",
"The two people are fighting because of a woman."
],
[
"지금 오후 8시 반이에요.",
"It's 8:30 p.m. now."
],
[
"두 사람이 회를 먹고 있어요.",
"They're eating hoe (raw fish).",
"The two people are eating raw fish."
],
[
"두 사람이 소주를 마시고 있어요.",
"They're drinking soju."
],
[
"두 사람이 싸우고 있어요.",
"They're fighting."
],
[
"지금 오후 8시예요.",
"It's 8 p.m. now."
],
[
"두 사람이 회를 먹고 있어요.",
"They're eating hoe (raw fish).",
"The two people are eating raw fish."
],
[
"두 사람이 소주를 마시고 있어요.",
"They're drinking soju."
],
[
"두 사람이 웃고 있어요.",
"They're laughing."
],
[
"지금 오후 7시 반이에요.",
"It's 7:30 p.m. now."
],
[
"두 사람이 이야기(를) 하고 있어요.",
"They're talking."
],
[
"두 사람이 웃으면서 이야기(를) 하고 있어요.",
"They're talking and laughing.",
"The two people, while laughing, are talking."
],
[
"두 사람이 이야기(를) 하면서 웃고 있어요.",
"They're laughing as they talk.",
"The two people, while talking, are laughing."
],
[
"지금 오후 7시 10분이에요.",
"It's 7:10 p.m. now."
],
[
"민수가 말하고 있어요.",
"Minsu is talking."
],
[
"제리가 (민수 말을) 듣고 있어요.",
"Jerry is listening to Minsu.",
"Jerry is listening to Minsu's words."
],
[
"지금 오후 7시예요.",
"It's 7 p.m. now."
],
[
"제리가 울고 있어요.",
"Jerry is crying."
],
[
"그래서 민수가 제리를 달래고 있어요.",
"So Minsu is comforting Jerry."
],
[
"“울지 마.”",
"Minsu: \"Don't cry.\""
],
[
"지금 오후 6시 반이에요.",
"It's 6:30 p.m. now."
],
[
"민수가 버스에 타고 있어요.",
"Minsu is getting on the bus."
],
[
"제리가 지하철에 타고 있어요.",
"Jerry is getting on the subway."
]
],
"w": [
[
"지금",
"now"
],
[
"오후",
"p.m., afternoon"
],
[
"침대",
"bed"
],
[
"자다",
"to sleep"
],
[
"바닥",
"floor"
],
[
"-고 있어요",
"is ~ing"
],
[
"두 사람",
"the two (people)"
],
[
"민수 집",
"Minsu's house"
],
[
"맥주",
"beer"
],
[
"마시다",
"to drink"
],
[
"테라 / 카스",
"Terra / Cass (Korean beer brands)"
],
[
"길",
"street"
],
[
"싸우다",
"to fight"
],
[
"N 때문에",
"because of N, over N"
],
[
"여자",
"woman"
],
[
"회",
"hoe, raw fish"
],
[
"먹다",
"to eat"
],
[
"소주",
"soju"
],
[
"웃다",
"to laugh, to smile"
],
[
"이야기(를) 하다",
"to talk"
],
[
"-(으)면서",
"while ~ing"
],
[
"말하다",
"to talk, to speak"
],
[
"듣다",
"to listen"
],
[
"말",
"words, what someone says"
],
[
"울다",
"to cry"
],
[
"달래다",
"to comfort"
],
[
"-지 마",
"don't ~ (casual)"
],
[
"버스에 타다",
"to get on a bus"
],
[
"지하철",
"subway"
]
],
"p": [
{
"e": "-고 있어요 (is ~ing)",
"s": "민수가 침대에서 자고 있어요.",
"r": 1
},
{
"e": "N 때문에 (because of N)",
"s": "두 사람이 여자 때문에 싸우고 있어요.",
"r": 2
},
{
"e": "-(으)면서 (while ~ing)",
"s": "두 사람이 웃으면서 이야기(를) 하고 있어요.",
"r": 3
},
{
"e": "-지 마 (don't ~)",
"s": "“울지 마.”",
"r": 4
}
]
},
"너 오늘도 게임할 거야? 1": {
"s": [
[
"오늘 토요일이에요.",
"Today is Saturday."
],
[
"제리가 보통 아침을 7시에 먹어요.",
"Jerry usually eats breakfast at seven."
],
[
"그런데 오늘은 학교에 안 가서 7시 반에 먹었어요.",
"But today he doesn't have school, so he ate at 7:30.",
"But today, because he doesn't go to school, he ate at 7:30."
],
[
"“너 오늘도 게임할 거야?” 엄마가 물었어요.",
"\"Are you going to play games again today?\" Mom asked."
],
[
"“아니요. 오늘은 게임 안 할 거예요.” 제리가 말했어요.",
"\"No. I'm not going to play games today,\" Jerry said."
],
[
"“오늘 뭐 할 거야?” 엄마가 물었어요.",
"\"What are you going to do today?\" Mom asked."
],
[
"“이따가 10시에 민수 집에 갈 거예요.” 제리가 말했어요.",
"\"Later, at ten, I'm going to Minsu's house,\" Jerry said."
],
[
"“민수 집에서 뭐 할 거야?” 아빠가 물었어요.",
"\"What are you going to do at Minsu's?\" Dad asked."
],
[
"“공부할 거예요.” 제리가 말했어요.",
"\"We're going to study,\" Jerry said.",
"\"I will study,\" Jerry said."
],
[
"“몇 시에 집에 올 거야?” 엄마가 물었어요.",
"\"What time will you come home?\" Mom asked."
],
[
"“4시에 집에 올 거예요.” 제리가 말했어요.",
"\"I'll come home at four,\" Jerry said."
],
[
"“그래? 우리는 오늘 등산 갈 거야.” 아빠가 말했어요.",
"\"Really? We're going hiking today,\" Dad said.",
"\"Is that so? We, today, will go hiking,\" Dad said."
],
[
"“진짜요? 오늘 진짜 등산 갈 거예요?” 제리가 물었어요.",
"\"Really? You're really going hiking today?\" Jerry asked."
],
[
"“어. 갈 거야.” 아빠가 말했어요.",
"\"Yeah. We're going,\" Dad said."
],
[
"“오늘 진짜 추워요.” 제리가 말했어요.",
"\"It's really cold today,\" Jerry said."
],
[
"“괜찮아. 내복 입을 거야.” 엄마가 말했어요.",
"\"It's okay. We'll wear thermal underwear,\" Mom said."
]
],
"w": [
[
"토요일",
"Saturday"
],
[
"보통",
"usually"
],
[
"아침",
"breakfast, morning"
],
[
"안 가서",
"because (he) doesn't go"
],
[
"게임하다",
"to play (video) games"
],
[
"-(으)ㄹ 거예요",
"will, going to (polite)"
],
[
"-(으)ㄹ 거야",
"will, going to (casual)"
],
[
"묻다",
"to ask"
],
[
"물었어요",
"asked"
],
[
"말하다",
"to say, to tell"
],
[
"말했어요",
"said"
],
[
"뭐",
"what"
],
[
"이따가",
"later (today)"
],
[
"민수 집",
"Minsu's house"
],
[
"공부하다",
"to study"
],
[
"몇 시에",
"at what time"
],
[
"집에 오다",
"to come home"
],
[
"그래?",
"Really? / Is that so?"
],
[
"우리",
"we"
],
[
"등산(을) 가다",
"to go hiking"
],
[
"진짜",
"really"
],
[
"어",
"yeah (casual)"
],
[
"춥다",
"to be cold"
],
[
"괜찮아",
"it's okay"
],
[
"내복",
"thermal underwear"
],
[
"입다",
"to wear"
]
],
"p": [
{
"e": "-(으)ㄹ 거예요 (will, polite)",
"s": "“이따가 10시에 민수 집에 갈 거예요.” 제리가 말했어요.",
"r": 1
},
{
"e": "-(으)ㄹ 거야 (will, casual)",
"s": "“그래? 우리는 오늘 등산 갈 거야.” 아빠가 말했어요.",
"r": 2
},
{
"e": "“…” 물었어요 (… asked)",
"s": "“너 오늘도 게임할 거야?” 엄마가 물었어요.",
"v": "9HvmxUk51-w",
"t": "\"가자\" → \"가자고 했어요\" (Indirect Speech: Practice) (Part 2/2)",
"ev": "제리가 \"언제 돌아와?\"라고 물었어요."
},
{
"e": "보통 ~ / 그런데 오늘은 ~ (usually ~ / but today ~)",
"s": "그런데 오늘은 학교에 안 가서 7시 반에 먹었어요.",
"v": "8FCa-GB_Qc4",
"t": "민수가 지금 서울에 살아요 전에는 부산에 살았어요",
"ev": "제리가 보통 아침을 안 먹어요. 그런데 오늘은 먹었어요."
}
]
},
"청소를 하려고 하는데 슬리퍼가 안 보였어요 1": {
"s": [
[
"티나가 청소를 하려고 하는데 슬리퍼가 안 보였어요.",
"Tina was about to clean, but she couldn't find her slippers.",
"Tina was going to clean, but the slippers couldn't be seen."
],
[
"그래서 그냥 맨발로 했어요.",
"So she just did it barefoot.",
"So she just did it with bare feet."
],
[
"(진공)청소기로 구석구석 청소를 했어요.",
"She vacuumed every corner.",
"With the vacuum cleaner, she cleaned every nook and corner."
],
[
"40분 정도 걸렸어요.",
"It took about 40 minutes."
],
[
"허리가 아팠어요.",
"Her back hurt."
],
[
"그래서 로봇 청소기를 사야겠다고 생각했어요.",
"So she thought she should buy a robot vacuum.",
"So (she) thought, \"I should buy a robot vacuum.\""
],
[
"친구가 로봇 청소기를 샀는데 너무 편하다고 했어요.",
"A friend bought a robot vacuum and said it was really convenient.",
"A friend bought a robot vacuum, and said that it's so convenient."
],
[
"그래서 다음 주에 남편하고 같이 로봇 청소기를 사러 가기로 했어요.",
"So she decided to go buy a robot vacuum with her husband next week.",
"So next week, together with (her) husband, (she) decided to go to buy a robot vacuum."
]
],
"w": [
[
"청소(를) 하다",
"to clean"
],
[
"-(으)려고 하다",
"to be about to, to plan to"
],
[
"-(으)려고 하는데",
"was about to ~, but"
],
[
"슬리퍼",
"slippers"
],
[
"보이다",
"to be seen"
],
[
"안 보였어요",
"couldn't see (couldn't find)"
],
[
"그래서",
"so"
],
[
"그냥",
"just"
],
[
"맨발",
"bare feet"
],
[
"-(으)로",
"with, by"
],
[
"(진공)청소기",
"vacuum cleaner"
],
[
"구석구석",
"every corner, every nook"
],
[
"분",
"minute(s)"
],
[
"정도",
"about"
],
[
"걸리다",
"to take (time)"
],
[
"허리",
"lower back"
],
[
"아프다",
"to hurt"
],
[
"로봇 청소기",
"robot vacuum"
],
[
"사다",
"to buy"
],
[
"-아/어야겠다",
"should, had better"
],
[
"생각하다",
"to think"
],
[
"친구",
"friend"
],
[
"편하다",
"to be convenient, comfortable"
],
[
"-다고 하다",
"to say that ~"
],
[
"다음 주",
"next week"
],
[
"남편",
"husband"
],
[
"-하고 같이",
"together with"
],
[
"-(으)러 가다",
"to go (in order) to"
],
[
"-기로 하다",
"to decide to"
]
],
"p": [
{
"e": "-(으)려고 하는데 (was about to ~, but)",
"s": "티나가 청소를 하려고 하는데 슬리퍼가 안 보였어요.",
"v": "rsnrmAJMlP0",
"t": "키오스크에서 표 사려고 하는데, 좋은 자리는 이미 다 팔렸더라구",
"ev": "어쨌든 키오스크에서 표 사려고 하는데, 좋은 자리는 이미 다 팔렸더라구."
},
{
"e": "-아/어야겠다 (I should ~)",
"s": "그래서 로봇 청소기를 사야겠다고 생각했어요.",
"v": "ygTOeFbCDb8",
"t": "맞아, 그래도 여기가 맛있긴 해 (Part 3/3)",
"ev": "편의점이든지 카페든지 빨리 알바 시작해야겠다.”"
},
{
"e": "A-다고 했어요 (said that ~)",
"s": "친구가 로봇 청소기를 샀는데 너무 편하다고 했어요.",
"v": "Jvqwez3OOM0",
"t": "미나가 너무 당황했어요. 그렇지만 재빨리 \"죄송합니다\"라고 했어요 (Part 2/2)",
"ev": "손님이 처음에는 화를 냈어요. 그렇지만 미나가 너무 열심히 사과를 해서 그냥 웃으면서 괜찮다고 했어요."
},
{
"e": "N 정도 걸렸어요 (took about N)",
"s": "40분 정도 걸렸어요."
}
]
},
"민수가 강아지를 사고 싶어해요 1": {
"s": [
[
"민수가 강아지를 사고 싶어해요.",
"Minsu wants to buy a puppy."
],
[
"민수가 큰 검은색 강아지를 한 마리 사고 싶어해요.",
"Minsu wants to get a big black dog.",
"Minsu wants to buy one big black puppy."
],
[
"요코는 작은 핑크색 돼지를 두 마리 사고 싶어해요.",
"Yoko wants to buy two small pink pigs."
],
[
"민수가 강아지를 사러 갔어요.",
"Minsu went to buy a puppy."
],
[
"그런데 콘서트장에 강아지가 없었어요.",
"But there were no puppies at the concert hall.",
"But at the concert hall, puppies weren't there."
],
[
"그래서 민수가 많이 실망했어요.",
"So Minsu was very disappointed."
],
[
"민수가 이번에(는) 펫샵에 강아지를 사러 갔어요.",
"This time, Minsu went to a pet shop to buy a puppy.",
"Minsu, this time, went to the pet shop in order to buy a puppy."
],
[
"그 펫샵에 강아지가 한 마리 있었어요.",
"That pet shop had one puppy.",
"At that pet shop, there was one puppy."
],
[
"그런데 (그 펫샵에) 흰색 강아지만 있었어요.",
"But there was only a white puppy (at that pet shop).",
"But (at that pet shop) only a white puppy was there."
],
[
"검은색 강아지는 없었어요.",
"There was no black puppy.",
"As for a black puppy, there wasn't one."
],
[
"민수가 검은색 강아지를 사고 싶어했어요.",
"Minsu wanted to buy a black puppy."
],
[
"그런데 검은색 강아지가 없어서 흰색 강아지를 샀어요.",
"But there was no black puppy, so he bought a white puppy.",
"But because a black puppy wasn't there, he bought a white puppy."
]
],
"w": [
[
"강아지",
"puppy"
],
[
"사다",
"to buy"
],
[
"사고 싶어해요",
"wants to buy"
],
[
"-(으)러 가다",
"to go (in order) to do"
],
[
"콘서트장",
"concert hall"
],
[
"없다",
"to not be there, to not have"
],
[
"그런데",
"but"
],
[
"그래서",
"so"
],
[
"실망하다",
"to be disappointed"
],
[
"많이",
"a lot, very"
],
[
"이번에(는)",
"this time"
],
[
"펫샵",
"pet shop"
],
[
"한 마리",
"one (animal)"
],
[
"흰색",
"white"
],
[
"검은색",
"black"
],
[
"큰",
"big"
],
[
"요코",
"Yoko (a name)"
],
[
"작은",
"small"
],
[
"핑크색",
"pink"
],
[
"돼지",
"pig"
],
[
"두 마리",
"two (animals)"
],
[
"-만",
"only"
],
[
"없어서",
"because there wasn't"
],
[
"샀어요",
"bought"
]
],
"p": [
{
"e": "-고 싶어해요 (he/she wants to do ~)",
"s": "민수가 강아지를 사고 싶어해요.",
"v": "kogBj4G9FQ0",
"t": "제리가 강아지를 사고 싶어해요 (Part 1/2)",
"ev": "제리가 검은색 강아지를 사고 싶어해요."
},
{
"e": "-(으)러 갔어요 (went to do ~)",
"s": "민수가 강아지를 사러 갔어요.",
"r": 1
},
{
"e": "N만 있었어요 (there was only N)",
"s": "그런데 (그 펫샵에) 흰색 강아지만 있었어요."
},
{
"e": "N이/가 없어서 (because there was no N)",
"s": "그런데 검은색 강아지가 없어서 흰색 강아지를 샀어요.",
"v": "5Xb6YVbz3zA",
"t": "수영을 배우고 싶어요 (Part 2/2)",
"ev": "원래 아이폰 16을 사고 싶었어요. 근데 돈이 없어서 아이폰 14을 샀어요."
}
]
},
"민지가 스시를 먹으러 횟집에 갔어요 1": {
"s": [
[
"민지가 어제 부산에 놀러 갔어요.",
"Yesterday Minji went to Busan for fun.",
"Minji, yesterday, went to Busan in order to play."
],
[
"민지가 부산에서 스시를 먹고 싶어했어요.",
"Minji wanted to eat sushi in Busan."
],
[
"그래서 (민지가) 스시를 먹으러 횟집에 갔어요.",
"So Minji went to a raw fish restaurant to eat sushi.",
"So (Minji) went to a raw fish restaurant in order to eat sushi."
],
[
"그런데 그 횟집에 스시가 없었어요.",
"But that restaurant didn't have sushi.",
"But at that restaurant, there was no sushi."
],
[
"회만 있었어요.",
"It only had raw fish (hoe).",
"Only raw fish was there."
],
[
"그런데 민지가 회를 안 좋아해요.",
"But Minji doesn't like raw fish."
],
[
"그래서 민지가 다른 횟집에 갔어요.",
"So Minji went to a different restaurant."
],
[
"그래서 두 번째 횟집에 갔어요.",
"So she went to a second restaurant."
],
[
"두 번째 횟집에는 스시가 있었어요.",
"The second restaurant had sushi.",
"At the second restaurant, there was sushi."
],
[
"그런데 그 횟집은 (스시가) 너무 비쌌어요.",
"But the sushi at that restaurant was too expensive.",
"But that restaurant, (the sushi) was too expensive."
],
[
"그래서 그 횟집에서 스시를 안 먹었어요.",
"So she didn't eat sushi at that restaurant."
],
[
"그래서 다른 횟집에 갔어요.",
"So she went to another restaurant."
],
[
"세 번째 횟집에 갔어요.",
"She went to a third restaurant."
],
[
"그 횟집에도 스시가 있었어요.",
"That restaurant had sushi too.",
"At that restaurant too, there was sushi."
],
[
"그리고 그 횟집은 (스시가) 안 비쌌어요.",
"And the sushi there wasn't expensive.",
"And that restaurant, (the sushi) wasn't expensive."
],
[
"그래서 그 횟집에서 스시를 먹었어요.",
"So she ate sushi at that restaurant."
],
[
"민지가 드디어 스시를 먹었어요.",
"Minji finally ate sushi."
],
[
"그래서 민지가 기분이 좋았어요.",
"So Minji felt good.",
"So Minji's mood was good."
]
],
"w": [
[
"부산",
"Busan"
],
[
"놀러 가다",
"to go (somewhere) for fun"
],
[
"스시",
"sushi"
],
[
"먹고 싶어했어요",
"wanted to eat"
],
[
"-(으)러 가다",
"to go (in order) to do"
],
[
"횟집",
"raw fish restaurant"
],
[
"회",
"raw fish (sashimi)"
],
[
"-만",
"only"
],
[
"안 좋아해요",
"doesn't like"
],
[
"다른",
"other, different"
],
[
"두 번째",
"second"
],
[
"세 번째",
"third"
],
[
"비싸다",
"to be expensive"
],
[
"비쌌어요",
"was expensive"
],
[
"너무",
"too"
],
[
"싸다",
"to be cheap"
],
[
"-에도",
"at ~ too"
],
[
"그리고",
"and"
],
[
"드디어",
"finally"
],
[
"기분이 좋다",
"to feel good"
],
[
"그런데",
"but"
],
[
"그래서",
"so"
]
],
"p": [
{
"e": "-(으)러 갔어요 (went to do ~)",
"s": "그래서 (민지가) 스시를 먹으러 횟집에 갔어요.",
"v": "zoFsR02O5Yg",
"t": "S023 제리는 강아지를 사러 갔어요",
"ev": "가족들하고 식당에 저녁(을) 먹으러 갔어요."
},
{
"e": "-고 싶어했어요 (he/she wanted to do ~)",
"s": "민지가 부산에서 스시를 먹고 싶어했어요.",
"v": "C1upUISb21Q",
"t": "S022 제리는 강아지를 가지고 싶어해요 Part 2",
"ev": "제리는 어제 케이크를 먹고 싶어 했어요."
},
{
"e": "N만 있었어요 (there was only N)",
"s": "회만 있었어요."
},
{
"e": "너무 비쌌어요 (was too expensive)",
"s": "그런데 그 횟집은 (스시가) 너무 비쌌어요.",
"v": "F9JEuWN_z9s",
"t": "S031 제리는 오늘 비가 오는데 밖에서 축구를 해서 제리옷이 다 젖었어요",
"ev": "토니집에 가다가 마트에 들러서 과일을 샀는데 (과일이) 너무 비쌌어요."
}
]
},
"떡볶이가 많이 매웠어요 1": {
"s": [
[
"민지는 민수하고 오늘 오전에 탁구장에서 탁구를 쳤어요.",
"This morning, Minji played ping pong with Minsu at a ping pong place."
],
[
"9시 30분부터 11시 30분까지 쳤어요.",
"They played from 9:30 to 11:30."
],
[
"두 사람은 배가 고팠어요.",
"The two of them were hungry.",
"As for the two people, their stomachs were hungry."
],
[
"그래서 탁구장 앞에 식당에 갔어요.",
"So they went to the restaurant in front of the ping pong place."
],
[
"민지와 민수는 떡볶이하고 라면을 주문했어요.",
"Minji and Minsu ordered tteokbokki and ramyeon."
],
[
"떡볶이가 많이 매웠어요.",
"The tteokbokki was very spicy."
],
[
"두 사람 다 매운 음식을 좋아해요.",
"Both of them like spicy food.",
"The two people, both, like spicy food."
],
[
"그런데 라면은 너무 짰어요.",
"But the ramyeon was too salty."
],
[
"민수는 라면을 안 먹었어요.",
"Minsu didn't eat the ramyeon."
],
[
"민지만 라면을 먹었어요.",
"Only Minji ate the ramyeon."
],
[
"민지는 짠 음식을 좋아해요.",
"Minji likes salty food."
],
[
"민수는 짠 음식을 안 좋아해요.",
"Minsu doesn't like salty food."
],
[
"두 사람은 아직 배가 고팠어요.",
"The two of them were still hungry."
],
[
"그래서 아이스크림 가게에 갔어요.",
"So they went to an ice cream shop."
],
[
"민지는 단 음식을 좋아해요.",
"Minji likes sweet food."
],
[
"민지는 초콜릿 아이스크림을 주문했어요.",
"Minji ordered chocolate ice cream."
],
[
"초콜릿 아이스크림은 달았어요.",
"The chocolate ice cream was sweet."
],
[
"민수는 체리 아이스크림을 주문했어요.",
"Minsu ordered cherry ice cream."
],
[
"체리 아이스크림은 셨어요.",
"The cherry ice cream was sour."
],
[
"민수는 신 음식을 좋아해요.",
"Minsu likes sour food."
],
[
"민지하고 민수는 오후에 공부를 했어요.",
"Minji and Minsu studied in the afternoon."
],
[
"그런데 졸렸어요.",
"But they were sleepy."
],
[
"그래서 커피숍에 갔어요.",
"So they went to a coffee shop."
],
[
"민지는 카라멜 마끼아또를 마셨어요.",
"Minji drank a caramel macchiato."
],
[
"민지는 단 커피를 좋아해요.",
"Minji likes sweet coffee."
],
[
"민수는 에스프레소를 마셨어요.",
"Minsu drank an espresso."
],
[
"민수는 쓴 커피를 좋아해요.",
"Minsu likes bitter coffee."
]
],
"w": [
[
"오전",
"morning (a.m.)"
],
[
"탁구장",
"ping pong place"
],
[
"탁구를 치다",
"to play ping pong"
],
[
"~부터 ~까지",
"from ~ to ~"
],
[
"배가 고프다",
"to be hungry"
],
[
"앞",
"front"
],
[
"식당",
"restaurant"
],
[
"주문하다",
"to order"
],
[
"맵다",
"to be spicy"
],
[
"매운 음식",
"spicy food"
],
[
"두 사람 다",
"both of them"
],
[
"짜다",
"to be salty"
],
[
"짠 음식",
"salty food"
],
[
"-만",
"only"
],
[
"아직",
"still"
],
[
"가게",
"shop"
],
[
"달다",
"to be sweet"
],
[
"단 음식",
"sweet food"
],
[
"시다",
"to be sour"
],
[
"신 음식",
"sour food"
],
[
"오후",
"afternoon (p.m.)"
],
[
"졸리다",
"to be sleepy"
],
[
"커피숍",
"coffee shop"
],
[
"마시다",
"to drink"
],
[
"쓰다",
"to be bitter"
],
[
"쓴 커피",
"bitter coffee"
]
],
"p": [
{
"e": "~부터 ~까지 (from ~ to ~)",
"s": "9시 30분부터 11시 30분까지 쳤어요.",
"v": "8FCa-GB_Qc4",
"t": "민수가 지금 서울에 살아요 전에는 부산에 살았어요",
"ev": "제리가 월요일부터 금요일까지 학교에 가요."
},
{
"e": "배가 고팠어요 (was hungry)",
"s": "두 사람은 배가 고팠어요.",
"v": "XlV9SaarDqI",
"t": "민수가 오늘 아침을 조금밖에 안 먹었어요 (Part 1/2)",
"ev": "아침을 조금밖에 안 먹어서 점심 때 배가 고팠어요."
},
{
"e": "두 사람 다 (both of them)",
"s": "두 사람 다 매운 음식을 좋아해요.",
"v": "Y9QlQyF8bWg",
"t": "S018-1 제리는 미국 사람이고 토니는 영국사람이에요",
"ev": "두 사람 다 미국 사람이에요?"
},
{
"e": "단/짠/신/쓴 + N (sweet/salty/sour/bitter ~)",
"s": "민지는 단 음식을 좋아해요."
}
]
},
"민지가 100kg 바벨을 들어봤어요 1": {
"s": [
[
"민지가 어제 처음으로 헬스장에 갔어요.",
"Yesterday Minji went to the gym for the first time."
],
[
"처음에 런닝머신 (위)에서 천천히 걸었어요.",
"At first, she walked slowly on the treadmill.",
"At first, on (top of) the treadmill, she walked slowly."
],
[
"3km로 걸었어요.",
"She walked at 3 km/h.",
"She walked at 3km."
],
[
"그런데 (속도가) 너무 느렸어요.",
"But it was too slow.",
"But (the speed) was too slow."
],
[
"그래서 민지가 빨리 달렸어요.",
"So Minji ran fast."
],
[
"12km로 달렸어요.",
"She ran at 12 km/h.",
"She ran at 12km."
],
[
"그런데 이번에는 (속도가) 너무 빨랐어요.",
"But this time it was too fast.",
"But this time (the speed) was too fast."
],
[
"그래서 민지가 조금 (더) 천천히 달렸어요.",
"So Minji ran a little more slowly."
],
[
"8km로 달렸어요.",
"She ran at 8 km/h.",
"She ran at 8km."
],
[
"이번에는 적당했어요.",
"This time it was just right."
],
[
"러닝을 다 하고 웨이트를 했어요.",
"After she finished running, she did weights.",
"She finished all the running and did weights."
],
[
"처음에 ‘10kg 바벨’을 들어봤어요.",
"First, she tried lifting a 10kg barbell.",
"At first, she lifted a '10kg barbell' to see."
],
[
"그런데 (바벨이) 민지한테 너무 가벼웠어요.",
"But the barbell was too light for Minji.",
"But (the barbell) was too light to Minji."
],
[
"그래서 너무 쉽게 들었어요.",
"So she lifted it very easily."
],
[
"그래서 민지가 이번에는 100kg 바벨을 들어봤어요.",
"So this time, Minji tried lifting a 100kg barbell."
],
[
"그런데 민지한테 너무 무거웠어요.",
"But it was too heavy for Minji."
],
[
"그래서 못 들었어요.",
"So she couldn't lift it."
],
[
"그래서 민지가 이번에는 50kg 바벨을 들어봤어요.",
"So this time, Minji tried lifting a 50kg barbell."
],
[
"(50kg) 바벨이 민지한테 적당했어요.",
"The (50kg) barbell was just right for Minji."
],
[
"그래서 민지가 이 날 50kg 바벨로 운동했어요.",
"So that day, Minji worked out with the 50kg barbell.",
"So Minji, on this day, exercised with the 50kg barbell."
]
],
"w": [
[
"처음으로",
"for the first time"
],
[
"헬스장",
"gym"
],
[
"처음에",
"at first"
],
[
"런닝머신",
"treadmill"
],
[
"위",
"top, on"
],
[
"천천히",
"slowly"
],
[
"걷다 (걸었어요)",
"to walk (walked)"
],
[
"-(으)로",
"at (a speed); with (a tool)"
],
[
"속도",
"speed"
],
[
"느리다",
"to be slow"
],
[
"빨리",
"fast, quickly"
],
[
"달리다",
"to run"
],
[
"빠르다",
"to be fast"
],
[
"이번에는",
"this time"
],
[
"적당하다",
"to be just right"
],
[
"다 하고",
"after finishing"
],
[
"웨이트",
"weights"
],
[
"바벨",
"barbell"
],
[
"들다",
"to lift"
],
[
"들어봤어요",
"tried lifting"
],
[
"가볍다",
"to be light"
],
[
"-한테",
"for (a person)"
],
[
"쉽게",
"easily"
],
[
"무겁다",
"to be heavy"
],
[
"못 들었어요",
"couldn't lift"
],
[
"운동하다",
"to exercise, to work out"
]
],
"p": [
{
"e": "-아/어 봤어요 (tried ~ing)",
"s": "처음에 ‘10kg 바벨’을 들어봤어요.",
"r": 1
},
{
"e": "너무 느렸어요 / 빨랐어요 (was too slow / too fast)",
"s": "그런데 (속도가) 너무 느렸어요.",
"v": "TTitkxebJ8k",
"t": "S034 어제 공원에서 2시간 동안 걸었어요",
"ev": "제리가 처음에 런닝머신 위에서 4km로 걸었어요. 그런데 너무 느렸어요."
},
{
"e": "N한테 너무 가벼웠어요 (was too light for N)",
"s": "그런데 (바벨이) 민지한테 너무 가벼웠어요.",
"r": 1
},
{
"e": "N한테 적당했어요 (was just right for N)",
"s": "(50kg) 바벨이 민지한테 적당했어요.",
"r": 1
}
]
},
"민지가 항상 밥을 빨리 먹어요 1": {
"s": [
[
"민지가 항상 밥을 빨리 먹어요.",
"Minji always eats fast.",
"Minji always eats rice fast."
],
[
"오늘도 밥을 빨리 먹었어요.",
"Today she ate fast again.",
"Today too, she ate rice fast."
],
[
"어머니가 “좀 천천히 먹어”라고 (말)했어요.",
"Her mother said, \"Eat a little more slowly.\""
],
[
"그래서 민지가 밥을 천천히 먹었어요.",
"So Minji ate slowly."
],
[
"민지가 오늘 학교에서 ‘달리기 연습’을 했어요.",
"Today Minji had running practice at school.",
"Minji, today, did 'running practice' at school."
],
[
"민지는 반에서 제일 빨라요.",
"Minji is the fastest in her class.",
"Minji, in the class, is the most fast."
],
[
"토니는 반에서 제일 느려요.",
"Tony is the slowest in the class.",
"Tony, in the class, is the most slow."
]
],
"w": [
[
"항상",
"always"
],
[
"밥",
"rice, a meal"
],
[
"빨리",
"fast, quickly"
],
[
"천천히",
"slowly"
],
[
"-도",
"too, also"
],
[
"어머니",
"mother"
],
[
"좀",
"a little"
],
[
"“~”라고 (말)했어요",
"said \"~\""
],
[
"학교",
"school"
],
[
"달리기",
"running"
],
[
"연습",
"practice"
],
[
"반",
"class"
],
[
"제일",
"the most"
],
[
"빠르다",
"to be fast"
],
[
"느리다",
"to be slow"
]
],
"p": [
{
"e": "“~”라고 (말)했어요 (said \"~\")",
"s": "어머니가 “좀 천천히 먹어”라고 (말)했어요.",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "그 때 민지가 \"먹지 마. 그거 상했어\"라고 했어요."
},
{
"e": "제일 (the most)",
"s": "민지는 반에서 제일 빨라요.",
"v": "8r6AmILfVjQ",
"t": "S024 제리는 한국말을 할 수 있어요",
"ev": "우리 반에서 누가 테니스를 제일 잘 쳐요?"
},
{
"e": "천천히 먹었어요 (ate slowly)",
"s": "그래서 민지가 밥을 천천히 먹었어요."
}
]
},
"민지네 가족은 태국에 안 가 봤어요 1": {
"s": [
[
"민지네 가족이 내일 민수네 가족하고 태국에 여행(을) 가요.",
"Tomorrow, Minji's family is going on a trip to Thailand with Minsu's family.",
"Minji's family, tomorrow, with Minsu's family, goes on a trip to Thailand."
],
[
"민수네 가족은 전에 태국에 가 봤어요.",
"Minsu's family has been to Thailand before.",
"Minsu's family has tried going to Thailand before."
],
[
"그런데 민지네 가족은 태국에 안 가 봤어요.",
"But Minji's family has never been to Thailand.",
"But Minji's family hasn't tried going to Thailand."
],
[
"민지가 그린커리를 아직 안 먹어 봤어요.",
"Minji hasn't eaten green curry yet."
],
[
"그래서 민지가 태국에서 그린커리를 먹고 싶어해요.",
"So Minji wants to eat green curry in Thailand."
],
[
"그린커리는 매워요.",
"Green curry is spicy."
],
[
"민지가 매운 음식을 좋아해요.",
"Minji likes spicy food."
],
[
"그래서 민지가 이번에 그린커리를 먹어 보고 싶어해요.",
"So Minji wants to try green curry this time.",
"So Minji, this time, wants to try eating green curry."
],
[
"민수는 그린커리를 먹어 봤어요.",
"Minsu has eaten green curry before.",
"Minsu has tried eating green curry."
],
[
"민수는 작년에 태국에서 가족들하고 그린커리를 먹어 봤어요.",
"Last year, Minsu had green curry in Thailand with his family.",
"Minsu, last year, in Thailand, with his family, tried eating green curry."
],
[
"그렇지만 이번에는 그린커리를 안 먹고 싶어해요.",
"But this time, he doesn't want to eat green curry."
],
[
"민수는 매운 음식을 안 좋아해요.",
"Minsu doesn't like spicy food."
],
[
"그런데 민수한테 그린커리는 매워요.",
"And green curry is spicy for Minsu.",
"But to Minsu, green curry is spicy."
],
[
"이번에는 똠양꿍을 먹어 보고 싶어해요.",
"This time, he wants to try tom yum goong.",
"This time, he wants to try eating tom yum goong."
],
[
"‘민지네 가족하고 민수네 가족’이 이번에/ 이번 여행 때 같이 스쿠버 다이빙을 할 거예요.",
"Minji's family and Minsu's family are going to go scuba diving together on this trip.",
"'Minji's family and Minsu's family' will do scuba diving together this time / during this trip."
],
[
"민수네 가족은 스쿠버 다이빙을 해 봤어요.",
"Minsu's family has gone scuba diving before.",
"Minsu's family has tried doing scuba diving."
],
[
"올해 뉴질랜드에서 스쿠버 다이빙을 해 봤어요.",
"They went scuba diving in New Zealand this year.",
"This year, in New Zealand, they tried doing scuba diving."
],
[
"그런데 민지네 가족은 아직 스쿠버 다이빙을 안 해 봤어요.",
"But Minji's family hasn't tried scuba diving yet."
],
[
"민수는 스쿠버 다이빙을 할 수 있어요.",
"Minsu can scuba dive.",
"Minsu can do scuba diving."
],
[
"그렇지만 잘 못해요.",
"But he's not very good at it.",
"But he can't do it well."
],
[
"민지는 스쿠버 다이빙을 못 해요.",
"Minji can't scuba dive.",
"Minji can't do scuba diving."
],
[
"그래서 민지하고 민수가 이번 여행 때 ‘스쿠버 다이빙 강사’한테(서) 같이 스쿠버 다이빙을 배울 거예요.",
"So on this trip, Minji and Minsu will learn scuba diving together from a scuba diving instructor.",
"So Minji and Minsu, during this trip, from the 'scuba diving instructor', will learn scuba diving together."
],
[
"‘스쿠버 다이빙 강사’는 스쿠버 다이빙을 잘해요.",
"The scuba diving instructor is good at scuba diving.",
"The 'scuba diving instructor' does scuba diving well."
],
[
"민수가 태국 마사지를 받아 봤어요.",
"Minsu has had a Thai massage before.",
"Minsu has tried receiving a Thai massage."
],
[
"작년에 태국에서 가족들하고 태국 마사지를 받아 봤어요.",
"Last year, he got a Thai massage in Thailand with his family."
],
[
"민지는 태국 마사지를 아직 안 받아 봤어요.",
"Minji hasn't had a Thai massage yet."
],
[
"이번 여행 때 민지하고 민수가 같이 태국 마사지를 받을 거예요.",
"On this trip, Minji and Minsu will get a Thai massage together."
],
[
"민수는 ‘쑤타이’를 입어 봤어요.",
"Minsu has worn chut thai (traditional Thai clothes) before.",
"Minsu has tried wearing 'chut thai'."
],
[
"작년 여행 때 입어 봤어요.",
"He wore it on last year's trip.",
"During last year's trip, he tried wearing it."
],
[
"민지는 쑤타이를 아직 안 입어 봤어요.",
"Minji hasn't worn chut thai yet."
],
[
"남자 쑤타이는 멋있어요.",
"Men's chut thai looks cool.",
"Men's chut thai is cool."
],
[
"여자 쑤타이는 예뻐요.",
"Women's chut thai is pretty."
]
],
"w": [
[
"-네 가족",
"~'s family"
],
[
"태국",
"Thailand"
],
[
"여행(을) 가다",
"to go on a trip"
],
[
"전에",
"before"
],
[
"가 봤어요",
"have been (there)"
],
[
"안 가 봤어요",
"have never been"
],
[
"아직",
"yet, still"
],
[
"그린커리",
"green curry"
],
[
"먹어 보다",
"to try eating"
],
[
"먹어 보고 싶어해요",
"wants to try eating"
],
[
"맵다",
"to be spicy"
],
[
"작년",
"last year"
],
[
"똠양꿍",
"tom yum goong (Thai soup)"
],
[
"스쿠버 다이빙",
"scuba diving"
],
[
"해 보다",
"to try doing"
],
[
"올해",
"this year"
],
[
"뉴질랜드",
"New Zealand"
],
[
"할 수 있어요",
"can do"
],
[
"잘 못해요",
"not good at it"
],
[
"못 해요",
"can't do"
],
[
"강사",
"instructor"
],
[
"-한테(서)",
"from (a person)"
],
[
"배울 거예요",
"will learn"
],
[
"잘하다",
"to be good at"
],
[
"마사지를 받다",
"to get a massage"
],
[
"쑤타이",
"chut thai (traditional Thai clothes)"
],
[
"입어 보다",
"to try wearing"
],
[
"멋있다",
"to be cool, stylish"
],
[
"예쁘다",
"to be pretty"
],
[
"같이",
"together"
]
],
"p": [
{
"e": "-아/어 봤어요 (have been / have tried before)",
"s": "민수네 가족은 전에 태국에 가 봤어요.",
"v": "4LTAjZrG6aE",
"t": "골목 국밥집 (The Alley Gukbap Place) 1 | 거기 보기보다 맛있더라고 (Part 1/2)",
"ev": "수진이가 회사 앞 골목에 있는 작은 국밥집에 처음 가 봤어요."
},
{
"e": "-아/어 보고 싶어해요 (he/she wants to try ~)",
"s": "이번에는 똠양꿍을 먹어 보고 싶어해요."
},
{
"e": "-(으)ㄹ 수 있어요 / 잘 못해요 (can / not good at)",
"s": "민수는 스쿠버 다이빙을 할 수 있어요.",
"v": "MFMBDTplvnc",
"t": "민수가 수영을 할 수 있어요 (Part 2/2)",
"ev": "그 피아노 선생님이 수영도 할 수 있어요. 그렇지만 잘 못 해요."
},
{
"e": "N한테(서) 배울 거예요 (will learn from N)",
"s": "그래서 민지하고 민수가 이번 여행 때 ‘스쿠버 다이빙 강사’한테(서) 같이 스쿠버 다이빙을 배울 거예요."
}
]
},
"아침에 밥을 먹고 스트레칭을 했어요 1": {
"s": [
[
"민지가 오늘 아침에 6시에 일어났어요.",
"Minji got up at 6 this morning.",
"Minji, this morning, got up at 6 o'clock."
],
[
"오늘 날씨가 춥고 흐렸어요.",
"Today the weather was cold and cloudy."
],
[
"아침에 밥을 먹고 스트레칭을 했어요.",
"In the morning, she ate and then stretched.",
"In the morning, she ate rice and did stretching."
],
[
"그리고 운동을 하고 샤워를 했어요.",
"Then she worked out and took a shower.",
"And she did exercise and did a shower."
],
[
"12시에 점심을 먹었어요.",
"She ate lunch at 12."
],
[
"그리고 넷플릭스를 보고 게임을 했어요.",
"Then she watched Netflix and played games."
],
[
"3시에 스트레칭을 하고 낮잠을 잤어요.",
"At 3, she stretched and took a nap.",
"At 3 o'clock, she did stretching and slept a nap."
],
[
"6시에 저녁을 먹었어요.",
"She ate dinner at 6."
],
[
"그리고 숙제를 하고 넷플릭스를 봤어요.",
"Then she did her homework and watched Netflix."
]
],
"w": [
[
"아침",
"morning; breakfast"
],
[
"일어나다",
"to get up"
],
[
"날씨",
"weather"
],
[
"춥다",
"to be cold"
],
[
"흐리다",
"to be cloudy"
],
[
"밥을 먹다",
"to eat (a meal)"
],
[
"스트레칭",
"stretching"
],
[
"그리고",
"and (then)"
],
[
"운동하다",
"to exercise"
],
[
"샤워하다",
"to take a shower"
],
[
"점심",
"lunch"
],
[
"넷플릭스",
"Netflix"
],
[
"게임하다",
"to play games"
],
[
"낮잠을 자다",
"to take a nap"
],
[
"저녁",
"dinner; evening"
],
[
"숙제",
"homework"
],
[
"-고",
"and (then)"
]
],
"p": [
{
"e": "N시에 일어났어요 (got up at N o'clock)",
"s": "민지가 오늘 아침에 6시에 일어났어요.",
"v": "Kg5OaEwq6F0",
"t": "티나가 몇 시에 일어났어요 (Part 1/3)",
"ev": "티나가 아침 다섯 시에 일어났어요."
},
{
"e": "A고 B했어요 (did A and then B)",
"s": "아침에 밥을 먹고 스트레칭을 했어요.",
"v": "x4dKLKf7Is0",
"t": "S033 제리가 캠핑을 가기로 했어요",
"ev": "배가 너무 고파서 맥도날드에서 아침을 먹고 가기로 했어요."
},
{
"e": "날씨가 A고 B (the weather was A and B)",
"s": "오늘 날씨가 춥고 흐렸어요."
}
]
},
"오늘 아침에는 아침을 먹고 학교에 갔어요 1": {
"s": [
[
"민지가 보통 아침을 안 먹어요.",
"Minji usually doesn't eat breakfast."
],
[
"그런데 오늘 아침에는 너무 배(가) 고팠어요.",
"But this morning she was really hungry.",
"But as for this morning, her stomach was very hungry."
],
[
"그래서 오늘 아침에는 아침을 먹고 학교에 갔어요.",
"So this morning she ate breakfast and then went to school."
],
[
"민지가 6시에 집에 왔어요.",
"Minji came home at 6."
],
[
"드라마를 보고 싶어했어요.",
"She wanted to watch a drama."
],
[
"그런데 숙제가 많이 있었어요.",
"But she had a lot of homework.",
"But there was a lot of homework."
],
[
"그래서 숙제를 (다) 하고 드라마를 봤어요.",
"So she finished her homework and then watched the drama.",
"So she did (all) the homework and then watched the drama."
],
[
"민지가 주로 9시에 자요.",
"Minji usually goes to bed at 9.",
"Minji mostly sleeps at 9."
],
[
"그런데 오늘은 9시에 잠이 안 왔어요.",
"But tonight she couldn't fall asleep at 9.",
"But as for today, at 9, sleep didn't come."
],
[
"그래서 10시까지 넷플릭스를 보고 잤어요.",
"So she watched Netflix until 10 and then went to sleep."
]
],
"w": [
[
"보통",
"usually"
],
[
"아침",
"morning; breakfast"
],
[
"안 먹어요",
"doesn't eat"
],
[
"그런데",
"but"
],
[
"너무",
"very, so"
],
[
"배",
"stomach"
],
[
"배(가) 고프다",
"to be hungry"
],
[
"배(가) 고팠어요",
"was hungry"
],
[
"그래서",
"so"
],
[
"-고",
"and then (A, then B)"
],
[
"먹고",
"ate and then"
],
[
"집에 오다",
"to come home"
],
[
"드라마",
"TV drama"
],
[
"보고 싶어하다",
"to want to watch (about someone else)"
],
[
"숙제",
"homework"
],
[
"숙제를 하다",
"to do homework"
],
[
"다",
"all"
],
[
"다 하다",
"to finish"
],
[
"주로",
"usually, mostly"
],
[
"자다",
"to sleep"
],
[
"잠",
"sleep (noun)"
],
[
"잠이 안 오다",
"can't fall asleep"
],
[
"-까지",
"until"
],
[
"넷플릭스",
"Netflix"
]
],
"p": [
{
"e": "보통 … 그런데 오늘은 (usually … but today)",
"s": "민지가 보통 아침을 안 먹어요.",
"v": "8FCa-GB_Qc4",
"t": "민수가 지금 서울에 살아요 전에는 부산에 살았어요",
"ev": "제리가 보통 아침을 안 먹어요. 그런데 오늘은 먹었어요."
},
{
"e": "배(가) 고팠어요 (was hungry)",
"s": "그런데 오늘 아침에는 너무 배(가) 고팠어요.",
"v": "XlV9SaarDqI",
"t": "민수가 오늘 아침을 조금밖에 안 먹었어요 (Part 1/2)",
"ev": "아침을 조금밖에 안 먹어서 점심 때 배가 고팠어요."
},
{
"e": "A-고 잤어요 (did A, then went to sleep)",
"s": "그래서 10시까지 넷플릭스를 보고 잤어요.",
"v": "F9JEuWN_z9s",
"t": "S031 제리는 오늘 비가 오는데 밖에서 축구를 해서 제리옷이 다 젖었어요",
"ev": "제리는 약을 안 좋아하지만 그날 약을 먹고 잤어요."
},
{
"e": "잠이 안 왔어요 (couldn't fall asleep)",
"s": "그런데 오늘은 9시에 잠이 안 왔어요."
}
]
},
"민지가 오후에 민수를 만나서 영화를 봤어요 1": {
"s": [
[
"오늘 토요일이에요.",
"Today is Saturday."
],
[
"민지가 아침에 토스트를 만들어(서) 먹었어요.",
"In the morning, Minji made toast and ate it."
],
[
"민지가 오후에 민수를 만나서 영화를 봤어요.",
"In the afternoon, Minji met Minsu and watched a movie with him."
],
[
"민지가 저녁에 도서관에 가서 공부했어요.",
"In the evening, Minji went to the library and studied there."
],
[
"그리고 밤에 집에 와서 숙제를 했어요.",
"Then at night she came home and did her homework."
]
],
"w": [
[
"토요일",
"Saturday"
],
[
"아침에",
"in the morning"
],
[
"토스트",
"toast"
],
[
"만들다",
"to make"
],
[
"만들어(서)",
"made and then"
],
[
"만들어(서) 먹다",
"to make and eat"
],
[
"오후에",
"in the afternoon"
],
[
"만나다",
"to meet"
],
[
"만나서",
"met and then"
],
[
"영화",
"movie"
],
[
"영화를 보다",
"to watch a movie"
],
[
"저녁에",
"in the evening"
],
[
"도서관",
"library"
],
[
"가다",
"to go"
],
[
"가서",
"went (there) and then"
],
[
"공부하다",
"to study"
],
[
"그리고",
"and, then"
],
[
"밤",
"night"
],
[
"밤에",
"at night"
],
[
"오다",
"to come"
],
[
"와서",
"came and then"
],
[
"숙제를 하다",
"to do homework"
]
],
"p": [
{
"e": "만들어서 (made and then …)",
"s": "민지가 아침에 토스트를 만들어(서) 먹었어요.",
"v": "AZQy3P7cj8s",
"t": "어제 나하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든 (Part 1/2)",
"ev": "엄마가 쿠키를 여섯 개 만들어서 아이들한테 똑같이 나눠줬어요."
},
{
"e": "만나서 (met and then …)",
"s": "민지가 오후에 민수를 만나서 영화를 봤어요.",
"v": "IZda9ebomtQ",
"t": "나 목요일에 민수랑 모모코랑 영화 보러 다녀왔거든",
"ev": "어, 그렇더라구. 겨우 민수 만나서 영화관으로 올라갔어."
},
{
"e": "가서 / 와서 (went / came and then …)",
"s": "민지가 저녁에 도서관에 가서 공부했어요."
}
]
},
"편의점에 가서 커피를 사 마셨어요 1": {
"s": [
[
"민수가 아침에 토스트를 만들어 먹었어요.",
"In the morning, Minsu made toast and ate it."
],
[
"그리고 편의점에 가(서) 커피를 사 마셨어요.",
"Then he went to a convenience store, bought a coffee, and drank it."
],
[
"10시에 도서관에 가(서) 공부를 했어요.",
"At 10, he went to the library and studied."
],
[
"그리고 4시에 친구를 만나(서) 영화를 봤어요.",
"And at 4, he met a friend and watched a movie."
],
[
"저녁에 집에 와(서) 숙제를 했어요.",
"In the evening, he came home and did his homework."
],
[
"숙제를 다 하고 잤어요.",
"He finished all his homework and then went to sleep.",
"He did all the homework and then slept."
],
[
"다음 날 아침에 일어나서 밥을 먹고 넷플릭스를 봤어요.",
"The next morning, he got up, ate, and watched Netflix.",
"The next day in the morning, he got up, ate a meal, and then watched Netflix."
]
],
"w": [
[
"토스트",
"toast"
],
[
"만들어 먹다",
"to make and eat"
],
[
"편의점",
"convenience store"
],
[
"가(서)",
"went (there) and then"
],
[
"사 마시다",
"to buy and drink"
],
[
"도서관",
"library"
],
[
"공부를 하다",
"to study"
],
[
"친구",
"friend"
],
[
"만나(서)",
"met and then"
],
[
"영화",
"movie"
],
[
"저녁",
"evening"
],
[
"와(서)",
"came and then"
],
[
"숙제",
"homework"
],
[
"다",
"all"
],
[
"다 하다",
"to finish"
],
[
"-고",
"and then"
],
[
"자다",
"to sleep"
],
[
"다음 날",
"the next day"
],
[
"일어나다",
"to get up"
],
[
"일어나서",
"got up and then"
],
[
"밥",
"meal, rice"
],
[
"넷플릭스",
"Netflix"
]
],
"p": [
{
"e": "가(서) (go somewhere and do something there)",
"s": "10시에 도서관에 가(서) 공부를 했어요."
},
{
"e": "-고 잤어요 (did …, then went to sleep)",
"s": "숙제를 다 하고 잤어요.",
"v": "F9JEuWN_z9s",
"t": "S031 제리는 오늘 비가 오는데 밖에서 축구를 해서 제리옷이 다 젖었어요",
"ev": "제리는 약을 안 좋아하지만 그날 약을 먹고 잤어요."
},
{
"e": "일어나서 (got up and then …)",
"s": "다음 날 아침에 일어나서 밥을 먹고 넷플릭스를 봤어요."
}
]
},
"학교 가다가 사고가 났어요 1": {
"s": [
[
"토니가 보통 운전(을) 해서 학교에 가요.",
"Tony usually drives to school.",
"Tony usually goes to school by driving."
],
[
"그런데 오늘 아침에 학교에 가다가 사고가 났어요.",
"But this morning, on his way to school, he had an accident.",
"But this morning, while going to school, an accident happened."
],
[
"그래서 차에서 내렸어요.",
"So he got out of the car."
],
[
"그리고 걸어서 학교에 갔어요.",
"And he walked to school.",
"And he went to school by walking."
]
],
"w": [
[
"보통",
"usually"
],
[
"운전",
"driving"
],
[
"운전(을) 하다",
"to drive"
],
[
"운전(을) 해서",
"by driving"
],
[
"학교",
"school"
],
[
"가다가",
"on the way (while going)"
],
[
"사고",
"accident"
],
[
"나다",
"to happen, occur"
],
[
"사고가 났어요",
"an accident happened"
],
[
"그래서",
"so"
],
[
"차",
"car"
],
[
"내리다",
"to get off, get out"
],
[
"차에서 내렸어요",
"got out of the car"
],
[
"걷다",
"to walk"
],
[
"걸어서",
"on foot, by walking"
],
[
"타다",
"to ride, get on"
]
],
"p": [
{
"e": "가다가 (on the way)",
"s": "그런데 오늘 아침에 학교에 가다가 사고가 났어요.",
"v": "6C2cyqF93mY",
"t": "토니가 배고프다고 빵집에 가자는 거예요",
"ev": "어찌저찌해서 아침 먹고 나서 학교에 가다가 토니를 만났어요."
},
{
"e": "운전(을) 해서 (by driving)",
"s": "토니가 보통 운전(을) 해서 학교에 가요."
},
{
"e": "차에서 내렸어요 (got out of the car)",
"s": "그래서 차에서 내렸어요."
},
{
"e": "걸어서 (on foot)",
"s": "그리고 걸어서 학교에 갔어요."
}
]
},
"내일 시험이 있어서 늦게까지 공부했어요 1": {
"s": [
[
"요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.",
"This morning, Yoko went to a study café to get ready for a test.",
"Yoko, this morning, went to a study café in order to prepare for a test."
],
[
"날씨가 추워서 요코가 오늘 코트를 입었어요.",
"It was cold, so Yoko wore a coat today.",
"Because the weather was cold, Yoko wore a coat today."
],
[
"어젯밤에 눈이 많이 와서 (오늘) 길이 많이 미끄러웠어요.",
"It snowed a lot last night, so the roads were very slippery.",
"Because a lot of snow came last night, the road was very slippery (today)."
],
[
"배(가) 고파서 편의점에 들러서 샌드위치를 샀어요.",
"She was hungry, so she stopped by a convenience store and bought a sandwich.",
"Because her stomach was hungry, she dropped by a convenience store and bought a sandwich."
],
[
"목(이) 말라서 생수도 샀어요.",
"She was thirsty, so she bought a bottle of water too.",
"Because her throat was dry, she bought water too."
],
[
"어제 (신용) 카드를 잃어버려서 현금으로 (돈을) 냈어요.",
"She lost her (credit) card yesterday, so she paid in cash.",
"Because she lost her (credit) card yesterday, she paid (money) with cash."
],
[
"내일 시험이 있어서 늦게까지 공부했어요.",
"She has a test tomorrow, so she studied until late.",
"Because there is a test tomorrow, she studied until late."
]
],
"w": [
[
"스터디 카페",
"study café"
],
[
"시험",
"test, exam"
],
[
"준비하다",
"to prepare"
],
[
"-(으)러 가다",
"to go (in order) to do"
],
[
"날씨",
"weather"
],
[
"춥다",
"to be cold"
],
[
"추워서",
"because it's cold"
],
[
"코트",
"coat"
],
[
"입다",
"to wear (clothes)"
],
[
"어젯밤",
"last night"
],
[
"눈이 오다",
"to snow"
],
[
"길",
"road, street"
],
[
"미끄럽다",
"to be slippery"
],
[
"배(가) 고프다",
"to be hungry"
],
[
"편의점",
"convenience store"
],
[
"들르다",
"to drop by"
],
[
"들러서",
"dropped by and"
],
[
"샌드위치",
"sandwich"
],
[
"목(이) 마르다",
"to be thirsty"
],
[
"생수",
"bottled water"
],
[
"-도",
"too, also"
],
[
"(신용) 카드",
"(credit) card"
],
[
"잃어버리다",
"to lose"
],
[
"현금",
"cash"
],
[
"돈을 내다",
"to pay"
],
[
"내일",
"tomorrow"
],
[
"늦게",
"late"
],
[
"-까지",
"until"
]
],
"p": [
{
"e": "-아/어서 (because)",
"s": "날씨가 추워서 요코가 오늘 코트를 입었어요.",
"r": 1
},
{
"e": "-(으)러 갔어요 (went to do)",
"s": "요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.",
"r": 1
},
{
"e": "들러서 (stopped by and …)",
"s": "배(가) 고파서 편의점에 들러서 샌드위치를 샀어요.",
"r": 1
},
{
"e": "잃어버려서 (because I lost …)",
"s": "어제 (신용) 카드를 잃어버려서 현금으로 (돈을) 냈어요.",
"r": 1
}
]
},
"오늘은 식빵이 없어서 샌드위치를 못 만들었어요 1": {
"s": [
[
"민지가 샌드위치를 너무 좋아해서 매일 아침에 집에서 샌드위치를 만들어(서) 먹어요.",
"Minji loves sandwiches, so every morning she makes one at home and eats it.",
"Because Minji likes sandwiches so much, every morning at home she makes a sandwich and eats it."
],
[
"그런데 오늘은 식빵이 없어서 샌드위치를 못 만들었어요.",
"But today she had no bread, so she couldn't make a sandwich.",
"But as for today, because there was no bread, she couldn't make a sandwich."
],
[
"민지가 커피를 진짜 좋아해서 매일 아침에 집에서 커피를 내려(서) 마셔요.",
"Minji really loves coffee, so every morning she brews coffee at home and drinks it.",
"Because Minji really likes coffee, every morning at home she brews coffee and drinks it."
],
[
"그런데 오늘 커피 원두가 없어서 커피를 못 내렸어요.",
"But today she had no coffee beans, so she couldn't brew any coffee.",
"But today, because there were no coffee beans, she couldn't brew coffee."
]
],
"w": [
[
"샌드위치",
"sandwich"
],
[
"너무",
"so much, really"
],
[
"좋아하다",
"to like"
],
[
"좋아해서",
"because (she) likes"
],
[
"매일",
"every day"
],
[
"아침",
"morning"
],
[
"집에서",
"at home"
],
[
"만들다",
"to make"
],
[
"만들어(서) 먹다",
"to make and eat"
],
[
"그런데",
"but"
],
[
"식빵",
"sliced bread"
],
[
"빵",
"bread"
],
[
"없다",
"to not have, there is no"
],
[
"없어서",
"because there is no"
],
[
"못",
"can't, couldn't"
],
[
"못 만들었어요",
"couldn't make"
],
[
"진짜",
"really"
],
[
"커피를 내리다",
"to brew coffee (drip)"
],
[
"내려(서) 마시다",
"to brew and drink"
],
[
"커피 원두",
"coffee beans"
],
[
"못 내렸어요",
"couldn't brew"
]
],
"p": [
{
"e": "없어서 (because there's no …)",
"s": "그런데 오늘은 식빵이 없어서 샌드위치를 못 만들었어요.",
"v": "DDl_W_waUZc",
"t": "어제 아침에 날씨가 좋아서 제리가 밖에서 요가를 했어요",
"ev": "그런데 오늘 아침에는 떡볶이가 없어서 [업써서] 삼겹살을 먹었어요."
},
{
"e": "못 V (couldn't)",
"s": "그런데 오늘 커피 원두가 없어서 커피를 못 내렸어요.",
"v": "N6j-Pzt703g",
"t": "돈이 2천원 밖에 없었어요 (Part 2/2)",
"ev": "시간이 조금밖에 없어서 핫바를 조금밖에 못 먹었어요."
},
{
"e": "좋아해서 (because she likes …)",
"s": "민지가 샌드위치를 너무 좋아해서 매일 아침에 집에서 샌드위치를 만들어(서) 먹어요."
},
{
"e": "커피를 내려(서) 마셔요 (brews coffee and drinks it)",
"s": "민지가 커피를 진짜 좋아해서 매일 아침에 집에서 커피를 내려(서) 마셔요."
}
]
},
"제리가 반팔 티셔츠하고 반바지를 입고 나갔어요 1": {
"s": [
[
"오늘 날씨가 너무 더웠어요.",
"It was really hot today.",
"Today the weather was too hot."
],
[
"그래서 제리가 반팔 티셔츠하고 반바지를 입고 (밖에) 나갔어요.",
"So Jerry went out in a short-sleeved T-shirt and shorts.",
"So Jerry put on a short-sleeved T-shirt and shorts and went out."
],
[
"제리가 슬리퍼를 신고 자전거를 탔어요.",
"Jerry rode his bike in slippers.",
"Jerry put on slippers and rode a bicycle."
],
[
"토니는 스니커즈를 신고 (밖에) 나갔어요.",
"Tony went out in sneakers.",
"As for Tony, he put on sneakers and went out."
],
[
"제리가 지금 반바지하고 반팔 티셔츠를 입고 있어요.",
"Jerry is wearing shorts and a short-sleeved T-shirt now."
],
[
"토니가 지금 스니커즈를 신고 있어요.",
"Tony is wearing sneakers now."
],
[
"제리가 오늘 빨간(색) 모자를 쓰고 밖에 나갔어요.",
"Today Jerry went out wearing a red cap.",
"Jerry today put on a red cap and went outside."
],
[
"토니는 모자를 안 쓰고 나갔어요.",
"Tony went out without a cap.",
"As for Tony, he didn't put on a cap and went out."
],
[
"제리는 지금 모자를 쓰고 있어요. 토니는 지금 모자를 안 쓰고 있어요.",
"Jerry is wearing a cap now. Tony isn't wearing a cap now."
]
],
"w": [
[
"날씨",
"weather"
],
[
"덥다",
"to be hot"
],
[
"더웠어요",
"was hot"
],
[
"반팔",
"short sleeves"
],
[
"긴팔",
"long sleeves"
],
[
"티셔츠",
"T-shirt"
],
[
"반바지",
"shorts"
],
[
"입다",
"to wear (clothes)"
],
[
"입고",
"wearing (clothes)"
],
[
"밖에",
"outside"
],
[
"나가다",
"to go out"
],
[
"슬리퍼",
"slippers"
],
[
"신다",
"to wear (shoes, socks)"
],
[
"신고",
"wearing (shoes)"
],
[
"자전거",
"bicycle"
],
[
"타다",
"to ride"
],
[
"스니커즈",
"sneakers"
],
[
"지금",
"now"
],
[
"입고 있어요",
"is wearing"
],
[
"빨간(색)",
"red"
],
[
"모자",
"cap, hat"
],
[
"쓰다",
"to wear (on the head or face)"
],
[
"쓰고",
"wearing (a hat)"
],
[
"안 쓰고",
"without (a hat)"
]
],
"p": [
{
"e": "입고 나갔어요 (went out wearing)",
"s": "그래서 제리가 반팔 티셔츠하고 반바지를 입고 (밖에) 나갔어요.",
"r": 1
},
{
"e": "신고 (wearing shoes)",
"s": "제리가 슬리퍼를 신고 자전거를 탔어요.",
"r": 1
},
{
"e": "쓰고 / 안 쓰고 (with / without a hat)",
"s": "토니는 모자를 안 쓰고 나갔어요.",
"r": 2
},
{
"e": "-고 있어요 (is wearing now)",
"s": "토니가 지금 스니커즈를 신고 있어요.",
"r": 2
}
]
},
"오늘 비가 오는데 제리가 밖에서 축구를 했어요 1": {
"s": [
[
"오늘 비가 오는데 제리가 밖에서 축구를 해서 옷이 다 젖었어요.",
"It was raining today, but Jerry played soccer outside, so his clothes got soaked.",
"Today it is raining, and Jerry played soccer outside, so his clothes all got wet."
],
[
"그런데 핸드폰은 조금밖에 안 젖었어요.",
"But his phone only got a little wet.",
"But as for the phone, it got wet only a little."
],
[
"모자가 다 젖어서 (모자를) 벗고 축구를 했어요.",
"His cap got soaked, so he took it off and played soccer.",
"Because the cap got all wet, he took off (the cap) and played soccer."
],
[
"몸이 다 젖었는데 계속 축구를 했어요.",
"He was wet all over, but he kept playing soccer.",
"His body was all wet, but he continued to play soccer."
],
[
"그래서 감기에 걸렸어요.",
"So he caught a cold."
],
[
"감기에 걸렸는데 다음 날 학교에 갔어요.",
"He had a cold, but he went to school the next day.",
"He caught a cold, and the next day he went to school."
],
[
"그래서 감기가 훨씬 (더) 심해졌어요.",
"So his cold got much worse.",
"So the cold became much (more) severe."
]
],
"w": [
[
"비",
"rain"
],
[
"비가 오다",
"to rain"
],
[
"밖에서",
"outside"
],
[
"축구",
"soccer"
],
[
"축구를 하다",
"to play soccer"
],
[
"옷",
"clothes"
],
[
"다",
"all, completely"
],
[
"젖다",
"to get wet"
],
[
"젖었어요",
"got wet"
],
[
"핸드폰",
"cell phone"
],
[
"조금",
"a little"
],
[
"밖에 안 + verb",
"only"
],
[
"모자",
"cap, hat"
],
[
"벗다",
"to take off"
],
[
"벗고",
"took off and"
],
[
"몸",
"body"
],
[
"계속",
"keep (doing), continuously"
],
[
"감기",
"a cold"
],
[
"감기에 걸리다",
"to catch a cold"
],
[
"다음 날",
"the next day"
],
[
"훨씬 (더)",
"much (more)"
],
[
"심하다",
"to be severe, bad"
],
[
"심해지다",
"to get worse"
]
],
"p": [
{
"e": "-는데 (background)",
"s": "오늘 비가 오는데 제리가 밖에서 축구를 해서 옷이 다 젖었어요.",
"r": 1
},
{
"e": "N밖에 안 V (only)",
"s": "그런데 핸드폰은 조금밖에 안 젖었어요.",
"r": 1
},
{
"e": "감기에 걸렸어요 (caught a cold)",
"s": "그래서 감기에 걸렸어요.",
"r": 1
},
{
"e": "심해졌어요 (got worse)",
"s": "그래서 감기가 훨씬 (더) 심해졌어요.",
"r": 1
}
]
},
"손가락에 반지를 많이 끼고 있었어요 1": {
"s": [
[
"제리가 보통 안경을 끼고 학교에 가요.",
"Jerry usually wears glasses to school.",
"Jerry usually puts on glasses and goes to school."
],
[
"그런데 오늘은 수업 끝나고 소개팅이 있어서 (콘택트) 렌즈를 끼고 학교에 갔어요.",
"But today he had a blind date after class, so he wore (contact) lenses to school.",
"But as for today, because there was a blind date after class ended, he put in (contact) lenses and went to school."
],
[
"날씨가 추워서 코트를 입고 목도리를 매고 갔어요.",
"It was cold, so he went in a coat and a scarf.",
"Because the weather was cold, he put on a coat, tied on a scarf, and went."
],
[
"학교(가) 끝나고 제리가 학교 앞에 (있는) 커피숍에 갔어요.",
"After school, Jerry went to the café in front of the school.",
"School ended, and Jerry went to the café (that is) in front of the school."
],
[
"커피숍에 손님이 한 명밖에 없었어요.",
"There was only one customer in the café.",
"At the café, there was no one but one customer."
],
[
"그 여자 손님이 소개팅녀인 것 같았어요.",
"That woman seemed to be his blind date.",
"That woman customer seemed like (she was) the blind-date woman."
],
[
"목에 스카프를 매고 있었어요.",
"She was wearing a scarf around her neck.",
"On her neck, she had a scarf tied."
],
[
"그리고 (그 여자가) 손가락에 반지를 많이 끼고 있었는데 조금 이상했어요.",
"And she had lots of rings on her fingers, which was a little strange.",
"And (that woman) was wearing many rings on her fingers, and it was a little strange."
]
],
"w": [
[
"보통",
"usually"
],
[
"안경",
"glasses"
],
[
"끼다",
"to wear (glasses, lenses, rings)"
],
[
"끼고",
"wearing"
],
[
"수업",
"class"
],
[
"끝나다",
"to end, finish"
],
[
"끝나고",
"after (it) ends"
],
[
"소개팅",
"blind date"
],
[
"(콘택트) 렌즈",
"(contact) lenses"
],
[
"날씨",
"weather"
],
[
"춥다",
"to be cold"
],
[
"코트",
"coat"
],
[
"목도리",
"scarf, muffler"
],
[
"매다",
"to tie, wear (a scarf)"
],
[
"앞",
"front"
],
[
"학교 앞에",
"in front of the school"
],
[
"커피숍",
"café, coffee shop"
],
[
"손님",
"customer"
],
[
"한 명",
"one person"
],
[
"N밖에 없다",
"there is only N"
],
[
"소개팅녀",
"blind-date woman"
],
[
"N인 것 같다",
"to seem to be N"
],
[
"목",
"neck"
],
[
"스카프",
"scarf"
],
[
"손가락",
"finger"
],
[
"반지",
"ring"
],
[
"이상하다",
"to be strange"
]
],
"p": [
{
"e": "끼고 (wearing glasses / lenses)",
"s": "제리가 보통 안경을 끼고 학교에 가요.",
"r": 1
},
{
"e": "매고 (wearing a scarf)",
"s": "날씨가 추워서 코트를 입고 목도리를 매고 갔어요.",
"r": 1
},
{
"e": "N밖에 없었어요 (there was only N)",
"s": "커피숍에 손님이 한 명밖에 없었어요.",
"r": 2
},
{
"e": "N인 것 같았어요 (it seemed to be N)",
"s": "그 여자 손님이 소개팅녀인 것 같았어요.",
"r": 2
}
]
},
"민수가 선물한 팔찌하고 똑같았어요 1": {
"s": [
[
"민수 여자친구 지은이가 일 년 전에 죽었어요.",
"Minsu's girlfriend Jieun died a year ago."
],
[
"지은이가 항상 빨간 팔찌를 차고 다녔어요.",
"Jieun always wore a red bracelet.",
"Jieun always went around wearing a red bracelet."
],
[
"(그 팔찌는) 민수가 선물한 팔찌였어요.",
"Minsu had given her that bracelet.",
"(That bracelet) was the bracelet Minsu gave as a gift."
],
[
"그리고 민수가 지금도 지은이가 선물한 시계를 차고 다녀요.",
"And even now, Minsu always wears the watch Jieun gave him.",
"And Minsu, even now, goes around wearing the watch Jieun gave him."
],
[
"커플 시계예요.",
"It's a couple watch."
],
[
"민수가 지금도 슬퍼요.",
"Minsu is still sad."
],
[
"그리고 외로워요.",
"And he is lonely."
],
[
"그래서 매일 혼자 밥을 먹고, 혼자 커피를 마셔요.",
"So every day he eats alone and drinks coffee alone."
],
[
"오늘도 민수가 커피숍에 갔어요.",
"Today too, Minsu went to a coffee shop."
],
[
"지은이하고 자주 간 커피숍이에요.",
"It's the coffee shop he often went to with Jieun.",
"It's a coffee shop (he) often went to with Jieun."
],
[
"그런데 창가에 어떤 여자가 혼자 앉아 있었는데, 빨간 팔찌를 차고 있었어요.",
"But a woman was sitting alone by the window, and she was wearing a red bracelet."
],
[
"민수가 선물한 팔찌하고 똑같았어요.",
"It was exactly the same as the bracelet Minsu had given Jieun.",
"It was exactly the same as the bracelet Minsu gave."
],
[
"그리고 목걸이도 하고 있었는데, 그것도 지은이 목걸이하고 똑같았어요.",
"She was also wearing a necklace, and it was exactly the same as Jieun's necklace too.",
"And she was also wearing a necklace, and that too was exactly the same as Jieun's necklace."
],
[
"그런데 얼굴도… 죽은 지은이하고 똑같았어요.",
"And even her face... looked exactly like Jieun, who had died.",
"But even the face... was exactly the same as the dead Jieun."
],
[
"민수 심장이 빨리 뛰었어요.",
"Minsu's heart beat fast."
],
[
"‘뭐지? 지은이인가? 귀신인가? 아니면… 도둑인가?’",
"'What is this? Is it Jieun? Is it a ghost? Or... is it a thief?'"
],
[
"창가에 앉은 여자가 일어나서 밖에 나갔어요.",
"The woman by the window got up and went outside.",
"The woman who sat by the window got up and went out."
],
[
"민수도 따라 나갔어요.",
"Minsu followed her out."
],
[
"여자가 천천히 걸었어요.",
"The woman walked slowly."
],
[
"그래서 민수도 천천히 걸었어요.",
"So Minsu walked slowly too."
],
[
"여자가 꽃 가게에 들어갔는데, 하얀 꽃을 샀어요.",
"The woman went into a flower shop and bought white flowers.",
"The woman went into a flower shop, and she bought white flowers."
],
[
"지은이가 제일 좋아한 꽃이었어요.",
"They were Jieun's favorite flowers.",
"They were the flowers Jieun liked the most."
],
[
"여자가 꽃을 들고 버스를 탔어요.",
"The woman got on a bus, holding the flowers.",
"The woman held the flowers and got on a bus."
],
[
"민수가 모자를 쓰고 마스크를 쓰고 그 버스를 탔어요.",
"Minsu put on a hat and a mask and got on that bus.",
"Minsu, wearing a hat and wearing a mask, got on that bus."
],
[
"여자는 앞자리에 앉았고, 민수는 뒷자리에 앉았어요.",
"The woman sat in a front seat, and Minsu sat in a back seat."
],
[
"그런데 여자가 운동화 끈을 다시 맸어요.",
"Then the woman tied her shoelaces again."
],
[
"그때 여자 발이 보였어요.",
"At that moment, Minsu could see her foot.",
"At that moment, the woman's foot was seen."
],
[
"여자가 발찌를 차고 있었어요.",
"The woman was wearing an anklet."
],
[
"지은이 발찌하고 똑같은 발찌였어요.",
"It was the same anklet as Jieun's.",
"It was an anklet exactly the same as Jieun's anklet."
],
[
"조금 뒤에 여자가 시간을 봤어요.",
"A little later, the woman checked the time.",
"A little later, the woman looked at the time."
],
[
"그때 여자가 찬 시계가 보였어요.",
"At that moment, Minsu could see the watch she was wearing.",
"At that moment, the watch the woman wore was seen."
],
[
"민수가 찬 시계하고 똑같았어요.",
"It was exactly the same as the watch Minsu was wearing."
],
[
"커플 시계였어요.",
"It was a couple watch."
],
[
"민수 손이 떨렸어요.",
"Minsu's hands shook."
],
[
"여자가 망우리 공원 근처에서 내렸어요.",
"The woman got off near Mangu-ri Park."
],
[
"민수도 내렸어요.",
"Minsu got off too."
],
[
"여자가 어떤 무덤 앞에 앉았는데, 지은이 무덤이었어요.",
"The woman sat down in front of a grave. It was Jieun's grave.",
"The woman sat in front of a certain grave, and it was Jieun's grave."
],
[
"여자가 하얀 꽃을 놓았어요.",
"The woman put down the white flowers."
],
[
"그리고 오랫동안 아무 말도 안 했어요.",
"And for a long time, she didn't say a word.",
"And for a long time, she didn't say any word."
],
[
"그때 여자가 뒤를 돌아봤어요.",
"Then the woman looked back.",
"At that moment, the woman looked back behind her."
],
[
"그리고 웃었어요.",
"And she smiled."
],
[
"“민수야, 오늘도 내가 선물한 시계 차고 왔네?”",
"\"Minsu, you're wearing the watch I gave you again today?\"",
"\"Minsu, today too, you came wearing the watch I gave you?\""
]
],
"w": [
[
"여자친구",
"girlfriend"
],
[
"일 년 전",
"a year ago"
],
[
"죽다",
"to die"
],
[
"항상",
"always"
],
[
"팔찌",
"bracelet"
],
[
"차다",
"to wear (a watch, bracelet, anklet)"
],
[
"차고 다니다",
"to always wear, to go around wearing"
],
[
"선물하다",
"to give (as a gift)"
],
[
"시계",
"watch"
],
[
"커플 시계",
"couple watch (matching watches)"
],
[
"지금도",
"even now, still"
],
[
"슬프다",
"to be sad"
],
[
"외롭다",
"to be lonely"
],
[
"혼자",
"alone"
],
[
"자주",
"often"
],
[
"창가",
"by the window"
],
[
"어떤 여자",
"a (certain) woman"
],
[
"목걸이를 하다",
"to wear a necklace"
],
[
"똑같다",
"to be exactly the same"
],
[
"얼굴",
"face"
],
[
"심장",
"heart"
],
[
"뛰다",
"to beat (heart), to run"
],
[
"귀신",
"ghost"
],
[
"도둑",
"thief"
],
[
"따라 나가다",
"to follow (someone) out"
],
[
"천천히",
"slowly"
],
[
"꽃 가게",
"flower shop"
],
[
"제일 좋아하다",
"to like the most"
],
[
"들다",
"to hold, to carry"
],
[
"쓰다",
"to put on (a hat, a mask)"
],
[
"앞자리 / 뒷자리",
"front seat / back seat"
],
[
"운동화 끈",
"shoelace"
],
[
"매다",
"to tie"
],
[
"보이다",
"to be seen, can see"
],
[
"발찌",
"anklet"
],
[
"떨리다",
"to shake, to tremble"
],
[
"근처",
"near, nearby"
],
[
"내리다",
"to get off"
],
[
"무덤",
"grave"
],
[
"놓다",
"to put down"
],
[
"오랫동안",
"for a long time"
],
[
"아무 말도 안 하다",
"to not say a word"
],
[
"돌아보다",
"to look back"
],
[
"웃다",
"to smile, to laugh"
]
],
"p": [
{
"e": "-고 다녔어요 (always wore, went around wearing)",
"s": "지은이가 항상 빨간 팔찌를 차고 다녔어요."
},
{
"e": "V-ㄴ/은 + N (the N someone did: 선물한 팔찌 = the bracelet he gave)",
"s": "(그 팔찌는) 민수가 선물한 팔찌였어요."
},
{
"e": "심장이 빨리 뛰었어요 (my heart beat fast)",
"s": "민수 심장이 빨리 뛰었어요.",
"v": "wERstAnv2s0",
"t": "귀신 (Ghost) 4",
"ev": "민우 심장이 쿵쿵 빨리 뛰었어요."
},
{
"e": "뒤를 돌아보다 (to look back)",
"s": "그때 여자가 뒤를 돌아봤어요.",
"v": "lFWq-q9x5TI",
"t": "귀신 (Ghost) 6",
"ev": "민우가 무서워서 뒤를 돌아보지 않고 \"네, 알겠어요.\"라고 했어요."
}
]
},
"그렇지만 다음 주에 시험이 있어요 1": {
"s": [
[
"민수가 공부를 잘 못해요.",
"Minsu isn't good at studying."
],
[
"그렇지만 서울 대학교에 가고 싶어해요.",
"But he wants to go to Seoul National University.",
"But he wants to go to Seoul University."
],
[
"그래서 열심히 공부해요.",
"So he studies hard."
],
[
"주말에도 도서관에 가서 공부를 해요.",
"Even on weekends, he goes to the library and studies.",
"Even on weekends, he goes to the library and does studying."
],
[
"오늘도 도서관에 갔어요.",
"Today too, he went to the library."
],
[
"민수가 오늘도 항상 앉는 자리에 앉으려고 했어요.",
"Minsu was going to sit in the seat he always sits in, like every day.",
"Minsu, today too, tried to sit in the seat he always sits in."
],
[
"그런데 그 자리에 어떤 여학생이 앉아 있었어요.",
"But a girl was sitting in that seat.",
"But in that seat, a certain girl student was sitting."
],
[
"민수가 조금 짜증이 났어요.",
"Minsu got a little annoyed."
],
[
"그렇지만 그냥 그 옆 자리에 앉아서 공부를 했어요.",
"But he just sat in the seat next to her and studied."
],
[
"그런데 그 여학생이 갑자기 민수한테 말을 했어요.",
"Then the girl suddenly spoke to Minsu.",
"But that girl student suddenly said something to Minsu."
],
[
"“저… 혹시 강남 고등학교 2학년 3반 학생(이) 아니에요?”",
"\"Um... are you by any chance in Class 3, 2nd year, at Gangnam High School?\"",
"\"Um... by any chance, aren't you a student of Gangnam High School, 2nd year, Class 3?\""
],
[
"그 여학생은 옆 반 학생이었어요.",
"She was a student from the class next door."
],
[
"민수가 반가웠어요.",
"Minsu was happy to meet her.",
"Minsu was glad."
],
[
"그렇지만 수줍어서 반가운 내색을 하지 않았어요.",
"But he was shy, so he didn't show that he was happy.",
"But because he was shy, he didn't show his glad feeling."
],
[
"그런데 그 여학생이 갑자기 내일 롯데월드에 같이 가자고 했어요.",
"Then the girl suddenly asked him to go to Lotte World with her tomorrow.",
"But that girl suddenly said, \"Let's go to Lotte World together tomorrow.\""
],
[
"민수도 가고 싶었어요.",
"Minsu wanted to go too."
],
[
"그렇지만 다음 주에 시험이 있어요.",
"But he has an exam next week."
]
],
"w": [
[
"공부를 잘 못하다",
"to be bad at studying"
],
[
"서울 대학교",
"Seoul National University"
],
[
"-고 싶어하다",
"(someone) wants to"
],
[
"열심히",
"hard"
],
[
"주말에도",
"even on weekends"
],
[
"도서관",
"library"
],
[
"자리",
"seat"
],
[
"앉다",
"to sit"
],
[
"-(으)려고 했어요",
"was going to (but it didn't happen)"
],
[
"여학생",
"girl student"
],
[
"앉아 있다",
"to be sitting"
],
[
"짜증이 나다",
"to get annoyed"
],
[
"그냥",
"just"
],
[
"옆 자리",
"the seat next to"
],
[
"갑자기",
"suddenly"
],
[
"말을 하다",
"to speak, to say something"
],
[
"혹시",
"by any chance"
],
[
"고등학교",
"high school"
],
[
"2학년 3반",
"2nd year, class 3"
],
[
"옆 반",
"the class next door"
],
[
"반갑다",
"to be glad (to see someone)"
],
[
"수줍다",
"to be shy"
],
[
"내색(을) 하다",
"to show (one's feelings)"
],
[
"-자고 했어요",
"said, \"Let's ~\""
],
[
"시험",
"exam"
],
[
"그렇지만",
"but"
],
[
"그런데",
"but, then (a turn in the story)"
]
],
"p": [
{
"e": "그렇지만 / 그런데 (but / but then)",
"s": "그런데 그 자리에 어떤 여학생이 앉아 있었어요.",
"r": 1
},
{
"e": "-(으)려고 했어요 (was going to, tried to)",
"s": "민수가 오늘도 항상 앉는 자리에 앉으려고 했어요.",
"r": 1
},
{
"e": "짜증이 났어요 (got annoyed)",
"s": "민수가 조금 짜증이 났어요.",
"r": 1
},
{
"e": "-자고 했어요 (asked to ~ together, said \"let's\")",
"s": "그런데 그 여학생이 갑자기 내일 롯데월드에 같이 가자고 했어요.",
"r": 2
}
]
},
"그렇지만 재빨리 \"죄송합니다\"라고 했어요 1": {
"s": [
[
"미나가 요즘에 돈이 별로 없어요.",
"Mina doesn't have much money these days."
],
[
"그렇지만 새 핸드폰을 사고 싶어해요.",
"But she wants to buy a new phone."
],
[
"그래서 카페에서 알바를 시작했어요.",
"So she started a part-time job at a café."
],
[
"첫날이었어요.",
"It was her first day."
],
[
"미나가 열심히 일을 했어요.",
"Mina worked hard."
],
[
"그런데 실수로 커피를 손님 옷에 쏟았어요.",
"But she accidentally spilled coffee on a customer's clothes.",
"But by mistake, she spilled coffee on a customer's clothes."
],
[
"미나가 너무 당황했어요.",
"Mina was really flustered."
],
[
"그렇지만 재빨리 \"죄송합니다\"라고 했어요.",
"But she quickly said, \"I'm so sorry.\""
],
[
"손님이 처음에는 화가 났어요.",
"At first, the customer was angry."
],
[
"그렇지만 미나가 너무 열심히 사과를 해서 그냥 웃으면서 괜찮다고 했어요.",
"But Mina apologized so hard that he just smiled and said it was okay.",
"But because Mina apologized so hard, he just said, smiling, that it was okay."
],
[
"퇴근할 시간이 됐어요.",
"It was time to go home from work.",
"The time to leave work came."
],
[
"그런데 사장님이 (미나한테) 오늘 야근을 해달라고 했어요.",
"But the boss asked Mina to work late tonight.",
"But the boss told (Mina), \"Please work overtime today.\""
],
[
"미나가 피곤했어요.",
"Mina was tired."
],
[
"그렇지만 돈이 필요해서 그러겠다고 했어요.",
"But she needed the money, so she said she would.",
"But because she needed money, she said she would do so."
]
],
"w": [
[
"요즘에",
"these days"
],
[
"돈이 별로 없다",
"to not have much money"
],
[
"새 핸드폰",
"new phone"
],
[
"알바",
"part-time job"
],
[
"시작하다",
"to start"
],
[
"첫날",
"first day"
],
[
"열심히",
"hard"
],
[
"실수로",
"by mistake"
],
[
"손님",
"customer"
],
[
"옷",
"clothes"
],
[
"쏟다",
"to spill"
],
[
"당황하다",
"to be flustered, to panic"
],
[
"재빨리",
"quickly"
],
[
"죄송합니다",
"I'm sorry (formal)"
],
[
"처음에는",
"at first"
],
[
"화가 나다",
"to get angry"
],
[
"사과(를) 하다",
"to apologize"
],
[
"웃으면서",
"while smiling"
],
[
"괜찮다고 했어요",
"said it was okay"
],
[
"퇴근하다",
"to leave work"
],
[
"사장님",
"boss, owner"
],
[
"야근(을) 하다",
"to work overtime"
],
[
"-아/어 달라고 했어요",
"asked (someone) to do (for them)"
],
[
"피곤하다",
"to be tired"
],
[
"필요하다",
"to need"
],
[
"-겠다고 했어요",
"said (she) would"
],
[
"그렇지만",
"but"
],
[
"그런데",
"but, then (a turn in the story)"
]
],
"p": [
{
"e": "그렇지만 / 그런데 (but / but then)",
"s": "그렇지만 재빨리 \"죄송합니다\"라고 했어요.",
"r": 1
},
{
"e": "실수로 (by mistake)",
"s": "그런데 실수로 커피를 손님 옷에 쏟았어요.",
"r": 1
},
{
"e": "-아/어 달라고 했어요 (asked someone to do ~)",
"s": "그런데 사장님이 (미나한테) 오늘 야근을 해달라고 했어요.",
"r": 2
},
{
"e": "-겠다고 했어요 (said she would)",
"s": "그렇지만 돈이 필요해서 그러겠다고 했어요.",
"r": 2
}
]
},
"그렇지만 아직도 무서웠어요 1": {
"s": [
[
"준호가 비행기를 무서워해요.",
"Junho is afraid of flying.",
"Junho is scared of airplanes."
],
[
"그렇지만 제주도에 가고 싶어했어요.",
"But he wanted to go to Jeju Island."
],
[
"용기를 내서 비행기 표를 샀어요.",
"He worked up his courage and bought a plane ticket.",
"He mustered up courage and bought a plane ticket."
],
[
"드디어 공항에 도착했어요.",
"Finally, he arrived at the airport."
],
[
"그런데 비행기가 두 시간 연착됐어요.",
"But the flight was delayed two hours."
],
[
"준호가 심심했어요.",
"Junho was bored."
],
[
"그래서 공항 카페에서 책을 읽었어요.",
"So he read a book at a café in the airport."
],
[
"드디어 비행기를 탔어요.",
"Finally, he got on the plane."
],
[
"준호가 무서워서 눈을 꼭 감았어요.",
"Junho was scared, so he shut his eyes tight.",
"Because Junho was scared, he closed his eyes tightly."
],
[
"그런데 옆 자리 할아버지가 말을 걸었어요.",
"Then the old man in the next seat started talking to him.",
"But the grandpa in the next seat started a conversation."
],
[
"\"처음 타요?\"",
"\"Is this your first time flying?\"",
"\"Do you ride for the first time?\""
],
[
"준호가 부끄러웠어요.",
"Junho was embarrassed."
],
[
"그렇지만 솔직하게 \"네, 무서워요\"라고 했어요.",
"But he honestly said, \"Yes, I'm scared.\""
],
[
"할아버지가 웃으면서 손을 잡아줬어요.",
"The old man smiled and held his hand.",
"The grandpa, smiling, held his hand for him."
],
[
"준호가 감동 받았어요.",
"Junho was touched."
],
[
"그렇지만 아직도 무서웠어요.",
"But he was still scared."
]
],
"w": [
[
"비행기",
"airplane"
],
[
"무서워하다",
"to be afraid (of)"
],
[
"무섭다",
"to be scary, to be scared"
],
[
"제주도",
"Jeju Island"
],
[
"-고 싶어했어요",
"(someone) wanted to"
],
[
"용기(를) 내다",
"to work up courage"
],
[
"표",
"ticket"
],
[
"드디어",
"finally"
],
[
"공항",
"airport"
],
[
"도착하다",
"to arrive"
],
[
"연착되다",
"to be delayed (flight, train)"
],
[
"심심하다",
"to be bored"
],
[
"비행기를 타다",
"to get on a plane, to fly"
],
[
"눈을 감다",
"to close one's eyes"
],
[
"꼭",
"tightly"
],
[
"옆 자리",
"the next seat"
],
[
"할아버지",
"grandpa, old man"
],
[
"말(을) 걸다",
"to start talking to (someone)"
],
[
"처음",
"the first time"
],
[
"부끄럽다",
"to be embarrassed"
],
[
"솔직하게",
"honestly"
],
[
"웃으면서",
"while smiling"
],
[
"손을 잡다",
"to hold (someone's) hand"
],
[
"-아/어 주다",
"to do (something) for someone"
],
[
"감동(을) 받다",
"to be moved, to be touched"
],
[
"아직도",
"still"
],
[
"그렇지만",
"but"
],
[
"그런데",
"but, then (a turn in the story)"
]
],
"p": [
{
"e": "그렇지만 / 그런데 (but / but then)",
"s": "그런데 비행기가 두 시간 연착됐어요."
},
{
"e": "용기를 내서 (working up courage)",
"s": "용기를 내서 비행기 표를 샀어요."
},
{
"e": "말을 걸다 (to start talking to someone)",
"s": "그런데 옆 자리 할아버지가 말을 걸었어요."
},
{
"e": "눈을 감다 (to close one's eyes)",
"s": "준호가 무서워서 눈을 꼭 감았어요.",
"v": "xKY9tm_v1yg",
"t": "S028 누나, 내가 마시던 우유 못 봤어",
"ev": "제리는 눈이 너무 아파서 하던 일을 멈추고 눈을 감았어요."
}
]
},
"그렇지만 다이어트 중이라서 거절했어요 1": {
"s": [
[
"소연이가 달콤한 걸 정말 좋아해요.",
"Soyeon really loves sweet things."
],
[
"그렇지만 다이어트를 시작했어요.",
"But she started a diet."
],
[
"오늘도 열심히 샐러드를 먹었어요.",
"Today too, she ate salad like a good dieter.",
"Today too, she diligently ate salad."
],
[
"그런데 친구가 갑자기 케이크를 사왔어요.",
"But then her friend suddenly brought over some cake.",
"But her friend suddenly bought and brought a cake."
],
[
"소연이가 먹고 싶었어요.",
"Soyeon wanted to eat it."
],
[
"그렇지만 다이어트 중이라서 거절했어요.",
"But she was on a diet, so she said no.",
"But because she was in the middle of a diet, she refused."
],
[
"친구가 \"한 입만 먹어\"라고 했어요.",
"Her friend said, \"Just have one bite.\""
],
[
"하지만 소연이가 고개를 저었어요.",
"But Soyeon shook her head."
],
[
"친구가 집에 돌아갔어요.",
"Her friend went back home."
],
[
"소연이가 3시간 동안 공부했어요.",
"Soyeon studied for three hours."
],
[
"목이 말라서 냉장고 문을 열었어요.",
"She got thirsty, so she opened the fridge.",
"Because her throat was dry, she opened the fridge door."
],
[
"그런데 냉장고에 초콜릿이 있었어요.",
"But there was chocolate in the fridge."
],
[
"소연이가 결국 초콜릿을 먹었어요.",
"In the end, Soyeon ate the chocolate."
]
],
"w": [
[
"달콤하다",
"to be sweet"
],
[
"달콤한 거",
"sweet things"
],
[
"정말",
"really"
],
[
"다이어트(를) 시작하다",
"to start a diet"
],
[
"열심히",
"hard, diligently"
],
[
"샐러드",
"salad"
],
[
"갑자기",
"suddenly"
],
[
"케이크",
"cake"
],
[
"사오다",
"to buy and bring"
],
[
"다이어트 중",
"on a diet"
],
[
"-(이)라서",
"because (it) is"
],
[
"거절하다",
"to refuse, to say no"
],
[
"한 입",
"one bite"
],
[
"-만",
"just, only"
],
[
"고개를 젓다",
"to shake one's head (no)"
],
[
"돌아가다",
"to go back"
],
[
"동안",
"for (a time)"
],
[
"목이 마르다",
"to be thirsty"
],
[
"냉장고",
"refrigerator"
],
[
"문을 열다",
"to open the door"
],
[
"초콜릿",
"chocolate"
],
[
"결국",
"in the end"
],
[
"그렇지만 / 하지만",
"but"
],
[
"그런데",
"but, then (a turn in the story)"
]
],
"p": [
{
"e": "그렇지만 / 하지만 / 그런데 (but / but then)",
"s": "그런데 냉장고에 초콜릿이 있었어요."
},
{
"e": "N 중이라서 (because I'm in the middle of N)",
"s": "그렇지만 다이어트 중이라서 거절했어요.",
"v": "5z03JktHJT8",
"t": "여기요 주문할게요 (Part 1/3)",
"ev": "오늘은 토요일이라서 민수가 부모님하고 같이 아침을 먹고 있어요."
},
{
"e": "목이 말라서 (because I was thirsty)",
"s": "목이 말라서 냉장고 문을 열었어요.",
"v": "QnVll_ZWJwM",
"t": "요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.",
"ev": "목(이) 말라서 생수도 샀어요."
},
{
"e": "결국 (in the end)",
"s": "소연이가 결국 초콜릿을 먹었어요."
}
]
},
"엄마는 민지가 학교를 싫어하는 거 몰라요 1": {
"s": [
[
"민지가 5일 동안 학교에 안 갔어요.",
"Minji hasn't gone to school for five days.",
"Minji didn't go to school for five days."
],
[
"그런데 민지 엄마는 민지가 학교에 안 가는 거 몰라요.",
"But Minji's mom doesn't know that Minji isn't going to school.",
"But Minji's mom doesn't know the fact that Minji doesn't go to school."
],
[
"민지가 학교 가는 거 싫어해요.",
"Minji hates going to school."
],
[
"그런데 엄마는 민지가 학교를 싫어하는 거 몰라요.",
"But her mom doesn't know that Minji hates school.",
"But Mom doesn't know the fact that Minji hates school."
],
[
"엄마가 민지한테 관심이 없어요.",
"Her mom doesn't pay attention to Minji.",
"Mom has no interest in Minji."
]
],
"w": [
[
"동안",
"for (a time)"
],
[
"5일 동안",
"for five days"
],
[
"학교에 안 가다",
"to not go to school"
],
[
"-는 거",
"(the fact) that ~ / doing ~"
],
[
"모르다",
"to not know"
],
[
"몰라요",
"doesn't know"
],
[
"싫어하다",
"to hate, to dislike"
],
[
"학교 가는 거",
"going to school"
],
[
"학교 가기 싫어해요",
"hates going to school"
],
[
"관심",
"interest"
],
[
"N한테 관심이 없어요",
"doesn't care about (a person)"
],
[
"N에 관심이 없어요",
"isn't interested in (a thing)"
],
[
"그런데",
"but"
]
],
"p": [
{
"e": "-는 거 몰라요 (doesn't know that ~)",
"s": "그런데 민지 엄마는 민지가 학교에 안 가는 거 몰라요."
},
{
"e": "-는 거 싫어해요 (hates doing ~)",
"s": "민지가 학교 가는 거 싫어해요."
},
{
"e": "N한테 관심이 없어요 (doesn't care about someone)",
"s": "엄마가 민지한테 관심이 없어요."
}
]
},
"민지는 민수가 자기를 좋아하는 거 몰라요 1": {
"s": [
[
"민수가 민지를 짝사랑해요.",
"Minsu has a secret crush on Minji.",
"Minsu loves Minji one-sidedly."
],
[
"그런데 민지는 민수가 자기를 좋아하는 거(를) 몰라요.",
"But Minji doesn't know that Minsu likes her.",
"But Minji doesn't know the fact that Minsu likes her."
],
[
"민수가 학교에서 항상 민지를 바라봐요.",
"At school, Minsu is always looking at Minji.",
"At school, Minsu always gazes at Minji."
],
[
"그런데 민지는 민수가 항상 자기를 바라보는 거 몰라요.",
"But Minji doesn't know that Minsu is always looking at her.",
"But Minji doesn't know the fact that Minsu always gazes at her."
]
],
"w": [
[
"짝사랑",
"one-sided love, a crush"
],
[
"짝사랑하다",
"to have a crush on (someone who doesn't know)"
],
[
"좋아하다",
"to like"
],
[
"자기",
"oneself, her (the same person)"
],
[
"-는 거",
"(the fact) that ~"
],
[
"모르다",
"to not know"
],
[
"학교에서",
"at school"
],
[
"항상",
"always"
],
[
"바라보다",
"to look at, to gaze at (quietly, for a while)"
],
[
"쳐다보다",
"to stare at (directly)"
],
[
"서로",
"each other"
],
[
"그런데",
"but"
]
],
"p": [
{
"e": "-는 거 몰라요 (doesn't know that ~)",
"s": "그런데 민지는 민수가 자기를 좋아하는 거(를) 몰라요."
},
{
"e": "바라보다 (to look at, to gaze at)",
"s": "민수가 학교에서 항상 민지를 바라봐요.",
"v": "rjdRDbSmaL8",
"t": "내가 이제 그만하자고 하니까 무슨 말이냐고 묻는 거야.",
"ev": "갑자기 왜 그러냐고 물어서 내가 바로 대답을 못하고 창밖만 바라봤어."
},
{
"e": "짝사랑하다 (to have a one-sided crush)",
"s": "민수가 민지를 짝사랑해요."
}
]
},
"흰 게 더 예뻐 1": {
"s": [
[
"민지가 오늘 티나하고 쇼핑몰에 쇼핑을 갔어요.",
"Today Minji went shopping at a mall with Tina.",
"Minji went to the shopping mall to shop with Tina today."
],
[
"1층에는 화장품이 있고 2층에는 여자 옷이 있었어요.",
"There was makeup on the first floor and women's clothes on the second floor.",
"On the 1st floor there was makeup, and on the 2nd floor there were women's clothes."
],
[
"3층에는 남자 옷이 있고 4층에는 아이들 옷이 있었어요.",
"There were men's clothes on the third floor and kids' clothes on the fourth floor.",
"On the 3rd floor there were men's clothes, and on the 4th floor there were children's clothes."
],
[
"그리고 5층에는 스포츠 브랜드가 있었어요.",
"And on the fifth floor, there were sports brands."
],
[
"에스컬레이터를 타고 5층으로 올라갔어요.",
"They took the escalator up to the fifth floor.",
"They rode the escalator and went up to the 5th floor."
],
[
"티나가 나이키에서 노란색 모자를 쓰고 민지한테 물었어요.",
"At Nike, Tina put on a yellow hat and asked Minji,",
"At Nike, Tina put on a yellow hat and asked Minji."
],
[
"“나 어때?”",
"Tina: \"How do I look?\"",
"Tina: \"How am I?\""
],
[
"“예뻐. 근데 흰 거도 써 봐”",
"Minji: \"Pretty. But try the white one too.\"",
"Minji: \"(You're) pretty. But try putting on the white one too.\""
],
[
"티나가 흰 모자도 썼어요.",
"Tina put on the white hat too."
],
[
"“어때?”",
"Tina: \"How about this?\"",
"Tina: \"How is it?\""
],
[
"“흰 게 더 예뻐.”",
"Minji: \"The white one is prettier.\"",
"Minji: \"The white one is more pretty.\""
]
],
"w": [
[
"쇼핑몰",
"shopping mall"
],
[
"쇼핑(을) 가다",
"to go shopping"
],
[
"층",
"floor"
],
[
"1층에는",
"on the first floor"
],
[
"화장품",
"makeup, cosmetics"
],
[
"여자 옷",
"women's clothes"
],
[
"남자 옷",
"men's clothes"
],
[
"아이들 옷",
"kids' clothes"
],
[
"스포츠 브랜드",
"sports brand"
],
[
"에스컬레이터를 타다",
"to take the escalator"
],
[
"올라가다",
"to go up"
],
[
"노란색",
"yellow"
],
[
"모자",
"hat, cap"
],
[
"쓰다",
"to put on (a hat)"
],
[
"묻다 / 물었어요",
"to ask / asked"
],
[
"어때?",
"How is it? How do I look?"
],
[
"근데",
"but (spoken 그런데)"
],
[
"흰 거",
"the white one"
],
[
"흰 게",
"the white one (+ 이)"
],
[
"써 봐",
"try it on (a hat)"
],
[
"-도",
"too, also"
],
[
"더",
"more"
],
[
"예쁘다",
"to be pretty"
]
],
"p": [
{
"e": "흰 거 / 흰 게 (the white one)",
"s": "“흰 게 더 예뻐.”",
"v": "pmNeZp0IpU8",
"t": "S041  이거 니 거야?",
"ev": "어느 게 더 마음에 들어? 왼쪽 게 더 마음에 들어."
},
{
"e": "-아/어 봐 (try doing ~)",
"s": "“예뻐. 근데 흰 거도 써 봐”"
},
{
"e": "N을/를 쓰고 (with N on)",
"s": "티나가 나이키에서 노란색 모자를 쓰고 민지한테 물었어요.",
"v": "6xSGu73y4W0",
"t": "제리가 반바지를 입고 나갔어요 (Part 2/2)",
"ev": "제리가 오늘 빨간(색) 모자를 쓰고 밖에 나갔어요."
},
{
"e": "N에는 N이/가 있고 (on/in N, there is ~ and ...)",
"s": "1층에는 화장품이 있고 2층에는 여자 옷이 있었어요.",
"v": "jVHxXAHvwM4",
"t": "S036 너 하루에 몇 시간 자?",
"ev": "우리 집은 2층 집이에요. 1층에는 방이 한 개 있어요. 2층에는 방이 2개 있어요."
}
]
},
"우리 멤버들이 다 같이 아침 먹으면 좋을 것 같아 1": {
"s": [
[
"“나는 우리 멤버들이 다 같이 아침 먹으면 좋을 것 같아”",
"Tina: \"I think it would be nice if all of us members ate breakfast together.\"",
"Tina: \"I think if our members all eat breakfast together, it would be good.\""
],
[
"티나가 말했어요.",
"Tina said."
],
[
"그런데 소현이는 티나하고 생각이 달라요.",
"But Sohyun doesn't think the same as Tina.",
"But Sohyun's thought is different from Tina's."
],
[
"“저는 언니하고 조금 생각이 달라요.",
"Sohyun: \"I think a little differently from you, unni.\"",
"Sohyun: \"My thought is a little different from unni's.\""
],
[
"저는 아침을 따로 먹는 게 (더) 좋을 것 같아요.",
"I think it's better to eat breakfast separately.",
"As for me, eating breakfast separately seems (more) good."
],
[
"우리 멤버들 아침에 너무 바쁘잖아요.",
"Our members are way too busy in the morning, you know."
],
[
"너는 어떻게 생각해?”",
"What do you think?\""
],
[
"소현이가 민주한테 물었어요.",
"Sohyun asked Minju."
],
[
"소현이가 민주하고 나이가 같아요.",
"Sohyun and Minju are the same age.",
"Sohyun is the same age as Minju."
],
[
"그래서 반말을 해요.",
"So they talk to each other in banmal (casual speech).",
"So she uses banmal."
],
[
"“나는 한 달에 한 번만 숙소 청소를 하면 좋을 것 같아”",
"Tina: \"I think it would be good to clean the dorm just once a month.\"",
"Tina: \"I think if we clean the dorm only once a month, it would be good.\""
],
[
"티나가 소현이한테 말했어요.",
"Tina said to Sohyun."
],
[
"소현이는 티나하고 생각이 달라요.",
"Sohyun doesn't think the same as Tina.",
"Sohyun's thought is different from Tina's."
],
[
"“저는 언니하고 조금 생각이 달라요.",
"Sohyun: \"I think a little differently from you, unni.\"",
"Sohyun: \"My thought is a little different from unni's.\""
],
[
"저는 일주일에 한 번 청소를 하는 게 좋을 것 같아요.",
"I think it's better to clean once a week.",
"As for me, cleaning once a week seems good."
],
[
"너무 더러워요.",
"It's too dirty."
],
[
"너는 어떻게 생각해?”",
"What do you think?\""
],
[
"소현이가 민주한테 물었어요.",
"Sohyun asked Minju."
],
[
"소현이가 민주하고 나이가 같아요.",
"Sohyun and Minju are the same age.",
"Sohyun is the same age as Minju."
],
[
"그래서 반말을 해요.",
"So they talk to each other in banmal (casual speech).",
"So she uses banmal."
]
],
"w": [
[
"멤버",
"member (of a group)"
],
[
"다 같이",
"all together"
],
[
"아침",
"breakfast, morning"
],
[
"-(으)면",
"if"
],
[
"-(으)면 좋을 것 같아요",
"I think it would be nice if ~"
],
[
"생각",
"thought, opinion"
],
[
"N하고 생각이 다르다",
"to think differently from N"
],
[
"언니",
"older sister (what a woman calls an older woman)"
],
[
"따로",
"separately"
],
[
"먹는 거 / 먹는 게",
"eating (the act of eating)"
],
[
"-는 게 좋을 것 같아요",
"I think it's better to ~"
],
[
"바쁘다",
"to be busy"
],
[
"-잖아요",
"you know (something both people know)"
],
[
"어떻게 생각해?",
"What do you think? (casual)"
],
[
"묻다 / 물었어요",
"to ask / asked"
],
[
"나이가 같다",
"to be the same age"
],
[
"반말",
"casual speech"
],
[
"존댓말",
"polite speech"
],
[
"한 달에 한 번",
"once a month"
],
[
"일주일에 한 번",
"once a week"
],
[
"숙소",
"dorm, lodging"
],
[
"청소(를) 하다",
"to clean"
],
[
"더럽다",
"to be dirty"
]
],
"p": [
{
"e": "-(으)면 좋을 것 같아 (I think it would be nice if ~)",
"s": "“나는 우리 멤버들이 다 같이 아침 먹으면 좋을 것 같아”"
},
{
"e": "-는 게 좋을 것 같아요 (I think it's better to ~)",
"s": "저는 아침을 따로 먹는 게 (더) 좋을 것 같아요."
},
{
"e": "N하고 생각이 달라요 (think differently from N)",
"s": "그런데 소현이는 티나하고 생각이 달라요."
},
{
"e": "어떻게 생각해? (What do you think? casual)",
"s": "너는 어떻게 생각해?”",
"v": "bVvi0XwCLHo",
"t": "S042    맛있는 거 먹는 거 좋아해?",
"ev": "한국 남자들이 여자친구 핸드백 들어주는 거 어떻게 생각해?"
}
]
},
"자기 방에서 자고 있을 거예요 1": {
"s": [
[
"민수가 거실에서 플레이스테이션을 하고 있는데, 엄마가 일을 마치고 집에 돌아왔어요.",
"Minsu was playing PlayStation in the living room when his mom came home from work.",
"Minsu was playing PlayStation in the living room, and Mom finished work and came back home."
],
[
"“민지 어디 있어?”",
"Mom: Where's Minji?"
],
[
"“자기 방에서 자고 있을 거예요 = 방에서 잘 거예요”",
"Minsu: She's probably sleeping in her room. (= She'll be sleeping in her room.)"
],
[
"“민지(가) 숙제 했어?”",
"Mom: Did Minji do her homework?"
],
[
"“안 했을 거예요. 근데 내일 (아마) 학교 안 갈 거예요. 그래서 안 했을 거예요.”",
"Minsu: She probably didn't. She (probably) has no school tomorrow, so she probably didn't do it.",
"Minsu: She probably didn't do it. But tomorrow she (probably) won't go to school. So she probably didn't do it."
],
[
"“내가 한 시간 전에 전화 했는데 민지가 전화를 안 받았어”",
"Mom: I called her an hour ago, but Minji didn't answer."
],
[
"“아마 자고 있었을 거예요”",
"Minsu: She was probably sleeping."
]
],
"w": [
[
"거실",
"living room"
],
[
"플레이스테이션",
"PlayStation"
],
[
"-고 있다",
"to be ~ing"
],
[
"엄마",
"mom"
],
[
"일을 마치다",
"to finish work"
],
[
"돌아오다",
"to come back"
],
[
"자기 방",
"one's own room"
],
[
"자다",
"to sleep"
],
[
"-(으)ㄹ 거예요",
"will / probably"
],
[
"-고 있을 거예요",
"is probably ~ing"
],
[
"-았/었을 거예요",
"probably did"
],
[
"숙제(를) 하다",
"to do homework"
],
[
"근데",
"but (casual)"
],
[
"아마",
"probably"
],
[
"학교",
"school"
],
[
"한 시간 전에",
"an hour ago"
],
[
"전화(를) 하다",
"to call"
],
[
"전화를 받다",
"to answer the phone"
]
],
"p": [
{
"e": "-고 있을 거예요 (is probably ~ing)",
"s": "“자기 방에서 자고 있을 거예요 = 방에서 잘 거예요”"
},
{
"e": "-았/었을 거예요 (probably did)",
"s": "“안 했을 거예요. 근데 내일 (아마) 학교 안 갈 거예요. 그래서 안 했을 거예요.”"
},
{
"e": "-고 있었을 거예요 (was probably ~ing)",
"s": "“아마 자고 있었을 거예요”"
}
]
},
"그냥 화해하기로 했다 1": {
"s": [
[
"-4월 5일-",
"April 5"
],
[
"7시에 알람이 울렸다.",
"My alarm went off at 7.",
"At 7, the alarm rang."
],
[
"일어나서 창문을 열었다.",
"I got up and opened the window."
],
[
"조깅하기 좋은 날씨였지만 귀찮아서 오늘은 안 하기로 했다.",
"It was great weather for jogging, but I didn't feel like it, so I decided not to jog today.",
"It was weather good for jogging, but because it was bothersome, I decided not to do it today."
],
[
"요리하기 귀찮아(서) 그냥 토스트를 먹었다.",
"I didn't feel like cooking, so I just had toast.",
"Cooking was bothersome, so I just ate toast."
],
[
"민수한테 전화가 왔다.",
"Minsu called me.",
"A call came from Minsu."
],
[
"어제 싸운 것/거 때문에 (민수가) 전화한 것 같았다.",
"It seemed like he was calling because of our fight yesterday.",
"It seemed (Minsu) called because of the thing we fought about yesterday."
],
[
"전화(를) 받기 싫었다.",
"I didn't want to answer.",
"Answering the phone was unwanted."
],
[
"그래서 안 받았다.",
"So I didn't answer."
],
[
"또 전화가 왔다.",
"He called again.",
"A call came again."
],
[
"받기 싫었지만 받았다.",
"I didn't want to answer, but I did."
],
[
"“어, 왜?”",
"Minji: Yeah, what is it?"
],
[
"“우리 동네에 냉면 집(이) 새로 생겼는데 저녁에 냉면 먹으러 갈래?”",
"Minsu: A new naengmyeon place opened in our neighborhood. Do you want to go eat naengmyeon tonight?",
"Minsu: In our neighborhood a naengmyeon place newly opened, so do you want to go to eat naengmyeon in the evening?"
],
[
"“….. 그래”",
"Minji: ... Okay."
],
[
"그냥 화해하기로 했다.",
"I decided to just make up with him."
],
[
"냉면집에 가기로 했다.",
"We decided to go to the naengmyeon place."
],
[
"7시에 지하철 역 앞에서 만나기로 했다.",
"We agreed to meet in front of the subway station at 7."
],
[
"저녁 약속(시간)까지 시간이 많이 있어서 시간을 죽이러 ‘컴포즈 커피’에 갔다.",
"I had a lot of time before my dinner plans, so I went to Compose Coffee to kill time.",
"Until the evening appointment (time) there was a lot of time, so I went to 'Compose Coffee' to kill time."
],
[
"‘민수 동네 컴포즈 커피’는 사람이 많이 없어서 책(을) 읽기(에) 좋다.",
"The Compose Coffee in Minsu's neighborhood isn't crowded, so it's a good place to read.",
"'Minsu's neighborhood Compose Coffee' doesn't have many people, so it is good for reading books."
],
[
"‘라떼 붕어빵 콤보’를 주문했다.",
"I ordered the 'latte and bungeoppang combo.'"
],
[
"(붕어빵 콤보가) 붕어빵이 작아서 먹기(에) 좋았다.",
"The bungeoppang (in the combo) were small, so they were easy to eat.",
"(As for the combo,) the bungeoppang were small, so it was good for eating."
]
],
"w": [
[
"일기",
"diary"
],
[
"알람",
"alarm"
],
[
"울리다",
"to ring, to go off"
],
[
"창문",
"window"
],
[
"조깅하다",
"to jog"
],
[
"날씨",
"weather"
],
[
"-기(에) 좋다",
"to be good for ~ing"
],
[
"귀찮다",
"to be a bother, to not feel like it"
],
[
"-기로 하다",
"to decide to"
],
[
"요리하다",
"to cook"
],
[
"그냥",
"just"
],
[
"전화가 오다",
"to get a call"
],
[
"싸우다",
"to fight"
],
[
"때문에",
"because of"
],
[
"-(으)ㄴ 것 같다",
"to seem like (it did)"
],
[
"전화(를) 받다",
"to answer the phone"
],
[
"-기 싫다",
"to not want to"
],
[
"동네",
"neighborhood"
],
[
"새로 생기다",
"to newly open"
],
[
"냉면",
"cold noodles"
],
[
"갈래?",
"Do you want to go?"
],
[
"화해하다",
"to make up"
],
[
"지하철 역",
"subway station"
],
[
"약속",
"plans, appointment"
],
[
"시간을 죽이다",
"to kill time"
],
[
"주문하다",
"to order"
],
[
"붕어빵",
"fish-shaped bread with sweet filling"
]
],
"p": [
{
"e": "-기로 했다 (decided to ~)",
"s": "그냥 화해하기로 했다.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "그런데 기침을 많이 해서 담배를 끊기로 했어요."
},
{
"e": "-기(에) 좋다 (good for ~ing)",
"s": "‘민수 동네 컴포즈 커피’는 사람이 많이 없어서 책(을) 읽기(에) 좋다."
},
{
"e": "-기 싫다 (don't want to ~)",
"s": "전화(를) 받기 싫었다.",
"v": "4LTAjZrG6aE",
"t": "골목 국밥집 (The Alley Gukbap Place) 1 | 거기 보기보다 맛있더라고 (Part 1/2)",
"ev": "양이 아무리 넉넉해도 거기서는 먹기 싫은데. 너무 더러울 것 같아."
},
{
"e": "-(으)러 갈래? (do you want to go ~?)",
"s": "“우리 동네에 냉면 집(이) 새로 생겼는데 저녁에 냉면 먹으러 갈래?”",
"v": "U3QPfe8c-So",
"t": "F001 먹을래?",
"ev": "내일 영화 보러 갈래? 그래. 가자."
}
]
},
"이번 주에는 할머니 집에 못 갔어요 1": {
"s": [
[
"민지가 보통 하루에 한 번 할머니한테 전화 해요.",
"Minji usually calls her grandma once a day."
],
[
"그런데 오늘 너무 바빴어요.",
"But today she was too busy."
],
[
"진짜 바빴어요.",
"Really busy."
],
[
"그래서 오늘은 할머니한테 전화를 못 했어요.",
"So today she couldn't call her grandma."
],
[
"민지가 보통 일주일에 한 번 할머니 집에 가요.",
"Minji usually goes to her grandma's house once a week."
],
[
"그런데 이번 주에 수학 여행을 갔어요.",
"But this week she went on a school trip."
],
[
"그래서 이번 주에는 할머니 집에 못 갔어요.",
"So this week she couldn't go to her grandma's house."
],
[
"할머니가 보통 한 달에 한 번 민지네 집에 와요/오세요.",
"Grandma usually comes to Minji's house once a month."
],
[
"그런데 할머니가 최근에 많이 아팠어요/아프셨어요.",
"But Grandma was very sick recently."
],
[
"그래서 이번 달에는 민지네 집에 못 왔어요/ 오셨어요.",
"So this month she couldn't come to Minji's house."
],
[
"민지네 가족이 할머니하고 일년에 한 번 여행을 가요.",
"Minji's family goes on a trip with Grandma once a year."
],
[
"그런데 올해 아버지가 너무 바빴어요/바쁘셨어요.",
"But this year her father was too busy."
],
[
"엄청 바쁘셨어요.",
"Extremely busy."
],
[
"진짜 바쁘셨어요.",
"Really busy."
],
[
"그래서 올해는 여행을 못 갔어요.",
"So this year they couldn't go on a trip."
]
],
"w": [
[
"보통",
"usually"
],
[
"하루에",
"per day"
],
[
"한 번",
"once"
],
[
"일주일에",
"per week"
],
[
"한 달에",
"per month"
],
[
"일년에",
"per year"
],
[
"할머니",
"grandma"
],
[
"전화(를) 하다",
"to call"
],
[
"바쁘다",
"to be busy"
],
[
"진짜",
"really"
],
[
"엄청",
"extremely"
],
[
"못",
"can't, couldn't"
],
[
"수학 여행",
"school trip"
],
[
"이번 주",
"this week"
],
[
"이번 달",
"this month"
],
[
"올해",
"this year"
],
[
"최근에",
"recently"
],
[
"아프다",
"to be sick"
],
[
"민지네 집",
"Minji's house"
],
[
"가족",
"family"
],
[
"여행(을) 가다",
"to go on a trip"
],
[
"아버지",
"father"
],
[
"오세요 / 오셨어요",
"comes / came (polite, for elders)"
],
[
"아프셨어요 / 바쁘셨어요",
"was sick / was busy (polite, for elders)"
]
],
"p": [
{
"e": "하루에 한 번 (once a day)",
"s": "민지가 보통 하루에 한 번 할머니한테 전화 해요."
},
{
"e": "못 -았/었어요 (couldn't)",
"s": "그래서 이번 주에는 할머니 집에 못 갔어요."
},
{
"e": "-(으)셨어요 (polite past, for elders)",
"s": "그런데 할머니가 최근에 많이 아팠어요/아프셨어요."
}
]
},
"지훈이가 자기가 옷을 잘 입는 줄 알아요 1": {
"s": [
[
"지훈이가 옷을 못 입어요.",
"Jihun has no sense of style.",
"Jihun can't dress (well)."
],
[
"그런데 (지훈이가) 자기가 옷을 잘 입는 줄 알아요.",
"But he thinks he dresses well.",
"But (Jihun) wrongly thinks that he himself dresses well."
],
[
"지훈이가 얼굴이 평범해요.",
"Jihun has an ordinary face.",
"Jihun, his face is ordinary."
],
[
"오늘 소개팅에 노란색 티셔츠하고 오렌지색 반바지를 입고 갔어요.",
"Today he wore a yellow T-shirt and orange shorts to a blind date.",
"Today he wore a yellow T-shirt and orange shorts and went to the blind date."
],
[
"흰색 양말하고 검은색 운동화를 신었는데 양말이 너무 길었어요.",
"He wore white socks and black sneakers, but the socks were too long."
],
[
"빨간색 모자도 썼는데 너무 빨갰어요.",
"He also wore a red hat, but it was way too red."
]
],
"w": [
[
"옷",
"clothes"
],
[
"옷을 잘 입다",
"to dress well"
],
[
"옷을 못 입다",
"to dress badly"
],
[
"자기",
"oneself"
],
[
"-는 줄 알다",
"to wrongly think that"
],
[
"얼굴",
"face"
],
[
"평범하다",
"to be ordinary"
],
[
"소개팅",
"blind date"
],
[
"노란색",
"yellow"
],
[
"티셔츠",
"T-shirt"
],
[
"오렌지색",
"orange"
],
[
"반바지",
"shorts"
],
[
"입고 가다",
"to wear (and go)"
],
[
"흰색",
"white"
],
[
"양말",
"socks"
],
[
"검은색",
"black"
],
[
"운동화",
"sneakers"
],
[
"신다",
"to wear (shoes, socks)"
],
[
"길다",
"to be long"
],
[
"빨간색",
"red"
],
[
"모자",
"hat"
],
[
"쓰다",
"to wear (a hat)"
],
[
"빨갛다",
"to be red"
],
[
"너무",
"too"
]
],
"p": [
{
"e": "-는 줄 알아요 (wrongly thinks that ~)",
"s": "그런데 (지훈이가) 자기가 옷을 잘 입는 줄 알아요.",
"v": "momhd8AzhW0",
"t": "너 요즘에 소개팅녀랑 잘 되가냐?",
"ev": "아니, 나는 (걔가) 맥주만 마시는 줄 알았지. 알고보니까 완전 소주광이더라구."
},
{
"e": "옷을 잘 입다 / 못 입다 (dress well / badly)",
"s": "지훈이가 옷을 못 입어요."
},
{
"e": "입다 / 신다 / 쓰다 (wear clothes / shoes / a hat)",
"s": "빨간색 모자도 썼는데 너무 빨갰어요.",
"v": "6xSGu73y4W0",
"t": "제리가 반바지를 입고 나갔어요 (Part 2/2)",
"ev": "제리가 오늘 빨간(색) 모자를 쓰고 밖에 나갔어요."
}
]
},
"민지가 전에 김밥을 안 만들어 봤어요 1": {
"s": [
[
"오늘은 일요일이에요.",
"Today is Sunday."
],
[
"민지가 오늘 오전에 방에서 레고로 자동차를 만들었어요.",
"This morning Minji built a car out of Lego in her room.",
"Minji made a car with Lego in her room this morning."
],
[
"오전에는 방에서 혼자 자동차를 만들고 오후에는 부모님하고 같이 밖에서 눈사람을 만들었어요.",
"She built the car alone in her room in the morning, and in the afternoon she made a snowman outside with her parents.",
"In the morning she made a car alone in her room, and in the afternoon she made a snowman outside together with her parents."
],
[
"저녁에는 어머니하고 같이 김밥을 만들었어요.",
"In the evening she made gimbap with her mom."
],
[
"민지가 전에 김밥을 안 만들어 봤어요.",
"Minji had never made gimbap before.",
"Minji hadn't tried making gimbap before."
],
[
"오늘 처음 만들어 봤어요.",
"Today she made it for the first time.",
"Today she tried making it for the first time."
]
],
"w": [
[
"일요일",
"Sunday"
],
[
"오전",
"morning (a.m.)"
],
[
"오후",
"afternoon"
],
[
"저녁",
"evening"
],
[
"방",
"room"
],
[
"레고",
"Lego"
],
[
"-(으)로",
"with, out of"
],
[
"자동차",
"car"
],
[
"만들다",
"to make"
],
[
"혼자",
"alone"
],
[
"부모님",
"parents"
],
[
"같이",
"together"
],
[
"밖에서",
"outside"
],
[
"눈사람",
"snowman"
],
[
"어머니",
"mother"
],
[
"김밥",
"gimbap (seaweed rice roll)"
],
[
"전에",
"before"
],
[
"처음",
"for the first time"
],
[
"-아/어 보다",
"to try doing"
]
],
"p": [
{
"e": "-아/어 봤어요 (tried / have done)",
"s": "오늘 처음 만들어 봤어요.",
"v": "4LTAjZrG6aE",
"t": "골목 국밥집 (The Alley Gukbap Place) 1 | 거기 보기보다 맛있더라고 (Part 1/2)",
"ev": "수진이가 회사 앞 골목에 있는 작은 국밥집에 처음 가 봤어요."
},
{
"e": "N(으)로 만들다 (make out of N)",
"s": "민지가 오늘 오전에 방에서 레고로 자동차를 만들었어요."
},
{
"e": "-고 (and then)",
"s": "오전에는 방에서 혼자 자동차를 만들고 오후에는 부모님하고 같이 밖에서 눈사람을 만들었어요."
}
]
},
"민지가 오늘 아침에 몸이 좋지 않았어요 1": {
"s": [
[
"민지가 오늘 아침에 몸이 좋지 않았어요.",
"Minji wasn't feeling well this morning.",
"This morning Minji's body was not good."
],
[
"그래서 학교에 가지 않았어요.",
"So she didn't go to school."
],
[
"(오늘) 아침에 밥을 먹고 싶지 않았어요.",
"She didn't feel like eating (this) morning.",
"(This) morning she didn't want to eat rice."
],
[
"그래서 밥 대신에 닭죽을 먹었어요.",
"So she had chicken porridge instead of rice."
],
[
"민지가 요즘에 매일 조깅을 해요.",
"These days Minji jogs every day."
],
[
"그런데 오늘은 조깅을 하지 않았어요.",
"But today she didn't jog."
],
[
"민지가 오후에는 아프지 않았어요.",
"In the afternoon Minji wasn't sick anymore.",
"In the afternoon, Minji was not sick."
],
[
"몸이 괜찮았어요.",
"She felt fine.",
"Her body was okay."
],
[
"그래서 마트에 갔어요.",
"So she went to the supermarket."
],
[
"마트에서 딸기를 세일하고 있었어요.",
"The supermarket was having a sale on strawberries.",
"At the supermarket, they were putting strawberries on sale."
],
[
"딸기가 아주 쌌어요.",
"The strawberries were very cheap."
],
[
"그렇지만 민지는 딸기를 좋아하지 않아요.",
"But Minji doesn't like strawberries."
],
[
"그래서 (민지는) 딸기를 사지 않았어요.",
"So she didn't buy any strawberries."
]
],
"w": [
[
"몸",
"body"
],
[
"몸이 좋지 않다",
"to not feel well"
],
[
"-지 않다",
"not (do)"
],
[
"학교",
"school"
],
[
"밥",
"rice, meal"
],
[
"-고 싶다",
"to want to"
],
[
"대신에",
"instead of"
],
[
"닭죽",
"chicken porridge"
],
[
"요즘에",
"these days"
],
[
"매일",
"every day"
],
[
"조깅(을) 하다",
"to jog"
],
[
"아프다",
"to be sick"
],
[
"괜찮다",
"to be okay"
],
[
"마트",
"supermarket"
],
[
"딸기",
"strawberry"
],
[
"세일하다",
"to put on sale"
],
[
"싸다",
"to be cheap"
],
[
"아주",
"very"
],
[
"그렇지만",
"but"
],
[
"사다",
"to buy"
]
],
"p": [
{
"e": "-지 않았어요 (didn't)",
"s": "그래서 학교에 가지 않았어요.",
"r": 1
},
{
"e": "-고 싶지 않았어요 (didn't want to)",
"s": "(오늘) 아침에 밥을 먹고 싶지 않았어요.",
"r": 1
},
{
"e": "N 대신에 (instead of N)",
"s": "그래서 밥 대신에 닭죽을 먹었어요.",
"r": 1
},
{
"e": "N을/를 세일하다 (N is on sale)",
"s": "마트에서 딸기를 세일하고 있었어요."
}
]
},
"티나 흰색 싫어하지 않아? 1": {
"s": [
[
"민수하고 서준이가 백화점에 갔어요.",
"Minsu and Seojun went to a department store."
],
[
"민수가 티나 생일 선물로 흰색 티셔츠를 샀어요.",
"Minsu bought a white T-shirt as a birthday present for Tina.",
"Minsu bought a white T-shirt as Tina's birthday present."
],
[
"티나는 민수 여자 친구예요.",
"Tina is Minsu's girlfriend."
],
[
"서준이가 “야, 티나(가) 블라우스만 입지 않아?”라고 물었어요.",
"Seojun asked, \"Hey, doesn't Tina only wear blouses?\""
],
[
"민수가 “아니야, 티셔츠도 입어”라고 했어요.",
"Minsu said, \"No, she wears T-shirts too.\""
],
[
"서준이가 다시 “근데 티나(가) 흰색 싫어하지 않아?”",
"Seojun asked again, \"But doesn't Tina hate white?\""
],
[
"민수가 “아니야, 좋아해” 라고 했어요.",
"Minsu said, \"No, she likes it.\""
],
[
"서준이가 다시 “근데 이거 좀 비싸지 않아?”",
"Seojun asked again, \"But isn't this a bit expensive?\""
],
[
"민수가 “괜찮아. 어제 알바비 받았어”",
"Minsu said, \"It's fine. I got paid for my part-time job yesterday.\"",
"Minsu: \"It's okay. Yesterday I received my part-time job pay.\""
]
],
"w": [
[
"백화점",
"department store"
],
[
"생일",
"birthday"
],
[
"선물",
"present, gift"
],
[
"-(으)로",
"as"
],
[
"흰색",
"white"
],
[
"티셔츠",
"T-shirt"
],
[
"사다",
"to buy"
],
[
"여자 친구",
"girlfriend"
],
[
"야",
"hey (casual)"
],
[
"블라우스",
"blouse"
],
[
"-만",
"only"
],
[
"입다",
"to wear"
],
[
"-지 않아?",
"isn't it ~? / doesn't ~?"
],
[
"-라고 물었어요",
"asked, \"~\""
],
[
"-라고 했어요",
"said, \"~\""
],
[
"다시",
"again"
],
[
"근데",
"but (casual)"
],
[
"싫어하다",
"to dislike"
],
[
"좋아하다",
"to like"
],
[
"좀",
"a little"
],
[
"비싸다",
"to be expensive"
],
[
"괜찮아",
"it's okay"
],
[
"알바비",
"part-time job pay"
],
[
"받다",
"to receive"
]
],
"p": [
{
"e": "-지 않아? (isn't it ~?)",
"s": "서준이가 다시 “근데 이거 좀 비싸지 않아?”",
"r": 1
},
{
"e": "N만 (only N)",
"s": "서준이가 “야, 티나(가) 블라우스만 입지 않아?”라고 물었어요.",
"r": 1
},
{
"e": "N(으)로 (as N)",
"s": "민수가 티나 생일 선물로 흰색 티셔츠를 샀어요."
},
{
"e": "“…”라고 했어요 (said \"…\")",
"s": "민수가 “아니야, 티셔츠도 입어”라고 했어요.",
"v": "xpm_HzDTTQE",
"t": "\"가자\" → \"가자고 했어요\" (Indirect Speech: Practice) (Part 1/2)",
"ev": "티나가 \"나 내일 할머니 집에 가\"라고 했어요."
}
]
},
"티나가 롤러코스터를 타지 못해요 1": {
"s": [
[
"민지가 오늘 아침에 티나하고 에버랜드에 갔어요.",
"This morning Minji went to Everland with Tina."
],
[
"민지가 롤러코스터를 타고 싶어했어요.",
"Minji wanted to ride the roller coaster."
],
[
"그런데 티나가 롤러코스터를 타지 못해요.",
"But Tina can't ride roller coasters."
],
[
"그래서 (두 사람이) 롤러코스터를 타지 않았어요.",
"So (the two of them) didn't ride the roller coaster."
],
[
"그런데 티나가 롤러코스터를 타지 못해서 (두 사람이) 타지 않았어요.",
"Because Tina can't ride roller coasters, they didn't ride it.",
"But because Tina can't ride roller coasters, (the two of them) didn't ride."
],
[
"그냥 동물원만 구경했어요.",
"They just looked around the zoo.",
"They just only looked around the zoo."
],
[
"민지가 떡볶이를 먹고 싶어했어요.",
"Minji wanted to eat tteokbokki."
],
[
"그런데 티나가 매운 음식을 먹지 못해요.",
"But Tina can't eat spicy food."
],
[
"그래서 먹지 않았어요.",
"So they didn't eat it."
],
[
"티나가 매운 음식을 먹지 못해서 (두 사람이 떡볶이를) 먹지 않았어요.",
"Because Tina can't eat spicy food, (the two of them) didn't eat (tteokbokki)."
],
[
"그냥 핫도그만 먹었어요.",
"They just had corn dogs.",
"They just only ate corn dogs."
],
[
"저녁에 두 사람이 홍대에 갔어요.",
"In the evening the two of them went to Hongdae."
],
[
"민지가 맥주를 마시고 싶어했어요.",
"Minji wanted to drink beer."
],
[
"그런데 티나가 술을 마시지 못해서 호프집 대신에 커피숍에 갔어요.",
"But Tina can't drink, so they went to a coffee shop instead of a pub.",
"But because Tina can't drink alcohol, instead of a beer pub they went to a coffee shop."
]
],
"w": [
[
"에버랜드",
"Everland (a theme park)"
],
[
"롤러코스터",
"roller coaster"
],
[
"타다",
"to ride"
],
[
"-고 싶어하다",
"(he/she) wants to"
],
[
"-지 못하다",
"can't"
],
[
"두 사람",
"the two of them"
],
[
"그냥",
"just"
],
[
"동물원",
"zoo"
],
[
"구경하다",
"to look around"
],
[
"떡볶이",
"tteokbokki (spicy rice cakes)"
],
[
"맵다",
"to be spicy"
],
[
"음식",
"food"
],
[
"핫도그",
"corn dog, hot dog"
],
[
"-만",
"only"
],
[
"홍대",
"Hongdae (an area in Seoul)"
],
[
"맥주",
"beer"
],
[
"술",
"alcohol"
],
[
"마시다",
"to drink"
],
[
"호프집",
"beer pub"
],
[
"대신에",
"instead of"
],
[
"커피숍",
"coffee shop"
]
],
"p": [
{
"e": "-지 못해요 (can't)",
"s": "그런데 티나가 매운 음식을 먹지 못해요."
},
{
"e": "-지 못해서 (because ~ can't)",
"s": "티나가 매운 음식을 먹지 못해서 (두 사람이 떡볶이를) 먹지 않았어요."
},
{
"e": "N 대신에 (instead of N)",
"s": "그런데 티나가 술을 마시지 못해서 호프집 대신에 커피숍에 갔어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "담배 대신에 커피를 마시기 시작했어요."
},
{
"e": "-고 싶어했어요 (he/she wanted to)",
"s": "민지가 롤러코스터를 타고 싶어했어요.",
"v": "kogBj4G9FQ0",
"t": "제리가 강아지를 사고 싶어해요 (Part 1/2)",
"ev": "제리가 검은색 강아지를 사고 싶어해요."
}
]
},
"민지는 술을 많이 마시면 다음 날 머리가 아파요 1": {
"s": [
[
"민지가 일요일에 친구들이랑 술을 마시러 호프집에 갔어요.",
"On Sunday Minji went to a pub with her friends to drink."
],
[
"민지는 술을 많이 마시면 다음 날 머리가 아파요.",
"If Minji drinks a lot, she gets a headache the next day.",
"As for Minji, if she drinks a lot of alcohol, her head hurts the next day."
],
[
"“나는 술 많이 마시면 내일 머리 아파. 조금만 마실래”",
"Minji: \"If I drink a lot, I'll have a headache tomorrow. I'll just have a little.\"",
"Minji: \"If I drink a lot, tomorrow my head hurts. I'll drink only a little.\""
],
[
"다음 날 시험이 있어서 민지가 (술을) 많이 안 마셨어요.",
"Minji had a test the next day, so she didn't drink much."
],
[
"민수는 술을 많이 마셔도 다음 날 머리가 안 아파요.",
"Even if Minsu drinks a lot, he doesn't get a headache the next day.",
"As for Minsu, even if he drinks a lot of alcohol, his head doesn't hurt the next day."
],
[
"“나는 술 많이 마셔도 괜찮아”",
"Minsu: \"I'm fine even if I drink a lot.\""
],
[
"그래서 술을 많이 마셨어요.",
"So he drank a lot."
]
],
"w": [
[
"일요일",
"Sunday"
],
[
"친구들",
"friends"
],
[
"-(이)랑",
"with"
],
[
"술",
"alcohol"
],
[
"마시다",
"to drink"
],
[
"-(으)러 가다",
"to go (in order) to"
],
[
"호프집",
"beer pub"
],
[
"많이",
"a lot"
],
[
"-(으)면",
"if"
],
[
"다음 날",
"the next day"
],
[
"머리가 아프다",
"to have a headache"
],
[
"내일",
"tomorrow"
],
[
"조금만",
"just a little"
],
[
"마실래",
"I'll drink (casual)"
],
[
"시험",
"test, exam"
],
[
"-아/어서",
"because, so"
],
[
"-아/어도",
"even if"
],
[
"괜찮다",
"to be okay"
]
],
"p": [
{
"e": "-(으)면 (if)",
"s": "민지는 술을 많이 마시면 다음 날 머리가 아파요.",
"v": "EfVOH1XqaKM",
"t": "요코는 술을 많이 마셔도 다음 날 머리가 안 아파요",
"ev": "제리는 술을 많이 마시면 다음 날 머리가 아파요."
},
{
"e": "-아/어도 (even if)",
"s": "“나는 술 많이 마셔도 괜찮아”",
"v": "EfVOH1XqaKM",
"t": "요코는 술을 많이 마셔도 다음 날 머리가 안 아파요",
"ev": "나는 술을 많이 마셔도 괜찮아."
},
{
"e": "-(으)러 갔어요 (went to do)",
"s": "민지가 일요일에 친구들이랑 술을 마시러 호프집에 갔어요.",
"v": "wg41exRazmc",
"t": "S023 new 제리가 강아지를 사러 갔어요 (Part 1/3)",
"ev": "제리가 BTS 콘서트(장)에 강아지를 사러 갔어요."
},
{
"e": "-아/어서 (because)",
"s": "다음 날 시험이 있어서 민지가 (술을) 많이 안 마셨어요."
}
]
},
"친구들하고 한식 뷔페에 점심을 먹으러 가기로 했어요 1": {
"s": [
[
"민지가 오늘 친구들하고 한식 뷔페에 점심을 먹으러 가기로 했어요.",
"Today Minji made plans to go to a Korean buffet for lunch with her friends.",
"Minji decided to go with her friends today to a Korean buffet to eat lunch."
],
[
"그래서 아침을 안 먹고 공원에 조깅을 하러 갔어요.",
"So she skipped breakfast and went jogging in the park.",
"So she didn't eat breakfast and went to the park to jog."
],
[
"그런데 밥을 안 먹어서 조깅할 때 힘이 없었어요.",
"But because she hadn't eaten, she had no energy while jogging."
],
[
"힘이 없어서 (민지의) 달리는 속도가 느려졌어요.",
"Because she had no energy, she started running slower.",
"Because she had no energy, (Minji's) running speed became slow."
],
[
"결국 조깅을 5분밖에 못 했어요.",
"In the end she could only jog for five minutes.",
"In the end, she couldn't jog more than only 5 minutes."
],
[
"민지가 집에 와서 샤워를 했어요.",
"Minji came home and took a shower."
],
[
"그리고 친구들하고 (같이) 한식 뷔페에 갔어요.",
"Then she went to the Korean buffet with her friends."
],
[
"식당에 음식이 엄청 많았어요.",
"There was a ton of food at the restaurant.",
"At the restaurant, the food was extremely plentiful."
],
[
"민지가 아침을 안 먹어서 배가 고팠어요.",
"Minji was hungry because she hadn't eaten breakfast."
],
[
"그래서 음식을 엄청 많이 먹어서 배가 많이 불렀어요.",
"So she ate a huge amount of food and got really full.",
"So she ate the food extremely much, so her stomach became very full."
],
[
"민지의 먹는 속도가 느려졌어요.",
"Minji started eating slower.",
"Minji's eating speed became slow."
],
[
"더 이상 (음식을) 먹을 수 없었어요.",
"She couldn't eat any more (food)."
],
[
"그리고 민지하고 친구들이 술 마시러 갔어요.",
"Then Minji and her friends went out for drinks.",
"And Minji and her friends went to drink alcohol."
],
[
"민지가 맥주를 많이 마셨어요.",
"Minji drank a lot of beer."
],
[
"맥주를 열 잔 마셨어요.",
"She drank ten glasses of beer."
],
[
"민지의 마시는 속도가 느려졌어요.",
"Minji started drinking slower.",
"Minji's drinking speed became slow."
],
[
"배가 불러서 더 이상 맥주를 마실 수 없었어요.",
"She was so full that she couldn't drink any more beer.",
"Because her stomach was full, she couldn't drink beer any more."
]
],
"w": [
[
"한식",
"Korean food"
],
[
"뷔페",
"buffet"
],
[
"점심",
"lunch"
],
[
"-기로 하다",
"to decide to, to make plans to"
],
[
"아침",
"breakfast; morning"
],
[
"공원",
"park"
],
[
"조깅",
"jogging"
],
[
"-(으)ㄹ 때",
"when, while"
],
[
"힘",
"energy, strength"
],
[
"힘이 없다",
"to have no energy"
],
[
"달리다",
"to run"
],
[
"속도",
"speed"
],
[
"느려지다",
"to get slower"
],
[
"결국",
"in the end"
],
[
"-밖에 + negative",
"only"
],
[
"샤워(를) 하다",
"to take a shower"
],
[
"식당",
"restaurant"
],
[
"엄청",
"extremely, a lot"
],
[
"배가 고프다",
"to be hungry"
],
[
"배가 부르다",
"to be full"
],
[
"더 이상 + negative",
"not any more"
],
[
"-(으)ㄹ 수 없다",
"can't"
],
[
"맥주",
"beer"
],
[
"잔",
"glass (counter)"
]
],
"p": [
{
"e": "-(으)러 가기로 했어요 (made plans to go to do ~)",
"s": "민지가 오늘 친구들하고 한식 뷔페에 점심을 먹으러 가기로 했어요.",
"v": "x4dKLKf7Is0",
"t": "S033 제리가 캠핑을 가기로 했어요",
"ev": "오늘 민주하고 영화관에 영화를 보러 가기로 했어요."
},
{
"e": "-아/어졌어요 (became ~)",
"s": "힘이 없어서 (민지의) 달리는 속도가 느려졌어요.",
"v": "CmU6RSyK35A",
"t": "S026 제가 제일 좋아하는 한국 음식은 떡볶이예요",
"ev": "요즘에 한국에 가는 비행기 티켓이 많이 비싸졌어요."
},
{
"e": "N밖에 + negative (only N)",
"s": "결국 조깅을 5분밖에 못 했어요.",
"v": "N6j-Pzt703g",
"t": "돈이 2천원 밖에 없었어요 (Part 2/2)",
"ev": "시간이 조금밖에 없어서 핫바를 조금밖에 못 먹었어요."
},
{
"e": "더 이상 + negative (not any more)",
"s": "더 이상 (음식을) 먹을 수 없었어요.",
"v": "wERstAnv2s0",
"t": "귀신 (Ghost) 4",
"ev": "민우가 더 이상 뒤를 돌아보지 않았어요."
}
]
},
"너 머리 염색했어? 1": {
"s": [
[
"민수가 머리가 갈색이에요.",
"Minsu has brown hair.",
"Minsu, his hair is brown."
],
[
"그래서 사람들이 항상 민수한테 물어요.",
"So people always ask Minsu,"
],
[
"“너 머리(를) 염색했어?”",
"\"Did you dye your hair?\""
],
[
"오늘 선생님이 민수한테 물었어요.",
"Today the teacher asked Minsu,"
],
[
"“민수야, 너 염색했어?”",
"Teacher: \"Minsu, did you dye your hair?\""
],
[
"“아니요, 저 염색 안 했어요. 저는 머리가 원래 갈색이에요”.",
"Minsu: \"No, I didn't dye it. My hair is naturally brown.\"",
"Minsu: \"No, I didn't dye it. As for me, my hair is originally brown.\""
],
[
"“진짜야?” 선생님이 물었어요.",
"\"Really?\" the teacher asked."
],
[
"“네, 진짜예요”. 민수가 대답했어요.",
"\"Yes, really,\" Minsu answered."
],
[
"민수가 머리가 길어요.",
"Minsu has long hair.",
"Minsu, his hair is long."
],
[
"오늘 선생님이 민수한테 “너 왜 이렇게 머리가 길어? 내일까지 머리 잘라.” 라고 말했어요.",
"Today the teacher said to Minsu, \"Why is your hair so long? Get it cut by tomorrow.\"",
"Today the teacher said to Minsu, \"Why is your hair this long? Cut your hair by tomorrow.\""
],
[
"민수가 긴 머리가 좋아요.",
"Minsu likes long hair.",
"For Minsu, long hair is good."
],
[
"그래서 머리를 안 자르고 싶어해요.",
"So he doesn't want to cut it.",
"So he wants to not cut his hair."
]
],
"w": [
[
"머리",
"hair; head"
],
[
"갈색",
"brown"
],
[
"사람들",
"people"
],
[
"항상",
"always"
],
[
"묻다",
"to ask (물어요, 물었어요)"
],
[
"염색하다",
"to dye (hair)"
],
[
"선생님",
"teacher"
],
[
"-야",
"(added to a name when calling a friend)"
],
[
"원래",
"originally, naturally"
],
[
"진짜",
"really"
],
[
"대답하다",
"to answer"
],
[
"길다",
"to be long"
],
[
"왜 이렇게",
"why so ~"
],
[
"내일까지",
"by tomorrow"
],
[
"자르다",
"to cut"
],
[
"말하다",
"to say"
],
[
"긴 머리",
"long hair"
],
[
"짧은 머리",
"short hair"
],
[
"-고 싶어하다",
"(he/she) wants to"
]
],
"p": [
{
"e": "-았/었어? (casual: did you ~?)",
"s": "“너 머리(를) 염색했어?”"
},
{
"e": "“…”라고 말했어요 (said \"…\")",
"s": "오늘 선생님이 민수한테 “너 왜 이렇게 머리가 길어? 내일까지 머리 잘라.” 라고 말했어요.",
"v": "xpm_HzDTTQE",
"t": "\"가자\" → \"가자고 했어요\" (Indirect Speech: Practice) (Part 1/2)",
"ev": "제리가 \"내일 롯데월드(에) 가자\"라고 (말)했어요."
},
{
"e": "-고 싶어해요 (he/she wants to)",
"s": "그래서 머리를 안 자르고 싶어해요.",
"v": "kogBj4G9FQ0",
"t": "제리가 강아지를 사고 싶어해요 (Part 1/2)",
"ev": "제리가 검은색 강아지를 사고 싶어해요."
},
{
"e": "원래 (originally, naturally)",
"s": "“아니요, 저 염색 안 했어요. 저는 머리가 원래 갈색이에요”."
}
]
},
"점점 숨이 빨라졌어요 1": {
"s": [
[
"오늘 아침에 날씨가 추웠어요.",
"It was cold this morning.",
"This morning, the weather was cold."
],
[
"너무 추워서 민지가 조깅하러 안 갔어요.",
"It was so cold that Minji didn't go jogging."
],
[
"낮에는 날씨가 따뜻해졌어요.",
"In the afternoon, it got warmer.",
"In the daytime, the weather became warm."
],
[
"그래서 민지가 공원에 조깅을 하러 갔어요.",
"So Minji went to the park to jog."
],
[
"처음에는 천천히 달렸어요.",
"At first, she ran slowly."
],
[
"천천히 숨을 쉬면서 달렸어요.",
"She ran, breathing slowly.",
"She ran while breathing slowly."
],
[
"그런데 갑자기 어떤 큰 개가 민지를 따라왔어요.",
"But suddenly a big dog started following Minji.",
"But suddenly some big dog followed Minji."
],
[
"민지가 (그 개가) 너무 무서웠어요.",
"Minji was really scared (of the dog).",
"To Minji, (the dog) was very scary."
],
[
"그래서 빨리 달렸어요.",
"So she ran fast."
],
[
"점점 숨이 빨라졌어요.",
"She breathed faster and faster.",
"Little by little, her breath became fast."
],
[
"얼굴이 점점 빨개졌어요.",
"Her face got redder and redder.",
"Her face gradually became red."
],
[
"그 개가 계속 따라왔어요.",
"The dog kept following her."
],
[
"5분 동안 계속 따라왔어요.",
"It kept following her for five minutes."
],
[
"개가 으르렁대면서 따라왔어요.",
"The dog growled as it followed her.",
"The dog followed while growling."
],
[
"민지가 너무 오래 달렸어요.",
"Minji ran for too long."
],
[
"다리가 점점 무거워졌어요.",
"Her legs got heavier and heavier.",
"Her legs gradually became heavy."
],
[
"‘민지의 달리는 속도’가 점점 느려졌어요.",
"Minji began to slow down.",
"'Minji's running speed' gradually became slow."
],
[
"민지가 (그 개가) 너무 무서웠어요.",
"Minji was really scared (of the dog).",
"To Minji, (the dog) was very scary."
],
[
"그렇지만 (민지가) 힘(이) 들어서 더 이상 달릴 수 없었어요.",
"But she was so tired that she couldn't run anymore.",
"But because it was hard, (Minji) could not run any more."
],
[
"그 때 갑자기 어떤 여자 목소리가 들렸어요.",
"Just then, she suddenly heard a woman's voice.",
"At that time, suddenly some woman's voice was heard."
],
[
"“해피야~” “해피야~”",
"\"Happy~!\" \"Happy~!\""
],
[
"그 여자가 그 개를 불렀어요.",
"The woman was calling the dog.",
"That woman called the dog."
],
[
"그 목소리가 점점 커졌어요.",
"The voice got louder and louder.",
"The voice gradually became big."
],
[
"민지가 무서웠지만 (뒤를) 돌아봤어요.",
"Minji was scared, but she looked back."
],
[
"그 개가 어느새 그 여자한테 달려가고 있었어요.",
"Before she knew it, the dog was running to the woman."
],
[
"개의 모습이 점점 작아졌어요.",
"The dog got smaller and smaller.",
"The dog's figure gradually became small."
],
[
"민지의 숨소리도 점점 작아졌어요.",
"Minji's breathing got quieter, too.",
"Minji's breathing sound also gradually became small."
]
],
"w": [
[
"조깅(을) 하다",
"to jog"
],
[
"따뜻하다",
"to be warm"
],
[
"따뜻해지다",
"to get warm"
],
[
"낮",
"daytime"
],
[
"처음에는",
"at first"
],
[
"천천히",
"slowly"
],
[
"달리다",
"to run"
],
[
"숨(을) 쉬다",
"to breathe"
],
[
"-(으)면서",
"while ~ing"
],
[
"갑자기",
"suddenly"
],
[
"따라오다",
"to follow (someone)"
],
[
"무섭다",
"to be scary"
],
[
"점점",
"little by little, more and more"
],
[
"빨개지다",
"to turn red"
],
[
"계속",
"continuously"
],
[
"으르렁대다",
"to growl"
],
[
"오래",
"for a long time"
],
[
"무거워지다",
"to get heavy"
],
[
"속도",
"speed"
],
[
"느려지다",
"to slow down"
],
[
"힘(이) 들다",
"to be hard, to be tiring"
],
[
"더 이상 + negative",
"(not) anymore"
],
[
"목소리",
"voice"
],
[
"들리다",
"to be heard"
],
[
"부르다",
"to call"
],
[
"커지다",
"to get bigger/louder"
],
[
"돌아보다",
"to look back"
],
[
"어느새",
"before you know it"
],
[
"달려가다",
"to run (to)"
],
[
"모습",
"figure, look"
],
[
"작아지다",
"to get smaller"
],
[
"숨소리",
"the sound of breathing"
]
],
"p": [
{
"e": "점점 A-아/어졌어요 (got more and more ~)",
"s": "다리가 점점 무거워졌어요.",
"v": "B73MR10KLTs",
"t": "제리가 오늘 비가 오는데 밖에서 축구를 해서 옷이 다 젖었어요. (Part 3/3)",
"ev": "감기에 걸렸는데 다음날 학교에 가서 감기가 더 심해졌어요."
},
{
"e": "V-(으)면서 (while ~ing)",
"s": "천천히 숨을 쉬면서 달렸어요.",
"v": "P40_ef-SEjo",
"t": "제리가 울고 있어요. (Part 1/2)",
"ev": "두 사람이 웃으면서 이야기를 하고 있어요."
},
{
"e": "더 이상 -(으)ㄹ 수 없었어요 (couldn't ~ anymore)",
"s": "그렇지만 (민지가) 힘(이) 들어서 더 이상 달릴 수 없었어요.",
"v": "wERstAnv2s0",
"t": "귀신 (Ghost) 4",
"ev": "민우가 더 이상 뒤를 돌아보지 않았어요."
},
{
"e": "V-고 있었어요 (was ~ing)",
"s": "그 개가 어느새 그 여자한테 달려가고 있었어요.",
"v": "ErEIh6IRNTI",
"t": "민지가 여동생을 매일 학교에 데려다 줘요. (Part 2/2)",
"ev": "3시 15분에 학교에 도착하니까 엘리스가 학교 현관에서 어머니를 기다리고 있었어요."
}
]
},
"오늘 티나하고 데이트를 하기로 했어요 1": {
"s": [
[
"민지가 내일 영어 시험이 있어요.",
"Minji has an English test tomorrow."
],
[
"이 영어 시험이 어려워요",
"This English test is hard."
],
[
"그래서 오늘 도서관에서 공부(를) 하기로 했어요.",
"So she decided to study at the library today."
],
[
"아침에 도서관에 공부하러 갔어요.",
"In the morning, she went to the library to study."
],
[
"민지 집에서 도서관이 멀어요.",
"The library is far from Minji's house."
],
[
"지하철로 한 시간 반 걸려요.",
"It takes an hour and a half by subway."
],
[
"민지 집에서 도서관까지 택시로 40분 (정도) 걸려요.",
"It takes (about) 40 minutes by taxi from Minji's house to the library."
],
[
"그래서 택시를 타기로 했어요.",
"So she decided to take a taxi."
],
[
"민지가 8시 50분에 도서관에 도착했어요.",
"Minji arrived at the library at 8:50."
],
[
"9시에 공부를 시작했어요.",
"She started studying at 9."
],
[
"“아, 맞다!”",
"\"Oh, right!\""
],
[
"갑자기 데이트 약속이 생각났어요.",
"She suddenly remembered her date.",
"Suddenly the date plan came to mind."
],
[
"(민지가) 오늘 티나하고 데이트를 하기로 했어요.",
"Minji had planned a date with Tina today.",
"(Minji) had agreed to go on a date with Tina today."
],
[
"(민지가) 오전 10시에 강남에서 티나하고 (같이) 영화를 보기로 했어요.",
"She had promised to see a movie with Tina in Gangnam at 10 a.m."
],
[
"그런데 지금은 9시 반이에요.",
"But it's 9:30 now."
],
[
"민지가 지금 수원에 있어요.",
"Minji is in Suwon now."
],
[
"수원에서 강남까지 버스로 1 시간 정도 걸려요.",
"It takes about an hour from Suwon to Gangnam by bus."
],
[
"수원에서 강남까지 차로 35분 정도 걸려요.",
"It takes about 35 minutes from Suwon to Gangnam by car."
],
[
"영화 시간까지 30분 남았어요.",
"There were 30 minutes left until the movie.",
"Until movie time, 30 minutes were left."
],
[
"민지가 시간이 (많이) 없었어요.",
"Minji didn't have (much) time."
],
[
"그래서 택시를 타고 가기로 했어요.",
"So she decided to go by taxi.",
"So she decided to take a taxi and go."
],
[
"민지가 비싸지만 택시를 탔어요.",
"It was expensive, but Minji took a taxi.",
"Minji, though it was expensive, took a taxi."
],
[
"민지가 10시 5분에 영화관 앞에 도착했어요.",
"Minji arrived in front of the movie theater at 10:05."
],
[
"민지가 5분 늦었어요.",
"Minji was five minutes late."
],
[
"영화가 벌써 시작했어요.",
"The movie had already started."
],
[
"그래서 티나가 조금 화가 났어요.",
"So Tina got a little angry."
],
[
"그렇지만 화를 내지(는) 않았어요.",
"But she didn't show it.",
"But she didn't let out her anger."
],
[
"“미안, 미안” 시간이 없어서 민지가 급하게 사과했어요.",
"\"Sorry, sorry.\" There was no time, so Minji apologized quickly."
],
[
"영화관이 4층에 있었어요.",
"The theater was on the 4th floor."
],
[
"처음에는 엘리베이터를 기다렸어요.",
"At first, they waited for the elevator."
],
[
"“왜 이렇게 안 와?”",
"\"Why isn't it coming?\"",
"\"Why is it not coming like this?\""
],
[
"두 사람이 엘리베이터가 빨리 안 내려와서 에스컬레이터를 타고 올라가기로 했어요.",
"The elevator didn't come down quickly, so the two of them decided to take the escalator up.",
"Because the elevator didn't come down fast, the two decided to ride the escalator and go up."
],
[
"두 사람이 12시까지 영화를 봤어요.",
"The two of them watched the movie until 12."
],
[
"티나가 배가 고팠어요.",
"Tina was hungry."
],
[
"그래서 스파게티를 먹고 싶어 했어요.",
"So she wanted to eat spaghetti."
],
[
"티나가 “우리 스파게티 먹자” 라고 말했어요.",
"Tina said, \"Let's eat spaghetti.\""
],
[
"그런데 민지가 오늘부터 헬스장에서 웨이트를 (/ 웨이트 트레이닝을) 하기로 했어요.",
"But Minji had decided to start weight training at the gym today.",
"But Minji had decided to do weights (weight training) at the gym starting today."
],
[
"“미안, 나 오늘부터 헬스장에서 헬스(를) 하기로 했어.＂",
"Minji: \"Sorry, I decided to start working out at the gym today.\""
],
[
"민지가 티나하고 (같이) 스파게티를 먹으러 안 갔어요.",
"Minji didn't go to eat spaghetti with Tina."
],
[
"혼자 헬스장에 운동하러 갔어요.",
"She went to the gym alone to work out."
],
[
"민지가 이상해요.",
"Minji is weird."
]
],
"w": [
[
"시험",
"exam, test"
],
[
"어렵다",
"to be difficult"
],
[
"도서관",
"library"
],
[
"-기로 하다",
"to decide/plan/promise to"
],
[
"멀다",
"to be far"
],
[
"지하철",
"subway"
],
[
"걸리다",
"to take (time)"
],
[
"정도",
"about"
],
[
"택시를 타다",
"to take a taxi"
],
[
"도착하다",
"to arrive"
],
[
"시작하다",
"to start"
],
[
"아, 맞다!",
"Oh, right!"
],
[
"약속",
"plan, promise"
],
[
"생각나다",
"to come to mind, to remember"
],
[
"남다",
"to be left"
],
[
"영화관",
"movie theater"
],
[
"늦다",
"to be late"
],
[
"벌써",
"already"
],
[
"화가 나다",
"to get angry"
],
[
"화를 내다",
"to show anger"
],
[
"급하게",
"hurriedly"
],
[
"사과하다",
"to apologize"
],
[
"층",
"floor"
],
[
"내려오다",
"to come down"
],
[
"올라가다",
"to go up"
],
[
"배가 고프다",
"to be hungry"
],
[
"-자",
"let's"
],
[
"헬스장",
"gym"
],
[
"운동하다",
"to work out"
],
[
"이상하다",
"to be strange, weird"
]
],
"p": [
{
"e": "V-기로 했어요 (decided to)",
"s": "그래서 택시를 타고 가기로 했어요.",
"ev": "시간이 없어서 택시를 타고 가기로 했어요.",
"v": "x4dKLKf7Is0",
"t": "S033 제리가 캠핑을 가기로 했어요"
},
{
"e": "N을/를 타고 올라가다 (ride ~ up)",
"s": "두 사람이 엘리베이터가 빨리 안 내려와서 에스컬레이터를 타고 올라가기로 했어요.",
"ev": "엘리베이터가 빨리 오지 않아서 에스컬레이터를 타고 올라가기로 했어요.",
"v": "x4dKLKf7Is0",
"t": "S033 제리가 캠핑을 가기로 했어요"
},
{
"e": "화를 내다 (to show anger)",
"s": "그렇지만 화를 내지(는) 않았어요.",
"v": "Jvqwez3OOM0",
"t": "미나가 너무 당황했어요. 그렇지만 재빨리 \"죄송합니다\"라고 했어요 (Part 2/2)",
"ev": "손님이 처음에는 화를 냈어요. 그렇지만 미나가 너무 열심히 사과를 해서 그냥 웃으면서 괜찮다고 했어요."
},
{
"e": "A에서 B까지 N(으)로 ~ 걸려요 (it takes ~ from A to B by N)",
"s": "민지 집에서 도서관까지 택시로 40분 (정도) 걸려요."
}
]
},
"매일 아침에 조깅을 하기로 했어요 1": {
"s": [
[
"오늘은 새해 첫날이에요.",
"Today is the first day of the new year."
],
[
"민지가 오늘부터 매일 아침에 조깅을 하기로 했어요.",
"Minji decided to go jogging every morning starting today."
],
[
"그리고 하루에 50분(씩) 일본어를 공부하기로 했어요.",
"She also decided to study Japanese for 50 minutes a day.",
"And she decided to study Japanese 50 minutes (each) per day."
],
[
"일주일에 세 번(씩) 수영도 배우기로 했어요.",
"She decided to take swimming lessons three times a week, too.",
"She also decided to learn swimming three times (each) per week."
],
[
"한 달에 두 번(씩) 등산도 가기로 했어요.",
"She also decided to go hiking twice a month."
],
[
"한 달이 지났어요.",
"A month passed."
],
[
"그런데 민지는 아무것도 안 했어요.",
"But Minji didn't do anything."
]
],
"w": [
[
"새해",
"new year"
],
[
"첫날",
"first day"
],
[
"-부터",
"from, starting"
],
[
"매일",
"every day"
],
[
"조깅",
"jogging"
],
[
"-기로 하다",
"to decide to"
],
[
"결심하다",
"to make a resolution"
],
[
"하루",
"a day"
],
[
"하루에",
"per day"
],
[
"-씩",
"each, apiece"
],
[
"일본어",
"Japanese (language)"
],
[
"일주일에",
"per week"
],
[
"번",
"time(s)"
],
[
"수영",
"swimming"
],
[
"배우다",
"to learn"
],
[
"한 달에",
"per month"
],
[
"등산",
"hiking"
],
[
"지나다",
"to pass"
],
[
"아무것도 안 하다",
"to do nothing"
]
],
"p": [
{
"e": "V-기로 했어요 (decided to)",
"s": "그리고 하루에 50분(씩) 일본어를 공부하기로 했어요.",
"ev": "오늘부터 하루에 50분씩 일본어를 공부하기로 했어요.",
"v": "x4dKLKf7Is0",
"t": "S033 제리가 캠핑을 가기로 했어요"
},
{
"e": "N에 N번(씩) (… times a …)",
"s": "일주일에 세 번(씩) 수영도 배우기로 했어요."
},
{
"e": "아무것도 안 했어요 (didn't do anything)",
"s": "그런데 민지는 아무것도 안 했어요."
}
]
},
"민지가 어머니한테 커피를 타 드렸어요 1": {
"s": [
[
"“아, 커피 마시고 싶다“",
"Mom: \"Ah, I want some coffee.\"",
"Mom: \"Ah, I want to drink coffee.\""
],
[
"어머니가 커피를 마시고 싶다고 (말)하셨어요.",
"Her mother said she wanted to drink coffee."
],
[
"그래서 민지가 물을 끓였어요.",
"So Minji boiled some water."
],
[
"그리고 (민지가) 어머니한테 커피를 타 드렸어요.",
"Then Minji made coffee for her mother.",
"And (Minji) mixed coffee and gave it to her mother."
],
[
"민지가 자주 라면을 끓여(서) 먹어요.",
"Minji often makes ramyeon (instant noodles) for herself.",
"Minji often boils ramyeon and eats it."
],
[
"아침에 민지가 라면을 끓이고 있었어요.",
"One morning, Minji was making ramyeon."
],
[
"그런데 어머니도 라면을 먹고 싶다고 하셨어요.",
"Then her mother said she wanted ramyeon too."
],
[
"그래서 민지가 어머니 것도/어머니 거도 끓여 드렸어요.",
"So Minji made some for her mother too.",
"So Minji boiled her mother's (portion) too and gave it to her."
]
],
"w": [
[
"마시고 싶다",
"I want to drink"
],
[
"-고 싶다고 하다",
"to say (someone) wants to"
],
[
"(말)하시다",
"to say (honorific)"
],
[
"물",
"water"
],
[
"끓이다",
"to boil; to cook (soup, noodles)"
],
[
"타다",
"to mix (powder) into a liquid"
],
[
"커피를 타다",
"to make (instant) coffee"
],
[
"주다",
"to give"
],
[
"드리다",
"to give (polite)"
],
[
"-아/어 드리다",
"to do for (someone older)"
],
[
"자주",
"often"
],
[
"라면",
"ramyeon, instant noodles"
],
[
"-고 있었어요",
"was ~ing"
],
[
"어머니 것/거",
"mother's (portion)"
],
[
"-도",
"too, also"
]
],
"p": [
{
"e": "커피를 타다 (to make instant coffee)",
"s": "그리고 (민지가) 어머니한테 커피를 타 드렸어요."
},
{
"e": "라면을 끓여(서) 먹다 (to cook ramyeon and eat it)",
"s": "민지가 자주 라면을 끓여(서) 먹어요."
},
{
"e": "-고 싶다고 하셨어요 (said she wanted to)",
"s": "그런데 어머니도 라면을 먹고 싶다고 하셨어요.",
"v": "puLLAeS_4SI",
"t": "간접화법 3",
"ev": "티나가 햄버거(가) 먹고 싶다고 했어요."
}
]
},
"제리는 절대 음식을 안 남겨요 1": {
"s": [
[
"제리는 절대 음식을 안 남겨요.",
"Jerry never leaves food on his plate.",
"Jerry absolutely doesn't leave food."
],
[
"근데 엘리스는 항상 음식을 남겨요.",
"But Alice always leaves food."
],
[
"오늘 제리가 가족들이랑 (다 같이) 햄버거를 시켜(서) 먹었어요.",
"Today Jerry's family ordered hamburgers and ate together.",
"Today Jerry ordered hamburgers with his family (all together) and ate."
],
[
"그런데 엘리스가 오늘도 햄버거를 다 안 먹고 남겼어요.",
"But today, too, Alice didn't finish her hamburger and left some.",
"But Alice, today too, didn't eat all of the hamburger and left it."
],
[
"“야, 너 왜 다 안 먹고 남겨?”",
"Mom: \"Hey, why don't you finish your food?\"",
"Mom: \"Hey, why do you not eat it all and leave it?\""
],
[
"엄마가 짜증난 목소리로 엘리스를 혼냈어요.",
"Mom scolded Alice in an annoyed voice."
],
[
"“배불러요. 오빠, 내 거 먹을래?”",
"Alice: \"I'm full. Do you want mine?\"",
"Alice: \"I'm full. Big brother, will you eat mine?\""
],
[
"“콜!“",
"Jerry: \"Deal!\""
],
[
"제리가 자기 거 다 먹고 엘리스가 남긴 거도 먹었어요.",
"Jerry ate all of his and also ate what Alice left.",
"Jerry ate all of his own and also ate the thing Alice left."
]
],
"w": [
[
"절대 + negative",
"never"
],
[
"음식",
"food"
],
[
"남기다",
"to leave (food)"
],
[
"근데",
"but (casual)"
],
[
"항상",
"always"
],
[
"가족",
"family"
],
[
"-이랑",
"with"
],
[
"다 같이",
"all together"
],
[
"시키다",
"to order (food)"
],
[
"햄버거",
"hamburger"
],
[
"다 안 먹다",
"to not finish (food)"
],
[
"짜증나다",
"to be annoyed"
],
[
"목소리",
"voice"
],
[
"혼내다",
"to scold"
],
[
"배부르다",
"to be full"
],
[
"오빠",
"older brother (said by a girl)"
],
[
"내 거",
"mine"
],
[
"-(으)ㄹ래?",
"do you want to ~?"
],
[
"콜!",
"Deal! (slang)"
],
[
"자기 거",
"his/her own"
],
[
"남긴 거",
"what (someone) left"
]
],
"p": [
{
"e": "절대 안 V (never)",
"s": "제리는 절대 음식을 안 남겨요.",
"r": 1
},
{
"e": "N을/를 시켜(서) 먹다 (to order N and eat)",
"s": "오늘 제리가 가족들이랑 (다 같이) 햄버거를 시켜(서) 먹었어요.",
"r": 1
},
{
"e": "다 안 먹고 남기다 (to not finish and leave some)",
"s": "그런데 엘리스가 오늘도 햄버거를 다 안 먹고 남겼어요.",
"r": 1
},
{
"e": "내 거 먹을래? (Do you want mine?)",
"s": "“배불러요. 오빠, 내 거 먹을래?”",
"r": 2
}
]
},
"아버지, 창문 좀 열까요? 1": {
"s": [
[
"오늘 날씨가 너무 더웠어요.",
"It was really hot today.",
"Today the weather was very hot."
],
[
"제리가 아버지하고 거실에서 영화를 보고 있었어요.",
"Jerry was watching a movie with his father in the living room."
],
[
"“우와… 너무 덥다. 아버지 창문 좀 열까요?”",
"Jerry: \"Wow... it's so hot. Dad, shall I open the window?\""
],
[
"“응, 열자”",
"Father: \"Yeah, let's open it.\""
],
[
"그런데 여전히 더웠어요.",
"But it was still hot."
],
[
"“아직도 덥네. 아버지, 베란다 문도 열까요?”",
"Jerry: \"It's still hot. Dad, shall I open the balcony door too?\""
],
[
"“어, 좀 열어 줄래?”",
"Father: \"Yeah, could you open it?\"",
"Father: \"Yeah, will you open it for me?\""
],
[
"여전히 더웠어요.",
"It was still hot."
],
[
"“아직도 덥네. 아버지, 창문하고 베란다 문 닫고 에어컨 틀까요/켤까요?”",
"Jerry: \"It's still hot. Dad, shall we close the window and the balcony door and turn on the air conditioner?\""
],
[
"“그래, 에어컨 틀자/켜자”",
"Father: \"Okay, let's turn on the air conditioner.\""
],
[
"제리 집 에어컨이 오래 됐어요.",
"The air conditioner at Jerry's house is old.",
"Jerry's house air conditioner has been around a long time."
],
[
"그래서 여전히 더웠어요.",
"So it was still hot."
],
[
"제리가 커피를 마시고 싶었어요.",
"Jerry wanted to drink some coffee."
],
[
"“아직도 덥네. 아버지, 아이스 커피 드실래요?” 제리가 물었어요.",
"\"It's still hot. Dad, would you like some iced coffee?\" Jerry asked."
],
[
"“어, 한 잔 만들어 줄래?” 아버지가 대답했어요.",
"\"Yeah, could you make me a cup?\" his father answered.",
"\"Yeah, will you make one cup for me?\" his father answered."
],
[
"“설탕 넣을까요?”",
"Jerry: \"Shall I put in sugar?\""
],
[
"“어, 두 스푼만 넣어줘“",
"Father: \"Yeah, just two spoons, please.\"",
"Father: \"Yeah, put in just two spoons for me.\""
],
[
"“얼음 많이 넣을까요?”",
"Jerry: \"Shall I put in a lot of ice?\""
],
[
"“아니, 조금만 넣어“",
"Father: \"No, just a little.\"",
"Father: \"No, put in only a little.\""
]
],
"w": [
[
"덥다",
"to be hot"
],
[
"거실",
"living room"
],
[
"-고 있었어요",
"was ~ing"
],
[
"창문",
"window"
],
[
"열다",
"to open"
],
[
"-(으)ㄹ까요?",
"shall I/we ~?"
],
[
"-자",
"let's"
],
[
"여전히",
"still"
],
[
"아직도",
"still"
],
[
"-네",
"(I notice) ~!"
],
[
"베란다 문",
"balcony door"
],
[
"-아/어 줄래?",
"will you ~ for me?"
],
[
"닫다",
"to close"
],
[
"에어컨",
"air conditioner"
],
[
"틀다 / 켜다",
"to turn on"
],
[
"오래 되다",
"to be old (used for a long time)"
],
[
"아이스 커피",
"iced coffee"
],
[
"드시다",
"to eat/drink (honorific)"
],
[
"-(으)ㄹ래요?",
"would you like to ~?"
],
[
"한 잔",
"one cup"
],
[
"만들다",
"to make"
],
[
"설탕",
"sugar"
],
[
"넣다",
"to put in"
],
[
"스푼",
"spoon(ful)"
],
[
"-만",
"only, just"
],
[
"얼음",
"ice"
],
[
"조금",
"a little"
]
],
"p": [
{
"e": "V-(으)ㄹ까요? (Shall I ~?)",
"s": "“우와… 너무 덥다. 아버지 창문 좀 열까요?”",
"r": 1
},
{
"e": "V-아/어 줄래? (Will you ~ for me?)",
"s": "“어, 한 잔 만들어 줄래?” 아버지가 대답했어요.",
"r": 1
},
{
"e": "여전히 / 아직도 (still)",
"s": "“아직도 덥네. 아버지, 베란다 문도 열까요?”"
},
{
"e": "드실래요? (Would you like ~? polite)",
"s": "“아직도 덥네. 아버지, 아이스 커피 드실래요?” 제리가 물었어요.",
"r": 1
}
]
},
"엄마가 미주를 점집에 데리고 갔어요 1": {
"s": [
[
"미주가 아침에 배가 아팠어요.",
"Miju had a stomachache in the morning.",
"Miju's stomach hurt in the morning."
],
[
"점심에도 배가 아팠어요.",
"Her stomach hurt at lunchtime too."
],
[
"하루 종일 배가 아팠어요.",
"Her stomach hurt all day."
],
[
"다음 날까지 아팠어요.",
"It still hurt the next day.",
"It hurt until the next day."
],
[
"이틀 동안 배가 아팠어요.",
"Her stomach hurt for two days."
],
[
"그래서 엄마가 미주를 작은 병원에 데리고 갔어요.",
"So her mom took Miju to a small clinic.",
"So Mom took Miju along to a small hospital."
],
[
"의사 선생님이 미주를 진찰했어요.",
"The doctor examined Miju."
],
[
"아무 문제가 없었어요.",
"There was nothing wrong.",
"There wasn't any problem."
],
[
"의사 선생님이 “아무 문제도 없어요“ 라고 (말)했어요.",
"The doctor said, \"There's nothing wrong.\"",
"The doctor said, \"There isn't any problem.\""
],
[
"의사 선생님이 아무 문제도 없다고 (말)했어요.",
"The doctor said that there was nothing wrong.",
"The doctor said that there wasn't any problem."
],
[
"그래서 엄마가 미주를 더 큰 병원으로 데리고 갔어요.",
"So her mom took Miju to a bigger hospital."
],
[
"큰 병원 의사가 미주를 진찰했어요.",
"The doctor at the big hospital examined Miju."
],
[
"이번에도 아무 문제가 없었어요.",
"This time too, there was nothing wrong.",
"This time too, there wasn't any problem."
],
[
"의사가 “아무 문제도 없어요“ 라고 말했어요.",
"The doctor said, \"There's nothing wrong.\"",
"The doctor said, \"There isn't any problem.\""
],
[
"의사가 아무 문제도 없다고 말했어요.",
"The doctor said that there was nothing wrong.",
"The doctor said that there wasn't any problem."
],
[
"그래서 이번에는 엄마가 미주를 점집에 데리고 갔어요.",
"So this time, her mom took Miju to a fortune-teller."
],
[
"그런데 엄마가 점집에 현금을 안 가지고 갔어요.",
"But Mom didn't bring any cash to the fortune-teller's.",
"But Mom went to the fortune-teller's without taking cash."
],
[
"이 점집은 카드가 안 돼요.",
"This fortune-teller doesn't take cards.",
"At this fortune-teller's, cards don't work."
],
[
"그래서 아빠한테 전화했어요.",
"So she called Dad."
],
[
"\"나 지금 점집에 있는데, 현금(을) 안 가지고 왔어. 현금 좀 가지고 (여기로) 와.“",
"Mom: \"I'm at the fortune-teller's now, and I didn't bring any cash. Bring some cash (here).\"",
"Mom: \"I'm at the fortune-teller's now, but I came without cash. Come (here) with some cash.\""
],
[
"아빠가 점집에 현금을 가지고 왔어요.",
"Dad brought cash to the fortune-teller's.",
"Dad came to the fortune-teller's with cash."
]
],
"w": [
[
"배가 아프다",
"to have a stomachache"
],
[
"점심",
"lunch(time)"
],
[
"하루 종일",
"all day long"
],
[
"다음 날",
"the next day"
],
[
"이틀",
"two days"
],
[
"동안",
"for (a period)"
],
[
"병원",
"hospital, clinic"
],
[
"데리고 가다",
"to take (a person) somewhere"
],
[
"의사 (선생님)",
"doctor"
],
[
"진찰하다",
"to examine (a patient)"
],
[
"아무 문제도 없다",
"there is no problem at all"
],
[
"-다고 (말)하다",
"to say that"
],
[
"더 큰",
"bigger"
],
[
"이번에도",
"this time too"
],
[
"이번에는",
"this time"
],
[
"점집",
"fortune-teller's house"
],
[
"현금",
"cash"
],
[
"가지고 가다",
"to take (a thing)"
],
[
"가지고 오다",
"to bring (a thing)"
],
[
"카드가 안 되다",
"to not take cards"
],
[
"전화하다",
"to call"
]
],
"p": [
{
"e": "N을/를 N에 데리고 갔어요 (took someone to ~)",
"s": "그래서 엄마가 미주를 작은 병원에 데리고 갔어요.",
"r": 1
},
{
"e": "아무 문제도 없다고 했어요 (said there was nothing wrong)",
"s": "의사 선생님이 아무 문제도 없다고 (말)했어요.",
"r": 1
},
{
"e": "N을/를 안 가지고 갔어요 (didn't bring ~)",
"s": "그런데 엄마가 점집에 현금을 안 가지고 갔어요.",
"r": 2
},
{
"e": "N을/를 가지고 오다 (to bring ~)",
"s": "아빠가 점집에 현금을 가지고 왔어요.",
"r": 3
}
]
},
"왜 더러운 강아지를 집에 데리고 왔어? 1": {
"s": [
[
"미주가 강아지를 너무 좋아해요.",
"Miju really loves dogs."
],
[
"오늘 밖에서 주인(이) 없는 강아지를 봤어요.",
"Today she saw a puppy with no owner outside.",
"Today outside, she saw a puppy that had no owner."
],
[
"그런데 (강아지가) 너무 귀여워서 (강아지를) 집에 데리고 왔어요.",
"The puppy was so cute that she brought it home."
],
[
"“왜 더러운 강아지를 집에 데리고 왔어?“",
"Mom: \"Why did you bring a dirty dog home?\""
],
[
"엄마가 강아지를 보고 미주한테 화를 냈어요.",
"Mom saw the puppy and got angry at Miju."
],
[
"“어디서 데리고 왔어?“",
"Mom: \"Where did you get it?\"",
"Mom: \"Where did you bring it from?\""
],
[
"“공원에서 데리고 왔어요“",
"Miju: \"I brought it from the park.\""
],
[
"강아지 목에 목걸이가 있었어요.",
"The puppy had a collar on its neck.",
"On the puppy's neck, there was a collar."
],
[
"목걸이에 전화번호가 있었어요.",
"There was a phone number on the collar."
],
[
"목걸이에 ‘강아지 주인 전화번호’가 있었어요.",
"The collar had the owner's phone number on it.",
"On the collar, there was 'the dog owner's phone number'."
],
[
"그래서 엄마가 강아지 주인한테 전화했어요.",
"So Mom called the owner."
],
[
"<잠시 뒤>",
"(A little later)"
],
[
"“태형아, 이 강아지(를) 주인한테 데려다 줘.”",
"Mom: \"Taehyung, take this puppy back to its owner.\"",
"Mom: \"Taehyung, take this puppy to the owner (for them).\""
],
[
"엄마가 태형이한테 강아지를 주인한테 데려다 주라고 했어요.",
"Mom told Taehyung to take the puppy to its owner."
],
[
"그래서 태형이가 미주하고 같이 강아지를 주인한테 데려다 줬어요.",
"So Taehyung and Miju took the puppy to its owner together.",
"So Taehyung, together with Miju, took the puppy to the owner."
],
[
"“오빠, 지금 몇 시야?”",
"Miju: \"Hey, what time is it?\"",
"Miju: \"Big brother, what time is it now?\""
],
[
"“지금 4시 반(이야)“",
"Taehyung: \"It's 4:30.\""
],
[
"“아, 나(가) 지금 학원(에) 갈 시간이야. 나(를) 학원(에) 좀 데려다 줘“",
"Miju: \"Oh, it's time for me to go to my academy. Please take me there.\"",
"Miju: \"Ah, now it's time for me to go to the academy. Take me to the academy, please.\""
],
[
"태형이가 미주를 학원에 (차로) 데려다 줬어요.",
"Taehyung drove Miju to her academy.",
"Taehyung took Miju to the academy (by car)."
]
],
"w": [
[
"강아지",
"puppy, dog"
],
[
"밖",
"outside"
],
[
"주인",
"owner"
],
[
"주인(이) 없는",
"with no owner"
],
[
"귀엽다",
"to be cute"
],
[
"데리고 오다",
"to bring (a person/animal)"
],
[
"더럽다",
"to be dirty"
],
[
"화를 내다",
"to get angry (at)"
],
[
"공원",
"park"
],
[
"목",
"neck"
],
[
"목걸이",
"collar, necklace"
],
[
"전화번호",
"phone number"
],
[
"전화하다",
"to call"
],
[
"잠시 뒤",
"a little later"
],
[
"데려다 주다",
"to take (someone) to a place"
],
[
"-(으)라고 하다",
"to tell (someone) to"
],
[
"같이",
"together"
],
[
"몇 시야?",
"what time is it? (casual)"
],
[
"반",
"half (past)"
],
[
"학원",
"private academy, cram school"
],
[
"갈 시간",
"time to go"
],
[
"차로",
"by car"
]
],
"p": [
{
"e": "데리고 오다 (to bring a person/animal)",
"s": "그런데 (강아지가) 너무 귀여워서 (강아지를) 집에 데리고 왔어요.",
"r": 1
},
{
"e": "N을/를 N한테 데려다 주다 (to take someone to ~)",
"s": "그래서 태형이가 미주하고 같이 강아지를 주인한테 데려다 줬어요.",
"r": 3
},
{
"e": "-(으)라고 했어요 (told someone to)",
"s": "엄마가 태형이한테 강아지를 주인한테 데려다 주라고 했어요.",
"r": 3
},
{
"e": "갈 시간이야 (it's time to go)",
"s": "“아, 나(가) 지금 학원(에) 갈 시간이야. 나(를) 학원(에) 좀 데려다 줘“",
"r": 3
}
]
},
"민지가 여동생을 매일 학교에 데려다 줘요 1": {
"s": [
[
"민지 여동생이 다섯 살이에요.",
"Minji's little sister is five years old."
],
[
"어려요.",
"She's young."
],
[
"그래서 민지가 (여동생을) 매일 학교에 데려다 줘요.",
"So Minji takes her sister to school every day.",
"So Minji takes (her younger sister) to school and drops her off every day."
],
[
"오늘 아침에 비가 안 와서 민지가 우산을 안 가지고 (집에서) 나갔어요.",
"It wasn't raining this morning, so Minji left home without an umbrella.",
"This morning it didn't rain, so Minji went out (of the house) not taking an umbrella."
],
[
"두 사람이 학교에 가고 있는데 갑자기 비가 오기 시작했어요.",
"While the two of them were walking to school, it suddenly started to rain.",
"The two people were going to school, and suddenly the rain started to come."
],
[
"그래서 우산을 가지러 집에 돌아갔어요.",
"So they went back home to get umbrellas.",
"So, to get umbrellas, they went back home."
],
[
"이번에는 (집에서) 우산을 두 개 가지고 나왔어요.",
"This time they came out with two umbrellas.",
"This time, they came out (of the house) having two umbrellas."
],
[
"민지가 동생을 (동생) 학교에 데려다 주고 (자기) 학교에 갔어요.",
"Minji dropped her sister off at her school and then went to her own school.",
"Minji took her sister to (her sister's) school, dropped her off, and went to (her own) school."
],
[
"오후 3시가 됐어요.",
"It was 3 p.m.",
"It became 3 p.m."
],
[
"어머니가 매일 엘리스를 데리러 학교에 가요.",
"Mom goes to school every day to pick up Alice."
],
[
"밖에 아직(도) 비가 오고 있었어요.",
"It was still raining outside."
],
[
"그래서 어머니가 우산을 두 개 가지고 나갔어요.",
"So Mom went out with two umbrellas."
],
[
"3시 15분에 학교에 도착하니까 엘리스가 학교 현관에서 어머니를 기다리고 있었어요.",
"When she got to school at 3:15, Alice was waiting for her at the school entrance.",
"When she arrived at school at 3:15, (she found) Alice was waiting for Mom at the school entrance."
],
[
"어머니가 (학교에서) 엘리스를 집에 데리고 왔어요.",
"Mom brought Alice home (from school)."
]
],
"w": [
[
"여동생",
"younger sister"
],
[
"다섯 살",
"five years old"
],
[
"어리다",
"to be young"
],
[
"매일",
"every day"
],
[
"데려다 주다",
"to take someone somewhere and drop them off"
],
[
"비가 오다",
"to rain"
],
[
"우산",
"umbrella"
],
[
"안 가지고",
"without taking"
],
[
"나가다",
"to go out"
],
[
"두 사람",
"two people"
],
[
"-고 있는데",
"while ~ing"
],
[
"갑자기",
"suddenly"
],
[
"-기 시작하다",
"to start ~ing"
],
[
"가지러 가다",
"to go to get (a thing)"
],
[
"돌아가다",
"to go back"
],
[
"이번에는",
"this time"
],
[
"두 개",
"two (things)"
],
[
"가지고 나오다",
"to come out with (a thing)"
],
[
"자기",
"one's own"
],
[
"오후",
"p.m., afternoon"
],
[
"되다",
"to become"
],
[
"데리러 가다",
"to go to pick someone up"
],
[
"밖",
"outside"
],
[
"아직(도)",
"still"
],
[
"도착하다",
"to arrive"
],
[
"현관",
"entrance"
],
[
"기다리다",
"to wait"
],
[
"데리고 오다",
"to bring (a person)"
]
],
"p": [
{
"e": "데려다 주다 (take someone and drop them off)",
"s": "그래서 민지가 (여동생을) 매일 학교에 데려다 줘요.",
"r": 1
},
{
"e": "-기 시작했어요 (started to ~)",
"s": "두 사람이 학교에 가고 있는데 갑자기 비가 오기 시작했어요.",
"r": 1
},
{
"e": "가지러 가다 (go to get a thing)",
"s": "그래서 우산을 가지러 집에 돌아갔어요.",
"r": 1
},
{
"e": "데리고 오다 (bring a person)",
"s": "어머니가 (학교에서) 엘리스를 집에 데리고 왔어요.",
"r": 2
}
]
},
"버너를 안 가지고 왔어요 1": {
"s": [
[
"엘리스가 오늘 친구들하고 캠핑을 했어요.",
"Today Alice went camping with her friends.",
"Alice did camping with her friends today."
],
[
"민지가 엘리스를 캠핑장에 데려다 줬어요.",
"Minji drove Alice to the campsite.",
"Minji took Alice to the campsite and dropped her off."
],
[
"두 사람이 오전 10시에 캠핑장에 도착했어요.",
"The two of them arrived at the campsite at 10 a.m."
],
[
"엘리스가 삼겹살을 좋아해요.",
"Alice loves samgyeopsal (pork belly)."
],
[
"그래서 (캠핑장에) 삼겹살을 가지고 왔어요.",
"So she brought pork belly (to the campsite)."
],
[
"그런데 버너를 (잊어버리고) 안 가지고 왔어요.",
"But she forgot to bring a burner.",
"But the burner, (forgetting it), she didn't bring."
],
[
"그래서 버너를 가지러 다시 집에 돌아갔어요.",
"So they went back home to get the burner.",
"So, to get the burner, they went back home again."
],
[
"민지가 집 앞에 주차를 하고 집 (안)에 들어갔어요.",
"Minji parked in front of the house and went inside."
],
[
"집에서 버너를 가지고 나왔어요.",
"She came out of the house with the burner.",
"From the house, she came out having the burner."
],
[
"민지가 버너를 가지고 차에 탔어요.",
"Minji got in the car with the burner."
],
[
"민지가 엘리스를 (캠핑장에) 데려다 주고 집에 돌아갔어요.",
"Minji dropped Alice off (at the campsite) and went back home."
],
[
"그리고 다음 날 아침에 엘리스를 데리러 캠핑장에 다시 갔어요.",
"The next morning, she went back to the campsite to pick Alice up.",
"And the next day in the morning, to pick up Alice, she went to the campsite again."
],
[
"엘리스가 캠핑장 입구에서 민지를 기다렸어요.",
"Alice waited for Minji at the campsite entrance."
],
[
"민지가 엘리스를 데리고 집에 왔어요.",
"Minji brought Alice home.",
"Minji came home taking Alice with her."
]
],
"w": [
[
"캠핑(을) 하다",
"to go camping"
],
[
"캠핑장",
"campsite"
],
[
"데려다 주다",
"to take someone somewhere and drop them off"
],
[
"오전",
"a.m., morning"
],
[
"도착하다",
"to arrive"
],
[
"삼겹살",
"samgyeopsal (pork belly)"
],
[
"가지고 오다",
"to bring (a thing)"
],
[
"버너",
"portable gas burner"
],
[
"잊어버리다",
"to forget"
],
[
"가지러 가다",
"to go to get (a thing)"
],
[
"다시",
"again"
],
[
"돌아가다",
"to go back"
],
[
"집 앞",
"in front of the house"
],
[
"주차(를) 하다",
"to park"
],
[
"들어가다",
"to go in"
],
[
"가지고 나오다",
"to come out with (a thing)"
],
[
"차에 타다",
"to get in a car"
],
[
"다음 날",
"the next day"
],
[
"데리러 가다",
"to go to pick someone up"
],
[
"입구",
"entrance"
],
[
"기다리다",
"to wait"
],
[
"데리고 오다",
"to bring (a person)"
]
],
"p": [
{
"e": "데려다 주다 (take someone and drop them off)",
"s": "민지가 엘리스를 캠핑장에 데려다 줬어요.",
"v": "nS9T5G3mznQ",
"t": "태형이하고 민주가 강아지를 주인한테 데려다 줬어요.",
"ev": "태형이가 미주를 학원에 데려다 줬어요."
},
{
"e": "가지고 오다 (bring a thing)",
"s": "그래서 (캠핑장에) 삼겹살을 가지고 왔어요.",
"v": "M0q4pf8qH0E",
"t": "귀신 (Ghost) 5",
"ev": "여자가 말했어요. \"아저씨, 제가 지금 돈이 없어요. 101호에 사는데 가서 가지고 올게요.\""
},
{
"e": "가지러 가다 (go to get a thing)",
"s": "그래서 버너를 가지러 다시 집에 돌아갔어요.",
"v": "cWkDSyMrsZM",
"t": "민지가 여동생을 매일 학교에 데려다 줘요. (Part 1/2)",
"ev": "그래서 우산을 가지러 집에 돌아갔어요."
},
{
"e": "데리러 가다 (go to pick someone up)",
"s": "그리고 다음 날 아침에 엘리스를 데리러 캠핑장에 다시 갔어요.",
"v": "ErEIh6IRNTI",
"t": "민지가 여동생을 매일 학교에 데려다 줘요. (Part 2/2)",
"ev": "오후 3시가 됐어요. 어머니가 매일 엘리스를 데리러 학교에 가요."
}
]
},
"엄마, 우산 좀 가져다 주세요 1": {
"s": [
[
"제리가 오늘 8시 반에 학교에 도착했어요.",
"Jerry got to school at 8:30 today."
],
[
"첫 번째 수업이 영어였어요.",
"His first class was English."
],
[
"첫 번째 수업이 9시에 시작했어요.",
"The first class started at 9."
],
[
"그리고 9시 45분에 끝났어요.",
"And it ended at 9:45."
],
[
"그 때 갑자기 비가 오기 시작했어요.",
"Just then, it suddenly started to rain.",
"At that time, suddenly the rain started to come."
],
[
"그런데 제리가 오늘 학교에 우산을 안 가지고 왔어요.",
"But Jerry hadn't brought an umbrella to school today."
],
[
"그래서 엄마한테 전화했어요.",
"So he called his mom."
],
[
"“엄마, 저 오늘 우산 안 가지고 왔어요. 이따가 우산 좀 가져다 주세요.”",
"Jerry: \"Mom, I didn't bring an umbrella today. Could you bring me one later?\"",
"Jerry: \"Mom, I didn't bring an umbrella today. Later, please bring me an umbrella.\""
],
[
"3시에 마지막 수업이 끝났어요.",
"The last class ended at 3."
],
[
"선생님이 제리한테 물으셨어요.",
"The teacher asked Jerry."
],
[
"“너 우산 가지고 왔어?”",
"Teacher: \"Did you bring an umbrella?\""
],
[
"“아니요. 근데 엄마가 우산을 가지고 올 거예요”",
"Jerry: \"No. But my mom is going to bring one.\"",
"Jerry: \"No. But Mom will come with an umbrella.\""
],
[
"제리가 학교 현관에서 엄마를 기다렸어요.",
"Jerry waited for his mom at the school entrance."
],
[
"엄마가 우산을 가지고 왔어요.",
"His mom brought the umbrella.",
"Mom came with the umbrella."
]
],
"w": [
[
"도착하다",
"to arrive"
],
[
"8시 반",
"8:30"
],
[
"첫 번째",
"first"
],
[
"수업",
"class"
],
[
"시작하다",
"to start"
],
[
"끝나다",
"to end"
],
[
"그 때",
"at that time"
],
[
"갑자기",
"suddenly"
],
[
"-기 시작하다",
"to start ~ing"
],
[
"우산",
"umbrella"
],
[
"가지고 오다",
"to bring (a thing)"
],
[
"전화하다",
"to call"
],
[
"이따가",
"later (today)"
],
[
"좀",
"please (softens a request)"
],
[
"가져다 주다",
"to bring (something to someone)"
],
[
"마지막",
"last"
],
[
"묻다",
"to ask"
],
[
"물으셨어요",
"asked (polite, about a teacher)"
],
[
"근데",
"but (spoken form of 그런데)"
],
[
"-(으)ㄹ 거예요",
"will, is going to"
],
[
"현관",
"entrance"
],
[
"기다리다",
"to wait"
]
],
"p": [
{
"e": "-기 시작했어요 (started to ~)",
"s": "그 때 갑자기 비가 오기 시작했어요.",
"v": "cWkDSyMrsZM",
"t": "민지가 여동생을 매일 학교에 데려다 줘요. (Part 1/2)",
"ev": "두 사람이 학교에 가고 있는데 갑자기 비가 오기 시작했어요."
},
{
"e": "좀 가져다 주세요 (please bring it to me)",
"s": "“엄마, 저 오늘 우산 안 가지고 왔어요. 이따가 우산 좀 가져다 주세요.”"
},
{
"e": "가지고 오다 (bring a thing)",
"s": "“아니요. 근데 엄마가 우산을 가지고 올 거예요”",
"v": "M0q4pf8qH0E",
"t": "귀신 (Ghost) 5",
"ev": "여자가 말했어요. \"아저씨, 제가 지금 돈이 없어요. 101호에 사는데 가서 가지고 올게요.\""
}
]
},
"민지가 티나랑 뮤지컬을 보려고 했어요 1": {
"s": [
[
"오늘은 일요일이에요.",
"Today is Sunday."
],
[
"민지가 오늘 종로에서 티나랑 뮤지컬을 보려고 했어요.",
"Minji was going to see a musical with Tina in Jongno today.",
"Today Minji intended to see a musical in Jongno with Tina."
],
[
"그런데 아침에 티나한테(서) 전화가 왔어요.",
"But in the morning, Tina called.",
"But in the morning, a phone call came from Tina."
],
[
"민지가 전화를 받았어요.",
"Minji answered the phone.",
"Minji received the call."
],
[
"티나가 “미안, 나 오늘 바빠서 못 가”라고 했어요.",
"Tina said, \"Sorry, I'm busy today, so I can't go.\""
],
[
"그래서 (두 사람이) 일주일 뒤에 데이트 하기로 했어요.",
"So they decided to go on a date a week later.",
"So (the two of them) decided to do a date one week later."
],
[
"일주일이 지났어요.",
"A week went by.",
"One week passed."
],
[
"민지가 오늘 티나하고 등산을 하려고 했어요.",
"Today Minji was going to go hiking with Tina."
],
[
"그런데 갑자기 아침에 비가 왔어요.",
"But suddenly it rained in the morning."
],
[
"그래서 등산을 안 하기로 했어요.",
"So they decided not to go hiking."
],
[
"이틀 뒤에 데이트를 하기로 했어요.",
"They decided to go on a date two days later."
],
[
"이틀이 지났어요.",
"Two days went by.",
"Two days passed."
],
[
"오늘은 공휴일이에요.",
"Today is a public holiday."
],
[
"민지가 오늘 티나하고 에버랜드에 가려고 했어요.",
"Today Minji was going to go to Everland with Tina."
],
[
"그런데 아침에 티나한테 전화가 왔어요.",
"But in the morning, Tina called.",
"But in the morning, a phone call came from Tina."
],
[
"티나가 “미안, 나 오늘 아파서 못 가.”라고 했어요.",
"Tina said, \"Sorry, I'm sick today, so I can't go.\""
],
[
"그래서 다음 주에 데이트를 하기로 했어요.",
"So they decided to go on a date next week."
],
[
"민지가 불쌍해요.",
"Poor Minji.",
"Minji is pitiful."
]
],
"w": [
[
"일요일",
"Sunday"
],
[
"종로",
"Jongno (an area in Seoul)"
],
[
"뮤지컬",
"musical"
],
[
"-(으)려고 했어요",
"was going to ~"
],
[
"전화가 오다",
"to get a phone call"
],
[
"전화를 받다",
"to answer the phone"
],
[
"미안",
"sorry (casual)"
],
[
"바쁘다",
"to be busy"
],
[
"못 가",
"can't go"
],
[
"-라고 했어요",
"said \"...\""
],
[
"일주일",
"one week"
],
[
"뒤에",
"later, after"
],
[
"데이트(를) 하다",
"to go on a date"
],
[
"-기로 하다",
"to decide to ~"
],
[
"지나다",
"to pass (time)"
],
[
"등산",
"hiking"
],
[
"갑자기",
"suddenly"
],
[
"이틀",
"two days"
],
[
"공휴일",
"public holiday"
],
[
"에버랜드",
"Everland (an amusement park)"
],
[
"아프다",
"to be sick"
],
[
"다음 주",
"next week"
],
[
"불쌍하다",
"to be pitiful, poor"
]
],
"p": [
{
"e": "-(으)려고 했어요 (was going to ~)",
"s": "민지가 오늘 티나하고 등산을 하려고 했어요.",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "식탁 위에 떡이 있어서 서준이가 그 떡을 먹으려고 했어요."
},
{
"e": "-기로 했어요 (decided to ~)",
"s": "그래서 등산을 안 하기로 했어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "그런데 기침을 많이 해서 담배를 끊기로 했어요."
},
{
"e": "N한테 전화가 왔어요 (got a call from N)",
"s": "그런데 아침에 티나한테 전화가 왔어요."
},
{
"e": "\"...\"라고 했어요 (said \"...\")",
"s": "티나가 “미안, 나 오늘 아파서 못 가.”라고 했어요.",
"v": "xpm_HzDTTQE",
"t": "\"가자\" → \"가자고 했어요\" (Indirect Speech: Practice) (Part 1/2)",
"ev": "티나가 \"나 내일 할머니 집에 가\"라고 했어요."
}
]
},
"내일 일찍 일어나려고 오늘 일찍 잤어요 1": {
"s": [
[
"민지가 내일부터 아침에 조깅을 하기로 했어요.",
"Minji decided to go jogging in the mornings starting tomorrow.",
"Minji decided to do jogging in the morning from tomorrow."
],
[
"그래서 (내일) 일찍 일어나려고 (오늘) 일찍 잤어요.",
"So she went to bed early (tonight) so she could get up early (tomorrow).",
"So, in order to get up early (tomorrow), she slept early (today)."
],
[
"다음 날 아침에 일찍 일어나서 공원에서 조깅을 했어요.",
"The next morning, she got up early and went jogging in the park."
],
[
"집에 와서 샤워를 했어요.",
"She came home and took a shower."
],
[
"오믈렛을 만들려고 냉장고에서 계란을 네 개 꺼냈어요.",
"She took four eggs out of the fridge to make omelets.",
"In order to make omelets, she took out four eggs from the fridge."
],
[
"동생하고 같이 먹으려고 오믈렛을 두 개 만들었어요.",
"She made two omelets so she could eat with her little brother.",
"In order to eat together with her younger brother, she made two omelets."
],
[
"그리고 동생하고 같이 오믈렛을 먹었어요.",
"Then she ate the omelets with her little brother."
],
[
"민지가 햄버거 가게에서 알바를 해요.",
"Minji has a part-time job at a burger place.",
"Minji does a part-time job at a hamburger shop."
],
[
"그래서 아침을 먹고 햄버거 가게에 알바 하러 갔어요.",
"So after breakfast, she went to the burger place to work.",
"So she ate breakfast and went to the hamburger shop to do her part-time job."
],
[
"민지가 나이키 에어맥스를 사고 싶어해요.",
"Minji wants to buy Nike Air Max sneakers."
],
[
"그래서 그 신발을 사려고 요즘에 돈을 모아요.",
"So these days she's saving money to buy those shoes.",
"So, in order to buy those shoes, these days she saves money."
],
[
"돈을 모으려고 알바를 해요.",
"She works part-time to save money.",
"In order to save money, she does a part-time job."
]
],
"w": [
[
"조깅(을) 하다",
"to jog"
],
[
"-기로 하다",
"to decide to ~"
],
[
"-부터",
"from, starting"
],
[
"일찍",
"early"
],
[
"일어나다",
"to get up"
],
[
"자다",
"to sleep"
],
[
"-(으)려고",
"in order to ~"
],
[
"다음 날",
"the next day"
],
[
"공원",
"park"
],
[
"샤워(를) 하다",
"to take a shower"
],
[
"오믈렛",
"omelet"
],
[
"만들다",
"to make"
],
[
"냉장고",
"refrigerator"
],
[
"계란",
"egg"
],
[
"꺼내다",
"to take out"
],
[
"네 개",
"four (things)"
],
[
"동생",
"younger sibling"
],
[
"같이",
"together"
],
[
"햄버거 가게",
"burger place"
],
[
"알바",
"part-time job (= 아르바이트)"
],
[
"-(으)러 가다",
"to go (in order) to ~"
],
[
"신발",
"shoes"
],
[
"사고 싶어하다",
"to want to buy"
],
[
"요즘(에)",
"these days"
],
[
"돈을 모으다",
"to save money"
]
],
"p": [
{
"e": "-(으)려고 (in order to ~)",
"s": "오믈렛을 만들려고 냉장고에서 계란을 네 개 꺼냈어요.",
"v": "pWHtFJ4xiBo",
"t": "민수가 그 킬러를 죽이려고 킬러가 됐어요. (Part 2/3)",
"ev": "들키지 않으려고 모자하고 선글라스를 썼어요."
},
{
"e": "-기로 했어요 (decided to ~)",
"s": "민지가 내일부터 아침에 조깅을 하기로 했어요.",
"v": "2-1Dyagoneg",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 2/2)",
"ev": "커피 대신에 과일을 먹기로 했어요."
},
{
"e": "-(으)러 갔어요 (went to do ~)",
"s": "그래서 아침을 먹고 햄버거 가게에 알바 하러 갔어요.",
"v": "QnVll_ZWJwM",
"t": "요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.",
"ev": "요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요."
},
{
"e": "돈을 모으다 (save money)",
"s": "그래서 그 신발을 사려고 요즘에 돈을 모아요."
}
]
},
"민지가 태국에 가려고 돈을 모았어요 1": {
"s": [
[
"민지가 태국에 가고 싶어 했어요.",
"Minji wanted to go to Thailand."
],
[
"태국에 가는 비행기 티켓이 50만원이었어요.",
"A plane ticket to Thailand was 500,000 won.",
"The plane ticket going to Thailand was 500,000 won."
],
[
"그래서 민지가 태국에 가려고 돈을 모았어요.",
"So Minji saved money to go to Thailand.",
"So, in order to go to Thailand, Minji saved money."
],
[
"(민지가) 돈을 모으려고 두 달 동안 일(을) 했어요.",
"She worked for two months to save money.",
"In order to save money, (Minji) worked for two months."
],
[
"마침내 50만원을 다 모았어요.",
"Finally, she saved up the whole 500,000 won.",
"Finally, she saved all 500,000 won."
],
[
"그런데 비행기 티켓 가격이 70만원으로 올랐어요.",
"But the ticket price went up to 700,000 won.",
"But the plane ticket price rose to 700,000 won."
]
],
"w": [
[
"태국",
"Thailand"
],
[
"가고 싶어 하다",
"to want to go"
],
[
"비행기 티켓",
"plane ticket"
],
[
"50만원",
"500,000 won"
],
[
"-(으)려고",
"in order to ~"
],
[
"돈을 모으다",
"to save money"
],
[
"모았어요",
"saved (up)"
],
[
"두 달",
"two months"
],
[
"동안",
"for (a period of time)"
],
[
"일(을) 하다",
"to work"
],
[
"마침내",
"finally"
],
[
"다",
"all"
],
[
"가격",
"price"
],
[
"오르다",
"to go up"
],
[
"70만원으로 올랐어요",
"went up to 700,000 won"
]
],
"p": [
{
"e": "-(으)려고 (in order to ~)",
"s": "(민지가) 돈을 모으려고 두 달 동안 일(을) 했어요.",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "서준이가 오늘 국가대표 축구경기를 보려고 집에 일찍 왔어요."
},
{
"e": "마침내 다 모았어요 (finally saved it all)",
"s": "마침내 50만원을 다 모았어요."
},
{
"e": "가격이 N(으)로 올랐어요 (the price went up to N)",
"s": "그런데 비행기 티켓 가격이 70만원으로 올랐어요."
}
]
},
"돈을 모으려고 네 달 동안 일을 했어요 1": {
"s": [
[
"민지가 나이키 에어 조던을 사고 싶어 했어요.",
"Minji wanted to buy Nike Air Jordans."
],
[
"그런데 신발 가격이 100만원이었어요.",
"But the shoes cost 1,000,000 won.",
"But the shoe price was 1,000,000 won."
],
[
"그래서 그 신발을 사려고 돈을 모았어요.",
"So she saved money to buy those shoes.",
"So, in order to buy those shoes, she saved money."
],
[
"돈을 모으려고 네 달 동안 일을 했어요.",
"She worked for four months to save money.",
"In order to save money, she worked for four months."
],
[
"마침내 100만원을 다 모았어요.",
"Finally, she saved up the whole 1,000,000 won.",
"Finally, she saved all 1,000,000 won."
],
[
"그런데 신발 가격이 110만원으로 올랐어요.",
"But the price of the shoes went up to 1,100,000 won."
],
[
"돈이 10만원(이) 모자랐어요.",
"She was 100,000 won short.",
"The money was short by 100,000 won."
]
],
"w": [
[
"나이키 에어 조던",
"Nike Air Jordan (sneakers)"
],
[
"사고 싶어 하다",
"to want to buy"
],
[
"신발",
"shoes"
],
[
"가격",
"price"
],
[
"100만원",
"1,000,000 won"
],
[
"-(으)려고",
"in order to ~"
],
[
"돈을 모으다",
"to save money"
],
[
"네 달",
"four months"
],
[
"동안",
"for (a period of time)"
],
[
"일을 하다",
"to work"
],
[
"마침내",
"finally"
],
[
"다",
"all"
],
[
"오르다",
"to go up"
],
[
"110만원으로 올랐어요",
"went up to 1,100,000 won"
],
[
"모자라다",
"to be short, not enough"
]
],
"p": [
{
"e": "-(으)려고 (in order to ~)",
"s": "돈을 모으려고 네 달 동안 일을 했어요.",
"v": "F7KtHWaxHGU",
"t": "민수가 그 킬러를 죽이려고 킬러가 됐어요. (Part 1/3)",
"ev": "민수가 그 킬러를 죽이려고 킬러가 됐어요."
},
{
"e": "가격이 N(으)로 올랐어요 (the price went up to N)",
"s": "그런데 신발 가격이 110만원으로 올랐어요."
},
{
"e": "N이/가 모자라다 (to be short of N)",
"s": "돈이 10만원(이) 모자랐어요."
}
]
},
"토니한테 이기려고 연습을 많이 했어요 1": {
"s": [
[
"민지가 어제 플레이스테이션을 샀어요.",
"Minji bought a PlayStation yesterday."
],
[
"오늘 게임을 하려고 숙제를 빨리 했어요.",
"Today she did her homework quickly so she could play games.",
"Today, in order to play games, she did her homework fast."
],
[
"그리고 같이 ‘철권’을 하려고 토니를 집으로 불렀어요.",
"And she invited Tony over to play Tekken together.",
"And, in order to play 'Tekken' together, she called Tony to her house."
],
[
"토니가 철권을 잘 해요.",
"Tony is good at Tekken.",
"Tony does Tekken well."
],
[
"그래서 (민지가) 토니한테 이기려고 연습을 많이 했어요.",
"So Minji practiced a lot to beat Tony.",
"So, in order to win against Tony, (Minji) practiced a lot."
],
[
"두 사람이 21번 게임을 했어요.",
"The two of them played 21 games."
],
[
"민지가 21번 중에(서) 17번 이겼어요.",
"Minji won 17 out of 21.",
"Minji won 17 times out of the 21 times."
],
[
"민지하고 토니가 게임(이) 끝나고 케이크를 먹었어요.",
"When the games were over, Minji and Tony ate cake.",
"Minji and Tony, after the game ended, ate cake."
],
[
"케이크를 먹으면서 ‘철권’에 대해서 이야기했어요.",
"While eating cake, they talked about Tekken."
],
[
"케이크를 다 먹고 토니가 일어났어요.",
"After they finished the cake, Tony stood up.",
"They ate all the cake, and Tony got up."
],
[
"“왜? 가려고?”",
"Minji: \"Why? Are you leaving?\"",
"Minji: \"Why? (You're getting up) to go?\""
],
[
"“어. (집에) 가서 철권 연습하려고. 내일 보자~”",
"Tony: \"Yeah. I'm going home to practice Tekken. See you tomorrow!\"",
"Tony: \"Yeah. (I'm leaving) to go (home) and practice Tekken. Let's see each other tomorrow~\""
]
],
"w": [
[
"플레이스테이션",
"PlayStation"
],
[
"게임(을) 하다",
"to play games"
],
[
"숙제",
"homework"
],
[
"빨리",
"quickly"
],
[
"-(으)려고",
"in order to ~"
],
[
"철권",
"Tekken (a fighting video game)"
],
[
"부르다",
"to call (someone) over, to invite"
],
[
"잘 하다",
"to be good at"
],
[
"이기다",
"to win, to beat"
],
[
"연습",
"practice"
],
[
"-번",
"times"
],
[
"21번 중에(서)",
"out of 21 times"
],
[
"끝나다",
"to end"
],
[
"케이크",
"cake"
],
[
"-(으)면서",
"while ~ing"
],
[
"N에 대해서",
"about N"
],
[
"이야기하다",
"to talk"
],
[
"다 먹다",
"to eat it all"
],
[
"일어나다",
"to stand up"
],
[
"가려고?",
"Are you going to leave?"
],
[
"내일 보자",
"see you tomorrow"
]
],
"p": [
{
"e": "-(으)려고 (in order to ~)",
"s": "그리고 같이 ‘철권’을 하려고 토니를 집으로 불렀어요.",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "서준이가 오늘 국가대표 축구경기를 보려고 집에 일찍 왔어요."
},
{
"e": "-(으)면서 (while ~ing)",
"s": "케이크를 먹으면서 ‘철권’에 대해서 이야기했어요.",
"v": "P40_ef-SEjo",
"t": "제리가 울고 있어요. (Part 1/2)",
"ev": "두 사람이 웃으면서 이야기를 하고 있어요."
},
{
"e": "왜? 가려고? (Why? Are you leaving?)",
"s": "“왜? 가려고?”",
"v": "X1aqetTA-no",
"t": "뭐 하려고? (Part 1/2)",
"ev": "민수: 왜? 가려고?"
}
]
},
"주중에 일찍 일어나야 돼요 1": {
"s": [
[
"민지가 주중에 학교에 가야 돼요.",
"Minji has to go to school on weekdays."
],
[
"그래서 주중에 일찍 일어나야 돼요.",
"So she has to get up early on weekdays."
],
[
"주말에는 학교에 안 가도 돼요.",
"On weekends, she doesn't have to go to school."
],
[
"그래서 주말에 맥도날드에서 일해요.",
"So on weekends she works at McDonald's."
],
[
"맥도날드에서 오후 한 시부터 일해요.",
"She works at McDonald's from 1 p.m."
],
[
"그래서 주말에 일찍 안 일어나도 돼요.",
"So on weekends she doesn't have to get up early."
]
],
"w": [
[
"주중",
"weekdays"
],
[
"주말",
"weekend"
],
[
"-아/어야 돼요",
"have to"
],
[
"안 -아/어도 돼요",
"don't have to"
],
[
"일찍",
"early"
],
[
"일어나다",
"to get up"
],
[
"맥도날드",
"McDonald's"
],
[
"일하다",
"to work"
],
[
"오후",
"p.m., afternoon"
],
[
"한 시",
"one o'clock"
],
[
"-부터",
"from"
]
],
"p": [
{
"e": "-아/어야 돼요 (have to)",
"s": "그래서 주중에 일찍 일어나야 돼요.",
"v": "7gy7KhXBPSw",
"t": "S043   내일 일찍 일어나야 돼요",
"ev": "내일 늦게 일어나도 돼요? 아니요. 내일 늦게 일어나면 안 돼요. 회사에 가야 돼요."
},
{
"e": "안 -아/어도 돼요 (don't have to)",
"s": "그래서 주말에 일찍 안 일어나도 돼요.",
"v": "7gy7KhXBPSw",
"t": "S043   내일 일찍 일어나야 돼요",
"ev": "내일 일찍 일어나야 돼요? 아니요, 일찍 안 일어나도 돼요."
},
{
"e": "N부터 (from N)",
"s": "맥도날드에서 오후 한 시부터 일해요."
}
]
},
"오늘 선물을 사야 돼요 1": {
"s": [
[
"내일(이) 발렌타인데이예요.",
"Tomorrow is Valentine's Day."
],
[
"근데 민수 여자 친구가 부산에 한 달 동안 출장 갔어요.",
"But Minsu's girlfriend went to Busan on a business trip for a month."
],
[
"그래서 민수가 오늘 저녁에 부산에 가야 돼요.",
"So Minsu has to go to Busan this evening."
],
[
"근데 민수가 아직 발렌타인 선물을 안 사서 오늘 선물을 사야 돼요.",
"But Minsu hasn't bought a Valentine's gift yet, so he has to buy one today.",
"But since Minsu didn't buy a Valentine's gift yet, he has to buy a gift today."
],
[
"백화점이 (집에서) 멀어서 버스를 타야 돼요.",
"The department store is far (from his house), so he has to take the bus."
],
[
"여자 친구가 민수한테 “선물 안 사도 돼. 그냥 저녁 같이 먹으면 돼”라고 했어요.",
"His girlfriend told him, \"You don't need to buy me a gift. Let's just have dinner together.\"",
"His girlfriend said to Minsu, \"It's okay not to buy a gift. It's enough if we just eat dinner together.\""
],
[
"그렇지만 민수는 선물을 주고 싶었어요.",
"But Minsu wanted to give her a gift."
],
[
"(민수가) 비싼 선물을 사면 안 돼요.",
"But he can't buy an expensive gift.",
"(Minsu) must not buy an expensive gift."
],
[
"여자친구가 비싼 선물을 싫어해요.",
"His girlfriend doesn't like expensive gifts.",
"His girlfriend hates expensive gifts."
],
[
"그래서 (비싼 선물을 사면) (민수가) 여자친구한테 혼나요.",
"If he buys an expensive one, his girlfriend will scold him.",
"So (if he buys an expensive gift), (Minsu) gets scolded by his girlfriend."
]
],
"w": [
[
"발렌타인데이",
"Valentine's Day"
],
[
"근데",
"but (spoken form of 그런데)"
],
[
"여자 친구",
"girlfriend"
],
[
"부산",
"Busan (a city)"
],
[
"한 달 동안",
"for a month"
],
[
"출장(을) 가다",
"to go on a business trip"
],
[
"저녁",
"evening; dinner"
],
[
"-아/어야 돼요",
"have to"
],
[
"아직",
"(not) yet"
],
[
"선물",
"gift"
],
[
"백화점",
"department store"
],
[
"멀다",
"to be far"
],
[
"버스를 타다",
"to take a bus"
],
[
"안 -아/어도 돼",
"don't have to"
],
[
"그냥",
"just"
],
[
"-(으)면 돼",
"it's enough if, you just need to"
],
[
"주다",
"to give"
],
[
"비싸다",
"to be expensive"
],
[
"-(으)면 안 돼요",
"must not"
],
[
"싫어하다",
"to dislike, to hate"
],
[
"혼나다",
"to get scolded"
]
],
"p": [
{
"e": "-아/어야 돼요 (have to)",
"s": "백화점이 (집에서) 멀어서 버스를 타야 돼요.",
"r": 1
},
{
"e": "안 -아/어도 돼 / -(으)면 돼 (don't have to / it's enough if)",
"s": "여자 친구가 민수한테 “선물 안 사도 돼. 그냥 저녁 같이 먹으면 돼”라고 했어요.",
"r": 2
},
{
"e": "-(으)면 안 돼요 (must not)",
"s": "(민수가) 비싼 선물을 사면 안 돼요.",
"r": 1
},
{
"e": "N한테 혼나다 (get scolded by N)",
"s": "그래서 (비싼 선물을 사면) (민수가) 여자친구한테 혼나요.",
"r": 1
}
]
},
"수업시간에 하품을 해도 돼요 1": {
"s": [
[
"제리가 오늘 ‘한국어 수업’을 들었어요.",
"Jerry took a 'Korean class' today.",
"Jerry listened to a 'Korean class' today."
],
[
"수업 시간에 물을 마셨어요.",
"He drank water during class."
],
[
"수업시간에 물을 마셔도 돼요.",
"It's okay to drink water during class.",
"Even if you drink water during class time, it's okay."
],
[
"그렇지만 음식을 먹으면 안 돼요.",
"But you must not eat food.",
"But if you eat food, it's not okay."
],
[
"제리가 수업시간에 하품을 했어요.",
"Jerry yawned during class."
],
[
"수업시간에 하품을 해도 돼요.",
"It's okay to yawn during class.",
"Even if you yawn during class time, it's okay."
],
[
"그렇지만 자면 안 돼요.",
"But you must not sleep.",
"But if you sleep, it's not okay."
]
],
"w": [
[
"수업",
"class, lesson"
],
[
"수업을 듣다",
"to take a class"
],
[
"수업 시간",
"class time, during class"
],
[
"오늘",
"today"
],
[
"물",
"water"
],
[
"마시다",
"to drink"
],
[
"음식",
"food"
],
[
"먹다",
"to eat"
],
[
"하품",
"yawn"
],
[
"하품을 하다",
"to yawn"
],
[
"자다",
"to sleep"
],
[
"그렇지만",
"but"
],
[
"-아/어도 돼요",
"it's okay to ..."
],
[
"-(으)면 안 돼요",
"you must not ..."
]
],
"p": [
{
"e": "-아/어도 돼요 (it's okay to ...)",
"s": "수업시간에 물을 마셔도 돼요.",
"v": "7gy7KhXBPSw",
"t": "S043   내일 일찍 일어나야 돼요",
"ev": "버스에서 커피 마셔도 돼요? 아니요. 마시면 안 돼요."
},
{
"e": "-(으)면 안 돼요 (you must not ...)",
"s": "그렇지만 음식을 먹으면 안 돼요.",
"v": "NxXc3OfuPX8",
"t": "민수가 오늘 저녁에 부산에 가야 돼요 (Part 2/2)",
"ev": "비싼 선물을 사면 안 돼요. 여자친구가 비싼 선물을 싫어해요. 그래서 여자친구한테 혼나요."
},
{
"e": "하품을 하다 (to yawn)",
"s": "제리가 수업시간에 하품을 했어요."
}
]
},
"잘 생겼죠? 1": {
"s": [
[
"토니: BTS 알아요?",
"Tony: Do you know BTS?"
],
[
"미정: 아니요. 몰라요.",
"Mijeong: No, I don't know them."
],
[
"토니: 그래요? 제가 사진(을) 보여 줄게요. 잠깐만요.",
"Tony: Really? I'll show you a picture. Just a moment.",
"Tony: Is that so? I will show you a photo. Just a moment, please."
],
[
"토니가 미정한테 BTS 사진을 보여 줬어요.",
"Tony showed Mijeong a picture of BTS.",
"Tony showed a BTS photo to Mijeong."
],
[
"토니: 잘 생겼죠?",
"Tony: They're handsome, right?"
],
[
"미정: 네 잘 생겼네요.",
"Mijeong: Yes, they really are handsome!",
"Mijeong: Yes, (oh,) they are handsome."
],
[
"토니: 블랙핑크 알아요?",
"Tony: Do you know BLACKPINK?"
],
[
"미정: 아니요. 몰라요.",
"Mijeong: No, I don't know them."
],
[
"토니: 그래요? 제가 노래(를) 들려 줄게요. 잠깐만요.",
"Tony: Really? I'll play you a song. Just a moment.",
"Tony: Is that so? I will let you hear a song. Just a moment, please."
],
[
"토니가 미정한테 블랙핑크 노래를 들려 줬어요.",
"Tony played a BLACKPINK song for Mijeong.",
"Tony let Mijeong hear a BLACKPINK song."
],
[
"토니: 노래 좋죠?",
"Tony: The song is good, right?"
],
[
"미정: 네 좋네요.",
"Mijeong: Yes, it really is good!",
"Mijeong: Yes, (oh,) it's good."
],
[
"토니: BTS 콘서트 갈 거죠?",
"Tony: You're going to the BTS concert, right?"
],
[
"미정: 네 갈 거예요.",
"Mijeong: Yes, I'm going to go."
]
],
"w": [
[
"알다",
"to know"
],
[
"모르다",
"to not know"
],
[
"몰라요",
"I don't know"
],
[
"그래요?",
"really? / is that so?"
],
[
"사진",
"photo, picture"
],
[
"보여 주다",
"to show"
],
[
"노래",
"song"
],
[
"들려 주다",
"to let someone hear, to play (a song) for"
],
[
"잠깐만요",
"just a moment"
],
[
"잘생기다",
"to be handsome"
],
[
"좋다",
"to be good"
],
[
"-죠?",
"..., right?"
],
[
"-네요",
"oh, it's ...! (noticing, agreeing)"
],
[
"-(으)ㄹ게요",
"I'll ... (for you)"
],
[
"-한테",
"to (a person)"
],
[
"콘서트",
"concert"
],
[
"갈 거예요",
"will go"
]
],
"p": [
{
"e": "-아/어 줄게요 (I'll do ... for you)",
"s": "토니: 그래요? 제가 사진(을) 보여 줄게요. 잠깐만요."
},
{
"e": "-죠? (..., right?)",
"s": "토니: 잘 생겼죠?",
"v": "GUfca0jK-cA",
"t": "한 번도 돈을 안 내는 거야 (Part 1/3)",
"ev": "2차는 얻어 먹을 수 있는 거죠?"
},
{
"e": "-네요 (oh, it's ...!)",
"s": "미정: 네 좋네요.",
"v": "bosuXygZUYU",
"t": "F002 우리 내일 영화 볼까",
"ev": "파전이 다 식었네요. 데울까요?"
}
]
},
"버스에서 내릴 때 발목을 접질렸어 1": {
"s": [
[
"오늘은 일요일이지만 민지가 오늘 도서관에 공부하러 가기로 했어요.",
"Today is Sunday, but Minji decided to go to the library to study today."
],
[
"민지가 보통 집 근처에 있는 도서관에서 공부하지만 오늘은 토니 집 근처에 있는 도서관에서 토니하고 같이 공부하기로 했어요.",
"Minji usually studies at the library near her house, but today she decided to study with Tony at the library near Tony's house."
],
[
"(집에서) 그 도서관까지 버스를 타면 50분 걸리고 지하철을 타면 40분 걸려요.",
"It takes 50 minutes to that library by bus and 40 minutes by subway.",
"(From home) to that library, if she takes the bus it takes 50 minutes, and if she takes the subway it takes 40 minutes."
],
[
"그런데 민지가 지하철(을) 타는 거(를) 별로 안 좋아해서 오늘 버스를 타고 가기로 했어요.",
"But Minji doesn't really like taking the subway, so she decided to go by bus today.",
"But Minji doesn't much like riding the subway, so today she decided to ride the bus and go."
],
[
"민지가 8시에 집에서 출발했어요.",
"Minji left home at 8 o'clock."
],
[
"8시 10분에 버스 정류장에 도착해서 버스를 기다렸어요.",
"She got to the bus stop at 8:10 and waited for the bus."
],
[
"(버스를) 기다리는 동안 심심해서 핸드폰 게임을 했어요.",
"While she was waiting, she got bored, so she played a game on her phone.",
"While waiting (for the bus), she was bored, so she did a phone game."
],
[
"잠시 후에 버스가 왔어요.",
"A little later, the bus came."
],
[
"민지가 핸드폰을 바지 주머니에 넣고 버스에 탔어요.",
"Minji put her phone in her pants pocket and got on the bus."
],
[
"그런데 민지가 버스에 탔을 때 누가 민지를 불렀어요.",
"But when Minji got on the bus, someone called her.",
"But when Minji had gotten on the bus, someone called Minji."
],
[
"엄마였어요.",
"It was her mom."
],
[
"민지가 가방을 안 가지고 가서 엄마가 버스로 급하게 민지 가방을 가지고 왔어요.",
"Minji had left without her bag, so her mom hurried to the bus with it.",
"Minji didn't take her bag, so Mom hurriedly brought Minji's bag to the bus."
],
[
"민지가 엄마한테(서) 가방을 받았어요.",
"Minji got her bag from her mom.",
"Minji received the bag from Mom."
],
[
"사람들이 민지를 쳐다봤어요.",
"People stared at Minji."
],
[
"조금 창피해서 뒷자리로 갔어요.",
"She was a little embarrassed, so she went to a back seat."
],
[
"민지가 버스(를) 탈 때 보통 음악을 들어요.",
"Minji usually listens to music when she rides the bus."
],
[
"그래서 오늘도 이어폰을 끼고 음악을 들었어요.",
"So today, too, she put in her earphones and listened to music."
],
[
"그런데 너무 졸려서 잠이 들었어요.",
"But she was so sleepy that she fell asleep.",
"But she was too sleepy, so she fell asleep."
],
[
"10분 정도가 지났어요.",
"About 10 minutes passed."
],
[
"민지가 잠에서 깼어요.",
"Minji woke up.",
"Minji woke from sleep."
],
[
"민지가 (잠에서) 깼을 때, 버스가 이미 성수동에 와(서) 있었어요.",
"When Minji woke up, the bus was already in Seongsu-dong.",
"When Minji had woken up, the bus had already come to Seongsu-dong and was there."
],
[
"민지가 버스에서 급하게 내렸어요.",
"Minji got off the bus in a hurry."
],
[
"그런데 (버스에서) 내릴 때 너무 급하게 내려서 발목을 접질렸어요.",
"But she got off so fast that she twisted her ankle.",
"But when getting off (the bus), she got off too hurriedly, so she twisted her ankle."
],
[
"민지가 발목이 너무 아파서 빨리 걷지 못했어요.",
"Her ankle hurt so much that she couldn't walk fast.",
"Minji's ankle hurt too much, so she couldn't walk fast."
],
[
"그래서 민지가 도서관에 천천히 걸어갔어요.",
"So Minji walked slowly to the library."
],
[
"두 사람이 9시에 만나기로 했어요.",
"The two of them had planned to meet at 9.",
"The two people decided to meet at 9 o'clock."
],
[
"그런데 민지가 도서관에 도착했을 때(는) 벌써 9시 10분이었어요.",
"But when Minji got to the library, it was already 9:10."
],
[
"“어? 너 왜 그래?”",
"Tony: Huh? What's wrong with you?",
"Tony: Huh? Why are you like that?"
],
[
"민지가 이상하게 걸어서 토니가 민지를 보고 놀라서 물었어요.",
"Minji was walking strangely, so Tony was surprised and asked.",
"Minji walked strangely, so Tony saw Minji, was surprised, and asked."
],
[
"“버스에서 내릴 때 발목을 접질렸어.”",
"Minji: I twisted my ankle when I was getting off the bus."
],
[
"“너 병원(에) 안 가도 돼?”",
"Tony: Don't you need to go to the doctor?",
"Tony: Is it okay even if you don't go to the hospital?"
],
[
"“괜찮아. 오늘은 그냥 공부하고 내일 시험 끝나고 병원에 갈 거야.”",
"Minji: I'm fine. Today I'll just study, and tomorrow after my exam I'll go to the doctor.",
"Minji: It's okay. Today I'll just study, and tomorrow, after the exam ends, I'll go to the hospital."
],
[
"“집에 갈 때는 어떻게 할 거야?”",
"Tony: How are you going to get home?",
"Tony: When you go home, what are you going to do?"
],
[
"“엄마한테 전화했어. 이따가 엄마가 나(를) 데리러 올 거야”",
"Minji: I called my mom. She'll come pick me up later.",
"Minji: I called Mom. Later Mom will come to get me."
],
[
"민지가 발목이 아팠지만 참고 12시까지 도서관에서 공부했어요.",
"Minji's ankle hurt, but she put up with it and studied at the library until 12.",
"Minji's ankle hurt, but she endured it and studied at the library until 12 o'clock."
],
[
"12시에 민지하고 토니가 식당에 밥을 먹으러 갔어요.",
"At 12, Minji and Tony went to a restaurant to eat."
],
[
"‘민지 발목’ 때문에 두 사람이 천천히 걸어서 식당에 갔어요.",
"Because of Minji's ankle, the two of them walked slowly to the restaurant."
],
[
"식당에 도착해서 라면하고 김밥을 주문했어요.",
"They got to the restaurant and ordered ramyeon and gimbap."
],
[
"“너 기억 나? 너 초등학교 6학년 때도 발목 다쳤잖아”",
"Tony: Do you remember? You hurt your ankle in 6th grade too, remember?",
"Tony: Do you remember? You also hurt your ankle when you were in 6th grade of elementary school, you know."
],
[
"“어, 기억나. 그 때 니가 학교에서 우리 집까지 데려다 줬잖아”",
"Minji: Yeah, I remember. Back then you walked me home from school, remember?",
"Minji: Yeah, I remember. At that time you took me from school all the way to my house, you know."
],
[
"민지하고 토니가 어렸을 때부터/어릴 때부터 친구예요/였어요.",
"Minji and Tony have been friends since they were little."
],
[
"민지가 초등학교 6학년 때 토니네 학교로 전학왔어요.",
"Minji transferred to Tony's school in 6th grade.",
"When Minji was in 6th grade of elementary school, she transferred to Tony's school."
],
[
"두 사람이 어렸을 때/어릴 때 키가 아주 컸어요.",
"When they were young, they were both very tall.",
"When the two were young, they were very big in height."
],
[
"민지가 전학왔을 때 토니가 제일 뒤에 앉아 있었어요.",
"When Minji transferred, Tony was sitting in the very back."
],
[
"그리고 그 때 토니가 짝이 없었어요.",
"And at that time, Tony didn't have a desk partner."
],
[
"그래서 민지가 토니하고 같이 앉았어요/앉기 시작했어요.",
"So Minji sat (started sitting) with Tony."
],
[
"민지가 한국으로 이사올 때 미국에서 플레이밍 핫 치토스를 많이 가지고 왔어요.",
"When Minji moved to Korea, she brought a lot of Flamin' Hot Cheetos from America.",
"When Minji was moving to Korea, she brought a lot of Flamin' Hot Cheetos from America."
],
[
"플레이밍 핫 치토스는 오리지날 치토스보다 (더) 매워요.",
"Flamin' Hot Cheetos are spicier than original Cheetos."
],
[
"민지가 그날 토니한테 치토스를 좀 줬어요.",
"That day, Minji gave Tony some Cheetos."
],
[
"토니가 너무 좋아했어요.",
"Tony loved them.",
"Tony liked them very much."
],
[
"그 날 민지가 체육 시간에 발목을 다쳤어요.",
"That day, Minji hurt her ankle in PE class."
],
[
"그래서 토니가 민지를 집에/집까지 데려다 줬어요.",
"So Tony took Minji home.",
"So Tony took Minji (all the way) to her house."
],
[
"그날부터 민지하고 토니가 친구가 됐어요.",
"From that day on, Minji and Tony became friends."
],
[
"“너 중학교 1학년 때 우리 둘이 댄스 대회에서 3등 할 때/ 했을 때(가) 기억 나?”",
"Minji: Do you remember when the two of us got third place in a dance contest in 7th grade?",
"Minji: Do you remember when the two of us got 3rd place at the dance competition in the 1st year of middle school?"
],
[
"민지가 물었어요.",
"Minji asked."
],
[
"“어 기억 나. 갑자기 왜 (물어/ 물어봐?)”",
"Tony: Yeah, I remember. Why are you asking all of a sudden?"
],
[
"“그 때 진짜 재미있었어. 그치 (그렇지?)?”",
"Minji: That was really fun. Right?"
],
[
"“그치. 재미있었지”",
"Tony: Right. It sure was fun."
],
[
"“중학교 2학년 때 한강에서 캠핑할 때/했을 때(가) 기억 나?”",
"Minji: Do you remember when we went camping by the Han River in 8th grade?",
"Minji: Do you remember when we camped at the Han River in the 2nd year of middle school?"
],
[
"“어 기억 나지. 너 근데 오늘 조금 이상하다. 왜 자꾸 옛날 이야기 해?”",
"Tony: Of course I remember. But you're a little strange today. Why do you keep talking about the old days?"
],
[
"민지가 조금 슬퍼 보였어요.",
"Minji looked a little sad."
],
[
"“나 이민 가”",
"Minji: I'm moving to another country.",
"Minji: I'm emigrating."
]
],
"w": [
[
"도서관",
"library"
],
[
"근처",
"nearby"
],
[
"걸리다",
"to take (time)"
],
[
"지하철",
"subway"
],
[
"별로 안 ...",
"not really ..."
],
[
"출발하다",
"to leave, to depart"
],
[
"버스 정류장",
"bus stop"
],
[
"-는 동안",
"while ..."
],
[
"심심하다",
"to be bored"
],
[
"잠시 후에",
"a little later"
],
[
"주머니",
"pocket"
],
[
"부르다",
"to call (someone)"
],
[
"급하게",
"in a hurry"
],
[
"쳐다보다",
"to stare at"
],
[
"창피하다",
"to be embarrassed"
],
[
"뒷자리",
"back seat"
],
[
"이어폰을 끼다",
"to put in earphones"
],
[
"잠이 들다",
"to fall asleep"
],
[
"깨다",
"to wake up"
],
[
"이미",
"already"
],
[
"내리다",
"to get off"
],
[
"발목을 접질리다",
"to twist one's ankle"
],
[
"참다",
"to put up with"
],
[
"이따가",
"later (today)"
],
[
"데리러 오다",
"to come to pick up"
],
[
"다치다",
"to get hurt"
],
[
"전학오다",
"to transfer (to a new school)"
],
[
"짝",
"desk partner"
],
[
"데려다 주다",
"to take (someone) somewhere"
],
[
"대회",
"competition, contest"
],
[
"기억나다",
"to remember"
],
[
"자꾸",
"again and again"
],
[
"이민 가다",
"to emigrate"
]
],
"p": [
{
"e": "-았/었을 때 (when ... had happened)",
"s": "민지가 (잠에서) 깼을 때, 버스가 이미 성수동에 와(서) 있었어요."
},
{
"e": "-(으)ㄹ 때 (when / while doing)",
"s": "민지가 버스(를) 탈 때 보통 음악을 들어요."
},
{
"e": "기억나? (do you remember?)",
"s": "“어, 기억나. 그 때 니가 학교에서 우리 집까지 데려다 줬잖아”",
"v": "6JHuBziWL-k",
"t": "준호야 오랜만이야",
"ev": "준호야. 오랜만이야. 이모 기억나?"
},
{
"e": "-잖아 (..., you know / remember?)",
"s": "“너 기억 나? 너 초등학교 6학년 때도 발목 다쳤잖아”",
"v": "F0UEYuF6ngw",
"t": "S003-1 내가 매일 아침에 버스에서 음악을 듣잖아",
"ev": "내가 매일 아침에 버스에서 음악을 듣잖아"
}
]
},
"민지가 오늘 축구를 하거나 골프를 칠 거예요 1": {
"s": [
[
"민지가 2주(일) 전부터 ‘영어 시험 공부’를 했어요.",
"Minji has been studying for her English exam for two weeks.",
"Minji did 'English exam studying' starting two weeks ago."
],
[
"민지가 오늘 영어 시험을 봤어요/쳤어요.",
"Minji took her English exam today."
],
[
"오늘 1시에 시험이 끝났어요.",
"The exam ended at 1 o'clock today."
],
[
"그래서 민지네 학교 학생들이 이번 주에 시간이 많아요.",
"So the students at Minji's school have a lot of free time this week.",
"So the students of Minji's school have a lot of time this week."
],
[
"민지가 오늘 축구를 하거나 골프를 칠 거예요.",
"Today Minji is going to play soccer or golf."
]
],
"w": [
[
"N 전부터",
"since N ago"
],
[
"시험",
"exam"
],
[
"시험을 보다 / 치다",
"to take an exam"
],
[
"공부",
"study, studying"
],
[
"끝나다",
"to end, to be over"
],
[
"학생",
"student"
],
[
"민지네 학교",
"Minji's school"
],
[
"이번 주",
"this week"
],
[
"시간이 많다",
"to have a lot of time"
],
[
"축구를 하다",
"to play soccer"
],
[
"골프를 치다",
"to play golf"
],
[
"-거나",
"or"
],
[
"-(으)ㄹ 거예요",
"will, be going to"
]
],
"p": [
{
"e": "A-거나 B (do A or B)",
"s": "민지가 오늘 축구를 하거나 골프를 칠 거예요."
},
{
"e": "N 전부터 (since N ago)",
"s": "민지가 2주(일) 전부터 ‘영어 시험 공부’를 했어요."
},
{
"e": "시험을 보다 (to take an exam)",
"s": "민지가 오늘 영어 시험을 봤어요/쳤어요."
}
]
},
"민수가 민지하고 같이 놀고 싶어 했어요 1": {
"s": [
[
"어제는 일요일이었어요.",
"Yesterday was Sunday."
],
[
"민수가 심심해 했어요.",
"Minsu was bored."
],
[
"(민수가) 민지하고 같이 놀고 싶어 했어요.",
"Minsu wanted to hang out with Minji."
],
[
"민지하고 같이 놀고 싶어서 민지한테 전화했어요.",
"He wanted to hang out with Minji, so he called her.",
"Because he wanted to play together with Minji, he called Minji."
],
[
"그런데 민지가 세 달 전부터 “TOPIK 공부”를 시작했어요.",
"But Minji started studying for the TOPIK three months ago.",
"But Minji started 'TOPIK studying' from three months ago."
],
[
"3주(일) 뒤에 TOPIK시험이 있어요.",
"She has the TOPIK exam in three weeks.",
"Three weeks later, there is the TOPIK exam."
],
[
"그래서 어제 바빴어요.",
"So she was busy yesterday."
],
[
"바빠서 민지가 민수하고 놀 수 없었어요.",
"Because she was busy, Minji couldn't hang out with Minsu."
],
[
"민지가 바빠서 민수하고 놀 수 없었어요.",
"Minji was busy, so she couldn't hang out with Minsu."
],
[
"그래서 민수가 토니한테 전화했어요.",
"So Minsu called Tony."
],
[
"토니가 한 달 전부터 축구 연습을 시작했어요.",
"Tony started soccer practice a month ago."
],
[
"2주 (일) 뒤에 다른 학교하고 시합이 있었어요.",
"He had a match against another school in two weeks.",
"Two weeks later, there was a match with another school."
],
[
"그래서 바빴어요.",
"So he was busy."
],
[
"바빠서 민수하고 놀 수 없었어요.",
"He was busy, so he couldn't hang out with Minsu."
]
],
"w": [
[
"심심하다",
"to be bored"
],
[
"심심해하다",
"(he/she) is bored"
],
[
"놀다",
"to hang out, to play"
],
[
"같이",
"together"
],
[
"-고 싶어 하다",
"(he/she) wants to"
],
[
"전화하다",
"to call"
],
[
"N 전부터",
"since N ago"
],
[
"시작하다",
"to start"
],
[
"세 달",
"three months"
],
[
"한 달",
"one month"
],
[
"N 뒤에",
"N later, in N"
],
[
"시험",
"exam"
],
[
"바쁘다",
"to be busy"
],
[
"바빠서",
"because (he/she) is busy"
],
[
"-(으)ㄹ 수 없었어요",
"could not"
],
[
"축구 연습",
"soccer practice"
],
[
"다른",
"other, another"
],
[
"시합",
"match, game"
]
],
"p": [
{
"e": "-고 싶어 하다 ((he/she) wants to)",
"s": "(민수가) 민지하고 같이 놀고 싶어 했어요.",
"v": "C1upUISb21Q",
"t": "S022 제리는 강아지를 가지고 싶어해요 Part 2",
"ev": "제리는 어제 케이크를 먹고 싶어 했어요."
},
{
"e": "바빠서 (because (he/she) was busy)",
"s": "바빠서 민지가 민수하고 놀 수 없었어요.",
"v": "w52HMaNf0b8",
"t": "간접화법",
"ev": "제리가 바빠서 같이 테니스(를) 못 친다고 했어요."
},
{
"e": "-(으)ㄹ 수 없었어요 (couldn't)",
"s": "바빠서 민수하고 놀 수 없었어요."
},
{
"e": "N 뒤에 (in N, N later)",
"s": "3주(일) 뒤에 TOPIK시험이 있어요."
}
]
},
"내일 먹으려고 네 조각 남겼어요 1": {
"s": [
[
"민지가 오늘 피자를 주문했어요.",
"Minji ordered pizza today."
],
[
"민지가 피자를 진짜 좋아해서 여덟 조각 다 먹을 수 있어요.",
"Minji loves pizza so much that she can eat all eight slices.",
"Minji really likes pizza, so she can eat all eight pieces."
],
[
"그렇지만 오늘은 내일 먹으려고 네 조각(을) 남겼어요.",
"But today she saved four slices to eat tomorrow.",
"But today, in order to eat them tomorrow, she left four pieces."
],
[
"그 때 토니가 집에 놀러 왔어요.",
"Just then, Tony came over.",
"At that time, Tony came to her house to hang out."
],
[
"“아, 배고파. 야, 먹을 거 (좀) 있냐?”",
"Tony: Ugh, I'm hungry. Hey, got anything to eat?",
"Tony: Ah, hungry. Hey, is there (some) stuff to eat?"
],
[
"“아, 나 오늘 피자 먹었는데, 네 조각 남았어. 니가 먹어.”",
"Minji: Oh, I had pizza today, and there are four slices left. You eat them."
]
],
"w": [
[
"피자",
"pizza"
],
[
"주문하다",
"to order"
],
[
"조각",
"piece, slice"
],
[
"여덟",
"eight"
],
[
"다",
"all"
],
[
"먹을 수 있다",
"can eat"
],
[
"-(으)려고",
"in order to"
],
[
"남기다",
"to leave (food), to save"
],
[
"남다",
"to be left over"
],
[
"그 때",
"at that moment"
],
[
"놀러 오다",
"to come over (to hang out)"
],
[
"배고프다",
"to be hungry"
],
[
"먹을 거",
"something to eat"
],
[
"-냐?",
"(casual question ending)"
],
[
"니가",
"you (= 네가)"
]
],
"p": [
{
"e": "남기다 (to leave food, to save some)",
"s": "그렇지만 오늘은 내일 먹으려고 네 조각(을) 남겼어요.",
"v": "w2eP7BetU74",
"t": "오늘 제리가 가족들이랑 다 같이 햄버거를 시켜서 먹었어요 (Part 1/2)",
"ev": "그런데 엘리스가 오늘도 햄버거를 다 안 먹고 남겼어요."
},
{
"e": "-(으)려고 (in order to)",
"s": "그렇지만 오늘은 내일 먹으려고 네 조각(을) 남겼어요.",
"v": "F9JEuWN_z9s",
"t": "S031 제리는 오늘 비가 오는데 밖에서 축구를 해서 제리옷이 다 젖었어요",
"ev": "토니한테 주려고 과일을 샀는데 토니 사촌동생들이 과일을 다 먹었어요."
},
{
"e": "남다 (to be left over)",
"s": "“아, 나 오늘 피자 먹었는데, 네 조각 남았어. 니가 먹어.”"
},
{
"e": "먹을 거 (something to eat)",
"s": "“아, 배고파. 야, 먹을 거 (좀) 있냐?”"
}
]
},
"라면이 반 정도 남았어요 1": {
"s": [
[
"“엄마, 라면 먹고 싶어요”",
"Minji: Mom, I want to eat ramyeon."
],
[
"민지가 엄마한테 라면이 먹고 싶다고 했어요.",
"Minji told her mom she wanted to eat ramyeon.",
"Minji said to Mom that she wanted to eat ramyeon."
],
[
"그래서 엄마가 (민지한테) 라면을 두 개 끓여 줬어요.",
"So her mom cooked two packs of ramyeon (for Minji).",
"So Mom boiled two ramyeon (for Minji)."
],
[
"민지가 보통 라면을 두 개 먹어요.",
"Minji usually eats two packs of ramyeon."
],
[
"그런데 아까 과자를 먹어서 라면을 다 못 먹었어요.",
"But she had eaten snacks earlier, so she couldn't finish the ramyeon.",
"But earlier she ate snacks, so she couldn't eat all the ramyeon."
],
[
"라면이 반 정도 남았어요.",
"About half of the ramyeon was left."
],
[
"민지가 남은 라면을 싱크대에 버렸어요.",
"Minji threw the leftover ramyeon into the sink."
]
],
"w": [
[
"라면",
"ramyeon (instant noodles)"
],
[
"먹고 싶다",
"to want to eat"
],
[
"-다고 했어요",
"said that ..."
],
[
"끓이다",
"to boil, to cook (noodles)"
],
[
"-아/어 주다",
"to do ... for someone"
],
[
"두 개",
"two (things)"
],
[
"보통",
"usually"
],
[
"아까",
"earlier"
],
[
"과자",
"snack, chips"
],
[
"다 못 먹다",
"can't eat it all"
],
[
"반",
"half"
],
[
"정도",
"about"
],
[
"남다",
"to be left over"
],
[
"남은",
"leftover"
],
[
"싱크대",
"sink"
],
[
"버리다",
"to throw away"
]
],
"p": [
{
"e": "-고 싶다고 했어요 (said (s)he wanted to)",
"s": "민지가 엄마한테 라면이 먹고 싶다고 했어요.",
"v": "puLLAeS_4SI",
"t": "간접화법 3",
"ev": "티나가 햄버거(가) 먹고 싶다고 했어요."
},
{
"e": "-아/어 줬어요 (did ... for someone)",
"s": "그래서 엄마가 (민지한테) 라면을 두 개 끓여 줬어요.",
"v": "xZN67cYyIQs",
"t": "S040 제리가 앉을 수 있게 아버지가 가방을 뒷자석으로 옮겼어요",
"ev": "제리가 심심하지 않게 아버지가 블랙핑크 노래를 틀어줬어요."
},
{
"e": "다 못 먹었어요 (couldn't eat it all)",
"s": "그런데 아까 과자를 먹어서 라면을 다 못 먹었어요."
},
{
"e": "남은 N (the leftover N)",
"s": "민지가 남은 라면을 싱크대에 버렸어요."
}
]
},
"복수하려고 자기가 이길 때까지 기다렸어요 1": {
"s": [
[
"티나가 제리하고 게임을 했어요.",
"Tina played a game with Jerry."
],
[
"처음에 티나가 이겼어요.",
"At first, Tina won."
],
[
"그래서 티나가 벌칙으로 제리(의) 손목을 한 대 때렸어요.",
"So, as the penalty, Tina hit Jerry's wrist once.",
"So Tina, as the penalty, hit Jerry's wrist one hit."
],
[
"살살 때렸어요.",
"She hit softly."
],
[
"그 다음에는 제리가 이겼어요.",
"The next time, Jerry won."
],
[
"제리가 티나(의) 이마를 한 대 때렸어요.",
"Jerry hit Tina's forehead once."
],
[
"근데 세게 때렸어요.",
"But Jerry hit hard."
],
[
"티나가 화가 났어요.",
"Tina got angry."
],
[
"그래서 (티나가) 복수하려고 자기가 이길 때까지 기다렸어요.",
"So, to get revenge, Tina waited until she won.",
"So (Tina), in order to take revenge, waited until she herself won."
],
[
"마침내 이겨서 티나가 제리의 뺨을 때렸어요.",
"Finally she won, and Tina slapped Jerry's cheek.",
"Finally winning, Tina hit Jerry's cheek."
],
[
"진짜 세게 때렸어요.",
"She hit really hard."
],
[
"제리가 많이 아파했어요.",
"Jerry was in a lot of pain.",
"Jerry hurt a lot."
]
],
"w": [
[
"게임",
"game"
],
[
"처음에",
"at first"
],
[
"이기다",
"to win"
],
[
"지다",
"to lose"
],
[
"벌칙",
"penalty (in a game)"
],
[
"-(으)로",
"as"
],
[
"손목",
"wrist"
],
[
"이마",
"forehead"
],
[
"뺨",
"cheek"
],
[
"때리다",
"to hit"
],
[
"한 대",
"one hit, once"
],
[
"살살",
"softly, gently"
],
[
"세게",
"hard, strongly"
],
[
"그 다음에는",
"next, after that"
],
[
"화가 나다",
"to get angry"
],
[
"복수하다",
"to take revenge"
],
[
"-(으)려고",
"in order to"
],
[
"자기",
"oneself"
],
[
"-(으)ㄹ 때까지",
"until"
],
[
"기다리다",
"to wait"
],
[
"마침내",
"finally"
],
[
"아파하다",
"(he/she) is in pain"
]
],
"p": [
{
"e": "벌칙으로 (as a penalty)",
"s": "그래서 티나가 벌칙으로 제리(의) 손목을 한 대 때렸어요.",
"r": 1
},
{
"e": "세게 때리다 (to hit hard)",
"s": "근데 세게 때렸어요.",
"r": 1
},
{
"e": "-(으)려고 ... -(으)ㄹ 때까지 (in order to ... until)",
"s": "그래서 (티나가) 복수하려고 자기가 이길 때까지 기다렸어요.",
"r": 3
},
{
"e": "마침내 (finally)",
"s": "마침내 이겨서 티나가 제리의 뺨을 때렸어요.",
"r": 1
}
]
},
"엄마한테 쿠키 만들어 달라고 졸랐거든요 1": {
"s": [
[
"어제 저하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든요.",
"Yesterday my younger siblings and I begged Mom to make cookies.",
"Yesterday, me and my younger siblings pestered Mom to make cookies for us, you see."
],
[
"그래서 엄마가 쿠키를 6 개 만들어서 우리한테 똑같이 나눠 줬어요.",
"So Mom made six cookies and shared them equally among us.",
"So Mom made six cookies and gave them out to us equally."
],
[
"쿠키를 한 사람당 두 개(씩) 줬는데 너무 적어서 더 먹고 싶었어요.",
"She gave us two cookies each, but it was too few, so I wanted to eat more.",
"She gave two (each) per person, but it was too few, so I wanted to eat more."
],
[
"그래서 엄마한테 더 만들어 달라고 하니까 엄마가 오늘은 안 된다고 했어요.",
"So when we asked Mom to make more, she said not today.",
"So when we asked Mom to make more, Mom said that today it's not okay."
]
],
"w": [
[
"동생",
"younger sibling"
],
[
"쿠키",
"cookie"
],
[
"만들다",
"to make"
],
[
"-아/어 달라고 하다",
"to ask someone to do ... (for me)"
],
[
"조르다",
"to beg, to pester"
],
[
"-거든요",
"(you see, explaining)"
],
[
"여섯",
"six"
],
[
"똑같이",
"equally"
],
[
"나눠 주다",
"to give out, to share"
],
[
"한 사람당",
"per person"
],
[
"-씩",
"each"
],
[
"적다",
"to be few, to be little"
],
[
"더",
"more"
],
[
"-(으)니까",
"when (and then)"
],
[
"안 된다고 하다",
"to say no"
]
],
"p": [
{
"e": "-아/어 달라고 조르다 (to beg someone to do ...)",
"s": "어제 저하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든요.",
"r": 1
},
{
"e": "똑같이 나눠 주다 (to share equally)",
"s": "그래서 엄마가 쿠키를 6 개 만들어서 우리한테 똑같이 나눠 줬어요.",
"r": 1
},
{
"e": "한 사람당 두 개(씩) (two per person)",
"s": "쿠키를 한 사람당 두 개(씩) 줬는데 너무 적어서 더 먹고 싶었어요.",
"r": 2
},
{
"e": "-다고 했어요 (said that ...)",
"s": "그래서 엄마한테 더 만들어 달라고 하니까 엄마가 오늘은 안 된다고 했어요.",
"r": 2
}
]
},
"만들 줄 몰라서 엄마한테 도와달라고 했어요 1": {
"s": [
[
"티나한테 강아지가 다섯 마리 있는데 생일이 다 똑같아요.",
"Tina has five dogs, and they all have the same birthday.",
"Tina has five dogs, and their birthdays are all the same."
],
[
"어제가 생일이어서 티나가 강아지들한테 ‘강아지 쿠키’를 만들어 주고 싶었어요.",
"Yesterday was their birthday, so Tina wanted to make them 'dog cookies'.",
"Yesterday was the birthday, so Tina wanted to make 'dog cookies' for the dogs."
],
[
"근데 만들 줄 몰라서 엄마한테 (쿠키를) 만드는 거(를) 도와달라고 했어요.",
"But she didn't know how to make them, so she asked her mom to help her.",
"But she didn't know how to make them, so she asked Mom to help with making (the cookies)."
],
[
"그래서 엄마가 (쿠키를) 만드는 거 도와줬어요.",
"So her mom helped her make them.",
"So Mom helped with making (the cookies)."
],
[
"쿠키를 열 개 만들어서 강아지들한테 쿠키를 똑같이 나눠 줬어요.",
"They made ten cookies and shared them equally among the dogs.",
"They made ten cookies and gave the cookies out to the dogs equally."
],
[
"한 강아지당 두 개(씩) 줬는데 더 달라고 했어요.",
"She gave each dog two, but they wanted more.",
"She gave two (each) per dog, but they asked for more."
]
],
"w": [
[
"강아지",
"puppy, dog"
],
[
"마리",
"(counter for animals)"
],
[
"생일",
"birthday"
],
[
"똑같다",
"to be the same"
],
[
"-이어서",
"because it is"
],
[
"만들어 주다",
"to make for someone"
],
[
"-고 싶다",
"to want to"
],
[
"-(으)ㄹ 줄 모르다",
"to not know how to"
],
[
"도와주다",
"to help"
],
[
"도와달라고 하다",
"to ask for help"
],
[
"열 개",
"ten (things)"
],
[
"똑같이",
"equally"
],
[
"나눠 주다",
"to give out, to share"
],
[
"강아지당 / 마리당",
"per dog"
],
[
"-씩",
"each"
],
[
"더 달라고 하다",
"to ask for more"
]
],
"p": [
{
"e": "N이/가 다 똑같아요 (are all the same)",
"s": "티나한테 강아지가 다섯 마리 있는데 생일이 다 똑같아요.",
"r": 1
},
{
"e": "-(으)ㄹ 줄 모르다 (to not know how to)",
"s": "근데 만들 줄 몰라서 엄마한테 (쿠키를) 만드는 거(를) 도와달라고 했어요.",
"r": 1
},
{
"e": "만드는 거 도와주다 (to help with making)",
"s": "그래서 엄마가 (쿠키를) 만드는 거 도와줬어요.",
"r": 2
},
{
"e": "한 강아지당 두 개(씩) (two per dog)",
"s": "한 강아지당 두 개(씩) 줬는데 더 달라고 했어요.",
"r": 4
}
]
},
"햄버거 당기는데, 롯데리아 갈래? 1": {
"s": [
[
"“야, 햄버거(가) 당기는데, 롯데리아 갈래?”",
"Jerry: Hey, I'm craving a burger. Want to go to Lotteria?",
"Jerry: Hey, a burger is pulling at me, so do you want to go to Lotteria?"
],
[
"제리가 토니한테 롯데리아에 가자고 했어요.",
"Jerry asked Tony to go to Lotteria with him.",
"Jerry said to Tony, \"Let's go to Lotteria.\""
],
[
"“콜”",
"Tony: Deal!",
"Tony: Call!"
],
[
"오늘따라 롯데리아에 사람이 많았어요.",
"Lotteria was especially crowded that day.",
"Today of all days, there were a lot of people at Lotteria."
],
[
"“아~ 오늘따라 왜 이렇게 사람이 많아? 자리가 없네”",
"Jerry: Ugh, why is it so crowded today of all days? There are no seats."
],
[
"10분 정도 기다리니까 자리가 났어요.",
"After they waited about ten minutes, a table opened up.",
"When they waited about ten minutes, a seat came out."
],
[
"“야, 저기 자리 났다. 얼른 앉자”",
"Hey, a table just opened up over there. Let's sit down, quick."
],
[
"“난 불고기 버거 먹을 건데 넌 뭐 먹을래?”",
"Jerry: I'm going to have a bulgogi burger. What do you want?",
"Jerry: I'm going to eat a bulgogi burger, and you, what do you want to eat?"
],
[
"제리가 토니한테 물었어요.",
"Jerry asked Tony."
],
[
"“난 빅맥 (먹을래/먹을게)”",
"Tony: I'll have a Big Mac.",
"Tony: Me, a Big Mac (I want to eat / I'll eat)."
],
[
"“너겟 하나 시켜서 나눠 먹을까?”",
"Jerry: Shall we order some nuggets and share them?",
"Jerry: Shall we order one nugget and divide it and eat?"
],
[
"“좋지”",
"Tony: Sounds good.",
"Tony: Good, of course."
],
[
"“내가 주문할 테니까 너는 자리 지켜”",
"Jerry: I'll order, so you save our seats.",
"Jerry: Since I will order, you guard the seats."
],
[
"제리가 자기가 주문할 테니까 토니한테 (토니는) 자리를 지키라고 했어요.",
"Jerry said he would order and told Tony to save the seats.",
"Since he himself would order, Jerry told Tony to guard the seats."
],
[
"“그래. 알았어”",
"Tony: Okay. Got it."
],
[
"제리가 가서 주문하고 토니가 자리를 지키기로 했어요.",
"They decided that Jerry would go and order and Tony would save the seats."
],
[
"1분 뒤에 음식이 나왔어요.",
"The food came out a minute later."
],
[
"너겟이 총 여섯 개였어요.",
"There were six nuggets in total."
],
[
"두 사람이 세 개씩 나눠서/나누어서/나누어/나눠 먹었어요.",
"They split them and ate three each.",
"The two people divided them three each and ate."
],
[
"두 사람이 오랜만에 만나서 할 이야기가 많았어요.",
"They hadn't seen each other in a long time, so they had a lot to talk about.",
"The two met after a long time, so they had a lot of stories to tell."
],
[
"그래서 많은 대화를 나누었어요/나눴어요.",
"So they talked a lot.",
"So they shared a lot of conversation."
],
[
"제리가 배가 불러서 불고기 버거를 반밖에 못 먹었어요.",
"Jerry was full, so he could only eat half of his bulgogi burger.",
"Jerry's stomach was full, so he couldn't eat more than half of the bulgogi burger."
],
[
"“아, 배불러. 내 거 좀 먹어 줘.”",
"Jerry: Ah, I'm full. Eat some of mine for me."
],
[
"제리가 배가 부르다고 하면서 자기 거 좀 먹어 달라고 했어요.",
"Saying he was full, Jerry asked Tony to eat some of his.",
"While saying that he was full, Jerry asked him to eat some of his own for him."
],
[
"그래서 토니가 제리 버거를 먹어줬어요.",
"So Tony ate Jerry's burger for him."
],
[
"“너 미술 숙제 다 했어?”",
"Jerry: Did you finish your art homework?"
],
[
"제리가 토니한테 물었어요.",
"Jerry asked Tony."
],
[
"“어, 다 했어. 너는 (다 했어)?”",
"Tony: Yeah, I finished it. What about you?",
"Tony: Yeah, I did it all. You (did you do it all)?"
],
[
"“아니, 아직. 너무 어렵더라구. 니가 좀 도와줄래?”",
"Jerry: No, not yet. It was really hard. Can you help me?"
],
[
"“공짜로는 안 되고 빙수 사주면 도와주지”",
"Tony: Not for free. Buy me bingsu, and sure, I'll help you.",
"Tony: For free, no. If you buy me bingsu, I'll help, of course."
],
[
"“좋아. 사줄게”",
"Jerry: Okay. I'll buy it for you."
],
[
"“진짜지? 약속했다”",
"Tony: Really? You promised.",
"Tony: It's for real, right? You promised."
],
[
"“아, 알았어”",
"Jerry: Okay, okay."
],
[
"제리가 토니하고 한 시간 정도 더 대화/이야기를 나누었어요.",
"Jerry talked with Tony for about another hour."
],
[
"내일 숙제하러 다시 만나기로 하고 4시에 헤어졌어요.",
"They agreed to meet again tomorrow to do homework and said goodbye at four.",
"They decided to meet again tomorrow to do homework, and parted at four."
],
[
"“안녕, 내일 보자”",
"Jerry: Bye, see you tomorrow."
],
[
"“어, 가라~”",
"Tony: Yeah, bye~",
"Tony: Yeah, go~"
],
[
"4시 반에 집에 도착했어요.",
"Jerry got home at four thirty."
],
[
"집에 가족들이 다 있었어요.",
"His whole family was at home."
],
[
"아버지가 케이크를 사(서)왔어요/사오셨어요.",
"His father had bought a cake and brought it home."
],
[
"“얘들아! 케이크 먹자~”",
"Father: Kids! Let's eat cake~"
],
[
"아버지가 케이크를 아이들한테 한 조각씩 나눠 줬어요/나눠 주셨어요.",
"Father gave each of the kids a slice of cake.",
"Father divided the cake and gave it to the kids, one slice each."
],
[
"케이크를 다 먹고 (집) 대청소를 하기로 했어요.",
"After they finished the cake, they decided to give the house a big cleaning."
],
[
"“자, 이제 청소하자”",
"Father: Okay, let's clean now."
],
[
"아버지가 아이들한테 일을 나누어 줬어요.",
"Father divided up the chores among the kids.",
"Father divided the work and gave it to the kids."
],
[
"“제리 너는 거실 청소해. 대니는 부엌 (청소)하고. 엘리스는… 어디 보자… 너는 화장실 청소해라”",
"Father: Jerry, you clean the living room. Danny, the kitchen. Alice... let's see... you clean the bathroom."
],
[
"제리한테는 거실을 청소하라고 했어요.",
"He told Jerry to clean the living room."
],
[
"대니는 부엌을 청소하라고 했어요.",
"Danny was told to clean the kitchen.",
"Danny, he told to clean the kitchen."
],
[
"엘리스는 화장실을 청소하라고 했어요.",
"Alice was told to clean the bathroom.",
"Alice, he told to clean the bathroom."
]
],
"w": [
[
"당기다 / 땡기다",
"to crave (food)"
],
[
"오늘따라",
"today of all days"
],
[
"콜",
"deal! (slang: I'm in)"
],
[
"자리",
"seat, table"
],
[
"자리가 나다",
"a seat opens up"
],
[
"얼른",
"quickly, right away"
],
[
"시키다",
"to order (food)"
],
[
"주문하다",
"to order"
],
[
"너겟",
"chicken nuggets"
],
[
"나누다",
"to divide, to split, to share"
],
[
"나눠 먹다",
"to share food"
],
[
"지키다",
"to keep, to guard"
],
[
"자리를 지키다",
"to save the seat"
],
[
"총",
"in total"
],
[
"-씩",
"each"
],
[
"오랜만에",
"after a long time"
],
[
"대화를 나누다",
"to have a talk"
],
[
"배(가) 부르다",
"to be full"
],
[
"반",
"half"
],
[
"밖에 + 부정",
"only (with a negative)"
],
[
"미술",
"art"
],
[
"숙제",
"homework"
],
[
"돕다 / 도와주다",
"to help"
],
[
"공짜",
"free (no money)"
],
[
"빙수",
"bingsu (shaved ice dessert)"
],
[
"약속하다",
"to promise"
],
[
"헤어지다",
"to part ways, to say goodbye"
],
[
"조각",
"slice, piece"
],
[
"나누어 주다",
"to hand out, to distribute"
],
[
"대청소",
"big cleaning, deep cleaning"
]
],
"p": [
{
"e": "-자고 했어요 (asked someone to do something together)",
"s": "제리가 토니한테 롯데리아에 가자고 했어요.",
"r": 1
},
{
"e": "나눠 먹다 (to share food)",
"s": "“너겟 하나 시켜서 나눠 먹을까?”",
"r": 1
},
{
"e": "-(으)ㄹ 테니까 (I'll ~, so ...)",
"s": "“내가 주문할 테니까 너는 자리 지켜”"
},
{
"e": "-아/어 달라고 했어요 (asked someone to do something for them)",
"s": "제리가 배가 부르다고 하면서 자기 거 좀 먹어 달라고 했어요.",
"v": "LrBfm3ji3ks",
"t": "어제 나하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든 (Part 2/2)",
"ev": "그래서 엄마한테 더 만들어 달라고 하니까 오늘은 안 된다고 했어."
}
]
},
"민지 아버지가 어렸을 때 강남에 살았었어요 1": {
"s": [
[
"민지 아버지가 어렸을 때 강남에 살았었어요.",
"When Minji's father was young, he lived in Gangnam."
],
[
"그때는 강남에 논이 많았었어요.",
"Back then, there were a lot of rice paddies in Gangnam."
],
[
"땅 가격이 쌌었어요.",
"Land was cheap.",
"The price of land was cheap."
],
[
"그런데 갑자기 땅 가격이 올랐어요.",
"But suddenly land prices went up."
],
[
"그때 민지 아버지네가 땅이 많았었어요.",
"At that time, Minji's father's family owned a lot of land.",
"At that time, Minji's father's family, their land was a lot."
],
[
"그 땅을 다 팔아서 부자가 됐어요.",
"They sold all that land and became rich."
],
[
"민지 아버지가 고등학교 때 기타를 자주 쳤었어요.",
"In high school, Minji's father often played the guitar."
],
[
"친구들하고 같이 공연도 했었어요.",
"He also used to put on shows with his friends.",
"With his friends, he also did performances."
]
],
"w": [
[
"어렸을 때",
"when (someone) was young"
],
[
"강남",
"Gangnam (an area of Seoul)"
],
[
"살다",
"to live"
],
[
"그때",
"at that time, back then"
],
[
"논",
"rice field, rice paddy"
],
[
"땅",
"land"
],
[
"가격",
"price"
],
[
"싸다",
"to be cheap"
],
[
"갑자기",
"suddenly"
],
[
"오르다",
"to go up, to rise"
],
[
"민지 아버지네",
"Minji's father's family"
],
[
"팔다",
"to sell"
],
[
"부자",
"rich person"
],
[
"되다",
"to become"
],
[
"고등학교",
"high school"
],
[
"기타를 치다",
"to play the guitar"
],
[
"자주",
"often"
],
[
"공연",
"performance, show"
]
],
"p": [
{
"e": "-았었어요/-었었어요 (used to, but not anymore)",
"s": "그때는 강남에 논이 많았었어요."
},
{
"e": "어렸을 때 (when ~ was young)",
"s": "민지 아버지가 어렸을 때 강남에 살았었어요.",
"v": "dhf7yD2Z1so",
"t": "S027 어렸을 때 자주 가던 식당 이름이 기억이 안나요",
"ev": "엄마, 어렸을 때 우리 자주 갔던 식당 이름이 뭐였죠? 기억이 안나요."
},
{
"e": "-아/어서 + N이/가 되다 (did ~ and became N)",
"s": "그 땅을 다 팔아서 부자가 됐어요."
}
]
},
"아빠, 스케이트 탈 줄 알아요? 1": {
"s": [
[
"오늘 수학선생님이 수학 숙제를 많이 내줬어요.",
"Today the math teacher gave a lot of math homework."
],
[
"(민지가) 그 숙제를 내일까지 다 해야 돼요.",
"Minji has to finish all of it by tomorrow.",
"(Minji) has to do all of that homework by tomorrow."
],
[
"그래서 집에 오자마자 숙제를 하기 시작했어요.",
"So as soon as she got home, she started doing her homework."
],
[
"그런데 문제가 너무 어려웠어요.",
"But the problems were too hard."
],
[
"“아빠, 이 문제(를) 푸는 거(를) 좀 도와주세요”",
"Minji: Dad, please help me solve this problem.",
"Minji: Dad, please help with solving this problem."
],
[
"“너 이거 풀 줄 몰라?”",
"Dad: You don't know how to solve this?"
],
[
"“네, 풀 줄 몰라요. 너무 어려워요”",
"Minji: No, I don't know how to solve it. It's too hard.",
"Minji: Yes, I don't know how to solve it. It's too difficult."
],
[
"“어디 보자… 음… 어렵네. 아빠가 옛날에는 이거 풀 줄 알았는데 이제는 다 잊어버렸네.”",
"Dad: Let's see... hmm... it's hard. I used to know how to solve these, but I've forgotten it all now.",
"Dad: Let me see... hmm... it's difficult. Dad knew how to solve this in the old days, but now he has forgotten it all."
],
[
"아버지하고 민지가 3시간 만에 숙제를 끝냈어요.",
"It took Minji and her dad three hours to finish the homework.",
"Dad and Minji finished the homework after three hours."
],
[
"“아빠, 스케이트(를) 탈 줄 알아요?”",
"Minji: Dad, do you know how to skate?"
],
[
"“응, 탈 줄 알아. 왜?”",
"Dad: Yeah, I know how. Why?"
],
[
"“저(한테) 스케이트 좀 가르쳐 주세요. 제 친구들은 다 스케이트 탈 줄 아는데 저만 탈 줄 몰라요”",
"Minji: Please teach me how to skate. All my friends know how to skate, but I'm the only one who doesn't."
],
[
"“그래, 알았어. 너 구두 닦을 줄 알아? 아빠 구두를 닦아주면 스케이트 가르쳐 줄게.”",
"Dad: Okay. Do you know how to polish shoes? If you polish my shoes, I'll teach you to skate.",
"Dad: Okay, got it. Do you know how to polish shoes? If you polish Dad's shoes for me, I'll teach you skating."
],
[
"“닦을 줄 몰라요. 그것도 좀 가르쳐 주세요.”",
"Minji: I don't know how to polish them. Please teach me that too."
]
],
"w": [
[
"수학",
"math"
],
[
"선생님",
"teacher"
],
[
"숙제를 내주다",
"to give homework"
],
[
"-까지",
"by, until"
],
[
"-아/어야 돼요",
"have to"
],
[
"-자마자",
"as soon as"
],
[
"-기 시작하다",
"to start doing"
],
[
"문제",
"problem, question"
],
[
"(문제를) 풀다",
"to solve (a problem)"
],
[
"어렵다",
"to be difficult"
],
[
"어디 보자",
"let's see, let me see"
],
[
"옛날에는",
"in the old days"
],
[
"이제는",
"now"
],
[
"잊어버리다",
"to forget"
],
[
"-만에",
"after (an amount of time)"
],
[
"끝내다",
"to finish (something)"
],
[
"스케이트(를) 타다",
"to skate"
],
[
"-(으)ㄹ 줄 알다",
"to know how to"
],
[
"-(으)ㄹ 줄 모르다",
"to not know how to"
],
[
"가르치다",
"to teach"
],
[
"가르쳐 주다",
"to teach (someone)"
],
[
"-만",
"only"
],
[
"구두",
"dress shoes"
],
[
"닦다",
"to wipe, to polish"
]
],
"p": [
{
"e": "-(으)ㄹ 줄 알아요/몰라요 (know / don't know how to)",
"s": "“아빠, 스케이트(를) 탈 줄 알아요?”"
},
{
"e": "-자마자 (as soon as)",
"s": "그래서 집에 오자마자 숙제를 하기 시작했어요."
},
{
"e": "-기 시작했어요 (started doing)",
"s": "그래서 집에 오자마자 숙제를 하기 시작했어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "담배 대신에 커피를 마시기 시작했어요."
},
{
"e": "좀 가르쳐 주세요 (please teach me)",
"s": "“저(한테) 스케이트 좀 가르쳐 주세요. 제 친구들은 다 스케이트 탈 줄 아는데 저만 탈 줄 몰라요”",
"v": "Mxh4MnC2mcU",
"t": "서울에 맛집 좀 추천해 주세요.",
"ev": "쉽게 만들 수 있는 한국 음식 좀 가르쳐 주세요."
}
]
},
"노트북을 넣어야 하기 때문에 큰 걸로 샀어요 1": {
"s": [
[
"12월 15일",
"December 15"
],
[
"민지는 크리스마스 선물로 노트북을 가지고 싶어하고 엘리스는 키즈 노트북을 가지고 싶어했어요.",
"For Christmas, Minji wanted a laptop and Alice wanted a kids' laptop.",
"As a Christmas present, Minji wanted to have a laptop, and Alice wanted to have a kids' laptop."
],
[
"그래서 민지 어머니가 아이들한테 주려고 쇼핑몰에 크리스마스 선물을 사러 갔어요.",
"So Minji's mother went to the mall to buy Christmas presents for the kids.",
"So, in order to give them to the kids, Minji's mother went to the mall to buy Christmas presents."
],
[
"그런데 쇼핑몰에서 노트북을 세일 안 하고 있었어요.",
"But the laptops weren't on sale at the mall.",
"But at the mall, they weren't doing a sale on laptops."
],
[
"그래서 그냥 집에 돌아와서 아마존에서 가격을 체크했어요.",
"So she just came back home and checked the prices on Amazon."
],
[
"아마존에서 파는 가격이 더 쌌어요.",
"The price on Amazon was cheaper.",
"The price that Amazon sells at was cheaper."
],
[
"그래서 아마존으로 주문(을) 했어요.",
"So she ordered them from Amazon."
],
[
"12월 23일",
"December 23"
],
[
"오전에 택배가 왔어요.",
"In the morning, a package arrived."
],
[
"민지하고 엘리스 크리스마스 선물이었어요.",
"It was Minji and Alice's Christmas presents."
],
[
"어머니가 아이들 몰래 경비실 앞에 가서 택배를 가지고 왔어요.",
"Without the kids knowing, their mother went to the security office and brought the package home.",
"Mother, secretly from the kids, went to the front of the security office and brought the package."
],
[
"택배상자를 방 (안)에 숨기고 아이들하고 같이 크리스마스 트리를 장식했어요.",
"She hid the box in a room and decorated the Christmas tree with the kids.",
"She hid the parcel box in the room and decorated the Christmas tree together with the kids."
],
[
"12월 24일",
"December 24"
],
[
"어머니가 크리스마스 양말을 사는 걸 잊어버렸어요.",
"Mother had forgotten to buy Christmas stockings.",
"Mother forgot the buying of Christmas socks."
],
[
"급하게 마트에 가서 크리스마스 양말을 사왔어요.",
"She hurried to the supermarket and bought Christmas stockings."
],
[
"노트북을 넣어야 하기 때문에 큰 걸로 샀어요.",
"Because she had to fit laptops in them, she bought big ones.",
"Because she has to put laptops in, she bought big ones."
],
[
"아이들 몰래 선물(들)을 포장하고 크리스마스 양말에 넣었어요.",
"Without the kids knowing, she wrapped the presents and put them in the stockings."
],
[
"그리고 안 보이는 곳에 숨겼어요.",
"Then she hid them where no one could see them.",
"And she hid them in a place that can't be seen."
],
[
"민지 아버지는 오늘 연말 모임 때문에 집에 늦게 와서 엄마가 혼자 다 했어요.",
"Minji's father came home late today because of a year-end party, so Mom did everything by herself."
],
[
"12월 25일",
"December 25"
],
[
"가족들이 오전 9시에 일어나서 잠옷을 입은 채로 다 같이 크리스마스 선물을 열어 봤어요.",
"The family got up at 9 a.m. and, still in their pajamas, opened the Christmas presents together.",
"The family got up at 9 a.m. and, in the state of wearing pajamas, all together opened the Christmas presents."
],
[
"민지는 산타 할아버지가 없는 걸 알아요.",
"Minji knows that Santa Claus isn't real.",
"Minji knows that Grandpa Santa doesn't exist."
],
[
"그런데 아직 엘리스는 산타 할아버지가 있다고 생각해요.",
"But Alice still thinks Santa is real.",
"But Alice still thinks that Grandpa Santa exists."
],
[
"그래서 ‘산타 할아버지 감사합니다’ 라고 말했어요.",
"So she said, 'Thank you, Santa!'",
"So she said, 'Grandpa Santa, thank you.'"
]
],
"w": [
[
"크리스마스 선물",
"Christmas present"
],
[
"노트북",
"laptop"
],
[
"가지고 싶어하다",
"to want to have"
],
[
"쇼핑몰",
"shopping mall"
],
[
"세일하다",
"to have a sale"
],
[
"돌아오다",
"to come back"
],
[
"가격",
"price"
],
[
"체크하다",
"to check"
],
[
"주문(을) 하다",
"to order"
],
[
"택배",
"package, parcel delivery"
],
[
"몰래",
"secretly, without others knowing"
],
[
"경비실",
"security office (of an apartment)"
],
[
"상자",
"box"
],
[
"숨기다",
"to hide"
],
[
"장식하다",
"to decorate"
],
[
"크리스마스 양말",
"Christmas stocking"
],
[
"잊어버리다",
"to forget"
],
[
"급하게",
"in a hurry"
],
[
"마트",
"supermarket"
],
[
"넣다",
"to put in"
],
[
"-기 때문에",
"because"
],
[
"포장하다",
"to wrap"
],
[
"안 보이는 곳",
"a place where it can't be seen"
],
[
"연말 모임",
"year-end party"
],
[
"혼자",
"alone, by oneself"
],
[
"잠옷",
"pajamas"
],
[
"-(으)ㄴ 채로",
"while still (in a state)"
],
[
"열어 보다",
"to open (and look)"
],
[
"산타 할아버지",
"Santa Claus"
]
],
"p": [
{
"e": "-(으)려고 (in order to)",
"s": "그래서 민지 어머니가 아이들한테 주려고 쇼핑몰에 크리스마스 선물을 사러 갔어요.",
"v": "F9JEuWN_z9s",
"t": "S031 제리는 오늘 비가 오는데 밖에서 축구를 해서 제리옷이 다 젖었어요",
"ev": "토니한테 주려고 과일을 샀는데 토니 사촌동생들이 과일을 다 먹었어요."
},
{
"e": "V-는 걸 잊어버렸어요 (forgot to do)",
"s": "어머니가 크리스마스 양말을 사는 걸 잊어버렸어요.",
"v": "2-1Dyagoneg",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 2/2)",
"ev": "그런데 할아버지가 과일 사는 걸 자꾸 잊어버려요."
},
{
"e": "-기 때문에 (because)",
"s": "노트북을 넣어야 하기 때문에 큰 걸로 샀어요.",
"v": "xZN67cYyIQs",
"t": "S040 제리가 앉을 수 있게 아버지가 가방을 뒷자석으로 옮겼어요",
"ev": "제리가 어려서 칼질을 잘 못하기 때문에 제리가 쉽게 먹을 수 있게 아버지가 스테이크를 잘라줬어요."
},
{
"e": "-(으)ㄴ 채로 (while still ~)",
"s": "가족들이 오전 9시에 일어나서 잠옷을 입은 채로 다 같이 크리스마스 선물을 열어 봤어요."
}
]
},
"고개를 숙이고 걷다가 고개를 드니까 앞에 노을이 보였어요 1": {
"s": [
[
"“우리 이제 그만하자”",
"Tina: Let's stop this now."
],
[
"티나가 심각한 목소리로 말했어요.",
"Tina said in a serious voice."
],
[
"“무슨 말이야?”",
"Minji: What do you mean?",
"Minji: What words are those?"
],
[
"“헤어지자고 (말했잖아)”",
"Tina: I said let's break up.",
"Tina: Let's break up, (I said, didn't I)."
],
[
"30분 전에 민지가 티나하고 헤어졌어요.",
"Minji and Tina broke up thirty minutes ago.",
"Thirty minutes ago, Minji broke up with Tina."
],
[
"고개를 숙이고 걷다가 고개를 드니까 앞에 노을이 보였어요.",
"She was walking with her head down, and when she looked up, she saw the sunset in front of her.",
"While walking with her head bowed, when she raised her head, the sunset was seen ahead."
],
[
"해가 지고 있었어요.",
"The sun was setting."
],
[
"“아… 해도 지고, 사랑도 지는구나”",
"Minji: Ah... the sun is setting, and so is my love.",
"Minji: Ah... the sun sets, and love sets too, I see."
],
[
"티나와의 지난 추억들이 생각났어요.",
"She remembered her past memories with Tina.",
"The past memories with Tina came to mind."
],
[
"특히 작년 새해 첫날에 바다에 해돋이를 보러 간 날이 생각났어요.",
"She especially remembered the day they went to the sea to see the sunrise on New Year's Day last year.",
"Especially, the day they went to the sea to see the sunrise on the first day of the new year last year came to mind."
],
[
"그때 해가 뜨는 모습을 보면서 영원히 헤어지지 말자고 맹세했던 기억도 났어요.",
"She also remembered how, while watching the sun rise, they promised never to break up.",
"The memory of vowing, while watching the sun rising at that time, \"Let's never break up, forever\" also came back."
]
],
"w": [
[
"그만하다",
"to stop (doing something)"
],
[
"심각하다",
"to be serious"
],
[
"목소리",
"voice"
],
[
"무슨 말이야?",
"What do you mean?"
],
[
"헤어지다",
"to break up"
],
[
"-잖아",
"you know, didn't I"
],
[
"고개를 숙이다",
"to bow one's head"
],
[
"걷다",
"to walk"
],
[
"-다가",
"while doing ~ (and then)"
],
[
"고개를 들다",
"to raise one's head"
],
[
"노을",
"sunset glow"
],
[
"해가 지다",
"the sun sets"
],
[
"사랑이 지다",
"love fades away"
],
[
"-는구나",
"oh, I see (realizing)"
],
[
"추억",
"memory (good times)"
],
[
"생각나다",
"to come to mind, to remember"
],
[
"특히",
"especially"
],
[
"작년",
"last year"
],
[
"새해 첫날",
"New Year's Day"
],
[
"바다",
"sea, beach"
],
[
"해돋이",
"sunrise"
],
[
"해가 뜨다",
"the sun rises"
],
[
"모습",
"the look, the sight"
],
[
"영원히",
"forever"
],
[
"맹세하다",
"to vow, to swear"
],
[
"기억이 나다",
"to remember"
]
],
"p": [
{
"e": "-자고 (let's ~, said)",
"s": "“헤어지자고 (말했잖아)”",
"v": "rjdRDbSmaL8",
"t": "내가 이제 그만하자고 하니까 무슨 말이냐고 묻는 거야.",
"ev": "그래서 헤어지자는 말이라고 하니까 한참동안 아무 말도 못하더라."
},
{
"e": "-다가 (while doing ~, then)",
"s": "고개를 숙이고 걷다가 고개를 드니까 앞에 노을이 보였어요.",
"v": "6C2cyqF93mY",
"t": "토니가 배고프다고 빵집에 가자는 거예요",
"ev": "어찌저찌해서 아침 먹고 나서 학교에 가다가 토니를 만났어요."
},
{
"e": "-는구나 (oh, I see that ~)",
"s": "“아… 해도 지고, 사랑도 지는구나”"
},
{
"e": "N이/가 생각났어요 (N came to mind)",
"s": "특히 작년 새해 첫날에 바다에 해돋이를 보러 간 날이 생각났어요."
}
]
},
"돈이 없어서 싼 모자밖에 안 사요 1": {
"s": [
[
"민지가 예쁜 모자를 모아요.",
"Minji collects pretty hats."
],
[
"그래서 모자를 많이 사요.",
"So she buys a lot of hats."
],
[
"그렇지만 비싼 모자는 안 사요.",
"But she doesn't buy expensive hats."
],
[
"돈이 없어서 싼 모자밖에 안 사요.",
"She doesn't have money, so she only buys cheap hats.",
"Because she has no money, she buys nothing but cheap hats."
],
[
"민지가 빨간 모자가 10개 있어요.",
"Minji has ten red hats.",
"Minji, red hats, there are ten."
],
[
"검은 모자도 10개 있어요.",
"She also has ten black hats."
],
[
"그런데 파란 모자는 한 개밖에 없어요.",
"But she only has one blue hat.",
"But blue hats, there is nothing but one."
],
[
"노란 모자도 한 개밖에 없어요.",
"She only has one yellow hat, too.",
"Yellow hats too, there is nothing but one."
]
],
"w": [
[
"예쁘다 / 예쁜",
"to be pretty / pretty"
],
[
"모자",
"hat, cap"
],
[
"모으다",
"to collect"
],
[
"많이",
"a lot"
],
[
"그렇지만",
"but"
],
[
"비싸다 / 비싼",
"to be expensive / expensive"
],
[
"싸다 / 싼",
"to be cheap / cheap"
],
[
"돈",
"money"
],
[
"밖에 + 부정",
"only (with a negative)"
],
[
"빨갛다 / 빨간",
"to be red / red"
],
[
"검다 / 검은",
"to be black / black"
],
[
"파랗다 / 파란",
"to be blue / blue"
],
[
"노랗다 / 노란",
"to be yellow / yellow"
],
[
"-개",
"(counter for things)"
],
[
"그런데",
"but, by the way"
]
],
"p": [
{
"e": "N밖에 안 사요 (buys only N)",
"s": "돈이 없어서 싼 모자밖에 안 사요.",
"v": "XlV9SaarDqI",
"t": "민수가 오늘 아침을 조금밖에 안 먹었어요 (Part 1/2)",
"ev": "아침을 조금밖에 안 먹어서 점심 때 배가 고팠어요."
},
{
"e": "N밖에 없어요 (has only N)",
"s": "그런데 파란 모자는 한 개밖에 없어요.",
"v": "N0S2GY1TdA0",
"t": "돈이 2천원 밖에 없었어요 (Part 1/2)",
"ev": "그런데 편의점에 김치김밥밖에 없었어요."
},
{
"e": "예쁜/비싼/싼 + N (adjective + noun)",
"s": "민지가 예쁜 모자를 모아요."
}
]
},
"민지가 맑은 날에만 등산 가요 1": {
"s": [
[
"민지가 등산을 좋아해요.",
"Minji likes hiking."
],
[
"그래서 매주 토요일에 등산을 가요.",
"So she goes hiking every Saturday."
],
[
"보통 낮은 산에 가요.",
"She usually goes to low mountains."
],
[
"높은 산에는 힘들어서 안 가요.",
"She doesn't go to high mountains because they're too hard.",
"To high mountains, because it's hard, she doesn't go."
],
[
"남산은 낮은 산이에요.",
"Namsan is a low mountain."
],
[
"한라산은 높은 산이에요.",
"Hallasan is a high mountain."
],
[
"민지가 맑은 날에만 등산 가요.",
"Minji goes hiking only on clear days."
],
[
"흐린 날에는 등산 안 가요.",
"She doesn't go hiking on cloudy days."
],
[
"오늘 날씨가 맑았어요.",
"The weather was clear today."
],
[
"그래서 등산을 갔어요.",
"So she went hiking."
],
[
"큰 가방을 멨어요.",
"She carried a big backpack.",
"She wore a big bag on her back."
],
[
"그리고 편의점에서 작은 생수를 세 병 샀어요.",
"And she bought three small bottles of water at a convenience store.",
"And at a convenience store, she bought small bottled water, three bottles."
]
],
"w": [
[
"등산",
"hiking"
],
[
"등산(을) 가다",
"to go hiking"
],
[
"매주",
"every week"
],
[
"토요일",
"Saturday"
],
[
"보통",
"usually"
],
[
"낮다 / 낮은",
"to be low / low"
],
[
"높다 / 높은",
"to be high / high"
],
[
"산",
"mountain"
],
[
"힘들다",
"to be hard, to be tiring"
],
[
"남산",
"Namsan (a small mountain in Seoul)"
],
[
"한라산",
"Hallasan (a big mountain on Jeju Island)"
],
[
"맑다 / 맑은",
"to be clear / clear (weather)"
],
[
"흐리다 / 흐린",
"to be cloudy / cloudy"
],
[
"날",
"day"
],
[
"-에만",
"only on, only at"
],
[
"날씨",
"weather"
],
[
"크다 / 큰",
"to be big / big"
],
[
"가방",
"bag"
],
[
"메다",
"to carry on one's back or shoulder"
],
[
"편의점",
"convenience store"
],
[
"작다 / 작은",
"to be small / small"
],
[
"생수",
"bottled water"
],
[
"병",
"bottle (counter)"
]
],
"p": [
{
"e": "낮은/높은 + N (low / high + noun)",
"s": "남산은 낮은 산이에요.",
"v": "CmU6RSyK35A",
"t": "S026 제가 제일 좋아하는 한국 음식은 떡볶이예요",
"ev": "여의도에는 높은 빌딩이 많아요. 낮은 빌딩은 많이 없어요."
},
{
"e": "N에만 (only on N)",
"s": "민지가 맑은 날에만 등산 가요."
},
{
"e": "가방을 메다 (to carry a bag on your back)",
"s": "큰 가방을 멨어요."
}
]
},
"탄 삼겹살을 먹었어요 1": {
"s": [
[
"민지가 친구들하고 경포대에 놀러 갔어요.",
"Minji went to Gyeongpodae Beach with her friends.",
"Minji went to Gyeongpodae with her friends to have fun."
],
[
"민지가 수영을 못 해서 얕은 물에서 놀았어요.",
"Minji can't swim, so she played in the shallow water.",
"Because Minji couldn't swim, she played in shallow water."
],
[
"티나하고 토니는 수영을 잘 해서 깊은 물에서 수영을 했어요.",
"Tina and Tony are good swimmers, so they swam in the deep water.",
"Tina and Tony swim well, so they swam in deep water."
],
[
"민지가 친구들하고 따로 놀았어요.",
"Minji played apart from her friends.",
"Minji played separately from her friends."
],
[
"친구들이 민지한테 “야, 거기 너무 얕아. 여기로 와” 라고 했어요.",
"Her friends said to Minji, \"Hey, it's too shallow there. Come over here.\""
],
[
"민지가 “안 돼, 거기 너무 깊어. 나 수영 잘 못해” 라고 했어요.",
"Minji said, \"No way, it's too deep there. I'm not a good swimmer.\"",
"Minji said, \"No, it's too deep there. I can't swim well.\""
],
[
"저녁에 삼겹살을 구웠어요.",
"In the evening, they grilled pork belly."
],
[
"그런데 (삼겹살을) 너무 오래 구웠어요.",
"But they grilled it too long."
],
[
"그래서 (삼겹살이) 다 탔어요.",
"So it all got burnt."
],
[
"민지가 “아… 다 탔다.” 라고 말했어요.",
"Minji said, \"Oh... it's all burnt.\""
],
[
"어쩔 수 없이 탄 삼겹살을 먹었어요.",
"They had no choice but to eat the burnt pork belly.",
"With no other way, they ate the burnt pork belly."
],
[
"맛이 없었어요.",
"It didn't taste good."
],
[
"편의점에서 산 소주를 한 잔 마셨어요.",
"She drank a glass of the soju she had bought at the convenience store.",
"She drank one glass of the soju bought at the convenience store."
],
[
"“아~ 시원하다”",
"Minji: Ah, that hits the spot!",
"Minji: Ah, refreshing!"
],
[
"소주 때문에 기분이 좋았어요.",
"The soju put her in a good mood.",
"Because of the soju, her mood was good."
],
[
"저녁을 다 먹고 민지가 기타를 치면서 노래를 불렀어요.",
"After dinner, Minji played the guitar and sang.",
"After finishing dinner, Minji sang a song while playing the guitar."
],
[
"December의 “깊은 밤 슬픈 노래”를 불렀어요.",
"She sang \"Deep Night, Sad Song\" by December."
],
[
"노래가 끝났어요.",
"The song ended."
],
[
"그런데 민지 앞에 어떤 여자들이 두 명 있었어요.",
"Then she noticed two women standing in front of her.",
"But in front of Minji, there were some women, two of them."
],
[
"한 여자는 머리가 길고 다른 여자는 머리가 짧았어요.",
"One woman had long hair, and the other had short hair.",
"One woman's hair was long, and the other woman's hair was short."
],
[
"짧은 머리 여자가 박수를 쳤어요.",
"The woman with short hair clapped."
],
[
"긴 머리 여자가 물었어요.",
"The woman with long hair asked a question."
],
[
"“방금 부른 노래 이름이 뭐예요?”",
"Long-haired woman: What's the name of the song you just sang?",
"Long-haired woman: The song you just sang, what is its name?"
],
[
"긴 머리 여자가 민지한테 민지가 부른 노래 이름을 물었어요.",
"The long-haired woman asked Minji the name of the song she had sung.",
"The long-haired woman asked Minji the name of the song Minji sang."
],
[
"민지가 “December의 ‘깊은 밤 슬픈 노래’예요.”라고 대답했어요.",
"Minji answered, \"It's 'Deep Night, Sad Song' by December.\""
],
[
"민지가 그 여자들하고 10분 정도 한국말로 이야기했어요.",
"Minji talked with the women in Korean for about ten minutes."
],
[
"그런데 갑자기 속이 안 좋았어요.",
"But suddenly she felt sick to her stomach.",
"But suddenly her stomach was not good."
],
[
"그래서 화장실에 갔어요.",
"So she went to the bathroom."
],
[
"그리고 토했어요.",
"And she threw up."
],
[
"아까 먹은 삼겹살을 다 토했어요.",
"She threw up all the pork belly she had eaten earlier.",
"She threw up all of the pork belly eaten earlier."
],
[
"아까 마신 소주를 다 토했어요.",
"She threw up all the soju she had drunk earlier.",
"She threw up all of the soju drunk earlier."
]
],
"w": [
[
"경포대",
"Gyeongpodae (a beach in Gangneung)"
],
[
"놀러 가다",
"to go somewhere to have fun"
],
[
"수영",
"swimming"
],
[
"얕다 / 얕은",
"to be shallow / shallow"
],
[
"깊다 / 깊은",
"to be deep / deep"
],
[
"물",
"water"
],
[
"따로",
"separately, apart"
],
[
"삼겹살",
"pork belly"
],
[
"굽다",
"to grill"
],
[
"오래",
"for a long time"
],
[
"타다",
"to burn"
],
[
"어쩔 수 없이",
"with no choice"
],
[
"맛이 없다",
"to taste bad"
],
[
"소주",
"soju"
],
[
"잔",
"glass, cup"
],
[
"시원하다",
"to be refreshing, to hit the spot"
],
[
"기분이 좋다",
"to feel good"
],
[
"기타를 치다",
"to play the guitar"
],
[
"노래를 부르다",
"to sing a song"
],
[
"끝나다",
"to end"
],
[
"머리가 길다 / 짧다",
"to have long / short hair"
],
[
"박수를 치다",
"to clap"
],
[
"방금",
"just now"
],
[
"대답하다",
"to answer"
],
[
"갑자기",
"suddenly"
],
[
"속이 안 좋다",
"to feel sick to one's stomach"
],
[
"토하다",
"to throw up"
],
[
"아까",
"earlier"
]
],
"p": [
{
"e": "얕다 / 깊다 (shallow / deep)",
"s": "민지가 수영을 못 해서 얕은 물에서 놀았어요."
},
{
"e": "어쩔 수 없이 (with no choice)",
"s": "어쩔 수 없이 탄 삼겹살을 먹었어요."
},
{
"e": "먹은 N (the N someone ate)",
"s": "아까 먹은 삼겹살을 다 토했어요.",
"v": "_WGhGcOhUEI",
"t": "아니거든, 바삭하거든! (Part 2/2)",
"ev": "제리가 화장실에 가서 먹은 걸 다 토해냈어요."
},
{
"e": "속이 안 좋다 (to feel sick to your stomach)",
"s": "그런데 갑자기 속이 안 좋았어요.",
"v": "My0sj9RZ5g4",
"t": "비가 와서 그런지 파전이 더 맛있었어요",
"ev": "밥을 빨리 먹어서 그런지 속이 안 좋아요."
}
]
},
"30분만 더 가면 돼요 1": {
"s": [
[
"라나: 안녕하세요. 수고하십니다.",
"Rana: Hello. Keep it up!",
"Rana: Hello. You are working hard."
],
[
"윤주: 네, 수고하십니다.",
"Yunju: Hi, you too!",
"Yunju: Yes, you are working hard."
],
[
"라나: 정상까지 얼마나 걸려요?",
"Rana: How long does it take to get to the top?",
"Rana: Up to the top, how long does it take?"
],
[
"윤주: 30분만 더 가면 돼요.",
"Yunju: You just need to go 30 more minutes.",
"Yunju: If you go only 30 more minutes, that's it."
],
[
"라나: 약수터가 어디에 있어요?",
"Rana: Where is the mineral spring?"
],
[
"윤주: 10분 정도만 더 가면 있어요.",
"Yunju: It's only about 10 more minutes from here.",
"Yunju: If you go only about 10 more minutes, it's there."
],
[
"한국말 잘 하시네요. 어디서 오셨어요?",
"Yunju: Oh, you speak Korean well! Where are you from?",
"Yunju: You do Korean well! Where did you come from?"
],
[
"라나: 아랍에미리트에서 왔어요.",
"Rana: I'm from the UAE.",
"Rana: I came from the United Arab Emirates."
]
],
"w": [
[
"등산",
"hiking"
],
[
"수고하다",
"to work hard"
],
[
"수고하십니다",
"a greeting to people who are working or hiking"
],
[
"정상",
"top, summit"
],
[
"-까지",
"to, up to"
],
[
"얼마나",
"how long, how much"
],
[
"걸리다",
"to take (time)"
],
[
"30분",
"30 minutes"
],
[
"-만",
"only, just"
],
[
"더",
"more"
],
[
"가면 돼요",
"you just need to go"
],
[
"약수터",
"mineral spring"
],
[
"어디에",
"where"
],
[
"정도",
"about"
],
[
"한국말",
"Korean (language)"
],
[
"잘 하다",
"to do well, be good at"
],
[
"-시네요",
"oh, you ~! (polite)"
],
[
"어디서",
"from where"
],
[
"오셨어요",
"came (polite)"
],
[
"아랍에미리트",
"the UAE"
],
[
"-에서 왔어요",
"came from ~, is from ~"
]
],
"p": [
{
"e": "수고하십니다 (a friendly greeting to people working or hiking)",
"s": "라나: 안녕하세요. 수고하십니다."
},
{
"e": "N까지 얼마나 걸려요? (How long does it take to get to N?)",
"s": "라나: 정상까지 얼마나 걸려요?"
},
{
"e": "-(으)면 돼요 (you just need to ~)",
"s": "윤주: 30분만 더 가면 돼요.",
"v": "c2iIca8ocYs",
"t": "식당 한국어",
"ev": "이거 누르시면 돼요."
},
{
"e": "N에서 왔어요 (I'm from N)",
"s": "라나: 아랍에미리트에서 왔어요."
}
]
},
"2개는 여기서 먹을게요 1": {
"s": [
[
"라나: 안녕하세요. 이거 어떻게 팔아요?",
"Rana: Hello. How much are these?",
"Rana: Hello. How do you sell this?"
],
[
"상인: 2개 5천원이에요.",
"Vendor: Two for 5,000 won.",
"Vendor: 2 pieces are 5,000 won."
],
[
"라나: 혹시 여기 돼지고기 들어가요?",
"Rana: By any chance, is there any pork in these?",
"Rana: By any chance, does pork go in here?"
],
[
"상인: 아니요. 안 들어가요.",
"Vendor: No, there isn't.",
"Vendor: No. It doesn't go in."
],
[
"라나: 그럼 4개 주세요. 2개는 포장 주시고요. 2개는 여기서 먹을게요.",
"Rana: Then I'll have four, please. Two to go, and I'll eat two here.",
"Rana: Then please give me 4. Two, please give as takeout. Two, I'll eat here."
],
[
"상인: 네, 여기 있습니다.",
"Vendor: Sure, here you go.",
"Vendor: Yes, here they are."
],
[
"라나: 여기 카드 돼요?",
"Rana: Do you take cards here?",
"Rana: Here, does a card work?"
],
[
"상인: 카드는 안 되고, 현금만 돼요. 계좌 이체도 돼요.",
"Vendor: No cards, only cash. A bank transfer is fine too.",
"Vendor: Card doesn't work, and only cash works. Bank transfer works too."
],
[
"라나: 현금 드릴게요.",
"Rana: I'll pay in cash.",
"Rana: I'll give you cash."
]
],
"w": [
[
"시장",
"market"
],
[
"이거",
"this"
],
[
"어떻게",
"how"
],
[
"팔다",
"to sell"
],
[
"상인",
"vendor, seller"
],
[
"-개",
"(counter for things)"
],
[
"5천원",
"5,000 won"
],
[
"혹시",
"by any chance"
],
[
"돼지고기",
"pork"
],
[
"들어가다",
"to go in, be in (food)"
],
[
"그럼",
"then"
],
[
"주세요",
"please give me"
],
[
"포장",
"takeout, packing to go"
],
[
"여기서",
"here"
],
[
"먹을게요",
"I'll eat"
],
[
"여기 있습니다",
"here you are"
],
[
"카드",
"(credit) card"
],
[
"되다",
"to work, be accepted"
],
[
"현금",
"cash"
],
[
"-만",
"only"
],
[
"계좌 이체",
"bank transfer"
],
[
"드릴게요",
"I'll give (polite)"
]
],
"p": [
{
"e": "이거 어떻게 팔아요? (How much is this? / How do you sell this?)",
"s": "라나: 안녕하세요. 이거 어떻게 팔아요?"
},
{
"e": "혹시 (by any chance)",
"s": "라나: 혹시 여기 돼지고기 들어가요?",
"v": "BO1kS1nceV0",
"t": "귀신 (Ghost) 8",
"ev": "아주머니: \"혹시 그 여자 빨간 목도리 하고 있었어요?\" 민우: \"네, 맞아요.\""
},
{
"e": "카드 돼요? (Do you take cards?)",
"s": "라나: 여기 카드 돼요?"
},
{
"e": "-(으)ㄹ게요 (I'll ~)",
"s": "라나: 현금 드릴게요.",
"v": "c2iIca8ocYs",
"t": "식당 한국어",
"ev": "계산할게요."
}
]
},
"수진이가 하늘이한테 분유를 먹여요 1": {
"s": [
[
"하늘이가 울어요.",
"Haneul is crying."
],
[
"수진이가 하늘이한테 분유를 먹여요.",
"Sujin feeds Haneul formula.",
"Sujin gives formula to Haneul to eat."
],
[
"하늘이가 분유를 먹어요.",
"Haneul drinks his formula.",
"Haneul eats the formula."
],
[
"저녁에 제이크가 집에 와요.",
"In the evening, Jake comes home."
],
[
"제이크: “하늘이 분유 먹였어?”",
"Jake: \"Did you feed Haneul?\"",
"Jake: \"Did you give Haneul his formula to eat?\""
],
[
"수진: “응, 먹였어.”",
"Sujin: \"Yeah, I did.\"",
"Sujin: \"Yeah, I fed him.\""
],
[
"제이크: “기저귀는 갈았어?”",
"Jake: \"And did you change his diaper?\""
],
[
"수진: “아니, 아직.”",
"Sujin: \"No, not yet.\""
],
[
"제이크가 기저귀를 갈아요.",
"Jake changes the diaper."
],
[
"하늘이가 분유를 먹었어요.",
"Haneul had his formula.",
"Haneul ate the formula."
],
[
"기저귀도 갈았어요.",
"His diaper was changed too.",
"The diaper, too, they changed."
],
[
"그런데 하늘이가 또 울어요!",
"But Haneul is crying again!"
],
[
"새벽 세 시예요.",
"It's three in the morning."
],
[
"하늘이가 울어요.",
"Haneul is crying."
],
[
"제이크: “왜 울어?”",
"Jake: \"Why is he crying?\""
],
[
"수진: “배고픈 것 같아.”",
"Sujin: \"I think he's hungry.\"",
"Sujin: \"It seems he's hungry.\""
],
[
"제이크가 분유를 먹여요.",
"Jake feeds him formula."
],
[
"수진: “하늘이가 똥 싼 것 같아.”",
"Sujin: \"I think Haneul pooped.\"",
"Sujin: \"It seems Haneul did a poop.\""
],
[
"제이크가 기저귀를 갈아요.",
"Jake changes the diaper."
],
[
"그런데 하늘이가 또 울어요!",
"But Haneul cries again!"
],
[
"제이크: “졸린 것 같아.”",
"Jake: \"I think he's sleepy.\"",
"Jake: \"It seems he's sleepy.\""
],
[
"제이크가 하늘이를 안아요.",
"Jake holds Haneul in his arms."
],
[
"하늘이가 자요.",
"Haneul falls asleep.",
"Haneul sleeps."
],
[
"제이크가 하늘이를 재웠어요.",
"Jake put Haneul to sleep."
],
[
"아침 여섯 시예요.",
"It's six in the morning."
],
[
"하늘이가 일어나요.",
"Haneul wakes up."
],
[
"제이크가 울어요.",
"Jake cries."
],
[
"제이크: “나도 졸려요…”",
"Jake: \"I'm sleepy too...\""
],
[
"장모님: “제이크 씨, 하늘이 잘 먹어요?”",
"Mother-in-law: \"Jake, is Haneul eating well?\""
],
[
"제이크: “네, 잘 먹어요.”",
"Jake: \"Yes, he eats well.\""
],
[
"장모님: “하루에 몇 번 먹어요?”",
"Mother-in-law: \"How many times a day does he eat?\""
],
[
"제이크: “여덟 번 먹어요.”",
"Jake: \"Eight times.\"",
"Jake: \"He eats eight times.\""
],
[
"장모님: “밤에 잘 자요?”",
"Mother-in-law: \"Does he sleep well at night?\""
],
[
"제이크: “아니요, 잘 못 자요.”",
"Jake: \"No, he doesn't sleep well.\"",
"Jake: \"No, he can't sleep well.\""
],
[
"“밤에 많이 울어요.”",
"Jake: \"He cries a lot at night.\""
],
[
"장모님: “제이크 씨는요? 잤어요?”",
"Mother-in-law: \"And you, Jake? Did you get any sleep?\"",
"Mother-in-law: \"What about Jake? Did you sleep?\""
],
[
"제이크: “아니요… 못 잤어요.”",
"Jake: \"No... I couldn't sleep.\""
],
[
"장모님: “내일 내가 갈게요.”",
"Mother-in-law: \"I'll come over tomorrow.\"",
"Mother-in-law: \"Tomorrow, I will go.\""
],
[
"“제이크 씨는 자요.”",
"Mother-in-law: \"You get some sleep, Jake.\"",
"Mother-in-law: \"As for Jake, sleep.\""
],
[
"제이크: “감사합니다!”",
"Jake: \"Thank you!\""
],
[
"제이크랑 수진이가 병원에 갔어요.",
"Jake and Sujin went to the hospital."
],
[
"하늘이가 주사를 맞으러 갔어요.",
"Haneul went to get a shot."
],
[
"의사: “하늘이 몸무게가 4킬로예요.”",
"Doctor: \"Haneul weighs 4 kilos.\"",
"Doctor: \"Haneul's weight is 4 kilos.\""
],
[
"“잘 크고 있어요.”",
"Doctor: \"He's growing well.\""
],
[
"의사: “분유 하루에 몇 번 먹여요?”",
"Doctor: \"How many times a day do you feed him formula?\""
],
[
"제이크: “여덟 번 먹여요.”",
"Jake: \"I feed him eight times.\""
],
[
"하늘이가 주사를 맞았어요.",
"Haneul got a shot."
],
[
"하늘이가 울어요.",
"Haneul cries."
],
[
"수진이도 제이크도 울어요.",
"Sujin cries, and Jake cries too.",
"Sujin too, Jake too, they cry."
]
],
"w": [
[
"울다",
"to cry"
],
[
"분유",
"baby formula"
],
[
"먹이다",
"to feed"
],
[
"저녁",
"evening"
],
[
"기저귀",
"diaper"
],
[
"(기저귀를) 갈다",
"to change (a diaper)"
],
[
"아직",
"not yet"
],
[
"-도",
"also, too"
],
[
"또",
"again"
],
[
"새벽",
"very early morning"
],
[
"배고프다",
"to be hungry"
],
[
"똥(을) 싸다",
"to poop"
],
[
"졸리다",
"to be sleepy"
],
[
"안다",
"to hold, hug"
],
[
"재우다",
"to put to sleep"
],
[
"일어나다",
"to wake up"
],
[
"장모님",
"mother-in-law (wife's mother)"
],
[
"하루에",
"per day, a day"
],
[
"몇 번",
"how many times"
],
[
"여덟 번",
"eight times"
],
[
"잘 못 자요",
"can't sleep well"
],
[
"-는요?",
"what about ~?"
],
[
"갈게요",
"I'll go / I'll come"
],
[
"병원",
"hospital"
],
[
"주사를 맞다",
"to get a shot"
],
[
"의사",
"doctor"
],
[
"몸무게",
"weight"
],
[
"크다",
"to grow"
],
[
"-랑",
"and, with"
]
],
"p": [
{
"e": "먹여요 (feeds)",
"s": "수진이가 하늘이한테 분유를 먹여요."
},
{
"e": "-(으)ㄴ 것 같아(요) (I think ~ / it seems ~)",
"s": "수진: “배고픈 것 같아.”",
"v": "NefAkDv8NCk",
"t": "아기가 배가 고픈 것 같아요 (Part 1/2)",
"ev": "아기가 배가 고픈 것 같아요."
},
{
"e": "N는요? (What about N?)",
"s": "장모님: “제이크 씨는요? 잤어요?”"
},
{
"e": "-(으)러 갔어요 (went to do ~)",
"s": "하늘이가 주사를 맞으러 갔어요.",
"v": "JgfK_Ygj4RM",
"t": "민수가 수영을 할 수 있어요 (Part 1/2)",
"ev": "그래서 민지가 영어 선생님한테 수영을 배우러 갔어요."
}
]
},
"아기가 배가 고픈 것 같아요 1": {
"s": [
[
"아기가 울어요.",
"The baby is crying."
],
[
"아기가 배가 고픈 것 같아요.",
"The baby seems hungry.",
"It seems the baby's stomach is hungry."
],
[
"그래서 엄마가 아기한테 분유를 먹였어요.",
"So Mom fed the baby formula.",
"So Mom gave formula to the baby to eat."
],
[
"이제 아기가 안 울어요.",
"Now the baby isn't crying."
],
[
"그런데 아기가 다시 울어요.",
"But the baby is crying again."
],
[
"이번에는 아기가 똥(을) 싼 것 같아요.",
"This time, it seems the baby pooped."
],
[
"그래서 엄마가 아기 기저귀를 갈았어요.",
"So Mom changed the baby's diaper."
],
[
"이제 아기가 기분이 좋은 것 같아요.",
"Now the baby seems happy.",
"Now it seems the baby's mood is good."
]
],
"w": [
[
"아기",
"baby"
],
[
"울다",
"to cry"
],
[
"배가 고프다",
"to be hungry"
],
[
"-(으)ㄴ 것 같아요",
"it seems, I think"
],
[
"엄마",
"mom"
],
[
"분유",
"baby formula"
],
[
"먹이다",
"to feed"
],
[
"이제",
"now"
],
[
"다시",
"again"
],
[
"이번에는",
"this time"
],
[
"똥",
"poop"
],
[
"싸다",
"to poop, pee"
],
[
"기저귀",
"diaper"
],
[
"갈다",
"to change"
],
[
"기분이 좋다",
"to feel good, be happy"
]
],
"p": [
{
"e": "배가 고픈 것 같아요 (seems hungry)",
"s": "아기가 배가 고픈 것 같아요.",
"r": 1
},
{
"e": "N한테 분유를 먹였어요 (fed N formula)",
"s": "그래서 엄마가 아기한테 분유를 먹였어요.",
"r": 1
},
{
"e": "기저귀를 갈다 (to change a diaper)",
"s": "그래서 엄마가 아기 기저귀를 갈았어요.",
"r": 1
},
{
"e": "기분이 좋은 것 같아요 (seems happy)",
"s": "이제 아기가 기분이 좋은 것 같아요.",
"r": 2
}
]
},
"귀신 1": {
"s": [
[
"작년 여름에 비 오는 날이었어요.",
"It was a rainy day last summer.",
"Last summer, it was a day when it rained."
],
[
"민우가 택시 기사인데, 그날은 손님이 너무 없었어요.",
"Minwoo is a taxi driver, and that day he had hardly any passengers.",
"Minwoo is a taxi driver, and that day, there were too few customers."
],
[
"그런데 새벽 한 시쯤에 망우리 공원 근처에서 어떤 여자가 손을 흔들었어요.",
"Then, around 1 a.m., near Mangu-ri Park, a woman waved her hand."
],
[
"비가 오는데 그 여자가 우산을 안 들고 있었어요.",
"It was raining, but the woman wasn't holding an umbrella.",
"It was raining, and that woman was not holding an umbrella."
],
[
"그 여자가 택시에 탔어요.",
"The woman got into the taxi."
],
[
"그리고 뒷좌석에 앉았어요.",
"And she sat in the back seat."
],
[
"민우가 백미러로 여자를 봤어요.",
"Minwoo looked at her in the rear-view mirror.",
"Minwoo saw the woman through the rear-view mirror."
],
[
"여름인데 여자가 빨간 목도리를 하고 있었어요.",
"It was summer, but she was wearing a red scarf.",
"It's summer, and the woman was wearing a red scarf."
],
[
"화장을 하지 않았는데 얼굴이 아주 하얬어요.",
"She wasn't wearing makeup, but her face was very white.",
"She didn't do makeup, but her face was very white."
],
[
"립스틱을 바르지 않았는데 입술이 빨갰어요.",
"She wasn't wearing lipstick, but her lips were red.",
"She didn't put on lipstick, but her lips were red."
],
[
"우산을 들고 있지 않았는데 머리카락이 젖지 않았어요.",
"She wasn't holding an umbrella, but her hair wasn't wet.",
"She was not holding an umbrella, but her hair didn't get wet."
],
[
"“어디로 갈까요?”",
"Minwoo: \"Where to?\"",
"Minwoo: \"Where shall I go?\""
],
[
"여자가 대답하지 않았어요.",
"The woman didn't answer."
]
],
"w": [
[
"귀신",
"ghost"
],
[
"작년",
"last year"
],
[
"여름",
"summer"
],
[
"비가 오다",
"to rain"
],
[
"택시 기사",
"taxi driver"
],
[
"손님",
"customer, passenger"
],
[
"새벽",
"very early morning"
],
[
"-쯤",
"around, about"
],
[
"공원",
"park"
],
[
"근처",
"near"
],
[
"어떤",
"a certain, some"
],
[
"손을 흔들다",
"to wave"
],
[
"우산",
"umbrella"
],
[
"들다",
"to hold"
],
[
"타다",
"to get in"
],
[
"뒷좌석",
"back seat"
],
[
"앉다",
"to sit"
],
[
"백미러",
"rear-view mirror"
],
[
"목도리",
"scarf"
],
[
"화장",
"makeup"
],
[
"하얗다",
"to be white"
],
[
"립스틱을 바르다",
"to put on lipstick"
],
[
"입술",
"lips"
],
[
"빨갛다",
"to be red"
],
[
"머리카락",
"hair"
],
[
"젖다",
"to get wet"
],
[
"-(으)ㄹ까요?",
"shall I ~?"
],
[
"대답하다",
"to answer"
]
],
"p": [
{
"e": "N인데 (is N, and ~)",
"s": "민우가 택시 기사인데, 그날은 손님이 너무 없었어요.",
"r": 1
},
{
"e": "N(으)로 (through, by means of)",
"s": "민우가 백미러로 여자를 봤어요.",
"r": 1
},
{
"e": "-고 있었어요 (was wearing / was ~ing)",
"s": "여름인데 여자가 빨간 목도리를 하고 있었어요.",
"r": 2
},
{
"e": "-지 않았는데 (didn't ~, but)",
"s": "화장을 하지 않았는데 얼굴이 아주 하얬어요.",
"r": 2
}
]
},
"귀신 2": {
"s": [
[
"여자가 눈도 깜빡이지 않았어요.",
"The woman didn't even blink.",
"The woman didn't blink even her eyes."
],
[
"이상했어요.",
"It was strange."
],
[
"“손님? 어디로 갈까요?”",
"Minwoo: \"Ma'am? Where would you like to go?\"",
"Minwoo: \"Customer? Where shall I go?\""
],
[
"민우가 다시 물었어요.",
"Minwoo asked again."
],
[
"여자가 아주 작은 목소리로 주소를 말했어요.",
"The woman said an address in a very small voice.",
"The woman, with a very small voice, said the address."
],
[
"목소리가 잘 들리지 않았어요.",
"Her voice was hard to hear.",
"The voice wasn't heard well."
],
[
"민우가 또 물었어요.",
"Minwoo asked once more."
],
[
"“손님, 다시 한 번 말해 주세요.”",
"Minwoo: \"Ma'am, could you say it one more time?\"",
"Minwoo: \"Customer, please say it again one time.\""
],
[
"여자가 말했어요.",
"The woman said,"
],
[
"“성수동 행복 아파트로 가 주세요.”",
"\"Please go to Haengbok Apartments in Seongsu-dong.\""
],
[
"그런데 갑자기 백미러에 여자가 보이지 않았어요.",
"But suddenly, he couldn't see the woman in the rear-view mirror.",
"But suddenly, in the rear-view mirror, the woman wasn't seen."
],
[
"민우가 뒤를 돌아보니까 그 여자가 있었어요.",
"When Minwoo turned around, the woman was there.",
"Minwoo looked back, and that woman was there."
],
[
"심장이 쿵쿵 빨리 뛰었어요.",
"His heart pounded fast.",
"His heart beat fast, thump-thump."
],
[
"손이 떨렸어요.",
"His hands shook."
],
[
"소름이 돋았어요.",
"He got goosebumps."
],
[
"민우가 더 이상 (뒤를) 돌아보지 않았어요.",
"Minwoo didn't look back anymore."
],
[
"‘뭐지? 귀신인가?’ 하고 속으로 생각했어요.",
"\"What is this? Is she a ghost?\" he thought to himself.",
"\"What is it? Is it a ghost?\" he thought inside."
],
[
"민우가 더 이상 아무 말도 하지 않고 성수동까지 달렸어요.",
"Without saying another word, Minwoo drove all the way to Seongsu-dong.",
"Minwoo, not saying any word anymore, ran to Seongsu-dong."
]
],
"w": [
[
"눈",
"eye"
],
[
"깜빡이다",
"to blink"
],
[
"이상하다",
"to be strange"
],
[
"다시",
"again"
],
[
"묻다",
"to ask"
],
[
"작은 목소리",
"a small voice"
],
[
"주소",
"address"
],
[
"들리다",
"to be heard"
],
[
"또",
"again"
],
[
"다시 한 번",
"one more time"
],
[
"-아/어 주세요",
"please ~"
],
[
"갑자기",
"suddenly"
],
[
"보이다",
"to be seen"
],
[
"뒤를 돌아보다",
"to look back"
],
[
"심장",
"heart"
],
[
"쿵쿵",
"thump-thump"
],
[
"뛰다",
"to beat, run"
],
[
"떨리다",
"to shake, tremble"
],
[
"소름이 돋다",
"to get goosebumps"
],
[
"더 이상",
"anymore"
],
[
"귀신",
"ghost"
],
[
"-인가?",
"is it ~? (wondering)"
],
[
"속으로",
"to oneself"
],
[
"생각하다",
"to think"
],
[
"아무 말도",
"(not) a word"
],
[
"달리다",
"to drive, run"
]
],
"p": [
{
"e": "-아/어 주세요 (please ~)",
"s": "“손님, 다시 한 번 말해 주세요.”",
"r": 1
},
{
"e": "N(으)로 가 주세요 (please go to N)",
"s": "“성수동 행복 아파트로 가 주세요.”",
"r": 1
},
{
"e": "-(으)니까 (when I did ~, I found ...)",
"s": "민우가 뒤를 돌아보니까 그 여자가 있었어요.",
"r": 2
},
{
"e": "뭐지? / N인가? (What is it? / Is it N?)",
"s": "‘뭐지? 귀신인가?’ 하고 속으로 생각했어요.",
"r": 2
}
]
},
"귀신 3": {
"s": [
[
"그리고 아파트 앞에 도착했어요.",
"Then they arrived in front of the apartment building."
],
[
"여자가 말했어요.",
"The woman said,"
],
[
"“아저씨, 제가 지금 돈이 없어요. 101호에 사는데 가서 (돈을) 가지고 올게요.”",
"\"Sir, I don't have any money right now. I live in Unit 101, so I'll go and get some.\"",
"\"Mister, I don't have money now. I live in 101, so I'll go and bring (money).\""
],
[
"여자가 자기가 101호에 사는데 지금 돈이 없으니까 집에 가서 가지고 오겠다고 했어요.",
"The woman said she lived in Unit 101 and had no money right now, so she would go home and get it.",
"The woman said that she herself lives in 101, and because she has no money now, she will go home and bring it."
],
[
"민우가 무서워서 뒤를 돌아보지 않고 “네, 알겠어요.”라고 했어요.",
"Minwoo was scared, so without looking back, he said, \"Okay, sure.\"",
"Minwoo was scared, so not looking back, he said, \"Yes, I understand.\""
],
[
"민우가 무서워서 뒤를 돌아보지 않고 알겠다고 했어요.",
"Minwoo was scared, so without looking back, he said okay.",
"Minwoo was scared, so not looking back, he said that he understood."
],
[
"10분이나 기다렸는데 여자가 돌아오지 않아서 민우가 101호로 갔어요.",
"He waited a whole ten minutes, but the woman didn't come back, so Minwoo went to Unit 101.",
"He waited as long as 10 minutes, but the woman didn't come back, so Minwoo went to 101."
],
[
"문을 두드리니까 어떤 아주머니가 나왔어요.",
"When he knocked on the door, a middle-aged woman came out."
]
],
"w": [
[
"아파트",
"apartment building"
],
[
"앞",
"front"
],
[
"도착하다",
"to arrive"
],
[
"아저씨",
"sir, mister"
],
[
"돈",
"money"
],
[
"101호",
"Unit 101"
],
[
"살다",
"to live"
],
[
"가지고 오다",
"to bring"
],
[
"-(으)ㄹ게요",
"I'll ~"
],
[
"자기",
"oneself (here: she)"
],
[
"-(으)니까",
"because"
],
[
"-겠다고 하다",
"to say one will ~"
],
[
"무섭다",
"to be scared"
],
[
"알겠어요",
"okay, I understand"
],
[
"-다고 하다",
"to say that ~"
],
[
"-(이)나",
"as much as, a whole"
],
[
"기다리다",
"to wait"
],
[
"돌아오다",
"to come back"
],
[
"문",
"door"
],
[
"두드리다",
"to knock"
],
[
"아주머니",
"middle-aged woman, ma'am"
],
[
"나오다",
"to come out"
]
],
"p": [
{
"e": "-는데 (background: ~, so)",
"s": "“아저씨, 제가 지금 돈이 없어요. 101호에 사는데 가서 (돈을) 가지고 올게요.”",
"r": 1
},
{
"e": "-겠다고 했어요 (said (s)he would ~)",
"s": "여자가 자기가 101호에 사는데 지금 돈이 없으니까 집에 가서 가지고 오겠다고 했어요.",
"r": 1
},
{
"e": "“…”라고 했어요 (said, \"…\")",
"s": "민우가 무서워서 뒤를 돌아보지 않고 “네, 알겠어요.”라고 했어요.",
"r": 2
},
{
"e": "N이나 (as much as N, a whole N)",
"s": "10분이나 기다렸는데 여자가 돌아오지 않아서 민우가 101호로 갔어요.",
"r": 2
}
]
},
"귀신 4": {
"s": [
[
"“제 택시를 탄 손님이 여기가 자기 집이라고 했어요. 근데 돈을 가지러 들어갔는데 안 나와서요…”",
"Minwoo: \"A passenger who rode in my taxi said this was her home. But she went in to get money, and she hasn't come out...\"",
"Minwoo: \"The customer who rode my taxi said here is her home. But she went in to get money, and she doesn't come out, so...\""
],
[
"“네? 여기는 저 혼자 살아요.”",
"The woman: \"What? I live here alone.\"",
"The woman: \"Pardon? Here, I live alone.\""
],
[
"“네?” 민우가 좀 혼란스러웠어요.",
"\"What?\" Minwoo was a little confused."
],
[
"‘여기가 아닌가?’ 하고 돌아가려고 했어요.",
"Thinking, \"Maybe this isn't the place,\" he was about to leave.",
"\"Is it not here?\" he thought, and tried to go back."
],
[
"그때 그 아주머니가 물었어요.",
"Just then, the woman asked,"
],
[
"“혹시 그 여자가 빨간 목도리를 하고 있었어요?”",
"\"By any chance, was that girl wearing a red scarf?\""
],
[
"“네, 맞아요.”",
"Minwoo: \"Yes, that's right.\""
],
[
"그러니까 갑자기 아주머니가 눈물을 흘리면서 말했어요.",
"Then suddenly, the woman started crying and said,",
"Then suddenly, shedding tears, the woman said,"
],
[
"“제 딸이에요.”",
"\"She's my daughter.\""
],
[
"“그 목도리는 제가 만들어 줬어요. 딸아이가 작년 겨울에 죽었어요.”",
"\"I made that scarf for her. My daughter died last winter.\""
]
],
"w": [
[
"제",
"my (polite)"
],
[
"탄 손님",
"the passenger who rode"
],
[
"자기 집",
"her own home"
],
[
"-(이)라고 하다",
"to say (it is) ~"
],
[
"근데",
"but"
],
[
"가지러",
"to get"
],
[
"들어가다",
"to go in"
],
[
"혼자",
"alone"
],
[
"혼란스럽다",
"to be confused"
],
[
"돌아가다",
"to go back"
],
[
"-(으)려고 하다",
"to be about to"
],
[
"그때",
"at that moment"
],
[
"묻다",
"to ask"
],
[
"혹시",
"by any chance"
],
[
"맞아요",
"that's right"
],
[
"그러니까",
"then, at that"
],
[
"갑자기",
"suddenly"
],
[
"눈물을 흘리다",
"to shed tears"
],
[
"-(으)면서",
"while"
],
[
"딸",
"daughter"
],
[
"딸아이",
"daughter"
],
[
"만들어 주다",
"to make for someone"
],
[
"겨울",
"winter"
],
[
"죽다",
"to die"
]
],
"p": [
{
"e": "-(으)러 들어가다 (to go in to do ~)",
"s": "“제 택시를 탄 손님이 여기가 자기 집이라고 했어요. 근데 돈을 가지러 들어갔는데 안 나와서요…”",
"r": 1
},
{
"e": "-(으)려고 했어요 (was about to ~)",
"s": "‘여기가 아닌가?’ 하고 돌아가려고 했어요.",
"r": 1
},
{
"e": "혹시 (by any chance)",
"s": "“혹시 그 여자가 빨간 목도리를 하고 있었어요?”",
"r": 2
},
{
"e": "-아/어 줬어요 (did ~ for someone)",
"s": "“그 목도리는 제가 만들어 줬어요. 딸아이가 작년 겨울에 죽었어요.”",
"r": 2
}
]
},
"토니, 여자 친구 부모님을 뵈러 가요 1": {
"s": [
[
"토니가 영국 사람인데, 여자친구가 한국 사람이에요.",
"Tony is British, and his girlfriend is Korean."
],
[
"오늘 여자 친구 집에 부모님을 뵈러 가기로 했어요.",
"Today he's going to his girlfriend's house to meet her parents.",
"Today (he) decided to go to his girlfriend's house to see her parents."
],
[
"토니가 한국말을 꽤 잘하는 편인데, 존댓말이 아직 서툴러요.",
"Tony speaks Korean pretty well, but he's still not good at polite speech.",
"Tony is on the side of speaking Korean quite well, but his polite speech is still clumsy."
],
[
"“야, 나 긴장돼. 실수하면 어떡하지?”",
"Tony: \"Hey, I'm nervous. What if I make a mistake?\"",
"Tony: \"Hey, I'm nervous. If I make a mistake, what should I do?\""
],
[
"“괜찮아. 다 이해하실 거야. 너 정도면 한국말 진짜 잘하는 거야.”",
"Girlfriend: \"It's okay. They'll understand. Your Korean is really good.\"",
"Girlfriend: \"It's okay. They'll understand everything. If it's at your level, you're really good at Korean.\""
]
],
"w": [
[
"영국 사람",
"British person"
],
[
"여자 친구",
"girlfriend"
],
[
"부모님",
"parents"
],
[
"뵙다 (뵈러)",
"to meet (an elder, humble)"
],
[
"-기로 하다",
"to decide/plan to"
],
[
"한국말",
"Korean (language)"
],
[
"꽤",
"quite, pretty"
],
[
"잘하다",
"to be good at"
],
[
"-는 편이다",
"to tend to, to be on the … side"
],
[
"존댓말",
"polite speech"
],
[
"아직",
"still, yet"
],
[
"서툴다",
"to be unskilled, clumsy"
],
[
"능숙하다",
"to be skilled, fluent"
],
[
"긴장되다",
"to be nervous"
],
[
"실수하다",
"to make a mistake"
],
[
"어떡하지?",
"what should I do?"
],
[
"이해하다",
"to understand"
],
[
"정도",
"level, degree"
],
[
"너 정도면",
"at your level, for someone like you"
],
[
"진짜",
"really"
]
],
"p": [
{
"e": "-는 편이에요 (tend to / on the … side)",
"s": "토니가 한국말을 꽤 잘하는 편인데, 존댓말이 아직 서툴러요."
},
{
"e": "N 정도면 (at N's level)",
"s": "“괜찮아. 다 이해하실 거야. 너 정도면 한국말 진짜 잘하는 거야.”"
},
{
"e": "-(으)러 가기로 했어요 (planned to go and …)",
"s": "오늘 여자 친구 집에 부모님을 뵈러 가기로 했어요.",
"v": "x4dKLKf7Is0",
"t": "S033 제리가 캠핑을 가기로 했어요",
"ev": "오늘 민주하고 영화관에 영화를 보러 가기로 했어요."
},
{
"e": "실수하면 어떡하지? (What if I make a mistake?)",
"s": "“야, 나 긴장돼. 실수하면 어떡하지?”"
}
]
},
"백화점 쇼핑 1": {
"s": [
[
"제리하고 티나가 백화점에 쇼핑(을) 하러 갔어요",
"Jerry and Tina went shopping at a department store."
],
[
"제리가 3층에서 어떤 옷을 봤어요.",
"On the third floor, Jerry saw some clothes."
],
[
"(제리는) 그 옷이 멋있어 보였어요.",
"The clothes looked cool to Jerry.",
"(As for Jerry,) those clothes looked cool."
],
[
"그런데 티나는 그 옷이 이상해 보였어요.",
"But to Tina, the clothes looked weird.",
"But as for Tina, those clothes looked strange."
],
[
"티나가 제리한테 “이 옷(이) 이상해. 사지 마.”라고 했어요.",
"Tina said to Jerry, \"These clothes are weird. Don't buy them.\""
],
[
"그렇지만 제리가 티나 말을 안 듣고 (옷을) 샀어요.",
"But Jerry didn't listen to Tina and bought them.",
"But Jerry didn't listen to Tina's words and bought (the clothes)."
],
[
"제리가 신나했어요.",
"Jerry was excited."
],
[
"티나가 여전히 그 옷이 이상해 보였어요.",
"The clothes still looked weird to Tina.",
"To Tina, those clothes still looked strange."
],
[
"두 사람이 4층으로 올라갔어요.",
"The two of them went up to the fourth floor."
],
[
"티나가 4층에서 어떤 가방을 봤어요.",
"On the fourth floor, Tina saw a bag."
],
[
"(티나가) 그 가방이 예뻐 보였어요.",
"The bag looked pretty to Tina.",
"(To Tina,) that bag looked pretty."
],
[
"그렇지만 비싸 보였어요.",
"But it looked expensive."
],
[
"제리한테도 그 가방이 예뻐 보였어요.",
"The bag looked pretty to Jerry too.",
"To Jerry too, that bag looked pretty."
],
[
"“예쁘다. 이거 사.”",
"Jerry: \"It's pretty. Buy it.\""
],
[
"“어, 근데 비싸 보여”",
"Tina: \"Yeah, but it looks expensive.\""
],
[
"티나가 가방 가격을 체크했어요.",
"Tina checked the price of the bag."
],
[
"그런데 가방 가격이 생각보다 쌌어요.",
"But the bag was cheaper than she expected.",
"But the bag's price was cheap compared to what she thought."
],
[
"제리하고 티나가 8층으로 올라갔어요.",
"Jerry and Tina went up to the eighth floor."
],
[
"8층에는 푸드코트가 있어요.",
"There's a food court on the eighth floor."
],
[
"두 사람이 음식을 주문하고 자리에 앉아서 기다렸어요.",
"They ordered food, sat down, and waited.",
"The two ordered food, sat in their seats, and waited."
],
[
"그런데 티나가 아파 보였어요.",
"But Tina looked sick."
],
[
"“괜찮아? 너 조금 아파 보여”",
"Jerry: \"Are you okay? You look a little sick.\""
],
[
"“어, 조금 피곤해. 너도 피곤해 보여＂",
"Tina: \"Yeah, I'm a little tired. You look tired too.\""
]
],
"w": [
[
"백화점",
"department store"
],
[
"쇼핑(을) 하다",
"to shop"
],
[
"-층",
"floor"
],
[
"어떤",
"some, a"
],
[
"옷",
"clothes"
],
[
"멋있다",
"to be cool, stylish"
],
[
"이상하다",
"to be strange, weird"
],
[
"-어/아 보이다",
"to look (A)"
],
[
"사다",
"to buy"
],
[
"-지 마",
"don't"
],
[
"말을 듣다",
"to listen to someone"
],
[
"말을 안 듣다",
"to not listen to someone"
],
[
"신나하다",
"to be excited (about someone else)"
],
[
"여전히",
"still, same as before"
],
[
"올라가다",
"to go up"
],
[
"가방",
"bag"
],
[
"예쁘다",
"to be pretty"
],
[
"비싸다",
"to be expensive"
],
[
"싸다",
"to be cheap"
],
[
"근데",
"but (spoken, = 그런데)"
],
[
"가격",
"price"
],
[
"체크하다",
"to check"
],
[
"생각보다",
"than expected"
],
[
"푸드코트",
"food court"
],
[
"주문하다",
"to order"
],
[
"자리",
"seat"
],
[
"앉다",
"to sit"
],
[
"기다리다",
"to wait"
],
[
"아프다",
"to be sick"
],
[
"피곤하다",
"to be tired"
]
],
"p": [
{
"e": "A-어/아 보였어요 (looked A)",
"s": "그런데 티나는 그 옷이 이상해 보였어요.",
"v": "7ATCg2jnxRY",
"t": "토를 하고 나니까 속이 좀 시원해졌어요 (Part 2/2)",
"ev": "민수가 운동을 하고 나니까 기분이 좋아 보였어요."
},
{
"e": "-지 마 (don't)",
"s": "티나가 제리한테 “이 옷(이) 이상해. 사지 마.”라고 했어요.",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "그 때 민지가 \"먹지 마. 그거 상했어\"라고 했어요."
},
{
"e": "말을 안 듣다 (not listen to someone)",
"s": "그렇지만 제리가 티나 말을 안 듣고 (옷을) 샀어요."
},
{
"e": "생각보다 (than expected)",
"s": "그런데 가방 가격이 생각보다 쌌어요."
}
]
},
"콘서트에 간 날 1": {
"s": [
[
"제리하고 티나가 오늘 콘서트를 보러 가기로 했어요.",
"Today Jerry and Tina planned to go to a concert."
],
[
"그런데 제리가 약속 시간에 한 시간 늦어서 티나가 화가 많이 났어요.",
"But Jerry was an hour late, so Tina got really angry.",
"But Jerry was one hour late for the meeting time, so Tina got very angry."
],
[
"티나가 사람들이 약속 시간에 늦으면 화가 나요.",
"Tina gets angry when people are late.",
"Tina, if people are late for the meeting time, gets angry."
],
[
"콘서트(장)에서 신나는 음악이 흘러나왔어요.",
"Lively music was coming from the concert hall.",
"From the concert (hall), exciting music flowed out."
],
[
"두 사람이 콘서트장에 들어갔어요.",
"The two of them went into the concert hall."
],
[
"제리가 신나는 음악을 들으면 신이 나요.",
"Jerry gets excited when he hears lively music.",
"Jerry, if he listens to exciting music, gets excited."
],
[
"그래서 오늘 많이 신이 났어요.",
"So today he got really excited."
],
[
"다른 사람들도 신(이)나 보였어요.",
"Other people looked excited too."
],
[
"제리하고 티나가 2 시간 동안 콘서트장에 있었어요.",
"Jerry and Tina were in the concert hall for two hours."
],
[
"그런데 콘서트가 아직 안 끝났어요.",
"But the concert still wasn't over."
],
[
"티나가 배가 고파서 콘서트를 그만 보고 싶어했어요.",
"Tina was hungry, so she wanted to stop watching the concert."
],
[
"제리는 콘서트를 더 보고 싶어했어요.",
"Jerry wanted to watch more of the concert."
],
[
"티나가 배가 고프면 짜증이 나요.",
"Tina gets cranky when she's hungry.",
"Tina, if she's hungry, gets annoyed."
],
[
"티나가 배가 고파서 짜증이 났어요.",
"Tina was hungry, so she got annoyed."
]
],
"w": [
[
"콘서트",
"concert"
],
[
"콘서트장",
"concert hall"
],
[
"-기로 하다",
"to decide/plan to"
],
[
"약속하다",
"to make plans, to promise"
],
[
"약속 시간",
"meeting time"
],
[
"늦다",
"to be late"
],
[
"화가 나다",
"to get angry"
],
[
"화를 내다",
"to show anger"
],
[
"신나는 음악",
"lively music"
],
[
"흘러나오다",
"to flow out (music)"
],
[
"들어가다",
"to go in"
],
[
"듣다 (들으면)",
"to listen, to hear"
],
[
"신이 나다",
"to get excited"
],
[
"다른",
"other"
],
[
"동안",
"for (a time)"
],
[
"아직",
"still, yet"
],
[
"끝나다",
"to end"
],
[
"배가 고프다",
"to be hungry"
],
[
"그만 보다",
"to stop watching"
],
[
"더",
"more"
],
[
"짜증",
"annoyance"
],
[
"짜증이 나다",
"to get annoyed"
],
[
"-고 싶어하다",
"(someone) wants to"
]
],
"p": [
{
"e": "화가 나다 (to get angry)",
"s": "그런데 제리가 약속 시간에 한 시간 늦어서 티나가 화가 많이 났어요.",
"v": "SEfQFY4nl90",
"t": "간접화법 5",
"ev": "지훈이가 민수가 같이 부산에 가자고 해놓고 갑자기 못 간다고 해서 화가 났어요."
},
{
"e": "신이 나다 (to get excited)",
"s": "제리가 신나는 음악을 들으면 신이 나요."
},
{
"e": "짜증이 나다 (to get annoyed)",
"s": "티나가 배가 고파서 짜증이 났어요.",
"v": "yWQLsaF0bDM",
"t": "민수가 공부를 잘 못해요. ( 그렇지만) 서울 대학교에 가고 싶어해요. (Part 1/2)",
"ev": "민수가 조금 짜증이 났어요. (그렇지만) 그냥 그 옆 자리에 앉아서 공부를 했어요."
},
{
"e": "-고 싶어하다 (he/she wants to)",
"s": "제리는 콘서트를 더 보고 싶어했어요.",
"v": "kogBj4G9FQ0",
"t": "제리가 강아지를 사고 싶어해요 (Part 1/2)",
"ev": "제리가 검은색 강아지를 사고 싶어해요."
}
]
},
"서준이와 상한 떡 1": {
"s": [
[
"서준이가 오늘 국가대표 축구경기를 보려고 집에 일찍 왔어요.",
"Seojun came home early today to watch the national team's soccer match.",
"Seojun came home early today in order to watch the national team soccer game."
],
[
"식탁 위에 떡이 있어서 서준이가 그 떡을 먹으려고 했어요.",
"There was rice cake on the table, so Seojun was going to eat it.",
"There was rice cake on the dining table, so Seojun tried to eat that rice cake."
],
[
"그 때 민지가 “먹지 마. 그거 상했어＂라고 했어요.",
"Just then Minji said, \"Don't eat that. It's gone bad.\""
],
[
"서준이가 텔레비전으로 축구 경기를 보려고 했어요.",
"Seojun was going to watch the soccer game on TV."
],
[
"그런데 민지가 “거실에서 텔레비전 보지 마. 나 거실에서 숙제 해야 돼.”라고 했어요.",
"But Minji said, \"Don't watch TV in the living room. I have to do my homework in the living room.\""
],
[
"그래서 서준이가 방에 들어가서 축구를 봤어요.",
"So Seojun went into his room and watched the soccer game.",
"So Seojun went into the room and watched soccer."
],
[
"잠시 후에 아버지가 집에 왔어요.",
"A little later, Dad came home."
],
[
"아버지도 식탁에 있는 떡을 먹으려고 했어요.",
"Dad was also going to eat the rice cake on the table.",
"Dad also tried to eat the rice cake that was on the table."
],
[
"서준이가 “그 떡 먹지 마세요. 상했어요＂라고 했어요.",
"Seojun said, \"Please don't eat that rice cake. It's gone bad.\""
],
[
"서준이는 냉장고에서 다른 떡을 꺼냈어요.",
"Seojun took a different rice cake out of the fridge."
],
[
"“이거 드세요”",
"Seojun: \"Please have this one.\""
],
[
"서준이가 거실에서 숙제를 했어요.",
"Seojun did his homework in the living room."
],
[
"그런데 너무 졸려서 졸았어요.",
"But he was so sleepy that he dozed off."
],
[
"아버지가 서준이한테 “여기서 자지 마. 방에 들어가서 자”라고 했어요.",
"Dad said to Seojun, \"Don't sleep here. Go to your room and sleep.\""
]
],
"w": [
[
"국가대표",
"national team"
],
[
"축구 경기",
"soccer match"
],
[
"-(으)려고",
"in order to"
],
[
"-(으)려고 했어요",
"was going to, tried to"
],
[
"일찍",
"early"
],
[
"식탁",
"dining table"
],
[
"위에",
"on top of"
],
[
"떡",
"rice cake"
],
[
"그 때",
"at that moment"
],
[
"상하다",
"to go bad, to spoil"
],
[
"-지 마",
"don't"
],
[
"텔레비전",
"TV"
],
[
"거실",
"living room"
],
[
"숙제",
"homework"
],
[
"-아야/어야 돼",
"have to"
],
[
"방",
"room"
],
[
"들어가다",
"to go in"
],
[
"잠시 후에",
"a little later"
],
[
"냉장고",
"refrigerator"
],
[
"다른",
"another, different"
],
[
"꺼내다",
"to take out"
],
[
"드세요",
"please eat (polite, = 먹으세요)"
],
[
"-지 마세요",
"please don't"
],
[
"졸리다",
"to be sleepy"
],
[
"졸다",
"to doze off"
],
[
"자다",
"to sleep"
]
],
"p": [
{
"e": "-(으)려고 (in order to)",
"s": "서준이가 오늘 국가대표 축구경기를 보려고 집에 일찍 왔어요.",
"r": 1
},
{
"e": "-(으)려고 했어요 (was going to)",
"s": "식탁 위에 떡이 있어서 서준이가 그 떡을 먹으려고 했어요.",
"r": 1
},
{
"e": "-지 마 (don't)",
"s": "그 때 민지가 “먹지 마. 그거 상했어＂라고 했어요.",
"r": 1
},
{
"e": "드세요 (please have it, polite)",
"s": "“이거 드세요”"
}
]
},
"축구 하고 중국집 가자 1": {
"s": [
[
"토니가 제리한테 전화했어요.",
"Tony called Jerry."
],
[
"토니가 제리한테 “내일 축구 하자”라고 했어요.",
"Tony said to Jerry, \"Let's play soccer tomorrow.\""
],
[
"제리가 “그래, 하자”",
"Jerry: \"Sure, let's.\""
],
[
"“축구 끝나고 중국집에 가자”",
"Tony: \"After soccer, let's go to a Chinese restaurant.\"",
"Tony: \"Soccer ends, and then let's go to a Chinese restaurant.\""
],
[
"“그래. 짜장면하고 탕수육(을) 먹자”",
"Jerry: \"Okay. Let's eat jjajangmyeon and sweet and sour pork.\""
],
[
"“나 돈 없어. 탕수육은 먹지 말자”",
"Tony: \"I don't have money. Let's not get the sweet and sour pork.\"",
"Tony: \"I have no money. As for the sweet and sour pork, let's not eat it.\""
],
[
"“괜찮아. 나 돈 있어”",
"Jerry: \"It's okay. I have money.\""
]
],
"w": [
[
"전화하다",
"to call"
],
[
"내일",
"tomorrow"
],
[
"축구(를) 하다",
"to play soccer"
],
[
"-자",
"let's"
],
[
"그래",
"okay, sure"
],
[
"하자",
"let's do it"
],
[
"끝나다",
"to end, to finish"
],
[
"끝나고",
"after (it ends)"
],
[
"중국집",
"Chinese restaurant"
],
[
"가자",
"let's go"
],
[
"짜장면",
"black bean noodles"
],
[
"탕수육",
"sweet and sour pork"
],
[
"먹자",
"let's eat"
],
[
"돈",
"money"
],
[
"없다",
"to not have"
],
[
"있다",
"to have"
],
[
"-지 말자",
"let's not"
],
[
"괜찮아",
"it's okay"
]
],
"p": [
{
"e": "-자 (let's)",
"s": "토니가 제리한테 “내일 축구 하자”라고 했어요.",
"v": "TJon_61rQ2M",
"t": "상황별 미국 식당 1 순두부 식당 (Part 3/4)",
"ev": "응, 주문하자."
},
{
"e": "-지 말자 (let's not)",
"s": "“나 돈 없어. 탕수육은 먹지 말자”"
},
{
"e": "N 끝나고 (after N)",
"s": "“축구 끝나고 중국집에 가자”",
"v": "EGwKoVR9xYk",
"t": "제리가 보통 안경을 끼고 학교에 가요 (Part 1/2)",
"ev": "그런데 오늘은 수업 끝나고 소개팅이 있어서 (콘택트) 렌즈를 끼고 학교에 갔어요."
}
]
},
"롯데월드 1": {
"s": [
[
"제리가 티나한테 전화(를) 했어요.",
"Jerry called Tina."
],
[
"제리가 “내일 롯데월드(에) 가자”라고 (말)했어요.",
"Jerry said, \"Let's go to Lotte World tomorrow.\""
],
[
"= 제리가 티나한테 내일 롯데월드(에) 가자고 (말)했어요.",
"= Jerry suggested to Tina that they go to Lotte World tomorrow.",
"= Jerry said to Tina, let's go to Lotte World tomorrow."
],
[
"티나가 “롯데월드? 아, 재미있겠다. 근데 나 내일 할머니 집에 가”라고 했어요.",
"Tina said, \"Lotte World? Oh, that sounds fun. But I'm going to my grandma's house tomorrow.\""
],
[
"= 티나가 내일 할머니 집에 간다고 (말) 했어요.",
"= Tina said she was going to her grandma's house tomorrow.",
"= Tina said that she goes to her grandma's house tomorrow."
],
[
"제리가 “아, 그래? 그러면 언제 돌아와?”라고 물었어요.",
"Jerry asked, \"Oh, really? Then when are you coming back?\""
],
[
"제리가 (티나한테) 언제 돌아오냐고 물었어요/했어요.",
"Jerry asked (Tina) when she was coming back."
],
[
"티나가 “월요일에 돌아와”라고 대답했어요.",
"Tina answered, \"I'll be back on Monday.\""
],
[
"티나가 월요일에 돌아온다고 대답했어요.",
"Tina answered that she'd be back on Monday.",
"Tina answered that she comes back on Monday."
],
[
"제리가 “그래? 아… 아쉽다.”",
"Jerry: \"Really? Oh... that's too bad.\""
],
[
"제리가 아쉽다고 했어요.",
"Jerry said it was too bad."
],
[
"“그러면 다음에 가자.”",
"Jerry: \"Then let's go next time.\""
],
[
"그러면 다음에 가자고 했어요.",
"Then he said they should go next time.",
"Then he said, let's go next time."
],
[
"제리가 “빨리 와~”라고 했어요.",
"Jerry said, \"Come back soon!\""
],
[
"제리가 빨리 오라고 했어요.",
"Jerry told her to come back soon."
],
[
"티나가 “알았어~”라고 했어요",
"Tina said, \"Okay!\""
],
[
"티나가 알았다고 했어요.",
"Tina said okay.",
"Tina said that she got it."
]
],
"w": [
[
"전화(를) 하다",
"to call"
],
[
"롯데월드",
"Lotte World (theme park in Seoul)"
],
[
"가자",
"let's go"
],
[
"-자고 하다",
"to suggest (let's …)"
],
[
"(말)하다",
"to say"
],
[
"재미있겠다",
"that sounds fun"
],
[
"근데",
"but (spoken)"
],
[
"할머니 집",
"grandma's house"
],
[
"-ㄴ다고/는다고 하다",
"to say that …"
],
[
"언제",
"when"
],
[
"돌아오다",
"to come back"
],
[
"묻다 (물었어요)",
"to ask"
],
[
"-냐고 묻다",
"to ask (if/what …)"
],
[
"대답하다",
"to answer"
],
[
"월요일",
"Monday"
],
[
"아쉽다",
"to be a shame, too bad"
],
[
"그러면",
"then, in that case"
],
[
"다음에",
"next time"
],
[
"빨리",
"quickly, soon"
],
[
"오다",
"to come"
],
[
"-(으)라고 하다",
"to tell someone to …"
],
[
"알았어",
"okay, got it"
]
],
"p": [
{
"e": "-자고 했어요 (suggested 'let's …')",
"s": "= 제리가 티나한테 내일 롯데월드(에) 가자고 (말)했어요.",
"r": 1
},
{
"e": "-ㄴ다고 했어요 (said that …)",
"s": "= 티나가 내일 할머니 집에 간다고 (말) 했어요.",
"r": 2
},
{
"e": "-냐고 물었어요 (asked …)",
"s": "제리가 (티나한테) 언제 돌아오냐고 물었어요/했어요.",
"r": 2
},
{
"e": "-(으)라고 했어요 (told someone to …)",
"s": "제리가 빨리 오라고 했어요.",
"r": 2
}
]
},
"롯데월드 2": {
"s": [
[
"제리하고 티나가 오늘 롯데월드에 가기로 했어요.",
"Jerry and Tina had planned to go to Lotte World today."
],
[
"그런데 아침에 티나한테서 전화(가) 왔어요.",
"But in the morning, Tina called.",
"But in the morning, a call came from Tina."
],
[
"제리가 전화를 받았어요.",
"Jerry answered the phone."
],
[
"티나가 “미안, 나 오늘 롯데월드(에) 못 가”라고 했어요.",
"Tina said, \"Sorry, I can't go to Lotte World today.\""
],
[
"티나가 오늘 롯데월드에 못 간다고 했어요.",
"Tina said she couldn't go to Lotte World today."
],
[
"= 티나가 오늘 롯데월드에 갈 수 없다고 했어요.",
"= Tina said she wasn't able to go to Lotte World today."
],
[
"제리가 티나한테 “왜 (못 가)?”라고 물었어요.",
"Jerry asked Tina, \"Why (can't you go)?\""
],
[
"제리가 티나한테 왜 못 가냐고 물었어요.",
"Jerry asked Tina why she couldn't go."
],
[
"티나가 “나 아파”라고 했어요.",
"Tina said, \"I'm sick.\""
],
[
"티나가 (자기가) 아프다고 했어요.",
"Tina said she was sick.",
"Tina said that (she herself) was sick."
],
[
"티나가 “나 아파서 못 가”라고 했어요.",
"Tina said, \"I'm sick, so I can't go.\""
],
[
"티나가 제리한테 아파서 못 간다고 했어요.",
"Tina told Jerry she couldn't go because she was sick."
],
[
"제리가 티나한테 “왜 (아파)?”라고 물었어요.",
"Jerry asked Tina, \"Why (are you sick)?\""
],
[
"제리가 티나한테 왜 아프냐고 물었어요.",
"Jerry asked Tina why she was sick."
],
[
"티나가 제리한테 “어제 일을 너무 많이 했어＂라고 했어요.",
"Tina said to Jerry, \"I worked too much yesterday.\""
],
[
"티나가 제리한테 어제 일을 너무 많이 했다고 했어요.",
"Tina told Jerry she had worked too much yesterday."
],
[
"제리가 티나한테 “몇 시까지 일했어?”라고 물었어요.",
"Jerry asked Tina, \"Until what time did you work?\""
],
[
"제리가 티나한테 몇 시까지 일했냐고 물었어요.",
"Jerry asked Tina what time she worked until."
],
[
"티나가 “밤 12시까지 일했어”라고 말했어요.",
"Tina said, \"I worked until midnight.\""
],
[
"티나가 밤 12시까지 일했다고 말했어요.",
"Tina said she worked until midnight."
],
[
"제리가 티나한테 “내일은 갈 수 있어?”라고 물었어요.",
"Jerry asked Tina, \"Can you go tomorrow?\""
],
[
"제리가 티나한테 내일은 (롯데월드에) 갈 수 있냐고 물었어요.",
"Jerry asked Tina if she could go (to Lotte World) tomorrow."
],
[
"티나가 제리한테 “응, 내일은 갈 수 있어”라고 (말)했어요.",
"Tina said to Jerry, \"Yeah, I can go tomorrow.\""
],
[
"티나가 제리한테 내일은 갈 수 있다고 (말)했어요.",
"Tina told Jerry she could go tomorrow."
],
[
"제리가 티나한테 “내일 몇 시에 일어날 거야?”라고 물었어요.",
"Jerry asked Tina, \"What time will you get up tomorrow?\""
],
[
"제리가 티나한테 내일 몇 시에 일어날 거냐고 물었어요.",
"Jerry asked Tina what time she would get up tomorrow."
],
[
"티나가 제리한테 “내일 8시에 일어날 거야”라고 말했어요.",
"Tina said to Jerry, \"I'll get up at 8 tomorrow.\""
],
[
"티나가 제리한테 내일 8시에 일어날 거라고 (말)했어요.",
"Tina told Jerry she would get up at 8 tomorrow."
],
[
"제리가 티나한테 “내일 롯데월드에서 뭐 하고 싶어?＂라고 물었어요.",
"Jerry asked Tina, \"What do you want to do at Lotte World tomorrow?\""
],
[
"제리가 티나한테 내일 롯데월드에서 뭐 하고 싶냐고 물었어요.",
"Jerry asked Tina what she wanted to do at Lotte World tomorrow."
],
[
"티나가 제리한테 “롤러코스터(를) 타고 싶어＂라고 했어요.",
"Tina said to Jerry, \"I want to ride the roller coaster.\""
],
[
"티나가 제리한테 롤러코스터를 타고 싶다고 했어요",
"Tina told Jerry she wanted to ride the roller coaster."
]
],
"w": [
[
"-기로 하다",
"to plan/agree to"
],
[
"아침",
"morning"
],
[
"전화(가) 오다",
"to get a call"
],
[
"-한테서",
"from (a person)"
],
[
"전화를 받다",
"to answer the phone"
],
[
"미안",
"sorry"
],
[
"못 가다",
"can't go"
],
[
"-(으)ㄹ 수 없다",
"cannot"
],
[
"왜",
"why"
],
[
"묻다 (물었어요)",
"to ask"
],
[
"아프다",
"to be sick"
],
[
"자기",
"oneself"
],
[
"일(을) 하다",
"to work"
],
[
"너무 많이",
"too much"
],
[
"몇 시까지",
"until what time"
],
[
"밤 12시",
"midnight"
],
[
"-(으)ㄹ 수 있다",
"can"
],
[
"응",
"yeah"
],
[
"일어나다",
"to get up"
],
[
"-(으)ㄹ 거야",
"will"
],
[
"롤러코스터",
"roller coaster"
],
[
"타다",
"to ride"
],
[
"-고 싶다",
"to want to"
],
[
"말하다",
"to say"
],
[
"-냐고 묻다",
"to ask (if/what …)"
],
[
"-다고 하다",
"to say that …"
]
],
"p": [
{
"e": "-기로 했어요 (planned/agreed to)",
"s": "제리하고 티나가 오늘 롯데월드에 가기로 했어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "그런데 기침을 많이 해서 담배를 끊기로 했어요."
},
{
"e": "-다고 했어요 (said that …)",
"s": "티나가 (자기가) 아프다고 했어요.",
"v": "puLLAeS_4SI",
"t": "간접화법 3",
"ev": "티나가 아프다고 했어요."
},
{
"e": "-았/었냐고 물었어요 (asked what … did)",
"s": "제리가 티나한테 몇 시까지 일했냐고 물었어요.",
"v": "KlmRMcPgBco",
"t": "간접화법 2 Amended",
"ev": "티나가 제리한테 어제 몇 시까지 일했냐고 물었어요."
},
{
"e": "-고 싶다고 했어요 (said … wanted to)",
"s": "티나가 제리한테 롤러코스터를 타고 싶다고 했어요",
"v": "puLLAeS_4SI",
"t": "간접화법 3",
"ev": "티나가 햄버거(가) 먹고 싶다고 했어요."
}
]
},
"요코의 소개팅 1": {
"s": [
[
"요코가 소개팅을 했어요.",
"Yoko went on a blind date."
],
[
"(요코가) 커피숍에서 그 남자를 만났어요.",
"She met the man at a coffee shop."
],
[
"요코가 그 남자하고 이야기를 많이 했어요.",
"Yoko talked a lot with the man."
],
[
"남자가 물었어요. “가수 누구 좋아해요?”",
"The man asked, \"Which singer do you like?\"",
"The man asked. \"Singers, who do you like?\""
],
[
"요코가 대답했어요.",
"Yoko answered."
],
[
"“저는 BTS(를) 좋아해요.”",
"Yoko: \"I like BTS.\""
],
[
"= “저는 BTS(가) 좋아요.”",
"= Yoko: \"I like BTS.\"",
"= Yoko: \"As for me, BTS is good.\""
],
[
"남자가 또 물었어요. “과일 뭐 좋아해요?”",
"The man asked again, \"What fruit do you like?\""
],
[
"요코가 대답했어요.",
"Yoko answered."
],
[
"“저는 딸기(를) 좋아해요”",
"Yoko: \"I like strawberries.\""
],
[
"= “저는 딸기(가) 좋아요＂",
"= Yoko: \"I like strawberries.\"",
"= Yoko: \"As for me, strawberries are good.\""
],
[
"요코가 그 남자하고 고깃집에 갔어요.",
"Yoko went to a Korean BBQ restaurant with the man."
],
[
"그 남자가 물었어요.",
"The man asked."
],
[
"“삼겹살 (이) 좋아요?”",
"The man: \"Do you like pork belly?\"",
"The man: \"Is pork belly good (to you)?\""
],
[
"“네, 좋아요”",
"Yoko: \"Yes, I like it.\""
],
[
"요코가 대답했어요.",
"Yoko answered."
],
[
"남자가 또 물었어요.",
"The man asked again."
],
[
"“맥주가 (더) 좋아요? 소주가 (더) 좋아요?”",
"The man: \"Do you prefer beer or soju?\"",
"The man: \"Is beer better? Is soju better?\""
],
[
"“맥주가 (더) 좋아요＂",
"Yoko: \"I prefer beer.\"",
"Yoko: \"Beer is better.\""
],
[
"요코하고 그 남자가 식당에서 이야기를 많이 했어요.",
"Yoko and the man talked a lot at the restaurant."
],
[
"그 남자가 물었어요.",
"The man asked."
],
[
"“무슨 영화 좋아해요?”",
"The man: \"What kind of movies do you like?\""
],
[
"“저는 한국 공포영화를 좋아해요. (저는) 서양 공포영화는 안 좋아해요.",
"Yoko: \"I like Korean horror movies. I don't like Western horror movies."
],
[
"저는 한국 귀신이 무서워요. 저는 서양 귀신은 안 무서워요.”",
"Korean ghosts scare me. Western ghosts don't scare me.\"",
"As for me, Korean ghosts are scary. As for me, Western ghosts are not scary.\""
],
[
"“그래요? 저는 서양 귀신도 무서워요＂",
"The man: \"Really? Western ghosts scare me too.\""
],
[
"“무슨 동물 좋아해요?”",
"The man: \"What animals do you like?\""
],
[
"저는 햄스터를 좋아해요. 저는 햄스터가 귀여워요.",
"Yoko: \"I like hamsters. I think hamsters are cute.\"",
"Yoko: \"I like hamsters. To me, hamsters are cute.\""
],
[
"“아, 그래요? 저는 햄스터가 별로 안 귀여워요”",
"The man: \"Oh, really? I don't find hamsters very cute.\"",
"The man: \"Oh, really? To me, hamsters are not very cute.\""
]
],
"w": [
[
"소개팅",
"blind date"
],
[
"커피숍",
"coffee shop"
],
[
"남자",
"man"
],
[
"만나다",
"to meet"
],
[
"이야기(를) 하다",
"to talk"
],
[
"묻다 (물었어요)",
"to ask"
],
[
"가수",
"singer"
],
[
"누구",
"who"
],
[
"좋아하다",
"to like"
],
[
"좋다",
"to be good, to like (one's own feeling)"
],
[
"대답하다",
"to answer"
],
[
"또",
"again"
],
[
"과일",
"fruit"
],
[
"딸기",
"strawberry"
],
[
"고깃집",
"Korean BBQ restaurant"
],
[
"삼겹살",
"pork belly"
],
[
"맥주",
"beer"
],
[
"소주",
"soju"
],
[
"더",
"more"
],
[
"식당",
"restaurant"
],
[
"영화",
"movie"
],
[
"공포영화",
"horror movie"
],
[
"서양",
"the West, Western"
],
[
"귀신",
"ghost"
],
[
"무섭다",
"to be scary, to be scared of"
],
[
"동물",
"animal"
],
[
"햄스터",
"hamster"
],
[
"귀엽다",
"to be cute"
],
[
"별로 안",
"not really, not very"
]
],
"p": [
{
"e": "N을/를 좋아해요 (like N)",
"s": "“저는 BTS(를) 좋아해요.”",
"v": "1uyrHo_GPY4",
"t": "티나가 고모 집에서 살아요 (Part 2/2)",
"ev": "티나가 BTS를 좋아해요. BTS 회사 빌딩이 서울에 있어요."
},
{
"e": "N이/가 (더) 좋아요 (prefer N)",
"s": "“맥주가 (더) 좋아요＂"
},
{
"e": "N이/가 무서워요 (N scares me)",
"s": "저는 한국 귀신이 무서워요."
},
{
"e": "별로 안 (not very)",
"s": "“아, 그래요? 저는 햄스터가 별로 안 귀여워요”"
}
]
},
"어렸을 때 제리와 우유 1": {
"s": [
[
"제리가 지금은 반에서 제일 키가 큰 학생이지만 초등학교 때는 반에서 키가 제일 작던/작았던/작은 학생이었어요.",
"Jerry is now the tallest student in his class, but in elementary school he was the shortest.",
"Jerry is now the student who is tallest in the class, but in elementary school he was the student who used to be the smallest in the class."
],
[
"그래서 키가 크려고 매일 우유를 사(서) 마셨어요.",
"So he bought milk every day and drank it to grow taller.",
"So in order to grow tall, he bought milk every day and drank it."
],
[
"그 때 제리가 매일 가던/갔던/간 마트가 있는데 이름이 하나 마트였어요.",
"Back then there was a store Jerry went to every day, and it was called Hana Mart.",
"At that time there was a mart Jerry used to go to every day, and its name was Hana Mart."
],
[
"거기서 매일 사던/샀던/산 우유가 있는데 이름이 “부산 우유”였어요.",
"The milk he bought there every day was called \"Busan Milk.\"",
"There was milk he used to buy there every day, and its name was \"Busan Milk.\""
],
[
"지금은 부산에 안 사니까 살 수가 없어요.",
"He doesn't live in Busan anymore, so he can't buy it.",
"Now he doesn't live in Busan, so there's no way to buy it."
],
[
"제리가 어렸을 때 귀여웠는데 이제는 그 귀엽던/귀여웠던/귀여운 얼굴이 안 남아있어요.",
"Jerry was cute when he was little, but that cute face is gone now.",
"Jerry was cute when he was young, but now that face that used to be cute doesn't remain."
],
[
"지금은 (제리 얼굴이) 상남자 얼굴이에요.",
"Now he has a really manly face.",
"Now (Jerry's face) is a manly man's face."
]
],
"w": [
[
"지금",
"now"
],
[
"반",
"class"
],
[
"제일",
"the most"
],
[
"키가 크다",
"to be tall"
],
[
"키가 작다",
"to be short"
],
[
"학생",
"student"
],
[
"-지만",
"but"
],
[
"초등학교",
"elementary school"
],
[
"때",
"time, when"
],
[
"-던 / -았/었던",
"that used to …"
],
[
"매일",
"every day"
],
[
"우유",
"milk"
],
[
"사(서) 마시다",
"to buy and drink"
],
[
"키가 크려고",
"to grow taller"
],
[
"마트",
"supermarket"
],
[
"이름",
"name"
],
[
"거기서",
"there"
],
[
"살다 (사니까)",
"to live"
],
[
"살 수가 없다",
"can't buy"
],
[
"어리다 (어렸을 때)",
"to be young (when he was little)"
],
[
"귀엽다",
"to be cute"
],
[
"이제는",
"now (no longer)"
],
[
"얼굴",
"face"
],
[
"남아 있다",
"to remain"
],
[
"상남자",
"manly man"
]
],
"p": [
{
"e": "-던 (that used to …)",
"s": "그 때 제리가 매일 가던/갔던/간 마트가 있는데 이름이 하나 마트였어요.",
"v": "dhf7yD2Z1so",
"t": "S027 어렸을 때 자주 가던 식당 이름이 기억이 안나요",
"ev": "엄마, 어렸을 때 우리 자주 가던 식당 이름이 뭐였죠? 기억이 안나요."
},
{
"e": "-(으)려고 (in order to)",
"s": "그래서 키가 크려고 매일 우유를 사(서) 마셨어요.",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "서준이가 오늘 국가대표 축구경기를 보려고 집에 일찍 왔어요."
},
{
"e": "-는데 이름이 … (and its name was …)",
"s": "거기서 매일 사던/샀던/산 우유가 있는데 이름이 “부산 우유”였어요."
},
{
"e": "어렸을 때 (when he was little)",
"s": "제리가 어렸을 때 귀여웠는데 이제는 그 귀엽던/귀여웠던/귀여운 얼굴이 안 남아있어요."
}
]
},
"아버지의 옛날 동네 1": {
"s": [
[
"제리네 가족이 아버지 회사 때문에 곧 이사가요.",
"Jerry's family is moving soon because of his father's job.",
"Because of the father's company, Jerry's family is moving soon."
],
[
"최근 두달 동안 아버지가 이사갈 집을 찾아 다녔어요.",
"For the last two months, his father went around looking for a house to move into.",
"For the recent two months, the father went around looking for a house to move to."
],
[
"드디어 마음에 드는 집을 찾아서 오늘 계약하기로 했어요.",
"He finally found a house he liked, so he's signing the contract today.",
"Finally he found a house that he likes, so he decided to sign the contract today."
],
[
"“저도 따라가도 돼요?”",
"Jerry: \"Can I come along too?\""
],
[
"“그래, 같이 가자“",
"Dad: \"Sure, let's go together.\""
],
[
"아버지 차를 타고 30분 정도 가다가 어떤 예쁜 집에 도착했는데, 아버지가 그 집을 가리키면서 “여기가 다음 달부터 우리가 살 집이야“ 라고 했어요.",
"After driving about 30 minutes in Dad's car, they arrived at a pretty house. Dad pointed at it and said, \"This is the house we'll live in starting next month.\"",
"Riding Dad's car and going about 30 minutes, they arrived at a pretty house, and pointing at that house, Dad said, \"Here is the house we will live in from next month.\""
],
[
"집 구경이 끝나고 그 집 근처에 있는 어떤 학교에 갔어요 .",
"After looking around the house, they went to a school near it.",
"The house tour ended, and they went to a school that is near that house."
],
[
"아버지가 그 학교를 가리키면서 “여기가 앞으로 너희들이 다닐 학교야” 라고 말했어요.",
"Dad pointed at the school and said, \"This is the school you kids will go to from now on.\"",
"Pointing at that school, Dad said, \"Here is the school you guys will attend going forward.\""
],
[
"“사실 이 학교는 옛날에 내가 다니던/다녔던/다닌 학교야.”",
"\"Actually, this is the school I went to a long time ago.\"",
"\"Actually, this school is the school I used to attend long ago.\""
],
[
"‘학교 구경’을 다 하고 중국집에 갔어요.",
"After the 'school tour,' they went to a Chinese restaurant."
],
[
"“여기는 아빠가 옛날에 자주 짜장면(을) 먹던/먹었던/먹은 식당인데 주인이 바뀌어서 그런지 맛이 좀 다르네“",
"Dad: \"I used to eat jajangmyeon here a lot. Maybe because the owner changed, it tastes a little different.\"",
"\"Here is a restaurant where Dad often used to eat jajangmyeon long ago, but maybe because the owner changed, the taste is a bit different.\""
],
[
"사실 이 동네는 아버지가 옛날에 살던/살았던 동네였어요.",
"Actually, this was the neighborhood where his father used to live.",
"Actually, this neighborhood was the neighborhood where the father used to live long ago."
],
[
"그래서 아버지가 이 동네에 대한 추억이 많았어요.",
"So his father had a lot of memories of this neighborhood.",
"So the father had many memories about this neighborhood."
]
],
"w": [
[
"이사가다",
"to move (to a new home)"
],
[
"회사",
"company, work"
],
[
"곧",
"soon"
],
[
"최근",
"recent(ly)"
],
[
"찾아 다니다",
"to go around looking for"
],
[
"드디어",
"finally"
],
[
"마음에 들다",
"to like, to be pleased with"
],
[
"계약하다",
"to sign a contract"
],
[
"따라가다",
"to go along, to follow"
],
[
"도착하다",
"to arrive"
],
[
"가리키다",
"to point at"
],
[
"구경하다",
"to look around"
],
[
"근처",
"nearby"
],
[
"어떤",
"a (certain), some"
],
[
"너희",
"you guys"
],
[
"앞으로",
"from now on"
],
[
"다니다",
"to attend (school), to go regularly"
],
[
"사실",
"actually"
],
[
"옛날",
"long ago, old days"
],
[
"중국집",
"Chinese restaurant"
],
[
"주인",
"owner"
],
[
"바뀌다",
"to change, to be changed"
],
[
"-어서 그런지",
"maybe because"
],
[
"동네",
"neighborhood"
],
[
"-에 대한",
"about (before a noun)"
],
[
"추억",
"(fond) memory"
]
],
"p": [
{
"e": "-던 (used to)",
"s": "사실 이 동네는 아버지가 옛날에 살던/살았던 동네였어요.",
"v": "dhf7yD2Z1so",
"t": "S027 어렸을 때 자주 가던 식당 이름이 기억이 안나요",
"ev": "제가 옛날에 살던 집 앞에 작은 중국 식당이 하나 있었어요."
},
{
"e": "-(으)ㄹ + noun (the ... we will ...)",
"s": "아버지가 그 학교를 가리키면서 “여기가 앞으로 너희들이 다닐 학교야” 라고 말했어요."
},
{
"e": "-어서 그런지 (maybe because)",
"s": "“여기는 아빠가 옛날에 자주 짜장면(을) 먹던/먹었던/먹은 식당인데 주인이 바뀌어서 그런지 맛이 좀 다르네“",
"v": "My0sj9RZ5g4",
"t": "비가 와서 그런지 파전이 더 맛있었어요",
"ev": "비가 와서 그런지 파전이 더 맛있었어요"
},
{
"e": "-에 대한 추억 (memories of)",
"s": "그래서 아버지가 이 동네에 대한 추억이 많았어요."
}
]
},
"없어진 수박 1": {
"s": [
[
"제리가 부엌에서 수박을 먹고 있었어요.",
"Jerry was eating watermelon in the kitchen."
],
[
"그 때 티나한테(서) 전화가 왔어요.",
"Just then, Tina called.",
"At that time, a call came from Tina."
],
[
"그래서 (제리가) 먹던 수박을 식탁 위에 두고 방에 들어가서 전화를 받았어요.",
"So Jerry left the watermelon he was eating on the table and went into his room to take the call.",
"So he put the watermelon he was eating on the table, went into his room, and answered the phone."
],
[
"그 때 누가 제리 방(문)을 노크했어요.",
"Then someone knocked on Jerry's door."
],
[
"“똑똑” 엘리스였어요.",
"\"Knock knock.\" It was Alice."
],
[
"“왜?” 제리가 문을 열었어요.",
"Jerry: \"What?\" Jerry opened the door."
],
[
"“아니야, 하던 거 해.” 엘리스가 묘한 표정을 지으면서 문을 닫았어요.",
"Alice: \"Never mind, keep doing what you were doing.\" Alice closed the door with a strange look on her face.",
"\"No, do what you were doing.\" Making a strange expression, Alice closed the door."
],
[
"제리가 전화를 다 하고 다시 부엌으로 왔어요.",
"Jerry finished his call and came back to the kitchen."
],
[
"그런데 아까 먹던 수박이 안 보였어요.",
"But the watermelon he had been eating was gone.",
"But the watermelon he was eating earlier wasn't seen."
],
[
"“야, 내가 아까 먹던 수박 (못) 봤냐?“",
"Jerry: \"Hey, did you see the watermelon I was eating earlier?\""
],
[
"엘리스가 다시 알 수 없는 표정을 지었어요.",
"Alice made that hard-to-read face again.",
"Alice again made an expression that can't be known."
],
[
"엘리스가 제일 좋아하는 과일은 수박이에요.",
"Alice's favorite fruit is watermelon.",
"The fruit Alice likes the most is watermelon."
]
],
"w": [
[
"부엌",
"kitchen"
],
[
"수박",
"watermelon"
],
[
"그 때",
"at that time, just then"
],
[
"전화가 오다",
"to get a call"
],
[
"두다",
"to put, to leave (something)"
],
[
"식탁",
"dining table"
],
[
"전화를 받다",
"to answer the phone"
],
[
"노크하다",
"to knock"
],
[
"똑똑",
"knock knock"
],
[
"문을 열다 / 닫다",
"to open / close the door"
],
[
"-던",
"was ...ing (and stopped)"
],
[
"하던 거",
"what you were doing"
],
[
"묘하다",
"strange, hard to put into words"
],
[
"표정",
"facial expression"
],
[
"표정을 짓다",
"to make a face"
],
[
"-(으)면서",
"while ...ing"
],
[
"다시",
"again"
],
[
"아까",
"a little while ago"
],
[
"안 보이다",
"to be nowhere to be seen"
],
[
"봤냐?",
"did you see? (casual)"
],
[
"알 수 없다",
"can't tell, unreadable"
],
[
"제일",
"the most"
],
[
"과일",
"fruit"
]
],
"p": [
{
"e": "먹던 수박 (the watermelon I was eating)",
"s": "“야, 내가 아까 먹던 수박 (못) 봤냐?“",
"v": "xKY9tm_v1yg",
"t": "S028 누나, 내가 마시던 우유 못 봤어",
"ev": "누나, 아까 내가 마시던 우유 못 봤어?"
},
{
"e": "하던 거 해 (keep doing what you were doing)",
"s": "“아니야, 하던 거 해.” 엘리스가 묘한 표정을 지으면서 문을 닫았어요.",
"v": "xKY9tm_v1yg",
"t": "S028 누나, 내가 마시던 우유 못 봤어",
"ev": "제리는 눈이 너무 아파서 하던 일을 멈추고 눈을 감았어요."
},
{
"e": "표정을 짓다 (to make a face)",
"s": "엘리스가 다시 알 수 없는 표정을 지었어요.",
"v": "nx4_rf1gp4g",
"t": "한 번도 돈을 안 내는 거야 (Part 3/3)",
"ev": "그치? 그래서 나도 n분의 1 안 한거 이번이 처음이라고 했더니 막 똥 씹은 표정 짓는 거 있지."
}
]
},
"강남 데이트 1": {
"s": [
[
"제리가 오늘 티나하고 강남에서 데이트를 하기로 했어요.",
"Jerry and Tina planned a date in Gangnam today.",
"Jerry decided to go on a date with Tina in Gangnam today."
],
[
"그래서 오전 11시에 강남역 2번 출구 앞에 있는 (한) 커피숍에서 티나를 만났어요.",
"So at 11 a.m. he met Tina at a coffee shop in front of Exit 2 of Gangnam Station.",
"So at 11 a.m., at a coffee shop that is in front of Gangnam Station Exit 2, he met Tina."
],
[
"“오늘 먹고 싶은 거 있어?”",
"Jerry: \"Is there anything you want to eat today?\""
],
[
"“어, 짜장면 먹고 싶어. 아, 그리고 나 오늘 하고 싶은 거 있어.“",
"Tina: \"Yeah, I want jajangmyeon. Oh, and there's something I want to do today.\""
],
[
"“뭔데?”",
"Jerry: \"What is it?\""
],
[
"“타로 카페에서 타로 점 보고 싶어.”",
"Tina: \"I want to get a tarot reading at a tarot cafe.\""
],
[
"“그래, 알았어. 타로점 보고 지난 번에 갔던/간 중국집에 갈래? “",
"Jerry: \"Okay, sure. After the tarot reading, want to go to the Chinese restaurant we went to last time?\""
],
[
"“어, 그래. 그 때 먹었던/먹던(?)/ 먹은 탕수육(이) 진짜 맛있었어.”",
"Tina: \"Yeah, okay. The sweet and sour pork we had then was really good.\"",
"Tina: \"Yeah, sure. The sweet and sour pork that we ate then was really delicious.\""
],
[
"두 사람이 타로 점 보고 나서 지난 번에 갔던/간 중국 식당에 갔어요.",
"After getting their tarot reading, the two of them went to the Chinese restaurant they had been to last time.",
"After the two people got a tarot reading, they went to the Chinese restaurant that they went to last time."
],
[
"식당에 사람들이 많았어요.",
"The restaurant was crowded.",
"At the restaurant, there were many people."
],
[
"지난 번에 서빙했던/서빙한/서빙하던(?) 직원도 있었어요.",
"The server who served them last time was there too.",
"The staff member who served last time was also there."
],
[
"(그)직원이 하던 일을 멈추고 제리네 테이블로 주문을 받으러 왔어요.",
"The server stopped what he was doing and came to Jerry's table to take their order.",
"That staff member stopped the work he was doing and came to Jerry's table to take the order."
],
[
"그런데 제리가 화장실이 너무 급해서 주문을 하지 않고 화장실에 갔어요.",
"But Jerry really needed the bathroom, so he went without ordering.",
"But because the bathroom was too urgent for Jerry, he didn't order and went to the bathroom."
],
[
"“나는 지난 번에 먹었던 거/먹던 거/먹은 거 주문해 줘.”",
"Jerry: \"Order me what I had last time.\"",
"Jerry: \"For me, order the thing I ate last time.\""
],
[
"제리가 화장실에 가면서 티나한테 부탁했어요.",
"Jerry asked Tina as he headed to the bathroom.",
"While going to the bathroom, Jerry asked Tina a favor."
],
[
"제리가 화장실에 가 있는 동안 티나가 제리가 지난 번에 먹은/먹었던/먹던 탕수육하고 자기가 먹은/먹었던/먹던 쟁반짜장을 주문했어요.",
"While Jerry was in the bathroom, Tina ordered the sweet and sour pork Jerry had last time and the tray jajangmyeon she had.",
"While Jerry was gone to the bathroom, Tina ordered the sweet and sour pork that Jerry ate last time and the tray jajangmyeon that she herself ate."
]
],
"w": [
[
"데이트를 하다",
"to go on a date"
],
[
"-기로 하다",
"to decide/plan to"
],
[
"오전",
"a.m., morning"
],
[
"출구",
"exit"
],
[
"입구",
"entrance"
],
[
"커피숍",
"coffee shop"
],
[
"-고 싶은 거",
"something (I) want to ..."
],
[
"뭔데?",
"what is it?"
],
[
"타로 점(을) 보다",
"to get a tarot reading"
],
[
"-(으)ㄹ래?",
"do you want to ...?"
],
[
"지난 번에",
"last time"
],
[
"-았/었던",
"that (I) did before"
],
[
"탕수육",
"sweet and sour pork"
],
[
"-고 나서",
"after ...ing"
],
[
"서빙하다",
"to serve (at a restaurant)"
],
[
"직원",
"staff member, server"
],
[
"멈추다",
"to stop"
],
[
"주문을 받다",
"to take an order"
],
[
"급하다",
"to be urgent"
],
[
"화장실이 급하다",
"to really need the bathroom"
],
[
"부탁하다",
"to ask a favor"
],
[
"-는 동안",
"while"
],
[
"자기",
"oneself, her own"
],
[
"쟁반짜장",
"jajangmyeon served on a big tray"
]
],
"p": [
{
"e": "-고 싶은 거 (something I want to ...)",
"s": "“어, 짜장면 먹고 싶어. 아, 그리고 나 오늘 하고 싶은 거 있어.“"
},
{
"e": "지난 번에 갔던 (that we went to last time)",
"s": "두 사람이 타로 점 보고 나서 지난 번에 갔던/간 중국 식당에 갔어요.",
"v": "dhf7yD2Z1so",
"t": "S027 어렸을 때 자주 가던 식당 이름이 기억이 안나요",
"ev": "우리 작년에 갔던 스키장 기억나?"
},
{
"e": "-(으)ㄹ래? (do you want to ...?)",
"s": "“그래, 알았어. 타로점 보고 지난 번에 갔던/간 중국집에 갈래? “",
"v": "WVjU24paufA",
"t": "야, 햄버거가 당기는데땡기는데, 롯데리아 갈래",
"ev": "\"야, 햄버거(가) 당긴다, 롯데리아 갈래?\""
},
{
"e": "-는 동안 (while)",
"s": "제리가 화장실에 가 있는 동안 티나가 제리가 지난 번에 먹은/먹었던/먹던 탕수육하고 자기가 먹은/먹었던/먹던 쟁반짜장을 주문했어요."
}
]
},
"플레이스테이션 약속 1": {
"s": [
[
"요코가 제리한테 전화를 했어요.",
"Yoko called Jerry."
],
[
"요코: 내일 뭐 할 거야?",
"Yoko: What are you doing tomorrow?",
"Yoko: What are you going to do tomorrow?"
],
[
"제리: 그냥 집에서 넷플릭스 볼 거야.",
"Jerry: I'm just going to watch Netflix at home."
],
[
"요코: 그래? 그러면 우리 집에서 놀자. 나 어제 플레이스테이션 5 (를) 샀어.",
"Yoko: Really? Then come hang out at my place. I bought a PlayStation 5 yesterday.",
"Yoko: Yeah? Then let's play at my house. I bought a PlayStation 5 yesterday."
],
[
"제리: 그래,(그러면 내일 니네 집에) 갈게.",
"Jerry: Okay, I'll come (to your place tomorrow)."
],
[
"요코: 근데 나 오전에는 태권도 학원에 가. 오후에 보자.",
"Yoko: But I go to taekwondo class in the morning. Let's meet in the afternoon.",
"Yoko: But in the morning I go to a taekwondo academy. Let's see each other in the afternoon."
],
[
"제리: 그래, 그럼(=그러면) 오후 2시까지 갈게.",
"Jerry: Okay, then I'll be there by 2 p.m.",
"Jerry: Okay, then I'll go by 2 p.m."
],
[
"요코: 알았어. 내일 보자.",
"Yoko: Got it. See you tomorrow."
],
[
"제리: 어, 내일 보자~",
"Jerry: Yeah, see you tomorrow~"
],
[
"제리가 전화를 끊었어요.",
"Jerry hung up."
],
[
"제리가 전화를 끊자마자 토니한테(서) 전화가 왔어요.",
"As soon as Jerry hung up, Tony called.",
"As soon as Jerry hung up the phone, a call came from Tony."
],
[
"토니: 내일 뭐 해?",
"Tony: What are you doing tomorrow?"
],
[
"제리: 나 내일 요코 집에 가서 플레이스테이션 할 거야. 너도 (나랑) 같이 가자.",
"Jerry: I'm going to Yoko's tomorrow to play PlayStation. Come with me.",
"Jerry: Tomorrow I'm going to go to Yoko's house and play PlayStation. You too, let's go together (with me)."
],
[
"토니: 그래, 갈게",
"Tony: Sure, I'll come."
],
[
"-다음 날-",
"- The next day -"
],
[
"제리하고 요코하고 토니가 요코 집에서 플레이스테이션을 했어요.",
"Jerry, Yoko and Tony played PlayStation at Yoko's house."
],
[
"게임을 하고 나서 식당에 갔어요.",
"After playing games, they went to a restaurant."
],
[
"금요일이라서 식당에 사람들이 많았어요.",
"It was Friday, so the restaurant was crowded.",
"Because it was Friday, there were many people at the restaurant."
],
[
"“여기요, 주문할게요“.",
"Jerry: \"Excuse me, we'd like to order.\"",
"Jerry: \"Here, I'll order.\""
],
[
"제리가 주문을 하려고 식당 직원을 불렀어요.",
"Jerry called the server over to order.",
"Jerry called the restaurant staff in order to order."
],
[
"“네~”",
"Server: \"Yes~\""
],
[
"“여기(는) 뭐가 맛있어요?”",
"Jerry: \"What's good here?\"",
"Jerry: \"Here, what is delicious?\""
],
[
"“ 다 맛있어요.＂",
"Server: \"Everything is good.\""
],
[
"“추천 좀 해주세요.”",
"Jerry: \"Please recommend something.\""
],
[
"“저희 가게는 피자가 맛있어요”",
"Server: \"Our pizza is really good.\"",
"Server: \"Our shop, the pizza is delicious.\""
],
[
"“그래요? 그러면, 피자로 (주문)할게요”",
"Jerry: \"Really? Then we'll have the pizza.\"",
"Jerry: \"Really? Then I'll order with pizza.\""
],
[
"- 한 시간 뒤-",
"- One hour later -"
],
[
"제리하고 친구들이 저녁을 다 먹었어요.",
"Jerry and his friends finished dinner."
],
[
"그리고 제리가 계산을 하려고 카운터로 갔어요.",
"Then Jerry went to the counter to pay.",
"And Jerry went to the counter in order to pay."
],
[
"카운터에 사람이 없었어요.",
"There was no one at the counter."
],
[
"“여기요~, 계산할게요”",
"Jerry: \"Excuse me~ I'd like to pay.\"",
"Jerry: \"Here~ I'll pay.\""
],
[
"제리가 친구들하고 저녁을 먹고 나서 집에 왔어요.",
"After dinner with his friends, Jerry came home.",
"After Jerry ate dinner with friends, he came home."
],
[
"제리가 현관문을 닫자마자 엄마가 화난 목소리로 말했어요.",
"As soon as Jerry closed the front door, his mom spoke in an angry voice."
],
[
"“야, 너 오늘 왜 ‘방청소’ 안 했어?”",
"Mom: \"Hey, why didn't you clean your room today?\""
],
[
"“아, 지금 청소할게요.”",
"Jerry (answer 1): \"Oh, I'll clean it now.\""
],
[
"“지금 청소할 거예요. 아까 청소기 배터리가 없었어요“",
"Jerry (answer 2): \"I'm going to clean it now (I already planned to). The vacuum battery was dead earlier.\""
],
[
"제리가 한 시간 동안 방청소를 했어요.",
"Jerry cleaned his room for an hour."
],
[
"방청소를 하고 나서 샤워를 했어요.",
"After cleaning his room, he took a shower."
],
[
"제리가 샤워를 하고 나서 넷플릭스를 보려고 침대에 누웠어요.",
"After his shower, Jerry lay down in bed to watch Netflix.",
"After Jerry took a shower, he lay down on the bed in order to watch Netflix."
],
[
"침대에 눕자마자 토니한테(서) 전화가 왔어요.",
"As soon as he lay down, Tony called.",
"As soon as he lay down on the bed, a call came from Tony."
],
[
"사실 토니가 요코를 좋아해요.",
"Actually, Tony likes Yoko."
],
[
"그런데 좋아한다고 아직 말을 못 했어요.",
"But he hasn't been able to tell her yet.",
"But he couldn't say yet that he likes her."
],
[
"“(요코한테) 좋아한다고 말 해. (니가) 말 안 하면 요코가 몰라“",
"Jerry: \"Tell (Yoko) you like her. If you don't say it, she won't know.\"",
"Jerry: \"Say (to Yoko) that you like her. If you don't say it, Yoko doesn't know.\""
],
[
"“알았어… 말할게.”",
"Tony: \"Okay… I'll tell her.\""
]
],
"w": [
[
"넷플릭스",
"Netflix"
],
[
"놀다",
"to hang out, to play"
],
[
"-자",
"let's ..."
],
[
"플레이스테이션",
"PlayStation"
],
[
"-(으)ㄹ게",
"I'll ... (promise)"
],
[
"-(으)ㄹ 거야",
"I'm going to ... (plan)"
],
[
"니네 / 너네",
"your (place), you guys"
],
[
"근데 = 그런데",
"but, by the way"
],
[
"태권도 학원",
"taekwondo school"
],
[
"그럼 = 그러면",
"then, if so"
],
[
"전화를 끊다",
"to hang up"
],
[
"-자마자",
"as soon as"
],
[
"다음 날",
"the next day"
],
[
"-고 나서",
"after ...ing"
],
[
"-(이)라서",
"because it is"
],
[
"주문하다",
"to order"
],
[
"-(으)려고",
"in order to"
],
[
"부르다",
"to call (someone over)"
],
[
"직원",
"staff, server"
],
[
"추천해 주다",
"to recommend (for someone)"
],
[
"저희",
"we, our (humble)"
],
[
"가게",
"shop, restaurant"
],
[
"계산하다",
"to pay the bill"
],
[
"현관문",
"front door"
],
[
"화난 목소리",
"angry voice"
],
[
"방청소",
"cleaning one's room"
],
[
"청소기",
"vacuum cleaner"
],
[
"눕다",
"to lie down"
],
[
"사실",
"actually"
],
[
"아직",
"yet, still"
],
[
"모르다",
"to not know"
]
],
"p": [
{
"e": "-(으)ㄹ게요 (I'll ...)",
"s": "“여기요, 주문할게요“.",
"v": "TPrsCbh_PI0",
"t": "여기요 주문할게요 (Part 3/3)",
"ev": "민수: 여기요~ 주문할게요."
},
{
"e": "계산할게요 (I'd like to pay)",
"s": "“여기요~, 계산할게요”",
"v": "TPrsCbh_PI0",
"t": "여기요 주문할게요 (Part 3/3)",
"ev": "민수: 여기요, 계산할게요."
},
{
"e": "-자마자 (as soon as)",
"s": "제리가 현관문을 닫자마자 엄마가 화난 목소리로 말했어요."
},
{
"e": "-고 나서 (after ...ing)",
"s": "방청소를 하고 나서 샤워를 했어요.",
"v": "6C2cyqF93mY",
"t": "토니가 배고프다고 빵집에 가자는 거예요",
"ev": "어찌저찌해서 아침 먹고 나서 학교에 가다가 토니를 만났어요."
}
]
},
"대니랑 엘리스는 뭐 해? 1": {
"s": [
[
"어머니가 일이 끝나고 집에 왔어요.",
"Mom finished work and came home.",
"Mom's work ended and she came home."
],
[
"“지금 대니 뭐 하고 있어?” 어머니가 제리한테 물었어요.",
"\"What's Danny doing right now?\" Mom asked Jerry."
],
[
"“지금 (대니는) 방에서 공부하는 것 같아요“ 라고 제리가 말했어요.",
"\"I think (Danny's) studying in his room right now,\" Jerry said.",
"\"Now (Danny) seems to be studying in his room,\" Jerry said."
],
[
"“엘리스는 뭐해?” 라고 어머니가 물었어요.",
"\"What's Alice doing?\" Mom asked."
],
[
"“엘리스는 마당에서 강아지하고 노는 것 같아요.” 라고 제리가 말했어요.",
"\"I think Alice is playing with the dog in the yard,\" Jerry said.",
"\"Alice seems to be playing with the puppy in the yard,\" Jerry said."
]
],
"w": [
[
"어머니",
"mother"
],
[
"일이 끝나다",
"work is over"
],
[
"물었어요 (묻다)",
"asked (to ask)"
],
[
"-고 있다",
"to be ...ing"
],
[
"-는 것 같아요",
"I think / it seems (doing)"
],
[
"방",
"room"
],
[
"공부하다",
"to study"
],
[
"-(이)라고 말하다",
"to say \"...\""
],
[
"마당",
"yard"
],
[
"강아지",
"puppy, dog"
],
[
"놀다",
"to play"
],
[
"-하고",
"with"
]
],
"p": [
{
"e": "-는 것 같아요 (I think ... is ...ing)",
"s": "“지금 (대니는) 방에서 공부하는 것 같아요“ 라고 제리가 말했어요.",
"v": "htSwcCMuqKo",
"t": "이 옷이 저한테 안 맞는 것 같아요 (Part 2/2)",
"ev": "이 옷이 저한테 안 맞는 것 같아요"
},
{
"e": "노는 것 같아요 (seems to be playing)",
"s": "“엘리스는 마당에서 강아지하고 노는 것 같아요.” 라고 제리가 말했어요."
},
{
"e": "뭐 하고 있어? (what are you/they doing?)",
"s": "“지금 대니 뭐 하고 있어?” 어머니가 제리한테 물었어요."
}
]
},
"어머니의 물김치 1": {
"s": [
[
"오늘 어머니가 물김치를 만들었어요.",
"Today Mom made water kimchi."
],
[
"어머니가 제리하고 대니한테 “맛이 어때?” 라고 물었어요.",
"Mom asked Jerry and Danny, \"How does it taste?\"",
"Mom asked Jerry and Danny, \"How is the taste?\""
],
[
"제리가 “맛있어요” 라고 대답했어요.",
"Jerry answered, \"It's delicious.\""
],
[
"대니는 “조금 짠 것 같아요“ 라고 말했어요.",
"Danny said, \"I think it's a little salty.\"",
"Danny said, \"It seems a little salty.\""
],
[
"그래서 어머니가 물김치에 물을 조금 더 넣었어요.",
"So Mom added a little more water to the water kimchi.",
"So Mom put a little more water in the water kimchi."
]
],
"w": [
[
"물김치",
"water kimchi (mild kimchi in broth)"
],
[
"만들다",
"to make"
],
[
"맛",
"taste"
],
[
"어때?",
"how is it?"
],
[
"대답하다",
"to answer"
],
[
"짜다",
"to be salty"
],
[
"-(으)ㄴ 것 같아요",
"I think it's ... / it seems ..."
],
[
"맵다",
"to be spicy"
],
[
"달다",
"to be sweet"
],
[
"쓰다",
"to be bitter"
],
[
"시다",
"to be sour"
],
[
"싱겁다",
"to be bland"
],
[
"소금",
"salt"
],
[
"설탕",
"sugar"
],
[
"물",
"water"
],
[
"조금 더",
"a little more"
],
[
"넣다",
"to put in, to add"
]
],
"p": [
{
"e": "짠 것 같아요 (I think it's salty)",
"s": "대니는 “조금 짠 것 같아요“ 라고 말했어요.",
"v": "xQyJdUVTqDw",
"t": "아기가 배가 고픈 것 같아요 (Part 2/2)",
"ev": "국이 좀 짠 것 같아요."
},
{
"e": "맛이 어때? (how does it taste?)",
"s": "어머니가 제리하고 대니한테 “맛이 어때?” 라고 물었어요."
},
{
"e": "조금 더 넣다 (to add a little more)",
"s": "그래서 어머니가 물김치에 물을 조금 더 넣었어요."
}
]
},
"어디 있는지 몰라요 1": {
"s": [
[
"제리가 거실에서 텔레비전을 보고 있었어요.",
"Jerry was watching TV in the living room."
],
[
"그 때 어머니가 집에 돌아왔어요.",
"Just then, Mom came back home."
],
[
"“대니(는) 지금 어디에 있어?“",
"Mom: \"Where's Danny right now?\""
],
[
"어머니가 (제리한테) 대니가 지금 어디에 있는지 물었어요.",
"Mom asked (Jerry) where Danny was.",
"Mom asked (Jerry) where Danny is now."
],
[
"“저도 (대니가 어디에 있는지) 잘 모르겠어요“",
"Jerry: \"I'm not sure (where he is) either.\"",
"Jerry: \"I also don't really know (where Danny is).\""
],
[
"제리가 (자기도) 대니가 어디에 있는지 모르겠다고 했어요.",
"Jerry said he didn't know where Danny was (either).",
"Jerry said that (he himself also) doesn't know where Danny is."
],
[
"“너 혹시 엄마 핸드폰 봤어? (내가) 핸드폰을 어디에 두었는지 잊어버렸어.“",
"Mom: \"Did you happen to see my phone? I forgot where I put it.\"",
"Mom: \"You, by any chance, saw Mom's phone? I forgot where (I) put the phone.\""
],
[
"엄마가 제리한테 자기 핸드폰이 어디에 있는지 물었어요.",
"Mom asked Jerry where her phone was.",
"Mom asked Jerry where her own phone is."
],
[
"“저도 못 봤어요. (제가 핸드폰을 ) 보면 (핸드폰이 어디에 있는지) 알려 줄게요”",
"Jerry: \"I haven't seen it either. If I see it, I'll let you know (where it is).\"",
"Jerry: \"I couldn't see it either. If (I) see (the phone), I'll tell you (where the phone is).\""
],
[
"제리가 핸드폰을 보면 (엄마한테) (핸드폰이) 어디에 있는지 알려 주겠다고 했어요.",
"Jerry said that if he saw the phone, he would tell (Mom) where it was.",
"Jerry said that if he sees the phone, he will tell (Mom) where (the phone) is."
],
[
"제리가 텔레비전을 다 보고 자기 방에 들어갔어요.",
"Jerry finished watching TV and went into his room.",
"Jerry watched all of the TV and went into his own room."
]
],
"w": [
[
"거실",
"living room"
],
[
"텔레비전",
"TV"
],
[
"돌아오다",
"to come back"
],
[
"-는지",
"whether / where / how ... (indirect question)"
],
[
"묻다 (물었어요)",
"to ask (asked)"
],
[
"모르겠어요",
"I don't know, I'm not sure"
],
[
"잘 모르겠어요",
"I'm not really sure"
],
[
"-겠다고 했어요",
"said (he) would / said (he) doesn't know"
],
[
"자기",
"oneself"
],
[
"혹시",
"by any chance"
],
[
"핸드폰",
"cell phone"
],
[
"두다",
"to put, to leave"
],
[
"두었는지 = 뒀는지",
"where (I) put it"
],
[
"잊어버리다",
"to forget"
],
[
"알려 주다",
"to let someone know, to tell"
],
[
"다 보다",
"to finish watching"
],
[
"들어가다",
"to go in"
]
],
"p": [
{
"e": "-는지 잘 모르겠어요 (I'm not sure ...)",
"s": "“저도 (대니가 어디에 있는지) 잘 모르겠어요“",
"v": "c2iIca8ocYs",
"t": "식당 한국어",
"ev": "죄송해요. 음료수 어떻게 주문하는지 잘 모르겠어요."
},
{
"e": "어디에 두었는지 (where I put it)",
"s": "“너 혹시 엄마 핸드폰 봤어? (내가) 핸드폰을 어디에 두었는지 잊어버렸어.“"
},
{
"e": "혹시 (by any chance)",
"s": "“너 혹시 엄마 핸드폰 봤어? (내가) 핸드폰을 어디에 두었는지 잊어버렸어.“"
},
{
"e": "알려 줄게요 (I'll let you know)",
"s": "“저도 못 봤어요. (제가 핸드폰을 ) 보면 (핸드폰이 어디에 있는지) 알려 줄게요”"
}
]
},
"요코 집에 어떻게 가요? 1": {
"s": [
[
"제리가 내일 토니하고 요코 집에 놀러 가기로 했어요.",
"Jerry and Tony are going to visit Yoko's house tomorrow.",
"Jerry decided to go to Yoko's house to hang out with Tony tomorrow."
],
[
"그런데 토니가 요코 집이 어디에 있는지 몰라요.",
"But Tony doesn't know where Yoko's house is."
],
[
"“나 요코 집에 어떻게 가는지 몰라.“",
"Tony: \"I don't know how to get to Yoko's house.\"",
"Tony: \"I don't know how one goes to Yoko's house.\""
],
[
"토니가 제리한테 요코 집에 어떻게 가는지 모른다고 말했어요.",
"Tony told Jerry he didn't know how to get to Yoko's house.",
"Tony said to Jerry that he doesn't know how to go to Yoko's house."
],
[
"“어떻게 가는지 (좀) 알려 줘“ 토니가 말했어요.",
"\"Tell me how to get there,\" Tony said.",
"\"(Please) let me know how to go,\" Tony said."
],
[
"그래서 제리가 토니한테 요코 집에 어떻게 가는지 알려줬어요.",
"So Jerry told Tony how to get to Yoko's house.",
"So Jerry let Tony know how to go to Yoko's house."
]
],
"w": [
[
"놀러 가다",
"to go (somewhere) to hang out"
],
[
"-기로 하다",
"to decide/plan to"
],
[
"어디에 있는지",
"where (it) is"
],
[
"어떻게 가는지",
"how to get there"
],
[
"모르다 (몰라요)",
"to not know"
],
[
"모른다고 말하다",
"to say (one) doesn't know"
],
[
"알다 (알아요)",
"to know"
],
[
"알리다",
"to inform"
],
[
"알려 주다",
"to let someone know, to tell"
],
[
"알려 줘",
"tell me (casual)"
],
[
"좀",
"please, a little (softener)"
],
[
"혹시",
"by any chance"
]
],
"p": [
{
"e": "어떻게 가는지 몰라 (I don't know how to get there)",
"s": "“나 요코 집에 어떻게 가는지 몰라.“",
"v": "c2iIca8ocYs",
"t": "식당 한국어",
"ev": "죄송해요. 음료수 어떻게 주문하는지 잘 모르겠어요."
},
{
"e": "알려 줘 (tell me, let me know)",
"s": "“어떻게 가는지 (좀) 알려 줘“ 토니가 말했어요."
},
{
"e": "-기로 했어요 (decided/planned to)",
"s": "제리가 내일 토니하고 요코 집에 놀러 가기로 했어요.",
"v": "x4dKLKf7Is0",
"t": "S033 제리가 캠핑을 가기로 했어요",
"ev": "제리가 캠핑을 가기로 했어요"
}
]
},
"데이트 준비 1": {
"s": [
[
"제리가 오늘 티나하고 저녁 6시에 데이트를 하기로 했어요.",
"Jerry has a date with Tina at 6 this evening.",
"Jerry decided to go on a date with Tina today at 6 p.m."
],
[
"그런데 (제리가) 오늘 어디서 저녁을 먹을지 아직 못 정했어요.",
"But Jerry still hadn't decided where to have dinner tonight.",
"But (Jerry) couldn't decide yet where to eat dinner today."
],
[
"그래서 토니한테 전화해서 어디가 좋을지/좋은지 물어봤어요.",
"So he called Tony and asked where would be good.",
"So he called Tony and asked where would be good / is good."
],
[
"토니가 강남에 있는 한 스테이크집을 추천해 줬어요.",
"Tony recommended a steak house in Gangnam.",
"Tony recommended a steak house that is in Gangnam."
],
[
"그리고 제리가 오늘 무슨 옷을 입을지 고민 했어요.",
"Jerry also thought hard about what to wear today.",
"And Jerry worried about what clothes to wear today."
],
[
"레스토랑에 가니까 정장을 입고 가기로 했어요.",
"Since they were going to a restaurant, he decided to wear a suit.",
"Because he goes to a restaurant, he decided to wear a suit and go."
]
],
"w": [
[
"데이트를 하다",
"to go on a date"
],
[
"-기로 하다",
"to decide/plan to"
],
[
"-(으)ㄹ지",
"where/what/whether to ..."
],
[
"아직",
"yet, still"
],
[
"정하다",
"to decide, to choose"
],
[
"못 정했어요",
"couldn't decide (yet)"
],
[
"전화하다",
"to call"
],
[
"물어보다",
"to ask"
],
[
"한 스테이크집",
"a steak house"
],
[
"추천하다",
"to recommend"
],
[
"추천해 주다",
"to recommend (for someone)"
],
[
"무슨 옷",
"what clothes"
],
[
"입다",
"to wear"
],
[
"고민하다",
"to think hard about (a hard choice)"
],
[
"-(으)니까",
"because, since"
],
[
"정장",
"suit, formal wear"
]
],
"p": [
{
"e": "어디서 먹을지 (where to eat)",
"s": "그런데 (제리가) 오늘 어디서 저녁을 먹을지 아직 못 정했어요."
},
{
"e": "뭘 입을지 고민하다 (to think hard about what to wear)",
"s": "그리고 제리가 오늘 무슨 옷을 입을지 고민 했어요."
},
{
"e": "추천해 주다 (to recommend)",
"s": "토니가 강남에 있는 한 스테이크집을 추천해 줬어요.",
"v": "Mxh4MnC2mcU",
"t": "서울에 맛집 좀 추천해 주세요.",
"ev": "서울에 맛집 좀 추천해 주세요."
},
{
"e": "-기로 했어요 (decided to)",
"s": "레스토랑에 가니까 정장을 입고 가기로 했어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "그런데 기침을 많이 해서 담배를 끊기로 했어요."
}
]
},
"망설이는 제리 1": {
"s": [
[
"제리가 아침에 일어나니까 비가 조금 오고 있었어요.",
"When Jerry woke up in the morning, it was raining a little.",
"When Jerry got up in the morning, it was raining a little."
],
[
"그래서 조깅을 갈지 (말지) 잠시 망설였어요.",
"So he hesitated for a moment about whether to go jogging (or not)."
],
[
"결국 조깅을 가기로 했어요.",
"In the end, he decided to go jogging."
],
[
"조깅을 하고 있는데 비가 더 많이 오기 시작했어요.",
"While he was jogging, it started raining harder.",
"He was jogging, and the rain started to come more."
],
[
"그래서 조깅을 계속할지 그만할지 망설였어요.",
"So he hesitated about whether to keep jogging or stop."
],
[
"결국 그만하기로 했어요.",
"In the end, he decided to stop."
],
[
"집에 오니까 엄마가 팬케이크를 만들고 있었어요.",
"When he got home, his mom was making pancakes.",
"When he came home, Mom was making pancakes."
],
[
"그래서 팬케이크에 시럽을 발라(서) 한 개 먹었어요.",
"So he put syrup on a pancake and ate one.",
"So he spread syrup on a pancake and ate one."
],
[
"너무 맛이 있어서 한 개 더 먹을지 고민했어요.",
"It was so good that he wondered whether to have one more.",
"Because it was so tasty, he agonized over whether to eat one more."
],
[
"그런데 요즘에 단 거(를) 너무 많이 먹는 것 같아서 그만 먹기로 했어요.",
"But he felt he'd been eating too many sweets lately, so he decided to stop.",
"But because it seems he eats sweet things too much these days, he decided to stop eating."
],
[
"그 때 전화가 왔어요.",
"Just then, his phone rang.",
"At that time, a call came."
],
[
"민수였어요.",
"It was Minsu."
],
[
"어제 싸운 것 때문에 (민수가) 전화한 것 같았어요.",
"It seemed Minsu was calling because of their fight yesterday.",
"It seemed (Minsu) called because of the thing they fought about yesterday."
],
[
"제리가 전화를 받을지 (말지) 잠시 망설였어요.",
"Jerry hesitated for a moment about whether to answer (or not)."
],
[
"받기 싫었지만 받았어요.",
"He didn't want to answer, but he did.",
"He didn't like to answer, but he answered."
],
[
"“어”",
"Jerry: \"Yeah.\""
],
[
"“우리 동네에 냉면집(이) 새로 생겼는데 갈래?“",
"Minsu: \"A new naengmyeon place opened in our neighborhood. Want to go?\"",
"Minsu: \"A naengmyeon restaurant newly appeared in our neighborhood. Will you go?\""
],
[
"“… “",
"Jerry: \"…\""
],
[
"제리가 대답을 할지 망설였어요.",
"Jerry hesitated about whether to answer.",
"Jerry hesitated about whether to give an answer."
],
[
"“그래, 가자“",
"Jerry: \"Okay, let's go.\""
],
[
"결국 가기로 했어요.",
"In the end, he decided to go."
],
[
"결국 화해하기로 했어요.",
"In the end, he decided to make up with Minsu.",
"In the end, he decided to make up."
]
],
"w": [
[
"일어나다",
"to get up"
],
[
"-(으)니까",
"when (I found that) ..."
],
[
"비가 오다",
"to rain"
],
[
"조깅",
"jogging"
],
[
"-(으)ㄹ지 (말지)",
"whether to ... (or not)"
],
[
"잠시",
"for a moment"
],
[
"망설이다",
"to hesitate"
],
[
"결국",
"in the end"
],
[
"-기로 하다",
"to decide to"
],
[
"-기 시작하다",
"to start ...ing"
],
[
"계속하다",
"to continue"
],
[
"그만하다",
"to stop"
],
[
"팬케이크",
"pancake"
],
[
"시럽",
"syrup"
],
[
"바르다 (발라요)",
"to spread"
],
[
"한 개 더",
"one more"
],
[
"고민하다",
"to think hard about"
],
[
"요즘에",
"these days"
],
[
"단 거",
"sweet things"
],
[
"-는 것 같아서",
"because it seems ..."
],
[
"싸우다",
"to fight, to argue"
],
[
"때문에",
"because of"
],
[
"-기 싫다",
"to not want to"
],
[
"동네",
"neighborhood"
],
[
"냉면집",
"naengmyeon restaurant"
],
[
"새로 생기다",
"to newly open"
],
[
"갈래?",
"want to go?"
],
[
"대답하다",
"to answer"
],
[
"화해하다",
"to make up"
]
],
"p": [
{
"e": "-(으)ㄹ지 (말지) 망설이다 (to hesitate over whether to)",
"s": "제리가 전화를 받을지 (말지) 잠시 망설였어요."
},
{
"e": "결국 -기로 했어요 (in the end, decided to)",
"s": "결국 조깅을 가기로 했어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "그런데 기침을 많이 해서 담배를 끊기로 했어요."
},
{
"e": "-(으)니까 (when ... , I found)",
"s": "집에 오니까 엄마가 팬케이크를 만들고 있었어요.",
"v": "ErEIh6IRNTI",
"t": "민지가 여동생을 매일 학교에 데려다 줘요. (Part 2/2)",
"ev": "3시 15분에 학교에 도착하니까 엘리스가 학교 현관에서 어머니를 기다리고 있었어요."
},
{
"e": "갈래? (want to go?)",
"s": "“우리 동네에 냉면집(이) 새로 생겼는데 갈래?“",
"v": "WVjU24paufA",
"t": "야, 햄버거가 당기는데땡기는데, 롯데리아 갈래",
"ev": "\"야, 햄버거(가) 당긴다, 롯데리아 갈래?\""
}
]
},
"편의점 알바 첫날 1": {
"s": [
[
"제리가 오늘부터 편의점에서 일을 시작했어요.",
"Jerry started working at a convenience store today.",
"From today, Jerry started work at a convenience store."
],
[
"한 손님이 편의점에 들어왔어요.",
"A customer came into the store."
],
[
"“(여기) 타이레놀 있어요?”",
"Customer: \"Do you have Tylenol (here)?\""
],
[
"그 손님이 (제리한테) 편의점에 타이레놀이 있는지 물었어요.",
"The customer asked (Jerry) if the store had Tylenol.",
"That customer asked (Jerry) whether there is Tylenol in the convenience store."
],
[
"“사장님, 우리 타이레놀 있어요?”",
"Jerry: \"Boss, do we have Tylenol?\""
],
[
"제리가 사장님한테 전화해서 편의점에 타이레놀이 있는지 물었어요.",
"Jerry called his boss and asked if the store had Tylenol.",
"Jerry called the boss and asked whether there is Tylenol in the store."
],
[
"사장님이 타이레놀이 있다고 말했어요.",
"The boss said they had Tylenol.",
"The boss said that there is Tylenol."
],
[
"“어디에 있어요?”",
"Jerry: \"Where is it?\""
],
[
"제리가 사장님한테 타이레놀이 어디에 있는지 물었어요.",
"Jerry asked his boss where the Tylenol was.",
"Jerry asked the boss where the Tylenol is."
],
[
"사장님이 타이레놀이 계산대 옆에 있다고 했어요.",
"The boss said it was next to the register.",
"The boss said that the Tylenol is next to the cash register."
],
[
"8시 반이 됐어요.",
"It was 8:30.",
"It became 8:30."
],
[
"사장님한테(서) 전화가 왔어요.",
"The boss called.",
"A call came from the boss."
],
[
"“이제 슬슬 마무리 해. 청소도 하고”",
"Boss: \"Start wrapping up now. Do the cleaning too.\"",
"Boss: \"Now little by little wrap up. Clean too.\""
],
[
"사장님이 제리한테 청소를 하라고 했어요.",
"The boss told Jerry to clean."
],
[
"그런데 제리가 어디서부터 청소할지 몰랐어요.",
"But Jerry didn't know where to start cleaning.",
"But Jerry didn't know from where to clean."
],
[
"“아, 가르쳐 주지도 않고 어떻게 청소하라는 거야?”",
"Jerry: \"Ugh, he doesn't even show me, so how am I supposed to clean?\"",
"Jerry: \"Ah, without even teaching me, how is he telling me to clean?\""
],
[
"그래서 청소를 제대로 안 했어요.",
"So he didn't clean properly."
],
[
"9시에 사장님이 왔어요.",
"At 9, the boss came."
],
[
"“야, 이게 뭐야? 일 똑바로 안 해?”",
"Boss: \"Hey, what is this? Can't you do your job right?\"",
"Boss: \"Hey, what is this? You won't do the work properly?\""
],
[
"사장님이 화가 나서 제리한테 똑바로 일을 하라고 했어요.",
"The boss got angry and told Jerry to do his job properly.",
"The boss got angry and told Jerry to do the work properly."
]
],
"w": [
[
"편의점",
"convenience store"
],
[
"알바",
"part-time job"
],
[
"시작하다",
"to start"
],
[
"손님",
"customer"
],
[
"한 손님 = 어떤 손님",
"a customer"
],
[
"타이레놀",
"Tylenol"
],
[
"-는지 묻다",
"to ask whether/where ..."
],
[
"사장님",
"boss, owner"
],
[
"-다고 하다",
"to say that ..."
],
[
"계산대",
"cash register"
],
[
"옆",
"next to"
],
[
"반",
"half (8시 반 = 8:30)"
],
[
"슬슬",
"slowly, start to (little by little)"
],
[
"마무리하다",
"to wrap up, to close up"
],
[
"-(으)라고 하다",
"to tell (someone) to ..."
],
[
"어디서부터",
"from where"
],
[
"-(으)ㄹ지 모르다",
"to not know where/what to ..."
],
[
"가르쳐 주다",
"to teach, to show"
],
[
"-라는 거야?",
"how am I supposed to ...? (complaining)"
],
[
"제대로",
"properly"
],
[
"똑바로",
"properly, right"
],
[
"화가 나다",
"to get angry"
]
],
"p": [
{
"e": "-는지 물었어요 (asked whether)",
"s": "그 손님이 (제리한테) 편의점에 타이레놀이 있는지 물었어요."
},
{
"e": "-(으)라고 했어요 (told someone to)",
"s": "사장님이 제리한테 청소를 하라고 했어요.",
"v": "w52HMaNf0b8",
"t": "간접화법",
"ev": "어머니가 제리한테 빨리 밥 먹으라고 했어요."
},
{
"e": "어디서부터 -(으)ㄹ지 몰랐어요 (didn't know where to start)",
"s": "그런데 제리가 어디서부터 청소할지 몰랐어요."
},
{
"e": "슬슬 마무리 해 (start wrapping up)",
"s": "“이제 슬슬 마무리 해. 청소도 하고”"
}
]
},
"고등학생 같은 손님 1": {
"s": [
[
"한 손님이 편의점에 들어왔어요.",
"A customer came into the convenience store."
],
[
"그 남자가 어려 보였어요.",
"The man looked young."
],
[
"고등학생 같이 보였어요.",
"He looked like a high school student."
],
[
"“말보로 레드 한 갑 주세요”",
"Customer: A pack of Marlboro Red, please."
],
[
"그 남자가 말보로 레드를 한 갑 달라고 했어요.",
"The man asked for a pack of Marlboro Red.",
"The man said to give him one pack of Marlboro Red."
],
[
"“신분증 좀 보여 주세요”",
"Jerry: Can I see your ID, please?"
],
[
"제리가 남자한테 신분증을 보여 달라고 했어요.",
"Jerry asked the man to show his ID.",
"Jerry said to the man to show him his ID."
],
[
"“신분증 안 가지고 왔어요”",
"Customer: I didn't bring my ID."
],
[
"그 남자가 신분증을 안 가지고 왔다고 했어요.",
"The man said he hadn't brought his ID."
],
[
"“신분증 가지고 오세요. 안 그러면 담배 못 사요”",
"Jerry: Please bring your ID. Otherwise, you can't buy cigarettes."
],
[
"제리가 (그 손님한테) 신분증을 가지고 오라고 했어요.",
"Jerry told (the customer) to bring his ID."
],
[
"“알았어요, 신분증 가지고 올게요”",
"Customer: Okay, I'll bring my ID."
],
[
"남자가 신분증을 가지고 오겠다고 (말)하고 갔어요.",
"The man said he would bring his ID and left."
],
[
"십 분 정도(가) 지났어요.",
"About ten minutes passed."
],
[
"그 남자가 다시 편의점 안으로 들어왔어요.",
"The man came back into the convenience store."
],
[
"“여기요, 신분증(이)요”",
"Customer: Here's my ID."
],
[
"남자가 신분증을 보여줬어요.",
"The man showed his ID."
],
[
"그런데 신분증에 있는 사진이 남자 얼굴하고 조금 달랐어요.",
"But the photo on the ID looked a little different from the man's face."
],
[
"“어…얼굴이 조금 다른데요?...”",
"Jerry: Uh... the face looks a little different...?"
],
[
"“어… 내 신분증이 아니네? 아, 죄송해요. 제 신분증인 줄 알았어요. 그거 룸메이트 거예요. 다시 가져 올게요.”",
"Customer: Oh... this isn't my ID? Oh, I'm sorry. I thought it was mine. It's my roommate's. I'll go get it again."
],
[
"그 남자가 조금 당황해 했어요. 그리고 다시 편의점 밖으로 나갔어요.",
"The man looked a little flustered. Then he went back out of the store."
],
[
"‘크크크’ 제리가 속으로 웃었어요.",
"'Hehehe.' Jerry laughed to himself.",
"'Hehehe.' Jerry laughed inside."
],
[
"(제리가) 고등학생이 형 신분증으로 담배를 사려고 한 거라고 생각했어요.",
"(Jerry) thought a high school student had tried to buy cigarettes with his older brother's ID."
],
[
"그런데 잠시 후에 그 학생이 다시 나타났어요.",
"But a little later, the student showed up again."
],
[
"“어? 또 오셨네요?”",
"Jerry: Oh? You came back again?"
],
[
"“아, 네. 신분증 가지고 왔어요. 여기요”",
"Customer: Ah, yes. I brought my ID. Here."
],
[
"그 남자가 여권을 가지고 왔어요.",
"The man had brought his passport."
],
[
"그 여권은 진짜 그 남자 여권이었어요.",
"The passport really was his."
],
[
"남자(의) 나이는 스물 두 살이었어요.",
"The man was twenty-two years old.",
"The man's age was twenty-two."
],
[
"그리고 한국 사람이 아니라 일본 사람이었어요.",
"And he wasn't Korean. He was Japanese.",
"And he was not a Korean person but a Japanese person."
],
[
"제리가 조금 놀라서 말했어요.",
"Jerry was a little surprised and said,"
],
[
"“사실 다시 안 올 줄 알았어요. 고등학생이 형 신분증으로 담배 사려고 하는 줄 알았어요.”",
"Jerry: Honestly, I thought you wouldn't come back. I thought you were a high school student trying to buy cigarettes with your older brother's ID."
],
[
"“괜찮아요. 고등학생 같이 보인다는 소리 많이 들어요.”",
"Customer: It's okay. People often tell me I look like a high school student.",
"Customer: It's okay. I hear the comment that I look like a high school student a lot."
],
[
"“한국말을 너무 잘해서 한국 사람인 줄 알았어요.”",
"Jerry: You speak Korean so well that I thought you were Korean."
],
[
"“정말요? 감사합니다.”",
"Customer: Really? Thank you."
],
[
"“한국에 언제 왔어요?”",
"Jerry: When did you come to Korea?"
],
[
"“2년 전에 왔어요. 금방 일본에 돌아갈 줄 알았는데 벌써 2년이 지났네요. 근데 서울은 원래 겨울에 이렇게 추워요? 저는 도쿄하고 비슷한 줄/비슷할 줄 알았어요.”",
"Customer: I came two years ago. I thought I'd go back to Japan soon, but two years have already passed. By the way, is Seoul always this cold in winter? I thought it would be similar to Tokyo."
],
[
"그 남자가 추위에 몸을 떨면서 말했어요.",
"The man said this, shivering in the cold."
],
[
"제리가 6시에 알바를 마치고 집에 왔어요.",
"Jerry finished his part-time job at six and came home."
],
[
"그런데 집에 아무도 없었어요.",
"But nobody was home."
],
[
"집에 엄마가 있을 줄 알았는데 없었어요.",
"He thought his mom would be home, but she wasn't."
],
[
"제리가 방에서 플레이스테이션을 했어요.",
"Jerry played PlayStation in his room."
],
[
"30분 뒤에 엄마가 돌아왔어요.",
"Thirty minutes later, his mom came back."
],
[
"“엄마, 밥 주세요. 배고파요.”",
"Jerry: Mom, give me something to eat. I'm hungry."
],
[
"“밥 안 먹고 왔어? 밥 먹고 올 줄 알고 저녁 준비 안 했는데?”",
"Mom: You didn't eat? I thought you'd eat before coming home, so I didn't make dinner. (What should we do?)"
],
[
"“그럼, 피자 주문해도 돼요?”",
"Jerry: Then can I order pizza?"
],
[
"“아버지 금방 올 거야. 그때 주문하자”",
"Mom: Your dad will be home soon. Let's order then."
],
[
"“어? 아버지(가) 오늘 출장 간 줄 알았는데 안 갔어요?”",
"Jerry: Huh? I thought Dad went on a business trip today. He didn't go?"
],
[
"“어, 내일 출장 가. 대니 방에 가서 대니 깨울래?”",
"Mom: No, he goes on the trip tomorrow. Can you go to Danny's room and wake him up?"
],
[
"“어? 집에 아무도 없는 줄 알았는데, 대니(가) 집에 있었어요?”",
"Jerry: Huh? I thought nobody was home. Danny was home?"
]
],
"w": [
[
"손님",
"customer"
],
[
"편의점",
"convenience store"
],
[
"어리다",
"to be young"
],
[
"어려 보이다",
"to look young"
],
[
"고등학생",
"high school student"
],
[
"같이 보이다",
"to look like"
],
[
"담배",
"cigarette"
],
[
"한 갑",
"one pack"
],
[
"신분증",
"ID card"
],
[
"-아/어 달라고 하다",
"to ask (someone) to do something for you"
],
[
"가지고 오다 = 가져오다",
"to bring"
],
[
"안 그러면",
"otherwise"
],
[
"지나다",
"to pass (time)"
],
[
"당황하다",
"to be flustered"
],
[
"룸메이트",
"roommate"
],
[
"속으로 웃다",
"to laugh to oneself"
],
[
"형",
"older brother (for a male)"
],
[
"나타나다",
"to appear; to show up"
],
[
"여권",
"passport"
],
[
"A가/이 아니라 B",
"not A but B"
],
[
"놀라다",
"to be surprised"
],
[
"소리",
"comment; remark"
],
[
"금방",
"soon; right away"
],
[
"추위에 몸을 떨다",
"to shiver in the cold"
],
[
"알바",
"part-time job"
],
[
"마치다",
"to finish"
],
[
"아무도 없다",
"there is no one"
],
[
"주문하다",
"to order"
],
[
"출장(을) 가다",
"to go on a business trip"
],
[
"깨우다",
"to wake (someone) up"
]
],
"p": [
{
"e": "-(으)ㄴ/는 줄 알았어요 (I thought (wrongly) that...)",
"s": "“한국말을 너무 잘해서 한국 사람인 줄 알았어요.”",
"v": "momhd8AzhW0",
"t": "너 요즘에 소개팅녀랑 잘 되가냐?",
"ev": "아니, 나는 (걔가) 맥주만 마시는 줄 알았지. 알고보니까 완전 소주광이더라구."
},
{
"e": "-아/어 달라고 했어요 (asked someone to do something)",
"s": "제리가 남자한테 신분증을 보여 달라고 했어요.",
"v": "SEfQFY4nl90",
"t": "간접화법 5",
"ev": "아빠, 저 레고 만드는 거 좀 도와주세요. 윤후가 아버지한테 레고 만드는 거 좀 도와달라고 했어요."
},
{
"e": "A-아/어 보이다 (to look ~)",
"s": "그 남자가 어려 보였어요.",
"v": "7ATCg2jnxRY",
"t": "토를 하고 나니까 속이 좀 시원해졌어요 (Part 2/2)",
"ev": "민수가 운동을 하고 나니까 기분이 좋아 보였어요."
},
{
"e": "A가/이 아니라 B (not A but B)",
"s": "그리고 한국 사람이 아니라 일본 사람이었어요."
}
]
},
"토니의 소개팅 1": {
"s": [
[
"“나 (한테/를) 여자 소개해 줘”",
"Tony: Introduce me to a girl."
],
[
"토니가 제리한테 (자기한테) 여자를 소개해 달라고 했어요.",
"Tony asked Jerry to introduce him to a girl."
],
[
"“너 아무나 안 만나잖아.”",
"Jerry: You don't just date anybody, you know."
],
[
"“아니야, 아무나 소개해 줘도 돼.”",
"Tony: No, you can introduce me to anyone."
],
[
"“너 작년에 소개팅 많이 했잖아. 그런데 아무도 마음에 안 들었어?”",
"Jerry: You went on lots of blind dates last year. And you didn't like any of them?",
"Jerry: You did a lot of blind dates last year, you know. But nobody was to your liking?"
],
[
"“…” 토니가 아무 대답도 안 했어요.",
"\"...\" Tony didn't answer at all.",
"\"...\" Tony didn't give any answer."
],
[
"“너는 눈이 너무 높아”",
"Jerry: Your standards are too high.",
"Jerry: Your eyes are too high."
],
[
"“아니야, 이제 많이 낮아졌어”",
"Tony: No, they've come down a lot now."
],
[
"“진짜 아무나 소개해 줘도 돼?”",
"Jerry: Is it really okay if I introduce you to anyone?"
],
[
"“에이… 그래도 사진은 보여줘야지”",
"Tony: Come on... you still have to show me her photo."
],
[
"제리가 잠시 생각했어요.",
"Jerry thought for a moment."
],
[
"그리고 (토니한테) 여동생 친구 사진을 보여줬어요.",
"Then he showed (Tony) a photo of his younger sister's friend."
],
[
"“얘(가) 최근에 남자 친구랑 헤어졌어. 어때? 마음에 들어?”",
"Jerry: She recently broke up with her boyfriend. What do you think? Do you like her?"
],
[
"“야, ‘아무나’가 아니잖아! 완전 마음에 들어”",
"Tony: Hey, she's not just 'anyone'! I totally like her."
],
[
"토니가 일주일 뒤에 홍대에 있는 커피숍에서 그 여자를 만났어요.",
"A week later, Tony met her at a coffee shop in Hongdae."
],
[
"토니가 소개팅녀하고 많은 이야기를 했어요.",
"Tony talked a lot with his blind date."
],
[
"“무슨 음식 좋아해요?” 토니가 물었어요.",
"\"What kind of food do you like?\" Tony asked."
],
[
"“아무거나 (다) 잘 먹어요.”",
"Woman: I eat anything."
],
[
"“취미가 뭐예요?”",
"Tony: What are your hobbies?"
],
[
"“여행가는 거하고 노래하는 거 좋아해요. 저는 아무데서나 노래해요.” 소개팅녀가 대답했어요.",
"\"I like traveling and singing. I sing anywhere,\" his date answered."
],
[
"“아, 온라인 게임도 좋아해요. 그런데 학교에서는 아무도 제가 게임을 좋아하는지 몰라요. 아직(제가) 아무한테도 말 안 했어요.” 여자가 계속(해서) 말했어요.",
"\"Oh, I also like online games. But at school, nobody knows I like games. I haven't told anyone yet,\" she went on."
],
[
"“그런데 요즘에는 시험 때문에 바빠서 게임을 많이 못 해요. 요즘에 주말에 아무데도 못 가고 집에서 공부만 해요. 다음 주에 시험이 끝나면 게임도 하고 여행도 갈 수 있을 것 같아요”",
"Woman: But these days I'm busy with exams, so I can't play games much. These days I can't go anywhere on weekends, and I only study at home. When my exams finish next week, I think I'll be able to play games and travel too."
],
[
"두 사람이 계속해서 많은 이야기를 했어요.",
"The two of them kept talking a lot."
],
[
"소개팅녀가 토니가 마음에 든 것 같았어요.",
"It seemed his date liked Tony."
],
[
"“핸드폰 좀 주세요.” 여자가 말했어요.",
"\"Can I have your phone?\" the woman said."
],
[
"토니가 여자한테 자기 핸드폰을 줬어요.",
"Tony gave her his phone."
],
[
"“이거 제 번호예요. 같이 게임하고 싶으면 아무 때나 연락해요.”",
"Woman: This is my number. If you want to play games together, contact me anytime."
]
],
"w": [
[
"소개하다",
"to introduce"
],
[
"소개해 주다",
"to set someone up (with someone)"
],
[
"-아/어 달라고 하다",
"to ask (someone) to do something for you"
],
[
"아무나",
"anyone"
],
[
"아무도 + 안/못",
"no one"
],
[
"아무 대답도 안 하다",
"to give no answer at all"
],
[
"아무거나",
"anything"
],
[
"아무데서나",
"anywhere"
],
[
"아무데도 + 안/못",
"nowhere"
],
[
"아무한테도",
"(to) no one"
],
[
"아무 때나",
"anytime"
],
[
"-잖아",
"..., you know"
],
[
"소개팅",
"blind date"
],
[
"소개팅녀",
"blind-date woman"
],
[
"마음에 들다",
"to like; to be satisfied with"
],
[
"눈이 높다",
"to have high standards; to be picky"
],
[
"낮아지다",
"to get lower"
],
[
"그래도",
"even so; still"
],
[
"-아/어야지",
"should (of course)"
],
[
"잠시",
"for a moment"
],
[
"얘",
"this person (casual)"
],
[
"최근에",
"recently"
],
[
"헤어지다",
"to break up"
],
[
"완전",
"totally"
],
[
"취미",
"hobby"
],
[
"계속(해서)",
"continuously; on and on"
],
[
"시험",
"exam"
],
[
"연락하다",
"to contact"
],
[
"번호",
"(phone) number"
]
],
"p": [
{
"e": "아무나 (anyone)",
"s": "“아니야, 아무나 소개해 줘도 돼.”",
"r": 1
},
{
"e": "아무도 + 안 (no one)",
"s": "“너 작년에 소개팅 많이 했잖아. 그런데 아무도 마음에 안 들었어?”",
"r": 2
},
{
"e": "-잖아 (..., you know)",
"s": "“너 아무나 안 만나잖아.”",
"r": 1
},
{
"e": "아무 때나 (anytime)",
"s": "“이거 제 번호예요. 같이 게임하고 싶으면 아무 때나 연락해요.”"
}
]
},
"제리의 꼬이는 하루 1": {
"s": [
[
"제리가 매일 일찍 일어나서 학교에 가요.",
"Every day, Jerry gets up early and goes to school."
],
[
"그런데 오늘은 늦게 일어났어요.",
"But today he woke up late."
],
[
"제리가 밥을 안 먹고 집을 나왔어요.",
"Jerry left home without eating."
],
[
"버스 정류장에서 3000번 버스를 타려고 했어요.",
"He was going to take the number 3000 bus at the bus stop."
],
[
"그런데 버스가 오지 않았어요.",
"But the bus didn't come."
],
[
"그래서 지하철 역에 갔어요.",
"So he went to the subway station."
],
[
"그런데 지갑을 안 가지고 왔어요.",
"But he hadn't brought his wallet."
],
[
"그래서 다시 집에 갔어요.",
"So he went back home."
],
[
"시간이 없어서 택시를 탔어요.",
"He didn't have time, so he took a taxi."
],
[
"그런데 차가 많이 막혔어요.",
"But the traffic was really bad.",
"But the cars were very blocked."
],
[
"그래서 학교에 늦었어요.",
"So he was late for school."
],
[
"제리가 점심 시간에 맥도날드에 갔어요.",
"At lunchtime, Jerry went to McDonald's."
],
[
"그런데 불고기 버거가 없었어요.",
"But they didn't have the bulgogi burger.",
"But there was no bulgogi burger."
]
],
"w": [
[
"매일",
"every day"
],
[
"일찍",
"early"
],
[
"늦게",
"late"
],
[
"일어나다",
"to get up"
],
[
"집을 나오다",
"to leave home"
],
[
"버스 정류장",
"bus stop"
],
[
"타다",
"to ride; to take (a bus, taxi)"
],
[
"-(으)려고 하다",
"to try to; to be going to"
],
[
"지하철 역",
"subway station"
],
[
"지갑",
"wallet"
],
[
"가지고 오다",
"to bring"
],
[
"다시",
"again; back"
],
[
"시간이 없다",
"to have no time"
],
[
"택시",
"taxi"
],
[
"차가 막히다",
"traffic is heavy"
],
[
"늦다",
"to be late"
],
[
"점심 시간",
"lunchtime"
],
[
"맥도날드",
"McDonald's"
],
[
"불고기 버거",
"bulgogi burger"
],
[
"그런데",
"but; but then"
],
[
"그래서",
"so"
]
],
"p": [
{
"e": "그런데 (but then, something unexpected)",
"s": "그런데 버스가 오지 않았어요.",
"v": "N0S2GY1TdA0",
"t": "돈이 2천원 밖에 없었어요 (Part 1/2)",
"ev": "그런데 편의점에 김치김밥밖에 없었어요."
},
{
"e": "-(으)려고 했어요 (was going to; tried to)",
"s": "버스 정류장에서 3000번 버스를 타려고 했어요.",
"v": "sh3igBK8PUc",
"t": "먹지 마  그거 상했어 (Part 1/2)",
"ev": "식탁 위에 떡이 있어서 서준이가 그 떡을 먹으려고 했어요."
},
{
"e": "차가 막히다 (traffic is heavy)",
"s": "그런데 차가 많이 막혔어요."
}
]
},
"제리가 대신 받은 전화 1": {
"s": [
[
"대니가 밖에서 집에 있는 엄마한테 전화했어요.",
"Danny called his mom at home from outside."
],
[
"엄마가 설거지를 하고 있어서 제리가 대신 받았어요.",
"Mom was doing the dishes, so Jerry answered instead."
],
[
"“여보세요” 제리가 전화를 받아서 말했어요.",
"\"Hello,\" Jerry said, answering the phone."
],
[
"“엄마 바빠?” 대니가 물었어요.",
"\"Is Mom busy?\" Danny asked."
],
[
"“어, 지금 설거지 해. 왜?” 제리가 대답했어요.",
"\"Yeah, she's doing the dishes now. Why?\" Jerry answered."
],
[
"“엄마한테 언제 (엄마가) 나 데리러 오는지 좀 물어봐죠”",
"Danny: Ask Mom when she's coming to pick me up."
],
[
"“엄마~ 대니가 언제 자기 데리러 오냬요.” 제리가 엄마한테 물었어요.",
"\"Mom~ Danny's asking when you're coming to pick him up,\" Jerry asked his mom."
],
[
"“지금 간다고 (말)해~” 라고 엄마가 대답했어요.",
"\"Tell him I'm going now~\" Mom answered."
],
[
"“엄마가 지금 간대”",
"Jerry: Mom says she's going now."
],
[
"“엄마한테 출발할 때 전화하라고 말해줘” 대니가 제리한테 말했어요.",
"\"Tell Mom to call me when she leaves,\" Danny said to Jerry."
],
[
"“엄마~ (대니가) 출발할 때 전화하래요~”",
"Jerry: Mom~ (Danny) says to call him when you leave~"
],
[
"“알았다고 (말)해~” 엄마가 제리한테 말했어요.",
"\"Tell him okay~\" Mom said to Jerry.",
"\"Tell him that I got it~\" Mom said to Jerry."
],
[
"“엄마가 알았대” 제리가 그렇게 말하고 전화를 끊었어요.",
"\"Mom says okay,\" Jerry said, and hung up."
],
[
"제리가 대니 전화를 끊자마자 아버지한테서 전화가 왔어요.",
"As soon as Jerry hung up on Danny, his dad called."
],
[
"“엄마 뭐 해?”",
"Dad: What's Mom doing?"
],
[
"“지금 설거지 해요”",
"Jerry: She's doing the dishes now."
],
[
"“엄마한테 오늘 밖에서 외식하자고 (말)해 줄래?”",
"Dad: Could you tell Mom we should eat out tonight?"
],
[
"“네~잠깐만요”",
"Jerry: Okay~ just a moment."
],
[
"“엄마~ 아빠가 오늘 외식하재요~”",
"Jerry: Mom~ Dad says let's eat out tonight~"
],
[
"“갑자기? 어디서?”",
"Mom: All of a sudden? Where?"
],
[
"“아빠, 엄마가 어디서 먹냬요.”",
"Jerry: Dad, Mom's asking where you're eating."
],
[
"“회사 앞에 있는 일식 집에서 스시 먹자고 (말)해”",
"Dad: Tell her let's have sushi at the Japanese restaurant in front of my office."
],
[
"“엄마~ 아빠가 회사 앞에 있는 일식 집에서 스시 먹재요~”",
"Jerry: Mom~ Dad says let's have sushi at the Japanese restaurant in front of his office~"
],
[
"“몇 시에 만날지 물어 봐”",
"Mom: Ask him what time we'll meet."
],
[
"“아빠, 엄마가 몇 시에 만날 거냬요”",
"Jerry: Dad, Mom's asking what time you'll meet."
],
[
"“7시까지 회사 앞으로 오라고 (말)해죠”",
"Dad: Tell her to come to the front of my office by seven."
],
[
"“엄마~ 아빠가 7시까지 회사 앞으로 오래요~”",
"Jerry: Mom~ Dad says to come to the front of his office by seven~"
]
],
"w": [
[
"전화하다",
"to call"
],
[
"설거지(를) 하다",
"to do the dishes"
],
[
"대신",
"instead"
],
[
"전화를 받다",
"to answer the phone"
],
[
"전화를 끊다",
"to hang up"
],
[
"데리러 오다",
"to come to pick (someone) up"
],
[
"물어보다",
"to ask"
],
[
"물어봐 줘 / 물어봐죠",
"ask (for me) (물어봐죠 is spoken only)"
],
[
"-냬요 = -냐고 했어요",
"(someone) asked"
],
[
"-대요 = -다고 했어요",
"(someone) said"
],
[
"-래요 = -라고 했어요",
"(someone) told (me) to"
],
[
"-재요 = -자고 했어요",
"(someone) suggested"
],
[
"출발하다",
"to leave; to set off"
],
[
"-자마자",
"as soon as"
],
[
"-한테서 전화가 오다",
"to get a call from"
],
[
"외식하다",
"to eat out"
],
[
"갑자기",
"suddenly"
],
[
"일식 집",
"Japanese restaurant"
],
[
"스시",
"sushi"
],
[
"회사 앞",
"in front of the office"
],
[
"잠깐만요",
"just a moment"
]
],
"p": [
{
"e": "-대 (says that...)",
"s": "“엄마가 지금 간대”",
"v": "SEfQFY4nl90",
"t": "간접화법 5",
"ev": "\"민수가 같이 부산에 가자고 해놓고 갑자기 안 간대요.\""
},
{
"e": "-냬요 (is asking...)",
"s": "“아빠, 엄마가 어디서 먹냬요.”"
},
{
"e": "-재요 (suggests that we...)",
"s": "“엄마~ 아빠가 오늘 외식하재요~”"
},
{
"e": "-자마자 (as soon as)",
"s": "제리가 대니 전화를 끊자마자 아버지한테서 전화가 왔어요."
}
]
},
"할머니가 갑자기 오셨어요 1": {
"s": [
[
"제리가 오늘 아침에 밥 먹고 나서 방에서 음악을 들었어요.",
"This morning, after eating, Jerry listened to music in his room."
],
[
"9시쯤에 할머니가 오셨어요.",
"Around nine, his grandma came."
],
[
"할머니가 부산에 사시는데 갑자기 예고 없이 오셨어요.",
"His grandma lives in Busan, but she came suddenly, without any notice."
],
[
"“어쩐 일이세요?” 제리가 물었어요.",
"\"What brings you here?\" Jerry asked."
],
[
"“어, 오늘 친구들하고 서울에 놀러 왔다가 잠깐 들렀어.”",
"Grandma: Oh, I came to Seoul with my friends today, so I stopped by for a minute.",
"Grandma: Oh, I came to Seoul to have fun with my friends today, and on the way I dropped by for a moment."
],
[
"할머니가 제리 어머니한테 김치를 주셨어요.",
"Grandma gave Jerry's mother some kimchi."
],
[
"“할머니, 저 다음 주에 부산에 출장 가요”",
"Jerry: Grandma, I'm going to Busan on a business trip next week."
],
[
"“그래? 부산 오면 들러”",
"Grandma: Really? Stop by when you come to Busan."
],
[
"“네, 꼭 들를게요”",
"Jerry: Yes, I'll definitely stop by."
],
[
"할머니가 다시 친구분들이 기다리고 있는 식당으로 가셨어요.",
"Grandma went back to the restaurant where her friends were waiting."
],
[
"제리가 방으로 가서 다시 음악을 들었어요.",
"Jerry went to his room and listened to music again."
],
[
"1시까지 학원에 가야 돼서 12시까지만 음악을 들었어요.",
"He had to go to his academy by one, so he only listened to music until twelve."
],
[
"제리가 학원에 가기 전에 편의점에 잠깐 들렀어요.",
"Before going to the academy, Jerry stopped by a convenience store for a minute."
]
],
"w": [
[
"-고 나서",
"after doing"
],
[
"음악을 듣다",
"to listen to music"
],
[
"-쯤",
"around (time)"
],
[
"오시다",
"to come (honorific)"
],
[
"사시다",
"to live (honorific)"
],
[
"갑자기",
"suddenly"
],
[
"예고 없이",
"without notice"
],
[
"어쩐 일이세요?",
"What brings you here?"
],
[
"놀러 오다",
"to come to have fun; to visit"
],
[
"-았/었다가",
"did ... and then (on the way)"
],
[
"잠깐",
"for a moment"
],
[
"들르다",
"to stop by"
],
[
"주시다",
"to give (honorific)"
],
[
"출장(을) 가다",
"to go on a business trip"
],
[
"꼭",
"surely; definitely"
],
[
"-(으)ㄹ게요",
"I will (promise)"
],
[
"친구분",
"friend (honorific)"
],
[
"기다리다",
"to wait"
],
[
"식당",
"restaurant"
],
[
"학원",
"private academy; cram school"
],
[
"-아/어야 되다",
"to have to"
],
[
"-까지만",
"only until"
],
[
"-기 전에",
"before doing"
],
[
"편의점",
"convenience store"
]
],
"p": [
{
"e": "들르다 (to stop by)",
"s": "제리가 학원에 가기 전에 편의점에 잠깐 들렀어요.",
"v": "QnVll_ZWJwM",
"t": "요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.",
"ev": "배(가) 고파서 편의점에 들러서 샌드위치를 샀어요."
},
{
"e": "-았/었다가 (did ... and then, on the way)",
"s": "“어, 오늘 친구들하고 서울에 놀러 왔다가 잠깐 들렀어.”"
},
{
"e": "-(으)ㄹ게요 (I will - a promise)",
"s": "“네, 꼭 들를게요”"
},
{
"e": "-아/어야 돼서 (because I have to)",
"s": "1시까지 학원에 가야 돼서 12시까지만 음악을 들었어요."
}
]
},
"제리 생일과 파전집 1": {
"s": [
[
"제리가 오늘 생일이라서 오랜만에 토니하고 민수, 그리고 희철이를 만났어요.",
"Today was Jerry's birthday, so he met Tony, Minsu, and Heecheol for the first time in a while."
],
[
"1차는 갈비집에서 하고, 2차로 파전집에 갔어요.",
"They had the first round at a galbi restaurant, and for the second round they went to a pajeon place."
],
[
"비 오는 날에는 역시 파전이니까요.",
"Because on a rainy day, pajeon is the obvious choice.",
"Because on rainy days, as expected, it's pajeon."
],
[
"먼저 파전 세 장하고 막걸리를 두 병 시켰어요.",
"First they ordered three pajeon and two bottles of makgeolli."
],
[
"비가 와서 그런지 파전이 더 맛있었어요.",
"Maybe because it was raining, the pajeon tasted even better."
],
[
"“이 집 파전은 좀 비싸기는 한데 맛있어.” 제리가 파전을 한 입 먹고 말했어요.",
"\"The pajeon here is a bit pricey, but it's tasty,\" Jerry said after taking a bite."
],
[
"“나는 그저 그런데… 내가 더 잘 만들 것 같아” 민수가 막걸리를 한 모금 마시고 말했어요.",
"\"I think it's just okay... I could make it better,\" Minsu said after a sip of makgeolli."
],
[
"민수가 요리 학원에 다녀서 요리를 잘해요.",
"Minsu goes to a cooking school, so he's good at cooking."
],
[
"“니 파전은 맛있기는 한데, 바삭하지(가) 않아.”",
"Jerry: Your pajeon is tasty, but it's not crispy."
],
[
"“아니거든. 바삭하거든.”",
"Minsu: No, it is not. It IS crispy."
],
[
"제리하고 민수는 만나기만 하면 티격태격해요.",
"Whenever Jerry and Minsu meet, they bicker."
],
[
"제리가 민수랑 신나게 티격태격하고 있는데 (제리가) 파전을 너무 빨리 먹어서 그런지, (속이) 조금씩 메슥거리기 시작했어요.",
"While Jerry was happily bickering with Minsu, maybe because he ate the pajeon too fast, his stomach started to feel a little queasy."
],
[
"“야, 나 속이 좀 메슥거려. 화장실 좀 갔다 올게.”",
"Jerry: Hey, I feel a bit sick. I'm going to the bathroom."
],
[
"제리가 화장실에 가서 먹은 걸 다 토해냈어요.",
"Jerry went to the bathroom and threw up everything he had eaten."
],
[
"토를 하고 나니까 속이 좀 시원해졌어요.",
"After throwing up, his stomach felt a bit better.",
"After he threw up, his stomach became a bit refreshed."
],
[
"총 8만 7천원(이) 나왔는데 오늘은 제리 생일이라서 제리는 안 내고 토니하고 민수, 그리고 희철이가 한 명당 2만 9천원씩 냈어요.",
"The bill came to 87,000 won in total. It was Jerry's birthday, so Jerry didn't pay, and Tony, Minsu, and Heecheol paid 29,000 won each."
],
[
"희철이가 귓속말로 (작게) 토니한테 말했어요.",
"Heecheol whispered (quietly) to Tony."
],
[
"“야, 왜 이렇게 많이 나왔어? 파전 한 장당 얼만데?(= 얼마인데)”",
"Heecheol: Hey, why is it so much? How much is one pajeon?"
],
[
"토니도 귓속말로 대답했어요.",
"Tony whispered back."
],
[
"“파전은 한 장당 2만 5천원이고, 막걸리는 한 병당 6천원이야.”",
"Tony: Pajeon is 25,000 won each, and makgeolli is 6,000 won a bottle."
],
[
"“엄청 비싸네”",
"Heecheol: That's really expensive."
],
[
"“맞아, 그래도 여기가 맛있긴 해”",
"Tony: Right, but it is tasty here."
],
[
"“아이씨… 이번 주 용돈 다 썼네. 편의점이든(지) 카페든(지) 빨리 알바 시작해야겠다.” 희철이가 한숨을 내쉬었어요.",
"\"Ugh... I've spent all my allowance for this week. Convenience store or café, I'd better start a part-time job soon.\" Heecheol sighed."
],
[
"“3차 갈 사람?” 민수가 물었어요.",
"\"Who's up for a third round?\" Minsu asked."
],
[
"“3차? 어디 갈 건데?” 제리가 지친 목소리로 물었어요.",
"\"A third round? Where are we going?\" Jerry asked in a tired voice."
],
[
"“노래방”",
"Minsu: Karaoke."
],
[
"“야, 노래방 말고 그냥 술 더 마시자” 토니는 노래 부르는 걸 별로 안 좋아해서 별로 안 가고 싶어했어요.",
"\"Hey, not karaoke. Let's just drink more.\" Tony doesn't really like singing, so he didn't really want to go."
],
[
"“노래방이든 술집이든 빨리 가자. 앉고 싶다.” 제리가 서 있는 게 힘이 들었어요.",
"\"Karaoke or a bar, let's just go quickly. I want to sit down.\" Standing was hard for Jerry."
]
],
"w": [
[
"오랜만에",
"after a long time"
],
[
"1차 / 2차 / 3차",
"1st / 2nd / 3rd round (of a night out)"
],
[
"갈비집",
"galbi restaurant"
],
[
"파전",
"green onion pancake"
],
[
"역시",
"as expected; of course"
],
[
"막걸리",
"makgeolli (rice wine)"
],
[
"시키다",
"to order"
],
[
"-아/어서 그런지",
"maybe because"
],
[
"-기는 하다",
"it is (true) ..., but"
],
[
"한 입",
"a bite"
],
[
"그저 그렇다",
"to be just okay"
],
[
"한 모금",
"a sip"
],
[
"바삭하다",
"to be crispy"
],
[
"-거든",
"(I'm telling you) because / you see"
],
[
"-기만 하면",
"whenever"
],
[
"티격태격하다",
"to bicker"
],
[
"메슥거리다",
"to feel queasy"
],
[
"속",
"stomach"
],
[
"토하다 / 토해내다",
"to throw up"
],
[
"-고 나니까",
"after doing ..., (I found)"
],
[
"시원해지다",
"to feel relieved"
],
[
"총",
"total"
],
[
"-당",
"per"
],
[
"-씩",
"each"
],
[
"내다",
"to pay"
],
[
"귓속말",
"whisper"
],
[
"용돈",
"allowance; pocket money"
],
[
"A든(지) B든(지)",
"whether A or B"
],
[
"알바",
"part-time job"
],
[
"-아/어야겠다",
"I should (decision)"
],
[
"한숨을 내쉬다",
"to sigh"
],
[
"지치다",
"to be exhausted"
],
[
"노래방",
"karaoke room"
],
[
"술집",
"bar; pub"
],
[
"힘이 들다",
"to be hard"
]
],
"p": [
{
"e": "-아/어서 그런지 (maybe because)",
"s": "비가 와서 그런지 파전이 더 맛있었어요.",
"r": 1
},
{
"e": "-기는 한데 (it is ..., but)",
"s": "“이 집 파전은 좀 비싸기는 한데 맛있어.” 제리가 파전을 한 입 먹고 말했어요.",
"r": 2
},
{
"e": "-기만 하면 (whenever)",
"s": "제리하고 민수는 만나기만 하면 티격태격해요.",
"r": 3
},
{
"e": "A든(지) B든(지) (whether A or B)",
"s": "“아이씨… 이번 주 용돈 다 썼네. 편의점이든(지) 카페든(지) 빨리 알바 시작해야겠다.” 희철이가 한숨을 내쉬었어요.",
"r": 9
}
]
},
"같이 런닝할래? 1": {
"s": [
[
"유진: 너 요즘에 런닝한다고 들었는데 진짜야?",
"Yujin: I heard you're running these days. Is it true?",
"Yujin: I heard that you do running these days. Is it true?"
],
[
"수현: 어, 그냥 회사 끝나고 심심해서 회사 사람들하고 같이 시작했는데, (하면) 할수록 (더) 재미있어.",
"Suhyeon: Yeah, I was bored after work, so I just started with people from my company, and the more I do it, the more fun it is."
],
[
"너도 할래? 사람이 (많으면) 많을수록 (더) 재미있을 것 같은데.",
"Want to join? I think the more people there are, the more fun it'll be."
],
[
"유진: 그래? 어디서 하는데?",
"Yujin: Really? Where do you run?"
],
[
"수현: 항상 다른 데서 하는데, 너 편한 데로 맞출 수도 있어.",
"Suhyeon: It's always somewhere different, but we can pick a place that suits you.",
"Suhyeon: We always do it in a different place, but we can also adjust it to a place convenient for you."
],
[
"유진: 나는 회사에서 가까우면 가까울수록 (더) 좋지.",
"Yujin: For me, the closer to my office, the better."
],
[
"유진: 너 돈 좀 있냐?",
"Yujin: Do you have some money?"
],
[
"수현: 갑자기 돈은 왜? 얼마나 필요한데?",
"Suhyeon: Money? Why all of a sudden? How much do you need?"
],
[
"유진: 많으면 많을수록 좋아.",
"Yujin: The more, the better."
],
[
"수현: 음… 다음 달에 나 적금(이) 만기라서 목돈이 좀 생기기는 한데... 언제까지 필요한데?",
"Suhyeon: Hmm... my savings plan matures next month, so I'll get a lump sum... When do you need it by?",
"Suhyeon: Hmm... next month my installment savings reach maturity, so I will get some lump sum, but... until when do you need it?"
],
[
"유진: 빠르면 빠를수록 좋아.",
"Yujin: The sooner, the better."
],
[
"유진은 결국 수현을 따라 나갔어요.",
"In the end, Yujin went out running with Suhyeon.",
"In the end, Yujin followed Suhyeon out."
],
[
"첫날은 너무 힘들었어요.",
"The first day was really hard."
],
[
"“야, 너 왜 이렇게 빨리 뛰는 거야?” 유진이 헥헥거리면서 물었어요.",
"\"Hey, why are you running so fast?\" Yujin asked, panting."
],
[
"“미안, 미안”",
"Suhyeon: Sorry, sorry."
],
[
"“아니 대체 어떻게 5km를 뛰는 거야?”",
"Yujin: How on earth do you run 5 km?"
],
[
"“두 달 정도 하면, 너도 뛸 수 있을 거야”",
"Suhyeon: If you do it for about two months, you'll be able to run it too."
],
[
"“야, 근데 너무 숨이 차. 숨 쉬는 거 어떻게 하는 거야?”",
"Yujin: Hey, but I'm so out of breath. How do you breathe?",
"Yujin: Hey, but I'm so out of breath. How is breathing done?"
],
[
"“발걸음에 맞춰서 두 번 들이쉬고 두 번 내쉬는 거야. / 내쉬면 돼”",
"Suhyeon: You breathe in twice and breathe out twice, in time with your steps. / Just breathe out.",
"Suhyeon: Matching your steps, it's breathing in two times and breathing out two times. / You can just breathe out."
]
],
"w": [
[
"런닝(러닝)",
"running; jogging"
],
[
"요즘에",
"these days"
],
[
"-ㄴ다고 듣다",
"to hear that"
],
[
"회사 끝나고",
"after work"
],
[
"심심하다",
"to be bored"
],
[
"-(으)면 -(으)ㄹ수록",
"the more ..., the more ..."
],
[
"재미있다",
"to be fun"
],
[
"데",
"place"
],
[
"편하다",
"to be convenient; comfortable"
],
[
"맞추다",
"to adjust (to suit)"
],
[
"가깝다",
"to be close"
],
[
"-냐?",
"(casual question ending)"
],
[
"필요하다",
"to need"
],
[
"적금",
"installment savings"
],
[
"만기",
"maturity (end of term)"
],
[
"목돈",
"lump sum of money"
],
[
"생기다",
"to come up; to get"
],
[
"빠르다",
"to be fast; soon"
],
[
"결국",
"in the end"
],
[
"따라 나가다",
"to follow (someone) out"
],
[
"첫날",
"the first day"
],
[
"뛰다",
"to run"
],
[
"헥헥거리다",
"to pant"
],
[
"-는 거야?",
"(asking for an explanation)"
],
[
"대체",
"on earth"
],
[
"숨이 차다",
"to be out of breath"
],
[
"숨(을) 쉬다",
"to breathe"
],
[
"발걸음",
"step"
],
[
"들이쉬다",
"to breathe in"
],
[
"내쉬다",
"to breathe out"
]
],
"p": [
{
"e": "(하면) 할수록 (the more you do it)",
"s": "수현: 어, 그냥 회사 끝나고 심심해서 회사 사람들하고 같이 시작했는데, (하면) 할수록 (더) 재미있어.",
"r": 1
},
{
"e": "가까우면 가까울수록 (the closer, the ...)",
"s": "유진: 나는 회사에서 가까우면 가까울수록 (더) 좋지.",
"r": 1
},
{
"e": "많으면 많을수록 좋아 (the more, the better)",
"s": "유진: 많으면 많을수록 좋아.",
"r": 2
},
{
"e": "-는 거야? (asking for an explanation)",
"s": "“야, 너 왜 이렇게 빨리 뛰는 거야?” 유진이 헥헥거리면서 물었어요."
}
]
},
"헤어지자는 말 1": {
"s": [
[
"“우리 이제 그만 할까?”",
"Minseo: Should we stop now?"
],
[
"민서가 커피 잔을 내려놓으면서 말했다.",
"Minseo said, putting down her coffee cup."
],
[
"지훈은 잘못 들은 줄 알았다.",
"Jihun thought he had heard wrong."
],
[
"“무슨 말이야?”",
"Jihun: What do you mean?"
],
[
"“(“이제 그만 할까”는) 헤어지자는 말이야.”",
"Minseo: (\"Should we stop now\") means let's break up.",
"Minseo: (\"Should we stop now\" is) the words \"let's break up.\""
],
[
"민서의 헤어지자는 말에 지훈은 한참 동안 아무 말도 못 했다.",
"At Minseo's words, \"Let's break up,\" Jihun couldn't say anything for a long time."
],
[
"지난주까지만 해도 여름에 같이 제주도에 가자는 이야기를 하던 사람은 민서였다.",
"Just last week, Minseo was the one talking about going to Jeju Island together in the summer.",
"Even until last week, the person who was talking about going to Jeju Island together in summer was Minseo."
],
[
"“농담이지? 갑자기 왜 그래?”",
"Jihun: You're joking, right? Why are you saying this all of a sudden?"
],
[
"(지훈의) 갑자기 왜 그러냐는 말에 민서는 바로 대답을 하지 않고 창밖을 봤다.",
"When (Jihun) asked why all of a sudden, Minseo didn't answer right away and looked out the window.",
"At (Jihun's) words asking why she was doing this suddenly, Minseo didn't answer right away and looked out the window."
],
[
"비가 온다는 뉴스는 없었는데, 빗방울이 떨어지기 시작했다.",
"There was no news saying it would rain, but raindrops started to fall."
],
[
"“나 부산 지사(로) 가라는 통보(를) 받았어.”",
"Minseo: I've been told to transfer to the Busan branch.",
"Minseo: I got a notice telling me to go to the Busan branch."
],
[
"지훈은 더 이상 아무 말도 할 수 없었다.",
"Jihun couldn't say anything more."
],
[
"지난번 여자친구와도 장거리 연애를 하다가 헤어졌기 때문에 민서를 붙잡을 수 없었다.",
"He had broken up with his last girlfriend during a long-distance relationship too, so he couldn't ask Minseo to stay.",
"Because he had broken up with his last girlfriend too while having a long-distance relationship, he couldn't hold on to Minseo."
],
[
"-8개월 후-",
"- Eight months later -"
],
[
"지훈은 가끔 친구들에게(서) 민서가 부산에서 잘 지낸다는 이야기를 들었다.",
"Now and then, Jihun heard from friends that Minseo was doing well in Busan."
],
[
"몇 달 전에 승진했다는 소식도 들었다.",
"He also heard the news that she had been promoted a few months ago."
],
[
"그리고 다음 달에 서울로 다시 돌아온다는 이야기를 들었다.",
"And he heard that she was coming back to Seoul next month."
],
[
"사실 지훈은 그동안 민서에게 딱 한 번 연락을 했다.",
"Actually, in all that time Jihun had contacted Minseo only once."
],
[
"“잘 지내?”",
"Jihun: How are you doing?"
],
[
"그런데 민서는 (지훈이의) 잘 지내냐는 문자에 답장을 하지 않았다.",
"But Minseo didn't reply to (Jihun's) text asking how she was."
]
],
"w": [
[
"그만 하다",
"to stop doing"
],
[
"커피 잔",
"coffee cup"
],
[
"내려놓다",
"to put down"
],
[
"잘못 듣다",
"to mishear"
],
[
"-(으)ㄴ 줄 알았다",
"thought (wrongly) that"
],
[
"헤어지다",
"to break up"
],
[
"-자는 말",
"the words 'let's ...'"
],
[
"한참 동안",
"for a long time"
],
[
"지난주까지만 해도",
"just last week; even until last week"
],
[
"제주도",
"Jeju Island"
],
[
"-던 사람",
"the person who used to / was ..."
],
[
"농담",
"joke"
],
[
"왜 그래?",
"Why are you doing/saying this?"
],
[
"-냐는 말",
"the words asking ..."
],
[
"바로",
"right away"
],
[
"창밖",
"outside the window"
],
[
"빗방울",
"raindrop"
],
[
"떨어지다",
"to fall"
],
[
"지사",
"branch office"
],
[
"-(으)라는 통보",
"a notice telling (someone) to"
],
[
"더 이상",
"any more"
],
[
"장거리 연애",
"long-distance relationship"
],
[
"붙잡다",
"to hold on to; to ask to stay"
],
[
"-개월 후",
"... months later"
],
[
"가끔",
"sometimes"
],
[
"잘 지내다",
"to be doing well"
],
[
"승진하다",
"to get promoted"
],
[
"소식",
"news"
],
[
"그동안",
"in the meantime"
],
[
"딱 한 번",
"just once"
],
[
"연락하다",
"to contact"
],
[
"문자",
"text message"
],
[
"답장(을) 하다",
"to reply"
]
],
"p": [
{
"e": "-자는 말 (the words 'let's ...')",
"s": "“(“이제 그만 할까”는) 헤어지자는 말이야.”",
"r": 1
},
{
"e": "-냐는 말에 (at the words asking ...)",
"s": "(지훈의) 갑자기 왜 그러냐는 말에 민서는 바로 대답을 하지 않고 창밖을 봤다.",
"r": 1
},
{
"e": "-(으)라는 통보 (a notice telling someone to ...)",
"s": "“나 부산 지사(로) 가라는 통보(를) 받았어.”",
"r": 2
},
{
"e": "지난주까지만 해도 (just last week)",
"s": "지난주까지만 해도 여름에 같이 제주도에 가자는 이야기를 하던 사람은 민서였다."
}
]
},
"설악산 캠핑 1": {
"s": [
[
"“일요일에 캠핑 가자” 아버지가 가족들한테 말했어요.",
"\"Let's go camping on Sunday,\" Dad said to the family."
],
[
"캠핑 가자는 말에 민수가 너무 신이 났어요.",
"When his dad said, \"Let's go camping,\" Minsu got really excited.",
"At the words \"let's go camping,\" Minsu became very excited."
],
[
"“설악산에서 캠핑할 거야.” 아버지가 계속해서 말했어요.",
"\"We're going to camp at Seoraksan,\" Dad went on."
],
[
"설악산에서 캠핑할 거라는 말에 울상이 됐어요.",
"At the mention of Seoraksan, his face fell.",
"At the words that they would camp at Seoraksan, he got a crying face."
],
[
"설악산에서 캠핑을 한다는 건 등산을 한다는 말이에요.",
"Camping at Seoraksan means hiking.",
"Saying we will camp at Seoraksan means saying we will hike."
],
[
"“아빠, 등산 꼭 해야 돼요?”",
"Minsu: Dad, do we really have to hike?"
],
[
"“당연하지”",
"Dad: Of course we do."
],
[
"아버지가 등산을 꼭 해야 되냐는 질문에 당연하다고 말했어요.",
"To the question of whether they really had to hike, Dad said, \"Of course.\""
],
[
"“설악산에 가면 저는 캠핑 안 갈 거예요”",
"Minsu: If we go to Seoraksan, I'm not going camping."
],
[
"아버지가 민수가 캠핑을 안 간다는 말에 화가 났어요.",
"Dad got angry when Minsu said he wouldn't go camping.",
"Dad got angry at the words that Minsu wouldn't go camping."
]
],
"w": [
[
"캠핑(을) 가다",
"to go camping"
],
[
"가족",
"family"
],
[
"-자는 말에",
"at the words 'let's ...'"
],
[
"신이 나다",
"to get excited"
],
[
"설악산",
"Seoraksan (a mountain)"
],
[
"계속해서",
"continuing; went on"
],
[
"-(으)ㄹ 거라는 말에",
"at the words that ... will"
],
[
"울상이 되다",
"one's face falls"
],
[
"-ㄴ다는 건 -ㄴ다는 말이에요",
"... means ..."
],
[
"등산(을) 하다",
"to hike"
],
[
"꼭",
"surely; must"
],
[
"-아/어야 되다",
"to have to"
],
[
"당연하다",
"to be natural; of course"
],
[
"-냐는 질문에",
"to the question '...?'"
],
[
"-ㄴ다는 말에",
"at the words that ..."
],
[
"화가 나다",
"to get angry"
]
],
"p": [
{
"e": "-자는 말에 (at the words 'let's ...')",
"s": "캠핑 가자는 말에 민수가 너무 신이 났어요.",
"v": "qQyOSsu02p8",
"t": "헤어지자는 말이야 (Part 1/3)",
"ev": "민서의 헤어지자는 말에 지훈이가 아무 말도 못 했어요."
},
{
"e": "-(으)ㄹ 거라는 말에 (at the words that ... will)",
"s": "설악산에서 캠핑할 거라는 말에 울상이 됐어요."
},
{
"e": "-ㄴ다는 건 -ㄴ다는 말이에요 (... means ...)",
"s": "설악산에서 캠핑을 한다는 건 등산을 한다는 말이에요."
},
{
"e": "-냐는 질문에 (to the question '...?')",
"s": "아버지가 등산을 꼭 해야 되냐는 질문에 당연하다고 말했어요.",
"v": "qQyOSsu02p8",
"t": "헤어지자는 말이야 (Part 1/3)",
"ev": "갑자기 왜 그러냐는 말에 민서는 바로 대답을 하지 않고 창밖을 봤어요."
}
]
},
"지호의 온라인 쇼핑 1": {
"s": [
[
"지호는 온라인 쇼핑몰 구경하는 게 취미예요.",
"Jiho's hobby is browsing online shopping malls.",
"As for Jiho, looking around online shopping malls is (his) hobby."
],
[
"사고 싶은 물건을 장바구니에 담아둬요.",
"He puts the things he wants to buy in his shopping cart and keeps them there.",
"The things (he) wants to buy, (he) puts in the cart and leaves them."
],
[
"알리익스프레스에는 별의별 게 다 있어요.",
"AliExpress has all sorts of things.",
"At AliExpress, all sorts of things are all there."
],
[
"핸드폰 케이스는 천오백 원밖에 안 했어요.",
"The phone case cost only 1,500 won.",
"The phone case didn't cost more than 1,500 won."
],
[
"이어폰은 5천원이었어요.",
"The earphones were 5,000 won."
],
[
"티셔츠도 샀어요.",
"He bought T-shirts, too."
],
[
"한 장에 삼천 원이었어요.",
"They were 3,000 won each.",
"For one piece, it was 3,000 won."
],
[
"“여기 진짜 싸다.”",
"Jiho: \"This place is really cheap.\""
],
[
"지호가 신이 났어요.",
"Jiho got excited."
],
[
"그런데 세상에는 비싼 것도 많아요.",
"But there are also a lot of expensive things in the world.",
"But in the world, expensive things are also many."
],
[
"좋은 운동화는 십오만 원이에요.",
"Good sneakers are 150,000 won."
],
[
"최신 노트북은 이백오십만 원이나 해요.",
"The newest laptop costs as much as 2.5 million won."
],
[
"소형 전기차는 삼천만 원이에요.",
"A small electric car is 30 million won."
],
[
"서울에 있는 아파트는 보통 12억 원이에요.",
"An apartment in Seoul is usually 1.2 billion won."
],
[
"강남에 있는 큰 아파트는 사십억 원이에요.",
"A big apartment in Gangnam is 4 billion won."
],
[
"지호가 깜짝 놀랐어요.",
"Jiho was shocked."
],
[
"뉴스에서는 어떤 회사가 빌딩을 샀다고 했어요.",
"The news said that a company bought a building.",
"In the news, (they) said that some company bought a building."
],
[
"그 빌딩은 삼백억 원이었어요.",
"That building was 30 billion won."
],
[
"또 어떤 회사는 다른 회사를 오천억 원에 샀어요.",
"And another company bought a different company for 500 billion won."
],
[
"지호가 한숨을 쉬었어요.",
"Jiho sighed."
],
[
"\"나는 그냥 알리에서 천오백 원짜리 핸드폰 케이스나 사야겠다.\"",
"Jiho: \"I guess I'll just buy a 1,500-won phone case on Ali.\"",
"Jiho: \"I should just buy something like a 1,500-won phone case at Ali.\""
]
],
"w": [
[
"온라인 쇼핑몰",
"online shopping mall"
],
[
"구경하다",
"to look around, browse"
],
[
"취미",
"hobby"
],
[
"물건",
"thing, item"
],
[
"장바구니",
"shopping cart"
],
[
"담다",
"to put in"
],
[
"두다",
"to leave, keep"
],
[
"담아두다",
"to put in and keep"
],
[
"별의별",
"all sorts of"
],
[
"핸드폰 케이스",
"phone case"
],
[
"N밖에 안 하다",
"to cost only N"
],
[
"이어폰",
"earphones"
],
[
"한 장에",
"for one (sheet, piece)"
],
[
"신이 나다",
"to get excited"
],
[
"세상",
"the world"
],
[
"운동화",
"sneakers"
],
[
"최신",
"newest, latest"
],
[
"노트북",
"laptop"
],
[
"N(이)나 하다",
"to cost as much as N"
],
[
"소형",
"small-sized"
],
[
"전기차",
"electric car"
],
[
"억",
"100 million"
],
[
"깜짝 놀라다",
"to be shocked"
],
[
"빌딩",
"building"
],
[
"한숨을 쉬다",
"to sigh"
],
[
"-짜리",
"worth ~, costing ~"
],
[
"그냥",
"just"
],
[
"-아/어야겠다",
"I guess I should ~"
]
],
"p": [
{
"e": "N밖에 안 + verb (only N)",
"s": "핸드폰 케이스는 천오백 원밖에 안 했어요.",
"v": "XlV9SaarDqI",
"t": "민수가 오늘 아침을 조금밖에 안 먹었어요 (Part 1/2)",
"ev": "민수가 오늘 아침을 조금밖에 안 먹었어요"
},
{
"e": "N(이)나 하다 (cost as much as N)",
"s": "최신 노트북은 이백오십만 원이나 해요."
},
{
"e": "-아/어 두다 (do and keep it that way)",
"s": "사고 싶은 물건을 장바구니에 담아둬요."
},
{
"e": "-아/어야겠다 (I guess I should ~)",
"s": "\"나는 그냥 알리에서 천오백 원짜리 핸드폰 케이스나 사야겠다.\"",
"v": "ygTOeFbCDb8",
"t": "맞아, 그래도 여기가 맛있긴 해 (Part 3/3)",
"ev": "편의점이든지 카페든지 빨리 알바 시작해야겠다.”"
}
]
},
"제리의 힘든 하루 1": {
"s": [
[
"제리가 어제 새벽 3시까지 공부를 하다가 잤어요.",
"Jerry studied until 3 a.m. yesterday and then went to sleep.",
"Jerry, yesterday, was studying until 3 a.m. and then slept."
],
[
"그래서 아침에 너무 졸렸어요.",
"So he was really sleepy in the morning."
],
[
"아침을 먹다가 졸았어요.",
"He dozed off while eating breakfast."
],
[
"아침을 먹고 나서 학교에 갔어요.",
"After eating breakfast, he went to school."
],
[
"학교에 가다가 토니를 만났어요.",
"On his way to school, he ran into Tony.",
"While going to school, he met Tony."
],
[
"“아 배고파. 우리 빵집(에) 가자”",
"Tony: \"Ah, I'm hungry. Let's go to the bakery.\""
],
[
"토니가 배가 고프다고 (말)해서 빵집에 갔어요.",
"Tony said he was hungry, so they went to the bakery.",
"Because Tony said that he was hungry, (they) went to the bakery."
],
[
"두 사람이 (빵집에서) 빵을 먹다가 학교에 늦어서 선생님한테 혼났어요.",
"The two of them were eating bread (at the bakery), got late for school, and got scolded by the teacher.",
"The two people, while eating bread, were late for school, so they got scolded by the teacher."
],
[
"제리가 어제 잠을 많이 못 자서 수업 시간에 너무 졸렸어요.",
"Jerry couldn't sleep much last night, so he was really sleepy in class."
],
[
"수업 시간에 졸다가 선생님한테 또 혼났어요.",
"He dozed off in class and got scolded by the teacher again.",
"While dozing in class, he got scolded by the teacher again."
],
[
"오늘 계속 선생님한테 혼나서 기분이 안 좋았어요.",
"He kept getting scolded by teachers today, so he was in a bad mood.",
"Today, because he kept getting scolded by the teacher, his mood was not good."
],
[
"그런데 점심 시간에 밥을 먹다가 토니하고 싸웠어요.",
"Then, while eating lunch, he got into a fight with Tony."
],
[
"토니하고 싸워서 기분이 더 안 좋아졌어요.",
"Because he fought with Tony, his mood got even worse.",
"Because he fought with Tony, his mood became even more not good."
],
[
"제리가 4시에 집에 왔어요.",
"Jerry came home at 4."
],
[
"오늘 하루가 너무 힘들어서 집에 오자마자 잤어요.",
"The day had been so hard that he went to sleep as soon as he got home.",
"Because today was too hard, as soon as he came home, he slept."
],
[
"자다가 방 밖에서 소리가 나서 깼어요.",
"While he was sleeping, a noise came from outside his room and woke him up.",
"While sleeping, a sound came from outside the room, so he woke up."
]
],
"w": [
[
"새벽",
"early morning (before dawn)"
],
[
"-다가",
"while doing ~ (then)"
],
[
"졸리다",
"to feel sleepy"
],
[
"졸다",
"to doze off"
],
[
"-고 나서",
"after ~ing"
],
[
"빵집",
"bakery"
],
[
"배가 고프다",
"to be hungry"
],
[
"-다고 하다",
"to say that ~"
],
[
"늦다",
"to be late"
],
[
"혼나다",
"to get scolded"
],
[
"혼내다",
"to scold"
],
[
"수업 시간",
"class time"
],
[
"또",
"again"
],
[
"계속",
"continuously, keep ~ing"
],
[
"기분",
"mood, feeling"
],
[
"싸우다",
"to fight"
],
[
"더",
"more, even more"
],
[
"-아/어지다",
"to become ~"
],
[
"하루",
"a day"
],
[
"힘들다",
"to be hard, tiring"
],
[
"-자마자",
"as soon as"
],
[
"소리가 나다",
"a sound is made"
],
[
"깨다",
"to wake up"
]
],
"p": [
{
"e": "-다가 (while doing ~, then)",
"s": "아침을 먹다가 졸았어요.",
"r": 1
},
{
"e": "-다고 (말)하다 (say that ~)",
"s": "토니가 배가 고프다고 (말)해서 빵집에 갔어요.",
"r": 1
},
{
"e": "-고 나서 (after ~ing)",
"s": "아침을 먹고 나서 학교에 갔어요.",
"r": 1
},
{
"e": "N한테 혼나다 (get scolded by N)",
"s": "수업 시간에 졸다가 선생님한테 또 혼났어요.",
"v": "zsbY6KNjdhg",
"t": "F004  거든요  잖아요 존댓말",
"ev": "저 지난주 토요일에 술 먹고 집에 늦게 갔거든요. 그날 아빠한테 엄청 혼났어요."
}
]
},
"제리의 일본 여행 1": {
"s": [
[
"제리가 일본에 가 본 적(이) 없어요.",
"Jerry has never been to Japan."
],
[
"그래서 주말에 일본에 여행을 가기로 했어요.",
"So he decided to take a trip to Japan on the weekend."
],
[
"토요일 아침에 제리가 김포 공항에 가서 비행기를 타고 ‘간사이’ 공항에 도착했어요.",
"On Saturday morning, Jerry went to Gimpo Airport, took a plane, and arrived at Kansai Airport.",
"On Saturday morning, Jerry went to Gimpo Airport and, taking a plane, arrived at 'Kansai' Airport."
],
[
"그런데 제리가 공항에서 지갑을 잃어버렸어요.",
"But Jerry lost his wallet at the airport."
],
[
"제리가 전에 지갑을 잃어버린 적이 없어요.",
"Jerry had never lost his wallet before."
],
[
"오늘 처음(으로) 지갑을 잃어버렸어요.",
"Today was the first time he lost his wallet.",
"Today, for the first time, he lost his wallet."
],
[
"그래서 많이 당황했어요.",
"So he was really flustered."
],
[
"그런데 다행히 환전한 엔(화)를 지갑에 넣지 않고 가방에 넣었어요.",
"But luckily, he had put the yen he exchanged in his bag, not in his wallet.",
"But luckily, the exchanged yen, he didn't put in the wallet and put in the bag."
],
[
"그래서 돈이 있었어요.",
"So he still had money.",
"So there was money."
],
[
"제리가 배가 너무 고팠어요.",
"Jerry was very hungry."
],
[
"제리가 일본 라면을 먹어 본 적이 없어요.",
"Jerry had never tried Japanese ramen."
],
[
"그래서 공항에 있는 라면 집에서 라면을 먹었어요.",
"So he had ramen at a ramen shop in the airport."
],
[
"(일본라면이) 한국 라면하고 맛이 달랐어요.",
"(Japanese ramen) tasted different from Korean ramen.",
"(Japanese ramen) was different in taste from Korean ramen."
],
[
"그렇지만 맛있었어요.",
"But it was delicious."
],
[
"제리가 료칸에서 자 본 적이 없어요.",
"Jerry had never stayed at a ryokan (a traditional Japanese inn).",
"Jerry had never tried sleeping at a ryokan."
],
[
"그래서 료칸을 예약했어요.",
"So he booked a ryokan."
]
],
"w": [
[
"-아/어 본 적이 없다",
"have never tried ~"
],
[
"-(으)ㄴ 적이 없다",
"have never ~"
],
[
"여행을 가다",
"to go on a trip"
],
[
"-기로 하다",
"to decide to"
],
[
"공항",
"airport"
],
[
"비행기를 타다",
"to take a plane"
],
[
"도착하다",
"to arrive"
],
[
"지갑",
"wallet"
],
[
"잃어버리다",
"to lose"
],
[
"처음(으로)",
"for the first time"
],
[
"당황하다",
"to be flustered, panic"
],
[
"다행히",
"luckily"
],
[
"환전하다",
"to exchange currency"
],
[
"엔(화)",
"yen"
],
[
"넣다",
"to put in"
],
[
"-지 않고",
"without ~ing, instead of ~ing"
],
[
"라면 집",
"ramen shop"
],
[
"맛",
"taste"
],
[
"다르다",
"to be different"
],
[
"그렇지만",
"but, however"
],
[
"료칸",
"ryokan (Japanese inn)"
],
[
"예약하다",
"to book, reserve"
]
],
"p": [
{
"e": "-아/어 본 적이 없다 (have never tried ~)",
"s": "제리가 일본 라면을 먹어 본 적이 없어요.",
"v": "GUfca0jK-cA",
"t": "한 번도 돈을 안 내는 거야 (Part 1/3)",
"ev": "어… 저는 데이트할 때 한번도 돈을 내본 적이 없는데요?"
},
{
"e": "-기로 하다 (decide to ~)",
"s": "그래서 주말에 일본에 여행을 가기로 했어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "그런데 기침을 많이 해서 담배를 끊기로 했어요."
},
{
"e": "당황하다 (to be flustered)",
"s": "그래서 많이 당황했어요.",
"v": "XG2E-jgaxEE",
"t": "미나가 너무 당황했어요. 그렇지만 재빨리 \"죄송합니다\"라고 했어요 (Part 1/2)",
"ev": "미나가 너무 당황했어요. 그렇지만 재빨리 \"죄송합니다\"라고 했어요"
},
{
"e": "-지 않고 (not ~, but instead)",
"s": "그런데 다행히 환전한 엔(화)를 지갑에 넣지 않고 가방에 넣었어요.",
"v": "wERstAnv2s0",
"t": "귀신 (Ghost) 4",
"ev": "민우가 더 이상 아무 말도 하지 않고 성수동까지 달렸어요."
}
]
},
"제리의 일본 여행 2": {
"s": [
[
"1시간쯤 걸려서 예약한 료칸에 도착했어요.",
"After about an hour, he arrived at the ryokan he had booked.",
"It took about one hour, and he arrived at the ryokan he booked."
],
[
"제리가 항상 료칸에 와 보고 싶어했는데 오늘 드디어 료칸에 왔어요.",
"Jerry had always wanted to come to a ryokan, and today he finally did.",
"Jerry always wanted to try coming to a ryokan, and today he finally came to a ryokan."
],
[
"료칸 카운터에서 체크인을 하려고 했는데 직원이 예약 리스트에 제리 이름이 없다고 했어요.",
"He tried to check in at the ryokan counter, but the staff member said Jerry's name wasn't on the reservation list."
],
[
"제리가 직원한테 예약을 했는데 왜 자기 이름이 리스트에 없냐고 물었어요.",
"Jerry asked the staff member why his name wasn't on the list when he had made a reservation.",
"Jerry asked the staff member, \"I made a reservation, so why is my name not on the list?\""
],
[
"직원이 제리한테 잠시만 기다려 달라고 (말)하고 이층으로 올라갔어요.",
"The staff member asked Jerry to wait a moment and went upstairs.",
"The staff member told Jerry to please wait just a moment and went up to the second floor."
],
[
"잠시 후에 매니저가 내려와서 죄송하다고 (말)하면서 방으로 안내해 줬어요.",
"A moment later, the manager came down, apologized, and showed him to his room.",
"After a moment, the manager came down and, while saying sorry, guided him to the room."
],
[
"제리가 처음에는 짜증이 났지만 매니저가 친절해서 다시 기분이 좋아졌어요.",
"Jerry was annoyed at first, but the manager was kind, so he felt better again.",
"Jerry at first got annoyed, but because the manager was kind, his mood became good again."
],
[
"제리가 2인실을 예약했는데 방이 꽤 컸어요.",
"Jerry had booked a room for two, and it was pretty big."
],
[
"잠시 후에 직원이 과자를 가지고 왔는데 (과자가) 너무 맛있었어요.",
"A little later, a staff member brought some sweets, and they were really delicious."
]
],
"w": [
[
"-쯤",
"about"
],
[
"걸리다",
"to take (time)"
],
[
"드디어",
"finally"
],
[
"카운터",
"front desk"
],
[
"체크인",
"check-in"
],
[
"-(으)려고 하다",
"to try to, intend to"
],
[
"직원",
"staff member"
],
[
"예약 리스트",
"reservation list (= 예약 명단)"
],
[
"-냐고 묻다",
"to ask whether/why ~"
],
[
"잠시만",
"just a moment"
],
[
"-아/어 달라고 하다",
"to ask (someone) to do"
],
[
"이층",
"second floor"
],
[
"올라가다",
"to go up"
],
[
"내려오다",
"to come down"
],
[
"죄송하다",
"to be sorry"
],
[
"안내하다",
"to guide, show the way"
],
[
"짜증이 나다",
"to get annoyed"
],
[
"친절하다",
"to be kind"
],
[
"2인실",
"room for two"
],
[
"꽤",
"pretty, quite"
],
[
"과자",
"snack, sweets"
],
[
"가지고 오다",
"to bring"
]
],
"p": [
{
"e": "-(으)려고 했는데 (tried to ~, but)",
"s": "료칸 카운터에서 체크인을 하려고 했는데 직원이 예약 리스트에 제리 이름이 없다고 했어요.",
"v": "N0S2GY1TdA0",
"t": "돈이 2천원 밖에 없었어요 (Part 1/2)",
"ev": "김치김밥을 사려고 했는데, (김치김밥이) 2500원이었어요."
},
{
"e": "-냐고 묻다 (ask whether/why ~)",
"s": "제리가 직원한테 예약을 했는데 왜 자기 이름이 리스트에 없냐고 물었어요.",
"v": "puLLAeS_4SI",
"t": "간접화법 3",
"ev": "제리가 티나한테 어제 저녁에 어디(에) 있었냐고 물었어요."
},
{
"e": "-아/어 달라고 하다 (ask someone to do ~)",
"s": "직원이 제리한테 잠시만 기다려 달라고 (말)하고 이층으로 올라갔어요.",
"v": "5f4tz92RdzQ",
"t": "(존댓말) 어제가 생일이라서 강아지들한테 ‘강아지 쿠키’를 만들어 주고 싶었거든요 (Part 1/2)",
"ev": "근데 만들 줄 몰라서 엄마한테 도와달라고 했어요."
},
{
"e": "짜증이 나다 (to get annoyed)",
"s": "제리가 처음에는 짜증이 났지만 매니저가 친절해서 다시 기분이 좋아졌어요."
}
]
},
"제리의 일본 여행 3": {
"s": [
[
"제리가 짐을 정리하고 나서 1층으로 내려갔어요.",
"After unpacking his things, Jerry went down to the first floor.",
"Jerry, after organizing his luggage, went down to the first floor."
],
[
"그리고 카운터에 가서 매니저한테 물었어요.",
"Then he went to the counter and asked the manager."
],
[
"“저기… 궁금한 게 있는데 아까 그 과자 어디서 살 수 있나요?”",
"Jerry: \"Excuse me... I have a question. Where can I buy those sweets from earlier?\"",
"Jerry: \"Um... there's something I'm curious about. Those sweets from before, where can I buy them?\""
],
[
"“나가서 왼쪽으로 50미터 정도 가면 왼쪽에 가게가 있어요.“",
"Manager: \"If you go out and walk about 50 meters to the left, there's a shop on your left.\""
],
[
"오늘은 날씨가 별로 안 좋았어요.",
"The weather wasn't very nice today."
],
[
"비는 안 오는데 흐렸어요.",
"It wasn't raining, but it was cloudy."
],
[
"2분 정도 걸으니까 왼쪽에 과자 가게 간판이 보였어요.",
"After walking for about two minutes, he saw the sweet shop's sign on the left.",
"When he walked about two minutes, on the left a sweet shop sign was seen."
],
[
"제리가 가게로 들어갔어요.",
"Jerry went into the shop."
],
[
"가게 문은 열려 있는데 사람이 아무도 없었어요.",
"The shop door was open, but nobody was there.",
"The shop door was open, but there was nobody."
],
[
"그래서 천천히 구경(을) 하고 있는데 누가 가게로 들어왔어요.",
"So he was slowly looking around when someone came into the shop."
],
[
"(제리가 그 사람이) 손님이라고 생각했는데 사장님이었어요.",
"Jerry thought the person was a customer, but it was the owner."
],
[
"“이랏샤이마세”",
"Owner: \"Irasshaimase!\""
],
[
"사장님이 일본어로 “어서 오세요”라고 했어요.",
"The owner said \"Welcome\" in Japanese."
],
[
"제리는 일본어를 잘 못하지만 기본 회화 정도는 할 수 있어요.",
"Jerry isn't good at Japanese, but he can manage basic conversation.",
"Jerry can't do Japanese well, but he can do about basic conversation."
],
[
"“곤니찌와”",
"Jerry: \"Konnichiwa!\""
],
[
"제리도 서툴지만 일본어로 인사했어요.",
"Jerry greeted him in Japanese too, even though it was clumsy.",
"Jerry too, though unskilled, greeted in Japanese."
],
[
"과자들이 전부 맛있어 보였어요.",
"All the sweets looked delicious."
],
[
"그리고 너무 예뻤어요.",
"And they were so pretty."
],
[
"과자를 어떻게 만드는지 묻고 싶었지만 일본어가 서툴러서 못 물어 봤어요.",
"He wanted to ask how the sweets were made, but his Japanese wasn't good enough, so he couldn't ask."
],
[
"제리가 과자들을 많이 사고 싶었지만 돈이 별로 없어서 두 상자밖에 못 샀어요.",
"Jerry wanted to buy a lot of sweets, but he didn't have much money, so he could only buy two boxes.",
"Jerry wanted to buy many sweets, but because he didn't have much money, he couldn't buy more than two boxes."
],
[
"한 상자는 부모님한테 드리려고 사고 다른 한 상자는 자기가 먹으려고 샀어요.",
"He bought one box to give to his parents and the other box to eat himself."
],
[
"티나 것도 사고 싶었지만 돈이 없어서 못 샀어요.",
"He wanted to buy some for Tina too, but he had no money, so he couldn't."
],
[
"과자가 너무 맛있어 보여서 당장 먹고 싶었지만 한국에 가서 먹기로 했어요.",
"The sweets looked so good that he wanted to eat them right away, but he decided to eat them after going back to Korea.",
"Because the sweets looked so delicious, he wanted to eat them right away, but he decided to go to Korea and eat them."
]
],
"w": [
[
"짐",
"luggage, things"
],
[
"정리하다",
"to organize, unpack"
],
[
"-고 나서",
"after ~ing"
],
[
"내려가다",
"to go down"
],
[
"궁금하다",
"to be curious"
],
[
"궁금한 게 있다",
"to have a question"
],
[
"아까",
"earlier"
],
[
"흐리다",
"to be cloudy"
],
[
"간판",
"sign (of a shop)"
],
[
"보이다",
"to be seen"
],
[
"문이 열려 있다",
"the door is open"
],
[
"아무도 + negative",
"nobody"
],
[
"구경하다",
"to look around"
],
[
"손님",
"customer"
],
[
"사장님",
"owner, boss"
],
[
"어서 오세요",
"welcome"
],
[
"기본",
"basic"
],
[
"회화",
"conversation"
],
[
"서툴다",
"to be unskilled, clumsy"
],
[
"서툴러서",
"because (I'm) not good at it"
],
[
"인사하다",
"to greet"
],
[
"전부",
"all"
],
[
"-아/어 보이다",
"to look ~"
],
[
"상자",
"box"
],
[
"드리다",
"to give (polite)"
],
[
"-(으)려고",
"in order to"
],
[
"당장",
"right away"
],
[
"화과자",
"wagashi (Japanese sweets)"
]
],
"p": [
{
"e": "-(으)려고 (in order to ~)",
"s": "한 상자는 부모님한테 드리려고 사고 다른 한 상자는 자기가 먹으려고 샀어요.",
"v": "F9JEuWN_z9s",
"t": "S031 제리는 오늘 비가 오는데 밖에서 축구를 해서 제리옷이 다 젖었어요",
"ev": "토니한테 주려고 과일을 샀는데 토니 사촌동생들이 과일을 다 먹었어요."
},
{
"e": "N밖에 못 + verb (could only ~)",
"s": "제리가 과자들을 많이 사고 싶었지만 돈이 별로 없어서 두 상자밖에 못 샀어요.",
"v": "N6j-Pzt703g",
"t": "돈이 2천원 밖에 없었어요 (Part 2/2)",
"ev": "시간이 조금밖에 없어서 핫바를 조금밖에 못 먹었어요."
},
{
"e": "-아/어 있다 (is ~ed: a state)",
"s": "가게 문은 열려 있는데 사람이 아무도 없었어요."
},
{
"e": "서툴러서 (because I'm not good at it)",
"s": "과자를 어떻게 만드는지 묻고 싶었지만 일본어가 서툴러서 못 물어 봤어요."
}
]
},
"제리의 일본 여행 4": {
"s": [
[
"제리가 화과자를 사서 료칸으로 돌아왔어요.",
"Jerry bought the wagashi and came back to the ryokan."
],
[
"“금각사”에 가는 버스를 타려고 밖에 나가려다가 시간이 조금 있어서 나가기 전에 잠깐 티나한테 전화했어요.",
"He was about to go out to catch the bus to Kinkaku-ji, but he had a little time, so he called Tina quickly before leaving.",
"To take the bus going to Kinkaku-ji, he was about to go outside, but because there was a little time, before going out he briefly called Tina."
],
[
"“여보세요?”",
"Tina: \"Hello?\""
],
[
"티나가 밝은 목소리로 전화를 받았어요.",
"Tina answered the phone in a cheerful voice.",
"Tina received the call with a bright voice."
],
[
"“나 방금 료칸에 도착했어. 나 너 주려고 화과자 샀어. 근데 너무 맛있어 보여서 내가 다 먹을지(도) 몰라.“",
"Jerry: \"I just got to the ryokan. I bought you some wagashi. But they look so good I might eat them all myself.\"",
"Jerry: \"I just arrived at the ryokan. I bought wagashi to give you. But because they look so delicious, I might eat them all.\""
],
[
"“언제 올 거야?”",
"Tina: \"When are you coming back?\""
],
[
"티나가 제리가 보고 싶어서 물었어요.",
"Tina asked because she missed Jerry.",
"Because Tina missed Jerry, she asked."
],
[
"“ 일요일에 돌아가. 일요일에 니네 집에 갈게.”",
"Jerry: \"I'm going back on Sunday. I'll come to your place on Sunday.\""
],
[
"“일요일? 어? 일요일에 가족 여행 갈지도 몰라. 토요일에는 못 와?“",
"Tina: \"Sunday? Huh? We might go on a family trip on Sunday. Can't you come on Saturday?\""
],
[
"“토요일에도 갈 수는 있는데, 비행기표가 없을지도 몰라. 내가 한 번 체크해 볼게“",
"Jerry: \"I could go on Saturday too, but there might not be any plane tickets. I'll check.\"",
"Jerry: \"I can go on Saturday too, but there might be no plane tickets. I'll try checking once.\""
],
[
"“알았어~ 나중에 또 전화해~”",
"Tina: \"Okay~ Call me again later~\""
],
[
"“응, 이따(가) 전화할게~”",
"Jerry: \"Yeah, I'll call you later~\""
],
[
"제리가 전화를 끊고 바로 비행기표를 체크하려다가 너무 늦게 가면 절이 문을 닫을지도 몰라서 이따가 체크하기로 했어요.",
"Jerry hung up and was about to check plane tickets right away, but the temple might close if he went too late, so he decided to check later.",
"Jerry hung up and was about to check plane tickets right away, but because the temple might close its doors if he went too late, he decided to check later."
],
[
"제리가 아래층으로 내려가다가 료칸 매니저를 만났어요.",
"On his way downstairs, Jerry ran into the ryokan manager.",
"While Jerry was going down to the lower floor, he met the ryokan manager."
],
[
"“ 이따가 비(가) 올지 몰라요. 우산(을) 가지고 가세요.”",
"Manager: \"It might rain later. Take an umbrella with you.\""
],
[
"매니저가 제리한테 손님용 우산을 한 개 빌려줬어요.",
"The manager lent Jerry one of the umbrellas for guests.",
"The manager lent Jerry one umbrella for guests."
],
[
"“오늘은 버스 타지 말고 지하철 타고 가세요. 아까 사고가 나서 차가 많이 막힐지도 모르거든요.“",
"Manager: \"Don't take the bus today; take the subway. There was an accident earlier, so the traffic might be really bad.\"",
"Manager: \"Today, don't take the bus, take the subway and go. An accident happened earlier, so the cars might be very blocked, you see.\""
],
[
"“아 그래요? 근데 지하철 역은 너무 머니까 그냥 버스 탈게요. “",
"Jerry: \"Oh, really? But the subway station is too far, so I'll just take the bus.\""
],
[
"“네, 근데 11번 버스는 돌아(서) 가니까 13번 버스 타세요.”",
"Manager: \"Okay, but the number 11 bus takes the long way around, so take the number 13.\"",
"Manager: \"Yes, but because bus 11 goes around, take bus 13.\""
],
[
"“네, 감사합니다. 원래 13번 타려고 했어요. 저녁은 밖에서 먹고 올 거니까 저녁 준비하지 마세요.”",
"Jerry: \"Okay, thank you. I was planning to take the 13 anyway. I'll eat dinner out, so please don't prepare dinner for me.\"",
"Jerry: \"Yes, thank you. Originally I intended to take number 13. Since I'll eat dinner outside and come back, don't prepare dinner.\""
],
[
"제리가 버스 시간이 (거의) 다 되어서/돼서 버스 정류장으로 뛰어갔어요.",
"It was (almost) time for the bus, so Jerry ran to the bus stop.",
"Because the bus time had (almost) come, Jerry ran to the bus stop."
],
[
"다행히 제 시간에 도착해서 버스에 탈 수 있었어요.",
"Luckily, he got there on time and was able to get on the bus."
],
[
"버스 안에 사람이 별로 없어서 자리에 앉아서 갔어요.",
"There weren't many people on the bus, so he got a seat.",
"Because there weren't many people in the bus, he sat in a seat and went."
],
[
"제리가 일본에서 버스를 타는 게 처음이어서 설레었어요.",
"It was Jerry's first time taking a bus in Japan, so he was excited.",
"Because riding a bus in Japan was the first time for Jerry, his heart fluttered."
],
[
"날씨가 흐렸지만 교토 시내는 정말 아름다웠어요.",
"It was cloudy, but downtown Kyoto was really beautiful."
],
[
"사진을 많이 찍고 싶었지만 핸드폰 배터리가 별로 없어서 조금밖에 안 찍었어요.",
"He wanted to take a lot of pictures, but his phone battery was low, so he only took a few.",
"He wanted to take many pictures, but because the phone battery was not much, he didn't take more than a few."
],
[
"이따가 금각사에서 사진을 많이 찍으려고 버스 안에서는 사진을 많이 안 찍었어요.",
"He didn't take many pictures on the bus so he could take lots at Kinkaku-ji later.",
"In order to take many pictures at Kinkaku-ji later, in the bus he didn't take many pictures."
],
[
"차가 많이 안 막혀서 금방 금각사에 도착했어요.",
"The traffic wasn't bad, so he got to Kinkaku-ji quickly.",
"Because the cars weren't very blocked, he arrived at Kinkaku-ji soon."
],
[
"버스에서 내려서 금각사 입구로 가고 있는데 토니한테 전화가 왔어요.",
"He got off the bus, and while he was walking to the entrance of Kinkaku-ji, Tony called him.",
"He got off the bus and was going to the Kinkaku-ji entrance, and a call came from Tony."
],
[
"“여보세요”",
"Jerry: \"Hello?\""
],
[
"“일본 잘 도착했냐?”",
"Tony: \"Did you get to Japan okay?\""
],
[
"“어, 지금 금각사에 와 있어. 지금 어디야?“",
"Jerry: \"Yeah, I'm at Kinkaku-ji right now. Where are you?\"",
"Jerry: \"Yeah, now I've come to Kinkaku-ji and I'm here. Where are you now?\""
],
[
"“집이야. 니가 없으니까 심심하다. 언제 오냐?“",
"Tony: \"At home. It's boring without you. When are you coming back?\"",
"Tony: \"I'm home. Since you're not here, it's boring. When are you coming?\""
],
[
"“토요일에 갈 것 같아.”",
"Jerry: \"I think I'll go back on Saturday.\""
],
[
"“나 화과자 좋아하니까 화과자 좀 많이 사 와라.”",
"Tony: \"I like wagashi, so buy me a lot of them.\"",
"Tony: \"Since I like wagashi, buy and bring a lot of wagashi.\""
],
[
"“나 돈 없어서 내 거밖에 못 샀어“",
"Jerry: \"I don't have any money, so I could only buy mine.\"",
"Jerry: \"Because I have no money, I couldn't buy anything but mine.\""
],
[
"“그래? 그럼 그거 가지고 와“",
"Tony: \"Really? Then bring that.\""
],
[
"“알았다. 나 지금 표 사야 되니까 나중에 전화할게”",
"Jerry: \"Okay. I have to buy a ticket now, so I'll call you later.\""
]
],
"w": [
[
"금각사",
"Kinkaku-ji (Golden Pavilion)"
],
[
"-(으)려다가",
"was about to ~, but"
],
[
"잠깐",
"briefly, for a moment"
],
[
"밝다",
"to be bright, cheerful"
],
[
"목소리",
"voice"
],
[
"전화를 받다",
"to answer the phone"
],
[
"방금",
"just now"
],
[
"-(으)ㄹ지(도) 모르다",
"might ~"
],
[
"보고 싶다",
"to miss (someone)"
],
[
"니네 집",
"your place (casual)"
],
[
"비행기표",
"plane ticket"
],
[
"이따(가)",
"later"
],
[
"전화를 끊다",
"to hang up"
],
[
"절",
"temple"
],
[
"문을 닫다",
"to close"
],
[
"아래층",
"downstairs"
],
[
"손님용",
"for guests"
],
[
"빌려주다",
"to lend"
],
[
"사고가 나다",
"an accident happens"
],
[
"차가 막히다",
"there's a traffic jam"
],
[
"-지 말고",
"don't ~, (do) instead"
],
[
"돌아(서) 가다",
"to go the long way around"
],
[
"원래",
"originally"
],
[
"정류장",
"(bus) stop"
],
[
"뛰어가다",
"to run (to a place)"
],
[
"제 시간에",
"on time"
],
[
"설레다",
"to be excited, thrilled"
],
[
"시내",
"downtown"
],
[
"금방",
"soon, quickly"
],
[
"입구",
"entrance"
]
],
"p": [
{
"e": "-(으)ㄹ지도 몰라서 (because it might ~)",
"s": "제리가 전화를 끊고 바로 비행기표를 체크하려다가 너무 늦게 가면 절이 문을 닫을지도 몰라서 이따가 체크하기로 했어요.",
"v": "U2Pu4lcsTOU",
"t": "S038 민수야 오늘 비 올지도 모르니까 우산 세 개만 챙겨",
"ev": "차가 막힐지도 몰라서 아침에 일찍 출발했어요."
},
{
"e": "-(으)려다가 (was about to ~, but then)",
"s": "“금각사”에 가는 버스를 타려고 밖에 나가려다가 시간이 조금 있어서 나가기 전에 잠깐 티나한테 전화했어요."
},
{
"e": "-지 말고 (don't ~; do ... instead)",
"s": "“오늘은 버스 타지 말고 지하철 타고 가세요. 아까 사고가 나서 차가 많이 막힐지도 모르거든요.“"
},
{
"e": "-(으)니까 -(으)ㄹ게요 (since ~, I'll ~)",
"s": "“아 그래요? 근데 지하철 역은 너무 머니까 그냥 버스 탈게요. “"
}
]
},
"제리의 BTS 콘서트 1": {
"s": [
[
"제리가 오래 전부터 BTS 콘서트에 가고 싶어했어요.",
"Jerry had wanted to go to a BTS concert for a long time.",
"Jerry, since long ago, wanted to go to a BTS concert."
],
[
"그런데 BTS 콘서트에 가려면 돈이 많이 있어야 돼요.",
"But if you want to go to a BTS concert, you need a lot of money.",
"But to go to a BTS concert, money has to be there a lot."
],
[
"그래서 제리가 매주 일요일마다 밤 늦게까지 일을 했어요.",
"So Jerry worked until late at night every Sunday."
],
[
"매주 일요일마다 늦게까지 일을 하느라고 다음 날 항상 늦게 일어났어요.",
"Because he worked late every Sunday, he always got up late the next day.",
"Because of working until late every Sunday, the next day he always got up late."
]
],
"w": [
[
"오래 전부터",
"for a long time, since long ago"
],
[
"콘서트",
"concert"
],
[
"-고 싶어하다",
"(he/she) wants to"
],
[
"-(으)려면",
"if you want to"
],
[
"-아/어야 되다",
"to have to"
],
[
"돈이 많이 있다",
"to have a lot of money"
],
[
"매주",
"every week"
],
[
"-마다",
"every"
],
[
"일요일마다",
"every Sunday"
],
[
"밤 늦게까지",
"until late at night"
],
[
"일을 하다",
"to work"
],
[
"-느라고",
"because (busy) doing ~"
],
[
"다음 날",
"the next day"
],
[
"항상",
"always"
],
[
"늦게 일어나다",
"to get up late"
]
],
"p": [
{
"e": "-(으)려면 -아/어야 돼요 (to ~, you need to ~)",
"s": "그런데 BTS 콘서트에 가려면 돈이 많이 있어야 돼요.",
"v": "z17MG6ybAbk",
"t": "S037 배우는 연기를 잘 해야 돼요.",
"ev": "좋은 유튜브 동영상을 만들려면 괜찮은 마이크가 있어야 돼요."
},
{
"e": "-고 싶어하다 (he/she wants to ~)",
"s": "제리가 오래 전부터 BTS 콘서트에 가고 싶어했어요.",
"v": "C1upUISb21Q",
"t": "S022 제리는 강아지를 가지고 싶어해요 Part 2",
"ev": "제리는 어제 케이크를 먹고 싶어 했어요."
},
{
"e": "N마다 (every N)",
"s": "그래서 제리가 매주 일요일마다 밤 늦게까지 일을 했어요."
},
{
"e": "-느라고 (because I was busy ~ing)",
"s": "매주 일요일마다 늦게까지 일을 하느라고 다음 날 항상 늦게 일어났어요."
}
]
},
"아버지의 아이패드 1": {
"s": [
[
"오늘은 기말 시험을 보는 날이에요.",
"Today is the day of the final exam."
],
[
"제리가 아이패드를 가지고 싶었는데, 아버지가 이번 시험을 잘 쳐야 사준다고 했어요.",
"Jerry wanted an iPad, and his dad said he would buy him one only if he did well on this exam.",
"Jerry wanted to have an iPad, and Dad said that only if he does well on this exam will he buy it for him."
],
[
"제리가 아이패드를 받으려고 이번 시험을 열심히 준비했어요.",
"Jerry studied hard for this exam to get the iPad.",
"In order to receive an iPad, Jerry prepared hard for this exam."
],
[
"오후 3시에 시험이 다 끝났어요.",
"The exams were all over at 3 p.m."
],
[
"시험을 잘 친 것 같아서 기분이 좋았어요.",
"He felt he had done well, so he was in a good mood.",
"Because it seemed he took the test well, his mood was good."
],
[
"시험 결과가 다음 주가 되어야 나오지만 벌써 아이패드가 생긴 기분이었어요.",
"The results wouldn't come out until next week, but he already felt like he had the iPad.",
"The exam results come out only when it becomes next week, but it already felt like he had gotten an iPad."
],
[
"일주일이 지난 후에 시험 결과가 나왔어요.",
"A week later, the exam results came out.",
"After one week passed, the exam results came out."
],
[
"예상대로 시험 결과가 좋았어요.",
"As expected, the results were good."
],
[
"아버지가 제리한테 아이패드를 사주려고 인터넷에서 가격을 체크했어요.",
"Dad checked prices online to buy Jerry an iPad.",
"Dad, in order to buy Jerry an iPad, checked the price on the internet."
],
[
"가격이 생각보다 (더) 비쌌어요.",
"It was more expensive than he thought."
],
[
"아버지가 가격이 비싸도 아이패드를 사주기로 했어요.",
"Even though it was expensive, Dad decided to buy him the iPad."
],
[
"온라인 쇼핑몰은 가격이 더 싸도 믿을 수 없어서 애플 매장에서 사기로 했어요.",
"Online shops were cheaper, but he couldn't trust them, so he decided to buy it at an Apple Store.",
"As for online shopping malls, even though the price is cheaper, he can't trust them, so he decided to buy at the Apple store."
],
[
"금요일에 일 끝나고 집에 올 때 사오기로 했어요.",
"He decided to pick it up on Friday on his way home from work.",
"On Friday, when he comes home after work finishes, he decided to buy and bring it."
],
[
"금요일이 됐어요.",
"Friday came.",
"It became Friday."
],
[
"제리가 학교가 끝나고 집에 일찍 와서 아버지를 기다렸어요.",
"After school, Jerry came home early and waited for his dad."
],
[
"그런데 밤 9시가 지나도 아버지가 집에 돌아오지 않았어요.",
"But even after 9 p.m., his dad didn't come home.",
"But even though 9 p.m. passed, Dad didn't return home."
],
[
"아버지 핸드폰으로 전화를 해도 받지 않았어요.",
"He called his dad's phone, but he didn't answer.",
"Even though he called Dad's phone, he didn't answer."
],
[
"회사에 전화를 해도 아무도 전화를 받지 않았어요.",
"He called the office too, but nobody answered.",
"Even though he called the company, nobody answered the phone."
],
[
"다섯 번이나 전화를 했는데도 아무도 받지 않았어요.",
"Even though he called five times, nobody answered.",
"Even though he called as many as five times, nobody answered."
],
[
"제리가 아버지가 너무 걱정이 됐어요.",
"Jerry got really worried about his dad.",
"Jerry, his dad became a big worry."
],
[
"밖에 눈이 많이 오기 때문에 어머니가 집에서 기다리라고 했는데도 버스정류장으로 갔어요.",
"It was snowing a lot, so his mom told him to wait at home, but he went to the bus stop anyway.",
"Because it was snowing a lot outside, even though Mom told him to wait at home, he went to the bus stop."
],
[
"오늘은 올 겨울 중에(서) 가장 추운 날이었어요.",
"Today was the coldest day of this winter.",
"Today was the coldest day among this winter."
],
[
"기온이 마이너스 10도까지나 내려갔어요.",
"The temperature dropped all the way to minus 10 degrees.",
"The temperature went down as far as minus 10 degrees."
],
[
"제리가 버스 정류장(쪽)을 향해서 천천히 걸었어요.",
"Jerry walked slowly toward the bus stop."
],
[
"5분쯤 걸었을 때 10미터 앞에 휘청거리면서 제리 쪽으로 걸어오는 남자가 보였어요.",
"After walking about five minutes, he saw a man staggering toward him, ten meters ahead.",
"When he had walked about 5 minutes, 10 meters ahead, a man walking toward Jerry while staggering was seen."
],
[
"아버지였어요!",
"It was his dad!"
],
[
"눈이 많이 와서 앞이 잘 안 보이는데도 제리가 한눈에 아버지를 알아봤어요.",
"Even though it was snowing so hard he could barely see ahead, Jerry recognized his dad at a glance.",
"Even though it snowed a lot and the front wasn't seen well, Jerry recognized Dad in one look."
],
[
"아버지가 왼손에 흰색 박스를 들고 있었어요.",
"Dad was holding a white box in his left hand."
],
[
"아이패드였어요!",
"It was the iPad!"
],
[
"“아빠!”",
"Jerry: \"Dad!\""
],
[
"제리가 아버지를 큰 소리로 불렀어요.",
"Jerry called out to his dad loudly.",
"Jerry called Dad in a loud voice."
],
[
"큰 소리로 세 번이나 불렀는데도 아버지가 제리를 쳐다보지 않았어요.",
"Even though he called out loudly three times, his dad didn't look at him.",
"Even though he called as many as three times in a loud voice, Dad didn't look at Jerry."
],
[
"제리 목소리를 못 들은 것 같았어요.",
"It seemed he hadn't heard Jerry's voice."
],
[
"제리가 아버지한테 달려갔어요.",
"Jerry ran to his dad."
],
[
"그리고 아버지 팔을 잡으면서 다시 말했어요.",
"Then, grabbing his dad's arm, he said again,",
"And while grabbing Dad's arm, he said again."
],
[
"“아버지, 저예요“",
"Jerry: \"Dad, it's me.\""
],
[
"“어? 우리 아들이네?”",
"Dad: \"Huh? It's my son!\"",
"Dad: \"Huh? It's our son?\""
],
[
"실외였는데도 술냄새가 강하게 났어요.",
"Even though they were outside, he smelled strongly of alcohol.",
"Even though it was outdoors, the smell of alcohol came strongly."
],
[
"아버지가 술을 많이 마신 것 같았어요.",
"It seemed Dad had drunk a lot."
],
[
"“아버지, 괜찮아요? 왜 전화 안 받았어요?”",
"Jerry: \"Dad, are you okay? Why didn't you answer the phone?\""
],
[
"“아… 술 마시다가 핸드폰을 잃어버렸어. 하하!”",
"Dad: \"Ah... I lost my phone while I was drinking. Haha!\""
],
[
"아버지가 일주일 전에 새로 산 아이폰을 잃어버렸는데도 기분이 좋아 보였어요.",
"Even though Dad had lost the iPhone he bought just a week ago, he looked happy.",
"Even though Dad lost the iPhone he newly bought a week ago, his mood looked good."
]
],
"w": [
[
"기말 시험",
"final exam"
],
[
"시험을 보다 / 치다",
"to take a test"
],
[
"-아/어야",
"only if"
],
[
"사주다",
"to buy (for someone)"
],
[
"준비하다",
"to prepare"
],
[
"결과",
"result"
],
[
"생기다",
"to get, come to have"
],
[
"지난 후에",
"after (time) passes"
],
[
"예상대로",
"as expected"
],
[
"가격",
"price"
],
[
"-아/어도",
"even if"
],
[
"믿다",
"to trust, believe"
],
[
"매장",
"store"
],
[
"아무도 + negative",
"nobody"
],
[
"-는데도",
"even though"
],
[
"N(이)나",
"as many as N"
],
[
"걱정이 되다",
"to be worried"
],
[
"기온",
"temperature"
],
[
"영하 / 마이너스",
"below zero / minus"
],
[
"향해서",
"toward"
],
[
"휘청거리다",
"to stagger"
],
[
"한눈에",
"at a glance"
],
[
"알아보다",
"to recognize"
],
[
"들다",
"to hold"
],
[
"쳐다보다",
"to look at"
],
[
"달려가다",
"to run to"
],
[
"잡다",
"to grab"
],
[
"실외",
"outdoors"
],
[
"술냄새",
"smell of alcohol"
],
[
"강하게",
"strongly"
],
[
"잃어버리다",
"to lose"
]
],
"p": [
{
"e": "-아/어야 (only if ~)",
"s": "제리가 아이패드를 가지고 싶었는데, 아버지가 이번 시험을 잘 쳐야 사준다고 했어요.",
"v": "XqqpZi0Ee1c",
"t": "S025 삼성 핸드폰이 있어야 삼성 페이를 쓸 수 있어요",
"ev": "이 수업을 들어야 졸업할 수 있어요"
},
{
"e": "아무도 + negative (nobody)",
"s": "회사에 전화를 해도 아무도 전화를 받지 않았어요.",
"v": "DG0VDVmcP7E",
"t": "아무나 / 아무도 – 토니의 소개팅 (Part 2/2)",
"ev": "“너 작년에 소개팅 많이 했잖아. 그런데 아무도 마음에 안 들었어?”"
},
{
"e": "N(이)나 (as many as N)",
"s": "큰 소리로 세 번이나 불렀는데도 아버지가 제리를 쳐다보지 않았어요."
},
{
"e": "-다가 (while ~ing, something happened)",
"s": "“아… 술 마시다가 핸드폰을 잃어버렸어. 하하!”"
}
]
},
"제리네 가족 1": {
"s": [
[
"내일 제리가 친구들하고 같이 축구를 하기로 했어요.",
"Jerry made plans to play soccer with his friends tomorrow.",
"Tomorrow, Jerry decided to play soccer together with friends."
],
[
"그런데 오늘 “7시 일기 예보”에서 내일 비가 올 수도 있다고 (말)했어요.",
"But the 7 o'clock weather forecast today said it might rain tomorrow.",
"But today, on the '7 o'clock weather forecast', they said that tomorrow it might rain."
],
[
"그래도 제리하고 친구들이 축구를 하고 싶었어요.",
"Still, Jerry and his friends wanted to play soccer."
],
[
"그래서 비가 오면 비를 맞고 축구를 하기로 했어요.",
"So they decided to play in the rain if it rained.",
"So they decided that if it rains, they'd get rained on and play soccer."
],
[
"그날 밤에 토니한테 전화가 왔어요.",
"That night, Tony called.",
"That night, a call came from Tony."
],
[
"토니가 내일 부모님을 도와야 돼서 축구하러 못 올 수도 있다고 했어요.",
"Tony said he had to help his parents tomorrow, so he might not be able to come play soccer."
],
[
"제리가 토니한테 늦어도 괜찮으니까 끝나면 축구장에 오라고 했어요.",
"Jerry told Tony it was okay to be late and to come to the field when he was done.",
"Jerry told Tony that since it's okay even if he's late, to come to the soccer field when he finishes."
],
[
"그러니까 토니가 많이 늦을 수도 있다고 했어요.",
"Then Tony said he might be very late.",
"So then Tony said he might be very late."
],
[
"제리가 그래도 괜찮다고 했어요.",
"Jerry said that was still okay."
],
[
"어머니가 갑자기 노크도 안 하고 제리 방 문을 열었어요.",
"Suddenly his mom opened the door to Jerry's room without even knocking.",
"Mom suddenly, without even knocking, opened Jerry's room door."
],
[
"그리고 내일 할머니가 집에 올 수도 있으니까 방 청소를 하라고 했어요.",
"Then she told him to clean his room because Grandma might come over tomorrow."
],
[
"제리가 어머니한테 알았다고 했어요.",
"Jerry told his mom okay.",
"Jerry said to Mom that he got it."
],
[
"그리고 앞으로는 노크를 하고 들어와 달라고 했어요.",
"And he asked her to knock before coming in from now on.",
"And he asked her to knock and come in from now on."
],
[
"어머니가 미안하다고 했어요.",
"His mom said sorry."
],
[
"제리가 자려고 하는데 요코한테 전화가 왔어요.",
"Jerry was about to go to sleep when Yoko called.",
"Jerry was trying to sleep, and a call came from Yoko."
],
[
"요코가 내일 집에 손님이 와서 축구가 끝나기 전에 집에 가야 될 수도 있다고 했어요.",
"Yoko said she might have to go home before the soccer game was over because guests were coming to her house tomorrow.",
"Yoko said that because guests are coming to her house tomorrow, she might have to go home before soccer ends."
],
[
"제리가 실망했지만 알았다고 했어요.",
"Jerry was disappointed, but he said okay."
],
[
"내일 축구를 못 할 수도 있다는 생각이 들어서 걱정이 됐어요.",
"He started to think they might not be able to play soccer tomorrow, and he got worried.",
"The thought came that tomorrow he might not be able to play soccer, so he became worried."
],
[
"그때 갑자기 좋은 생각이 났어요.",
"Just then, he suddenly had a good idea.",
"At that time, suddenly a good thought came."
],
[
"제리가 대니 방에 가서 문을 두드렸어요.",
"Jerry went to Danny's room and knocked on the door."
],
[
"“너 내일 축구하러 갈래?”",
"Jerry: \"Do you want to come play soccer tomorrow?\""
],
[
"대니가 좋다고 했어요.",
"Danny said yes.",
"Danny said it was good."
],
[
"이번에 엘리스 방에 갔어요.",
"This time he went to Alice's room."
],
[
"“너 내일 같이 축구할래?”",
"Jerry: \"Do you want to play soccer with us tomorrow?\""
],
[
"“나 축구 못 하는데...”",
"Alice: \"I can't play soccer, though...\"",
"Alice: \"I can't play soccer, but...\""
],
[
"“괜찮아. 괜찮아. 할 줄 몰라도 괜찮아.”",
"Jerry: \"It's okay, it's okay. It's fine if you don't know how to play.\""
],
[
"“나 내일 숙제 해야 되는데....”",
"Alice: \"I have to do homework tomorrow, though...\""
],
[
"“숙제? 걱정하지마. 오빠가 도와 줄게”",
"Jerry: \"Homework? Don't worry. I'll help you.\"",
"Jerry: \"Homework? Don't worry. Big brother will help you.\""
],
[
"“그림 그리는 숙제인데...”",
"Alice: \"It's a drawing assignment, though...\"",
"Alice: \"It's homework that draws a picture, but...\""
],
[
"“괜찮아, 괜찮아, 오빠가 해줄게“",
"Jerry: \"It's okay, it's okay. I'll do it for you.\"",
"Jerry: \"It's okay, it's okay, big brother will do it for you.\""
],
[
"제리가 그림을 그릴 줄 모르지만 일단 (숙제를) 해주겠다고 했어요.",
"Jerry doesn't know how to draw, but he said he'd do it for her anyway.",
"Jerry doesn't know how to draw, but for now he said he would do (the homework) for her."
],
[
"“내일 날씨 너무 더울지도 모르는데…”",
"Alice: \"It might be really hot tomorrow, though...\""
],
[
"“내일 아이스크림 사 줄게. 빙수도 먹을래? 설빙 갈래?”",
"Jerry: \"I'll buy you ice cream tomorrow. Want some bingsu too? Want to go to Sulbing?\""
],
[
"제리가 짜증이 났지만 웃는 얼굴로 대답했어요.",
"Jerry was getting annoyed, but he answered with a smile.",
"Jerry got annoyed, but he answered with a smiling face."
],
[
"“나 내일 아침에 팬케이크 먹고 싶은데…”",
"Alice: \"I want pancakes for breakfast tomorrow, though...\""
],
[
"“팬케이크? 걱정하지 마. 오빠가 만들어 줄게“",
"Jerry: \"Pancakes? Don't worry. I'll make them for you.\""
],
[
"“오빠(가) 팬케이크 만들 줄 알아?”",
"Alice: \"Do you know how to make pancakes?\"",
"Alice: \"Does big brother know how to make pancakes?\""
],
[
"“알아, 알아“",
"Jerry: \"I do, I do.\""
],
[
"제리가 팬케이크를 만들 줄 모르지만 안다고 했어요.",
"Jerry doesn't know how to make pancakes, but he said he did."
],
[
"“그래, 그럼 생각해 볼게”",
"Alice: \"Okay, then I'll think about it.\""
],
[
"“오케이, 내일 9시 출발이야“",
"Jerry: \"Okay, we leave at 9 tomorrow.\"",
"Jerry: \"Okay, tomorrow 9 o'clock is departure.\""
],
[
"“아니~ 생각해 본다고~”",
"Alice: \"No~ I said I'll think about it~\""
],
[
"제리가 엘리스의 마지막 말을 무시하고 자기 방으로 왔어요.",
"Jerry ignored Alice's last words and went back to his room.",
"Jerry ignored Alice's last words and came to his own room."
],
[
"내일 축구를 할 수 있다는 생각에 기분이 좋아서 금방 잠에 들었어요.",
"He was so happy thinking he could play soccer tomorrow that he fell asleep right away.",
"At the thought that he can play soccer tomorrow, his mood was good, so he soon fell asleep."
],
[
"제리가 아침에 일어나자마자 창문을 열고 밖을 봤어요.",
"As soon as Jerry woke up in the morning, he opened the window and looked outside."
],
[
"다행히 비가 오지 않았어요.",
"Luckily, it wasn't raining."
],
[
"어머니가 축구장까지 아이들을 태워다 줬어요.",
"Mom drove the kids to the soccer field.",
"Mom gave the kids a ride all the way to the soccer field."
],
[
"제리가 친구들이랑 동생들과 함께 즐겁게 축구를 했어요.",
"Jerry had fun playing soccer with his friends and his younger brother and sister.",
"Jerry, together with friends and younger siblings, played soccer joyfully."
],
[
"집에 돌아올 때는 버스를 타고 왔어요.",
"They took the bus on the way home.",
"When coming back home, they took the bus and came."
],
[
"제리가 버스 안에서 대니한테 물었어요.",
"On the bus, Jerry asked Danny,"
],
[
"“너 아까 왜 내 패스 못 받았어?”",
"Jerry: \"Why didn't you get my pass earlier?\""
],
[
"“아~ 형이 직접 슛 할 줄 알았어. 그래서 패스 못 받았어”",
"Danny: \"Oh~ I thought you were going to shoot it yourself. That's why I missed the pass.\"",
"Danny: \"Ah~ I thought big brother would shoot directly. So I couldn't receive the pass.\""
]
],
"w": [
[
"축구",
"soccer"
],
[
"일기 예보",
"weather forecast"
],
[
"-(으)ㄹ 수도 있다",
"might ~"
],
[
"비를 맞다",
"to get rained on"
],
[
"돕다",
"to help"
],
[
"축구장",
"soccer field"
],
[
"-(으)라고 하다",
"to tell (someone) to"
],
[
"노크",
"knock"
],
[
"청소를 하다",
"to clean"
],
[
"앞으로",
"from now on"
],
[
"실망하다",
"to be disappointed"
],
[
"생각이 들다",
"a thought comes to mind"
],
[
"좋은 생각이 나다",
"to come up with a good idea"
],
[
"두드리다",
"to knock"
],
[
"-(으)ㄹ래?",
"do you want to ~?"
],
[
"-(으)ㄹ 줄 알다 / 모르다",
"to know / not know how to"
],
[
"일단",
"for now, anyway"
],
[
"빙수",
"bingsu (shaved ice dessert)"
],
[
"짜증이 나다",
"to get annoyed"
],
[
"웃는 얼굴",
"smiling face"
],
[
"출발",
"departure"
],
[
"무시하다",
"to ignore"
],
[
"잠에 들다",
"to fall asleep"
],
[
"-자마자",
"as soon as"
],
[
"태워다 주다",
"to give a ride"
],
[
"즐겁게",
"joyfully, having fun"
],
[
"패스",
"pass"
],
[
"직접",
"directly, oneself"
],
[
"-(으)ㄹ 줄 알았다",
"thought that ~ (would happen)"
]
],
"p": [
{
"e": "-(으)ㄹ 수도 있다 (might ~)",
"s": "토니가 내일 부모님을 도와야 돼서 축구하러 못 올 수도 있다고 했어요.",
"v": "xZN67cYyIQs",
"t": "S040 제리가 앉을 수 있게 아버지가 가방을 뒷자석으로 옮겼어요",
"ev": "오늘 눈이 와서 차가 막힐 수도 있으니까 콘서트 시간에 늦지 않게 두 사람이 일찍 집에서 나왔어요."
},
{
"e": "-(으)ㄹ래? (do you want to ~?)",
"s": "“너 내일 축구하러 갈래?”",
"v": "TPrsCbh_PI0",
"t": "여기요 주문할게요 (Part 3/3)",
"ev": "제리: 너 뭐 먹을래? 민수: 나는 라면 먹을게. 너는? 제리: 나는 김밥 (먹을게)."
},
{
"e": "-는데... (hinting and waiting for a reaction)",
"s": "“나 내일 숙제 해야 되는데....”"
},
{
"e": "-(으)ㄹ 줄 알았다 (thought that ~)",
"s": "“아~ 형이 직접 슛 할 줄 알았어. 그래서 패스 못 받았어”",
"v": "momhd8AzhW0",
"t": "너 요즘에 소개팅녀랑 잘 되가냐?",
"ev": "아니, 나는 (걔가) 맥주만 마시는 줄 알았지. 알고보니까 완전 소주광이더라구."
}
]
},
"제리네 가족 2": {
"s": [
[
"“다녀왔습니다~”",
"Kids: \"We're home~\""
],
[
"아이들이 어머니한테 인사를 했어요.",
"The kids greeted their mom."
],
[
"“어, 왔어?”",
"Mom: \"Oh, you're back?\""
],
[
"“아, 배고파 죽을 것 같아요, 빨리 밥 주세요”",
"Jerry: \"Ah, I'm starving to death. Please give us food, quick!\"",
"Jerry: \"Ah, I'm so hungry I feel like I'll die, give us rice quickly.\""
],
[
"“어? (나는 너희들이) 밖에서 밥을 먹고 올 줄 알고 밥을 안 했는데 (어떡하지?).”",
"Mom: \"Oh? I thought you'd eat out, so I didn't cook. (What should we do?)\"",
"Mom: \"Huh? I thought you would eat outside and come, so I didn't make rice, but (what do we do?)\""
],
[
"“그럼 우리 (배달) 시켜(서) 먹어요”.",
"Jerry: \"Then let's order (delivery).\"",
"Jerry: \"Then let's order (delivery) and eat.\""
],
[
"제리가 ‘배달’이라는 말을 꺼내자마자 다른 아이들도 배달 음식을 시키자고 했어요.",
"As soon as Jerry said the word 'delivery,' the other kids wanted to order delivery food too.",
"As soon as Jerry brought up the word 'delivery,' the other kids also said let's order delivery food."
],
[
"“그래, 오늘은 시켜 먹자“.",
"Mom: \"Okay, let's order in today.\""
],
[
"엄마의 말이 끝나기도 전에 제리가 번개처럼 빨리 소파에 있는 엄마 휴대폰을 가지고 왔어요.",
"Before Mom even finished talking, Jerry grabbed her phone from the sofa as fast as lightning.",
"Even before Mom's words ended, Jerry, quickly like lightning, brought Mom's phone that was on the sofa."
],
[
"“난 치킨”",
"Jerry: \"I want chicken.\"",
"Jerry: \"Me, chicken.\""
],
[
"제리가 먼저 말했어요.",
"Jerry said first."
],
[
"“나도”",
"Danny: \"Me too.\""
],
[
"대니도 치킨을 시키자고 했어요.",
"Danny wanted to order chicken too.",
"Danny also said let's order chicken."
],
[
"“난 짜장면에 탕수육 먹고 싶은데…”",
"Alice: \"I want jjajangmyeon and sweet and sour pork, though...\""
],
[
"엘리스는 중국 음식을 먹고 싶다고 했어요.",
"Alice said she wanted Chinese food."
],
[
"“하나로 통일해. 따로 시키면 배달비(를) 두 배로 줘야 돼”",
"Mom: \"Pick one. If we order separately, we have to pay double the delivery fee.\"",
"Mom: \"Unify into one. If you order separately, we have to pay the delivery fee double.\""
],
[
"“그럼, 저도 치킨 먹을게요”",
"Alice: \"Then I'll have chicken too.\""
],
[
"“‘배달의 민족’으로 시켜요? ‘쿠팡잇츠’로 시켜요?”",
"Jerry: \"Should I order on Baemin or Coupang Eats?\"",
"Jerry: \"Shall I order with 'Baedal Minjok'? Shall I order with 'Coupang Eats'?\""
],
[
"“엄마(가) 배달의 민족 쿠폰 있어. 배달의 민족으로 시켜“",
"Mom: \"I have a Baemin coupon. Order on Baemin.\"",
"Mom: \"Mom has a Baedal Minjok coupon. Order with Baedal Minjok.\""
],
[
"제리가 배달의 민족에서 치킨을 두 마리 주문했어요.",
"Jerry ordered two chickens on Baemin."
],
[
"엘리스가 양념 치킨을 좋아하기 때문에 프라이드/후라이드 (치킨)하고 양념(치킨)을 한 마리씩 시켰어요.",
"Because Alice likes seasoned chicken, he ordered one fried and one seasoned.",
"Because Alice likes yangnyeom chicken, he ordered one each of fried (chicken) and yangnyeom (chicken)."
],
[
"주문을 한 지 5분도 되기 전에 배달(음식)이 왔어요.",
"The delivery came less than five minutes after he ordered.",
"Before even 5 minutes had passed since ordering, the delivery (food) came."
],
[
"“이야~ 총알같이 오네/왔네”",
"Jerry: \"Wow~ That came as fast as a bullet!\"",
"Jerry: \"Wow~ It comes/came like a bullet.\""
],
[
"제리가 놀라서 말했어요.",
"Jerry said in surprise.",
"Jerry was surprised and said."
],
[
"치킨이 맛있어 보였어요.",
"The chicken looked delicious."
],
[
"그런데 비닐 봉지 안에 나무 젓가락이 세 쌍밖에 없었어요.",
"But there were only three pairs of wooden chopsticks in the plastic bag."
],
[
"사람은 네 명인데 나무 젓가락은 세 쌍밖에 안 들어 있었어요.",
"There were four people, but only three pairs of wooden chopsticks were in the bag.",
"As for people, there are four, but as for wooden chopsticks, only three pairs were inside."
],
[
"그래서 수저통에서 쇠 젓가락을 한 쌍 꺼냈어요.",
"So he took a pair of metal chopsticks out of the utensil holder."
],
[
"“엄마~ 치킨 왔어요. 빨리 와서 드세요. 얘들아~ 치킨 먹어~”",
"Jerry: \"Mom~ The chicken's here. Come and eat, quick. Guys~ Come eat chicken~\""
],
[
"제리가 식탁 위에 치킨을 준비하면서 말했어요.",
"Jerry said this while setting the chicken out on the table.",
"Jerry said while preparing the chicken on the table."
],
[
"치킨 한 마리에는 닭다리가 두 개씩 있어요.",
"Each chicken has two drumsticks.",
"In one chicken, there are two drumsticks each."
],
[
"그래서 한 사람에 하나씩 먹으면 돼요.",
"So everyone can have one each.",
"So if each person eats one, it's fine."
],
[
"그런데 욕심이 많은 대니가 닭다리를 두 개째 먹으려고 했어요.",
"But greedy Danny tried to eat a second drumstick.",
"But Danny, who has a lot of greed, tried to eat a second drumstick."
],
[
"“오빠는 벌써 닭다리 한 개 먹었잖아. 이거 엄마 거야.”",
"Alice: \"You already ate one drumstick, remember? This one is Mom's.\"",
"Alice: \"Big brother already ate one drumstick, you know. This is Mom's.\""
],
[
"“엄마는 괜찮아. 니네 먹어“",
"Mom: \"I'm fine. You guys eat it.\"",
"Mom: \"Mom is okay. You eat.\""
],
[
"대니가 여우 같은 웃음을 지으면서 그 닭다리를 먹었어요.",
"Danny ate the drumstick with a sly, fox-like grin.",
"Danny, while making a fox-like smile, ate that drumstick."
],
[
"아이들이 눈 깜짝할 사이에 치킨을 거의 다 먹었어요.",
"The kids ate almost all the chicken in the blink of an eye."
],
[
"치킨이 두 조각밖에 남지 않았어요.",
"Only two pieces of chicken were left.",
"The chicken didn't remain except two pieces."
],
[
"남은 두 조각은 목뼈였어요.",
"The two pieces left were neck pieces.",
"The remaining two pieces were neck bones."
],
[
"“니가 먹어.”",
"Danny: \"You eat it.\""
],
[
"대니가 엘리스한테 목뼈를 가리키면서 말했어요.",
"Danny said this to Alice, pointing at the neck pieces.",
"Danny said to Alice while pointing at the neck bone."
],
[
"“살이 하나도 없잖아.“",
"Alice: \"There's no meat on it at all!\"",
"Alice: \"There's no meat at all, you see.\""
],
[
"엘리스가 먹기 싫다고 했어요.",
"Alice said she didn't want to eat it."
],
[
"목뼈에는 살이 조금밖에 없어서 아이들이 별로 안 좋아해요.",
"There's only a little meat on the neck, so the kids don't really like it."
],
[
"그래서 (아이들이 목뼈를) 그냥 버리려고 했는데 엄마가 버리지 말라고 했어요.",
"So (the kids) were going to throw (the neck pieces) away, but Mom told them not to.",
"So (the kids) tried to just throw (the neck bones) away, but Mom said not to throw them away."
],
[
"아이들이 치킨을 다 먹은 후에 냉장고에서 아이스크림을 꺼내(서) 먹었어요.",
"After the kids finished the chicken, they took ice cream out of the fridge and ate it."
],
[
"치킨에 아이스크림까지 먹었는데도 아이들이 여전히 배가 고팠어요.",
"Even after eating chicken and ice cream, the kids were still hungry.",
"Even though they ate even ice cream on top of chicken, the kids were still hungry."
],
[
"그래서 어머니가 김치전을 만들어줬어요.",
"So Mom made them kimchi pancakes."
],
[
"아이들이 김치전까지 먹은 후에야 배가 불렀어요.",
"Only after eating kimchi pancakes too were the kids full.",
"Only after the kids ate even kimchi pancakes, they were full."
],
[
"오후 8시쯤에 아버지가 일을 마치고 집에 돌아왔어요.",
"Around 8 p.m., Dad finished work and came home."
],
[
"“아 배고파 죽겠네. 빨리 밥 줘”",
"Dad: \"Ah, I'm starving. Give me food, quick.\"",
"Dad: \"Ah, I'm so hungry I'll die. Give me rice quickly.\""
],
[
"제리 아버지가 집에 오자마자 배고프다고 (말을 하면서) 어머니한테 밥을 달라고 했어요.",
"As soon as Jerry's dad got home, he said he was hungry and asked Mom for food.",
"As soon as Jerry's dad came home, (while saying) he was hungry, he asked Mom to give him rice."
],
[
"“아직 밥이 덜 됐는데 (어떡하지)?”",
"Mom: \"The rice isn't done yet... (what should we do)?\"",
"Mom: \"The rice isn't fully done yet, (what do we do)?\""
],
[
"“그래? 그럼 치킨 시키자”",
"Dad: \"Really? Then let's order chicken.\""
],
[
"“아까 아이들하고 시켜 먹었어“",
"Mom: \"I already ordered and ate with the kids earlier.\"",
"Mom: \"Earlier, I ordered and ate with the kids.\""
],
[
"“그래? 남은 거 있어?”",
"Dad: \"Really? Is there any left?\""
],
[
"“목뼈만 두 개 남았는데?”",
"Mom: \"Only two neck pieces are left...\"",
"Mom: \"Only two neck bones remain, though?\""
],
[
"“그거라도 줘봐”",
"Dad: \"Give me those, then.\"",
"Dad: \"Give me even those.\""
],
[
"아버지가 너무 배가 고파서 눈 깜짝할 사이에 목뼈에 있는 살을 발라 먹었어요.",
"Dad was so hungry that he picked the meat off the neck pieces in the blink of an eye.",
"Because Dad was so hungry, in the blink of an eye he picked off and ate the meat on the neck bones."
],
[
"“아, 치킨 땡긴다. 한 마리 더 시키자.”",
"Dad: \"Ah, now I'm craving chicken. Let's order one more.\"",
"Dad: \"Ah, chicken pulls me. Let's order one more.\""
],
[
"아버지가 목뼈를 뜯으면서 말했어요.",
"Dad said this while gnawing on a neck piece.",
"Dad said while tearing at the neck bone."
],
[
"“그래? 그럼 아이들한테도 더 먹고 싶은지 물어볼게“",
"Mom: \"Yeah? Then I'll ask the kids if they want more too.\"",
"Mom: \"Yeah? Then I'll ask the kids too whether they want to eat more.\""
],
[
"어머니가 방에 있는 아이들한테 치킨을 더 먹고 싶냐고 물으니까 아이들은 이제 배부르다고 했어요.",
"Mom asked the kids in their rooms if they wanted more chicken, and they said they were full now.",
"When Mom asked the kids in the room whether they wanted to eat more chicken, the kids said they were full now."
],
[
"한 마리만 시키려다가 혹시 아이들이 이따가 더 먹고 싶다고 (말)할까 봐 두 마리를 주문했어요.",
"She was about to order just one, but in case the kids wanted more later, she ordered two.",
"She was about to order only one, but worried that the kids might say later they want to eat more, she ordered two."
],
[
"아버지가 배달을 시키면 (시간이) 더 오래 걸릴까 봐 ‘픽업 주문’을 했어요.",
"Dad was worried delivery would take longer, so he placed a pickup order.",
"Dad, worried that if he ordered delivery it might take longer, made a 'pickup order'."
],
[
"25분 정도 뒤에 픽업하러 오라고 써있었어요.",
"It said to come pick it up in about 25 minutes.",
"It was written to come to pick up after about 25 minutes."
],
[
"집에서 치킨 집까지 걸어서 10분 정도 걸리기 때문에 아버지가 15분 후에 집에서 출발했어요.",
"It takes about 10 minutes to walk from home to the chicken place, so Dad left the house 15 minutes later."
],
[
"아버지가 밖에 나갈 때는 비가 안 와서 우산을 안 가지고 갔어요.",
"When Dad went out, it wasn't raining, so he didn't take an umbrella.",
"When Dad went outside, because it wasn't raining, he didn't take an umbrella."
],
[
"그런데 치킨을 픽업하러 가는 도중에 갑자기 비가 왔어요.",
"But on the way to pick up the chicken, it suddenly started to rain.",
"But in the middle of going to pick up the chicken, suddenly it rained."
],
[
"“아… 갑자기 왜 비야…”.",
"Dad: \"Ugh... Why is it raining all of a sudden...\""
],
[
"아버지가 비를 안 맞으려고 치킨집으로 달려갔어요.",
"Dad ran to the chicken place so he wouldn't get wet.",
"Dad, in order not to get rained on, ran to the chicken place."
],
[
"치킨 집에 너무 일찍 도착하는 바람에 치킨이 나올 때까지 조금 기다려야 했어요.",
"Because he got to the chicken place too early, he had to wait a little until the chicken was ready.",
"Because he unexpectedly arrived too early at the chicken place, he had to wait a little until the chicken came out."
],
[
"밖에 비가 점점 더 많이 오기 시작했어요.",
"Outside, it started raining harder and harder.",
"Outside, rain started to come more and more."
],
[
"우산이 없으면 이따가 옷이 완전히 다 젖을까 봐 치킨집 옆에 있는 편의점에서 우산을 샀어요.",
"He was worried his clothes would get completely soaked later without an umbrella, so he bought one at the convenience store next to the chicken place.",
"Worried that if he had no umbrella his clothes would get completely wet later, he bought an umbrella at the convenience store next to the chicken place."
],
[
"치킨 집으로 다시 돌아오니까 이미 주문한 치킨이 준비되어 있었어요.",
"When he went back to the chicken place, the chicken he ordered was already ready.",
"When he came back to the chicken place again, the chicken he ordered was already prepared."
],
[
"비닐 봉지 안에 치킨하고 치킨 무, 그리고 쿠폰이 2개 들어 있었어요.",
"In the plastic bag were the chicken, pickled radish, and two coupons."
],
[
"집에 쿠폰이 7개 있으니까 하나만 더 모으면 치킨을 한 마리 공짜로 먹을 수 있어요.",
"They have seven coupons at home, so if they collect just one more, they can get a whole chicken for free.",
"Since there are 7 coupons at home, if they collect just one more, they can eat one chicken for free."
],
[
"아버지가 계산을 하려고 가격을 물어 봤어요.",
"Dad asked the price to pay.",
"In order to pay, Dad asked the price."
],
[
"총 4만원이라고 했어요.",
"They said it was 40,000 won in total."
],
[
"한 마리에 2만원이었어요.",
"It was 20,000 won per chicken."
],
[
"얼마 전까지 치킨 한 마리에 만 오천원이었는데 요즘에 가격이 많이 올랐어요.",
"Until recently, a chicken was 15,000 won, but prices have gone up a lot lately.",
"Until not long ago, it was 15,000 won for one chicken, but these days the price went up a lot."
],
[
"요즘에 음식 가격이 다 올랐어요.",
"These days, food prices have all gone up."
],
[
"그래서 치킨이 전에 비해서(는) 비싸기는 하지만 다른 음식들보다는 여전히 싸요.",
"So chicken is more expensive than before, but it's still cheaper than other foods.",
"So, compared to before, chicken is expensive, it's true, but it's still cheap compared to other foods."
],
[
"아버지가 우산을 쓰고 집에 돌아오기는 했지만 비가 너무 많이 와서 치킨 박스가 조금 젖었어요.",
"Dad did come home with the umbrella up, but it was raining so hard that the chicken box got a little wet.",
"Dad did come home using an umbrella, it's true, but because it rained so much, the chicken box got a little wet."
],
[
"어머니가 아이들한테 치킨을 먹을 거냐고 물었어요.",
"Mom asked the kids if they were going to have some chicken."
],
[
"아이들이 배가 부르기는 하지만 더 먹을 수 있다고 했어요.",
"The kids said they were full, but they could eat more.",
"The kids said that they're full, it's true, but they can eat more."
],
[
"“오늘 축구 재미있었어?”",
"Dad: \"Was soccer fun today?\""
],
[
"아버지가 닭가슴을 먹으면서 물었어요.",
"Dad asked while eating a chicken breast."
],
[
"“지기는 했지만 재미있었어요“.",
"Jerry: \"We lost, but it was fun.\"",
"Jerry: \"We did lose, but it was fun.\""
],
[
"제리가 닭다리를 뜯으면서 대답했어요.",
"Jerry answered while tearing into a drumstick.",
"Jerry answered while tearing a drumstick."
]
],
"w": [
[
"다녀왔습니다",
"I'm home (polite)"
],
[
"배고파 죽겠다",
"to be starving"
],
[
"-(으)ㄹ 줄 알다",
"to think (wrongly) that ~"
],
[
"시키다",
"to order (food)"
],
[
"배달",
"delivery"
],
[
"꺼내다",
"to bring up, take out"
],
[
"-기도 전에",
"even before ~"
],
[
"번개처럼",
"like lightning"
],
[
"통일하다",
"to unify, pick one"
],
[
"따로",
"separately"
],
[
"배달비",
"delivery fee"
],
[
"두 배",
"double"
],
[
"양념 치킨",
"seasoned chicken"
],
[
"-씩",
"each"
],
[
"총알같이",
"like a bullet"
],
[
"비닐 봉지",
"plastic bag"
],
[
"나무 젓가락",
"wooden chopsticks"
],
[
"쌍",
"pair"
],
[
"수저통",
"utensil holder"
],
[
"닭다리",
"drumstick"
],
[
"욕심이 많다",
"to be greedy"
],
[
"-잖아",
"you know, remember"
],
[
"눈 깜짝할 사이에",
"in the blink of an eye"
],
[
"조각",
"piece"
],
[
"목뼈",
"neck bone"
],
[
"살",
"meat, flesh"
],
[
"버리다",
"to throw away"
],
[
"여전히",
"still"
],
[
"-(으)ㄴ 후에야",
"only after ~"
],
[
"덜 되다",
"to be not done yet"
],
[
"땡기다",
"to crave (casual)"
],
[
"뜯다",
"to tear, gnaw"
],
[
"-(으)ㄹ까 봐",
"worried that ~ might"
],
[
"픽업",
"pickup"
],
[
"-는 도중에",
"in the middle of ~ing"
],
[
"-는 바람에",
"because (something unexpected)"
],
[
"젖다",
"to get wet"
],
[
"공짜로",
"for free"
],
[
"계산을 하다",
"to pay"
],
[
"-에 비해서",
"compared to"
],
[
"-기는 하지만",
"it's true that ~, but"
],
[
"지다",
"to lose (a game)"
]
],
"p": [
{
"e": "-기도 전에 (even before ~)",
"s": "엄마의 말이 끝나기도 전에 제리가 번개처럼 빨리 소파에 있는 엄마 휴대폰을 가지고 왔어요."
},
{
"e": "-잖아 (you know / remember?)",
"s": "“오빠는 벌써 닭다리 한 개 먹었잖아. 이거 엄마 거야.”",
"v": "5z03JktHJT8",
"t": "여기요 주문할게요 (Part 1/3)",
"ev": "엄마: 너 어제도 그렇게 말했잖아. 민수: 오늘은 진짜 할게요."
},
{
"e": "눈 깜짝할 사이에 (in the blink of an eye)",
"s": "아버지가 너무 배가 고파서 눈 깜짝할 사이에 목뼈에 있는 살을 발라 먹었어요."
},
{
"e": "-는 바람에 (because something unexpected happened)",
"s": "치킨 집에 너무 일찍 도착하는 바람에 치킨이 나올 때까지 조금 기다려야 했어요."
}
]
},
"제리네 가족 3": {
"s": [
[
"“요즘 학교는 어때?”",
"Dad: \"How's school these days?\""
],
[
"아버지가 올해 고등학생이 된 대니한테 물었어요.",
"Dad asked Danny, who had started high school this year.",
"Dad asked Danny, who became a high school student this year."
],
[
"“학교가 집에서 조금 멀기는 하지만 괜찮아요. 그래도 버스에서 앉아서 가니까 좋아요.”",
"Danny: \"School is a bit far from home, but it's okay. At least I get a seat on the bus, so that's nice.\"",
"Danny: \"School is a little far from home, it's true, but it's okay. Still, since I sit on the bus and go, it's good.\""
],
[
"“공부는 잘 돼?”",
"Dad: \"Are your studies going well?\""
],
[
"“네. 잘 돼요. 조금 어렵기는 하지만 선생님들이 잘 가르쳐줘서 괜찮아요”.",
"Danny: \"Yes, they're going well. It's a little hard, but the teachers teach well, so it's fine.\""
],
[
"제리네가 최근에 강남에서 종로로 이사 왔어요.",
"Jerry's family recently moved from Gangnam to Jongno."
],
[
"강남은 아이들 학교하고 아버지 회사가 가까운 반면에 집값이 비싸요.",
"Gangnam is close to the kids' schools and Dad's office, but housing is expensive.",
"As for Gangnam, while the kids' schools and Dad's company are close, house prices are expensive."
],
[
"종로는 아이들 학교하고 아버지 회사가 먼 반면에 집값이 싸요.",
"Jongno is far from the kids' schools and Dad's office, but housing is cheap.",
"As for Jongno, while the kids' schools and Dad's company are far, house prices are cheap."
],
[
"“엘리스, 너는 어때?”",
"Dad: \"Alice, how about you?\""
],
[
"아버지가 조용히 치킨을 먹고 있는 엘리스한테 물었어요.",
"Dad asked Alice, who was quietly eating chicken."
],
[
"“저도 괜찮아요“.",
"Alice: \"I'm fine too.\""
],
[
"대니는 말을 많이 하는 반면에 엘리스는 말을 별로 안 해요.",
"Danny talks a lot, while Alice doesn't talk much."
],
[
"대니는 항상 덤벙거리는 반면에 엘리스는 항상 차분해요.",
"Danny is always careless and hasty, while Alice is always calm."
],
[
"아이들은 치킨을 다 먹고 자기들 방으로 돌아갔어요.",
"The kids finished the chicken and went back to their rooms."
],
[
"어머니와 아버지는 제리의 대학 진학 문제에 대해서 이야기했어요.",
"Mom and Dad talked about Jerry going to college.",
"Mom and Dad talked about the problem of Jerry's going on to university."
],
[
"제리는 미국에서 대학교를 다니고 싶어하는데 아버지는 회사 일 때문에 당분간 한국에 몇 년 더 있어야 돼요.",
"Jerry wants to go to college in the US, but Dad has to stay in Korea for a few more years for work.",
"Jerry wants to attend university in America, but Dad, because of company work, has to be in Korea a few more years for the time being."
],
[
"제리가 혼자 미국으로 돌아가서 대학을 다니고 싶어했어요.",
"Jerry wanted to go back to the US by himself and go to college there."
],
[
"“혼자 밥도 잘 못 챙겨 먹을 텐데 걱정이야 “",
"Mom: \"He probably won't even eat properly on his own. I'm worried.\"",
"Mom: \"Alone, he probably won't even take care of his meals well, so I'm worried.\""
],
[
"어머니가 걱정스러운 목소리로 말했어요.",
"Mom said in a worried voice."
],
[
"“기숙사에 살 텐데 뭐가 걱정이야?”",
"Dad: \"He'll live in a dorm, so what are you worried about?\""
],
[
"아버지가 괜찮을 거라고 말했어요.",
"Dad said he would be fine."
],
[
"“혼자 있으면 안 좋은 아이들하고 어울릴 수도 있을 텐데 괜찮을까?”",
"Mom: \"If he's alone, he might end up hanging out with bad kids. Will he be okay?\""
],
[
"“우리 아들은 괜찮을 거야. 나는 확신해“",
"Dad: \"Our son will be fine. I'm sure of it.\""
],
[
"“우리 제리가 많이 보고 싶을 텐데 어떡하지?“",
"Mom: \"I'm going to miss our Jerry so much. What do I do?\"",
"Mom: \"I'll probably miss our Jerry a lot, so what do I do?\""
],
[
"“방학 때마다 볼 텐데 뭐가 걱정이야.”",
"Dad: \"We'll see him every school break. What's there to worry about?\""
],
[
"그날 밤 어머니는 심란해서 잠을 잘 못 잤어요.",
"That night, Mom was so troubled that she couldn't sleep well."
],
[
"-다음 날 아침-",
"— The next morning —"
],
[
"제리가 어제 늦게까지 유튜브를 보느라고 늦게 일어났어요.",
"Jerry got up late because he'd been watching YouTube until late the night before.",
"Because Jerry was watching YouTube until late yesterday, he got up late."
],
[
"늦게 일어나는 바람에 아침도 못 먹고 헐레벌떡 집을 나섰어요.",
"Because he got up late, he couldn't even eat breakfast and rushed out of the house."
],
[
"제리가 복도에서 엘리베이터를 기다리고 있는데 어머니가 현관문을 열고 외쳤어요.",
"While Jerry was waiting for the elevator in the hallway, Mom opened the front door and shouted."
],
[
"“오후에 비가 올 텐데 우산 가지고 가“",
"Mom: \"It's going to rain this afternoon. Take an umbrella.\"",
"Mom: \"It will probably rain in the afternoon, so take an umbrella.\""
],
[
"제리가 헐레벌떡 문 앞으로 와서 우산을 받아 갔어요.",
"Jerry hurried back to the door, took the umbrella, and left."
],
[
"‘(제리가) 혼자 미국에 가도 정말 괜찮을까?...’",
"Mom: 'Will he really be okay going to the US alone...?'",
"Mom: 'Even if (Jerry) goes to America alone, will it really be okay...?'"
],
[
"어머니가 항상 덤벙거리는 제리가 혼자 사는 거에 적응을 못 할까 봐 몹시 걱정됐어요.",
"Mom was very worried that Jerry, who is always careless, wouldn't be able to adjust to living alone.",
"Mom was very worried that Jerry, who is always careless, might not adapt to living alone."
],
[
"제리가 오후 5시쯤에 집에 돌아왔어요.",
"Jerry came home around 5 p.m."
],
[
"“다녀왔습니다. 엄마, 이 꽃 받으세요.“",
"Jerry: \"I'm home. Mom, these flowers are for you.\"",
"Jerry: \"I'm home. Mom, please receive these flowers.\""
],
[
"“어머, 예뻐라~ 웬일이니? 오늘 무슨 날이야?”",
"Mom: \"Oh my, how pretty~ What's the occasion? Is today a special day?\""
],
[
"“아니요, 집에 오다가 꽃집에 (있는) 꽃이 너무 예쁘길래 그냥 샀어요. 마음에 들어요?”",
"Jerry: \"No, on my way home the flowers at the flower shop were so pretty that I just bought them. Do you like them?\"",
"Jerry: \"No, while coming home, the flowers (that were) at the flower shop were so pretty, so I just bought them. Are they to your liking?\""
],
[
"“그럼, 우리 아들이 사준 건데 당연히 마음에 들지. 배고프지? 밥 먹어”",
"Mom: \"Of course. My son bought them for me, so of course I like them. You're hungry, right? Eat.\"",
"Mom: \"Of course, it's what our son bought for me, so of course I like them. You're hungry, right? Eat.\""
],
[
"식탁 위에 벌써 저녁이 차려져 있었어요.",
"Dinner was already set on the table."
],
[
"제리가 가방을 방에 내려놓고 식탁으로 가서 앉았어요.",
"Jerry put his bag down in his room and went and sat at the table."
],
[
"접시에 호박전이 가득 있었어요.",
"There was a plate full of zucchini pancakes.",
"On the plate, zucchini pancakes were full."
],
[
"“우와~ 호박전이네요”",
"Jerry: \"Wow~ Zucchini pancakes!\""
],
[
"“어, 마트에서 세일하길래 많이 샀어. 많이 먹어.“",
"Mom: \"Yeah, they were on sale at the supermarket, so I bought a lot. Eat up.\"",
"Mom: \"Yeah, since (I saw) they were having a sale at the mart, I bought a lot. Eat a lot.\""
],
[
"“네~ 아, 참, 저 내일 한강에 자전거 타러 가요.”",
"Jerry: \"Okay~ Oh, right, I'm going bike riding at the Han River tomorrow.\""
],
[
"“너 자전거 없잖아”",
"Mom: \"You don't have a bike.\"",
"Mom: \"You don't have a bike, you know.\""
],
[
"“토니가 자기 동생 자전거 빌려 준다고 하길래 같이 가려고요",
"Jerry: \"Tony said he'd lend me his brother's bike, so I'm going with him.",
"Jerry: \"Since Tony said he would lend his younger brother's bike, I intend to go together."
],
[
"근데, 저 혼자 저녁 먹어도 돼요?”",
"But is it okay that I'm eating dinner alone?\"",
"But, is it okay if I eat dinner alone?\""
],
[
"“어, 대니하고 엘리스는 친구 집에서 먹고 온다고 하길래 니 저녁만 차렸어“",
"Mom: \"Yeah, Danny and Alice said they'd eat at a friend's house, so I only made dinner for you.\"",
"Mom: \"Yeah, since Danny and Alice said they would eat at a friend's house and come, I only set your dinner.\""
]
],
"w": [
[
"고등학생",
"high school student"
],
[
"-기는 하지만",
"it's true that ~, but"
],
[
"가르치다",
"to teach"
],
[
"최근에",
"recently"
],
[
"이사 오다",
"to move (here)"
],
[
"-는 반면에",
"while, on the other hand"
],
[
"집값",
"housing prices"
],
[
"조용히",
"quietly"
],
[
"덤벙거리다",
"to be careless, hasty"
],
[
"차분하다",
"to be calm"
],
[
"대학 진학",
"going on to college"
],
[
"당분간",
"for the time being"
],
[
"챙겨 먹다",
"to eat properly, take care of meals"
],
[
"-(으)ㄹ 텐데",
"(it) will probably ~, so"
],
[
"걱정스럽다",
"to be worried"
],
[
"기숙사",
"dormitory"
],
[
"어울리다",
"to hang out with"
],
[
"확신하다",
"to be sure"
],
[
"방학",
"school vacation"
],
[
"심란하다",
"to be troubled, unsettled"
],
[
"-느라고",
"because (busy) doing ~"
],
[
"헐레벌떡",
"in a hurry, panting"
],
[
"나서다",
"to leave, head out"
],
[
"복도",
"hallway"
],
[
"현관문",
"front door"
],
[
"외치다",
"to shout"
],
[
"적응하다",
"to adapt, adjust"
],
[
"몹시",
"very, extremely"
],
[
"웬일이니?",
"what's the occasion?"
],
[
"-길래",
"since (I saw/heard) ~"
],
[
"마음에 들다",
"to like"
],
[
"차려지다",
"to be set (a table)"
],
[
"호박전",
"zucchini pancake"
],
[
"세일하다",
"to be on sale"
],
[
"빌려 주다",
"to lend"
]
],
"p": [
{
"e": "-기는 하지만 (it's true that ~, but)",
"s": "“네. 잘 돼요. 조금 어렵기는 하지만 선생님들이 잘 가르쳐줘서 괜찮아요”."
},
{
"e": "-길래 (since I saw/heard ~)",
"s": "“어, 마트에서 세일하길래 많이 샀어. 많이 먹어.“"
},
{
"e": "-느라고 (because I was busy ~ing)",
"s": "제리가 어제 늦게까지 유튜브를 보느라고 늦게 일어났어요."
},
{
"e": "-(으)ㄹ까 봐 (worried that ~ might)",
"s": "어머니가 항상 덤벙거리는 제리가 혼자 사는 거에 적응을 못 할까 봐 몹시 걱정됐어요."
}
]
},
"제리네 가족 4": {
"s": [
[
"제리가 호박전이 너무 맛이 있어서 밥을 많이 먹었어요.",
"The zucchini pancakes were so tasty that Jerry ate a lot of rice."
],
[
"1시간 만에 저녁을 다 먹었어요.",
"He finished dinner in an hour.",
"In one hour, he ate all of dinner."
],
[
"내일 역사 시험이 있어서 방에 들어가서 책을 폈어요.",
"He had a history test tomorrow, so he went to his room and opened his book."
],
[
"그런데 밥을 너무 많이 먹어서 너무 졸렸어요.",
"But he had eaten so much that he was very sleepy."
],
[
"제리가 공부를 시작한 지 10분 만에 졸기 시작했어요.",
"Ten minutes after he started studying, Jerry began to doze off.",
"Jerry, 10 minutes after starting to study, started to doze."
],
[
"책상에서 20분 정도 졸다가 깼어요.",
"He dozed at his desk for about 20 minutes and then woke up."
],
[
"너무 졸려서 샤워를 하고 다시 방으로 돌아왔어요.",
"He was so sleepy that he took a shower and came back to his room."
],
[
"샤워를 하니까 머리가 맑아졌어요.",
"After the shower, his head felt clear.",
"When he showered, his head became clear."
],
[
"역사는 제리가 잘하는 과목이기 때문에 제리가 2시간 만에 공부를 끝냈어요.",
"History is Jerry's strong subject, so he finished studying in two hours.",
"Because history is a subject Jerry is good at, Jerry finished studying in 2 hours."
],
[
"일찍 자야 내일 시험 칠 때 컨디션이 좋기 때문에 침대에 누웠어요.",
"He needed to sleep early to be in good shape for the test tomorrow, so he lay down in bed.",
"Because only if he sleeps early will his condition be good when he takes the test tomorrow, he lay down in bed."
],
[
"침대에 누운 지 5분 만에 잠들었어요.",
"He fell asleep five minutes after lying down in bed."
],
[
"제리가 잠든 지 1시간 만에 배가 아파서 눈을 떴어요.",
"An hour after falling asleep, Jerry woke up with a stomachache.",
"Jerry, one hour after falling asleep, opened his eyes because his stomach hurt."
],
[
"호박전을 너무 많이 먹어서 배탈이 난 것 같았어요.",
"He seemed to have an upset stomach from eating too many zucchini pancakes."
],
[
"제리가 그날 밤에 다섯 번이나 설사를 했어요.",
"Jerry had diarrhea five times that night.",
"Jerry, that night, had diarrhea as many as five times."
],
[
"다행히 다음 날 아침에는 괜찮아졌어요.",
"Luckily, he was fine by the next morning."
],
[
"그렇지만 잠을 잘 못 자서 시험 칠 때 집중을 잘 못했어요.",
"But because he hadn't slept well, he couldn't concentrate well during the test."
],
[
"제리가 시험을 잘 못 쳤을까 봐 우울해 했어요.",
"Jerry was down because he was worried he had done badly on the test.",
"Jerry, worried that he might not have done well on the test, was depressed."
],
[
"제리가 너무 우울해 하니까 어머니가 너무 걱정하지 말라고 했어요.",
"Jerry was so down that his mom told him not to worry too much."
],
[
"“(시험을) 잘 봤을 테니까 너무 걱정하지 마. 피곤할 테니까 오늘은 일찍 자. “",
"Mom: \"I'm sure you did well (on the test), so don't worry too much. You must be tired, so go to bed early tonight.\"",
"Mom: \"You probably did well (on the test), so don't worry too much. You'll probably be tired, so sleep early today.\""
],
[
"“네. 알았어요”",
"Jerry: \"Okay. I will.\"",
"Jerry: \"Yes. I got it.\""
],
[
"제리가 엄마의 위로 덕분에 기분이 조금 나아졌어요.",
"Thanks to his mom's comforting words, Jerry felt a little better.",
"Thanks to Mom's comfort, Jerry's mood got a little better."
],
[
"“너 우리 내일 캠핑 가는 거 안 잊어버렸지?”",
"Mom: \"You didn't forget we're going camping tomorrow, right?\""
],
[
"“그럼요“",
"Jerry: \"Of course not.\"",
"Jerry: \"Of course.\""
],
[
"“내일 늦게 출발하면 차가 막힐 테니까 아침 7시에 출발하자.”",
"Mom: \"If we leave late tomorrow, there'll be traffic, so let's leave at 7 in the morning.\"",
"Mom: \"If we leave late tomorrow, the cars will probably be blocked, so let's leave at 7 in the morning.\""
],
[
"“네, 안녕히 주무세요”",
"Jerry: \"Okay, good night.\""
],
[
"제리가 침대에 누워서도 시험 생각을 했어요.",
"Even after lying down in bed, Jerry kept thinking about the test.",
"Jerry, even lying in bed, thought about the test."
],
[
"시험이 생각보다 너무 어려워서 잘 못 쳤을까 봐 걱정을 했어요.",
"The test was much harder than he expected, so he worried he hadn't done well.",
"Because the test was much harder than he thought, he worried that he might not have done well."
],
[
"‘에이, 다른 아이들한테도 어려웠을 테니까 너무 걱정하지 말자.’",
"Jerry: 'Oh well, it was probably hard for the other kids too, so let's not worry too much.'",
"Jerry: 'Eh, it probably was hard for the other kids too, so let's not worry too much.'"
],
[
"제리가 걱정을 그만하고 자려고 했어요.",
"Jerry stopped worrying and tried to sleep."
],
[
"그런데 밖에서 갑자기 시끄러운 소리가 들렸어요.",
"But suddenly he heard a loud noise outside.",
"But from outside, suddenly a loud noise was heard."
],
[
"경찰이 도둑을 쫓고 있었어요.",
"The police were chasing a thief."
],
[
"도둑이 100미터 정도 경찰한테 쫓기다가 결국 잡혔어요.",
"The thief was chased by the police for about 100 meters and was finally caught.",
"The thief, while being chased by the police for about 100 meters, in the end was caught."
],
[
"경찰이 도둑을 잡아서 경찰서로 데려갔어요.",
"The police caught the thief and took him to the police station."
],
[
"제리가 창문으로 이 장면을 다 봤어요.",
"Jerry watched the whole scene from his window.",
"Jerry saw all of this scene through the window."
],
[
"그래서 제리가 새벽 3시에 잤어요.",
"So Jerry didn't fall asleep until 3 a.m.",
"So Jerry slept at 3 a.m."
]
],
"w": [
[
"호박전",
"zucchini pancake"
],
[
"N 만에",
"after N (time), in N"
],
[
"역사",
"history"
],
[
"책을 펴다",
"to open a book"
],
[
"졸리다",
"to be sleepy"
],
[
"-(으)ㄴ 지",
"since ~ing (time passed)"
],
[
"-기 시작하다",
"to start ~ing"
],
[
"졸다",
"to doze off"
],
[
"맑아지다",
"to become clear"
],
[
"과목",
"(school) subject"
],
[
"컨디션",
"condition, shape"
],
[
"눕다",
"to lie down"
],
[
"잠들다",
"to fall asleep"
],
[
"눈을 뜨다",
"to open one's eyes"
],
[
"배탈이 나다",
"to have an upset stomach"
],
[
"설사를 하다",
"to have diarrhea"
],
[
"집중하다",
"to concentrate"
],
[
"-(으)ㄹ까 봐",
"worried that ~ might"
],
[
"우울해 하다",
"to be depressed, down"
],
[
"-(으)ㄹ 테니까",
"since (it) will probably ~"
],
[
"위로",
"comfort"
],
[
"덕분에",
"thanks to"
],
[
"나아지다",
"to get better"
],
[
"캠핑",
"camping"
],
[
"시끄럽다",
"to be noisy"
],
[
"들리다",
"to be heard"
],
[
"쫓다 / 쫓기다",
"to chase / be chased"
],
[
"잡다 / 잡히다",
"to catch / be caught"
],
[
"도둑",
"thief"
],
[
"경찰서",
"police station"
],
[
"데려가다",
"to take (someone)"
],
[
"장면",
"scene"
]
],
"p": [
{
"e": "-(으)ㄹ 테니까 (since it will probably ~)",
"s": "“내일 늦게 출발하면 차가 막힐 테니까 아침 7시에 출발하자.”"
},
{
"e": "-(으)ㄹ까 봐 (worried that ~ might)",
"s": "시험이 생각보다 너무 어려워서 잘 못 쳤을까 봐 걱정을 했어요."
},
{
"e": "-아/어야 (only if ~)",
"s": "일찍 자야 내일 시험 칠 때 컨디션이 좋기 때문에 침대에 누웠어요.",
"v": "XqqpZi0Ee1c",
"t": "S025 삼성 핸드폰이 있어야 삼성 페이를 쓸 수 있어요",
"ev": "빨리 자. 오늘 일찍 자야 내일 일찍 일어날 수 있어."
},
{
"e": "쫓기다 / 잡히다 (be chased / be caught)",
"s": "도둑이 100미터 정도 경찰한테 쫓기다가 결국 잡혔어요."
}
]
},
"제리네 가족 5": {
"s": [
[
"제리가 핸드폰 소리에 잠을 깼어요.",
"Jerry woke up to the sound of his phone.",
"Jerry woke from sleep at the phone sound."
],
[
"“오늘 뭐 해?”",
"Yoko: \"What are you doing today?\""
],
[
"요코였어요.",
"It was Yoko."
],
[
"“오늘 가족들이랑 캠핑 가. 왜?”",
"Jerry: \"I'm going camping with my family today. Why?\""
],
[
"“아, 심심해서 탁구나 같이 칠까 했지.”",
"Yoko: \"Oh, I was bored, so I thought maybe we could play ping-pong or something.\"",
"Yoko: \"Ah, because I'm bored, I was thinking of playing ping-pong or something together.\""
],
[
"“오늘은 안 되고 모레(는) 어때? “",
"Jerry: \"Today doesn't work. How about the day after tomorrow?\"",
"Jerry: \"Today is not possible, and how about the day after tomorrow?\""
],
[
"“그래, 그러면 모레(에) 만나서 비디오 게임이나 할까?”",
"Yoko: \"Okay, then should we meet the day after tomorrow and play video games or something?\""
],
[
"“그래, 그럼 모레 보자“",
"Jerry: \"Sure, see you the day after tomorrow.\"",
"Jerry: \"Okay, then let's see each other the day after tomorrow.\""
],
[
"제리가 전화를 끊고 거실로 갔어요.",
"Jerry hung up and went to the living room."
],
[
"아버지가 축구공을 가방에 넣고 있었어요.",
"Dad was putting a soccer ball in a bag."
],
[
"“축구공은 왜요?”",
"Jerry: \"What's the soccer ball for?\"",
"Jerry: \"Why the soccer ball?\""
],
[
"“내일 아침에 축구나 하려고“",
"Dad: \"I thought we could play some soccer tomorrow morning.\"",
"Dad: \"I intend to play soccer or something tomorrow morning.\""
],
[
"제리네 가족이 7시에 다 같이 아침을 먹고 7시 반에 캠핑장으로 출발하기로 했어요.",
"Jerry's family planned to have breakfast together at 7 and leave for the campsite at 7:30.",
"Jerry's family decided to eat breakfast all together at 7 and depart for the campsite at 7:30."
],
[
"제리가 조수석에 앉고 싶어했어요.",
"Jerry wanted to sit in the front passenger seat."
],
[
"그래서 밥을 다 먹자마자 가방을 들고 차로 달려갔어요.",
"So as soon as he finished eating, he grabbed his bag and ran to the car."
],
[
"조수석 문을 열려고 했는데 문이 안 열렸어요.",
"He tried to open the passenger door, but it wouldn't open.",
"He tried to open the passenger seat door, but the door didn't open."
],
[
"문이 잠겨 있었어요.",
"The door was locked."
],
[
"어쩔 수 없이 아버지가 올 때까지 기다렸어요.",
"He had no choice but to wait until Dad came.",
"Having no choice, he waited until Dad came."
],
[
"다른 가족들이 밥을 다 먹고 차 쪽으로 왔어요.",
"The rest of the family finished eating and came over to the car.",
"The other family members finished eating and came toward the car."
],
[
"그런데 대니하고 엘리스도 조수석에 앉고 싶어했어요.",
"But Danny and Alice wanted to sit in the front seat too."
],
[
"가위바위보를 해서 이기는 사람이 조수석에 앉기로 했어요.",
"They decided to play rock-paper-scissors, and the winner would get the front seat.",
"They decided to do rock-paper-scissors and the person who wins would sit in the passenger seat."
],
[
"제리가 이겼어요.",
"Jerry won."
],
[
"아버지는 운전석에 (앉고), 제리는 조수석에 앉았어요.",
"Dad sat in the driver's seat, and Jerry sat in the passenger seat."
],
[
"어머니하고 동생들은 뒷좌석에 앉았어요.",
"Mom and the younger kids sat in the back.",
"Mom and the younger siblings sat in the back seat."
],
[
"집에서 캠핑장까지는 50분 정도 걸려요.",
"It takes about 50 minutes from home to the campsite."
],
[
"날씨가 너무 좋았어요.",
"The weather was really nice."
],
[
"바람도 적당히 불고 하늘이 너무 맑았어요.",
"There was a gentle breeze, and the sky was very clear.",
"The wind blew moderately, and the sky was very clear."
],
[
"제리가 창문을 열고 밖으로 손을 내밀었어요.",
"Jerry opened the window and stuck his hand out."
],
[
"바람이 너무 시원했어요.",
"The wind felt so cool and refreshing."
],
[
"“제리야 위험해. 밖에 손 내밀지 마.”",
"Dad: \"Jerry, that's dangerous. Don't stick your hand out.\""
],
[
"제리가 손을 넣고 창문을 닫았어요.",
"Jerry pulled his hand in and closed the window.",
"Jerry put his hand in and closed the window."
],
[
"“창문은 열어도 돼. 손만 내밀지 않으면 돼”",
"Dad: \"You can open the window. Just don't stick your hand out.\"",
"Dad: \"As for the window, it's okay to open it. As long as you don't stick out your hand, it's fine.\""
],
[
"제리가 다시 창문을 열었어요.",
"Jerry opened the window again."
],
[
"길가에 꽃들이 많이 피어 있었어요.",
"Lots of flowers were in bloom along the roadside."
],
[
"노란 꽃하고 분홍 꽃이 많이 피어 있었어요.",
"Lots of yellow and pink flowers were in bloom."
],
[
"봄에는 예쁜 꽃이 많이 피어요.",
"In spring, lots of pretty flowers bloom."
],
[
"어느새 차가 캠핑장에 도착했어요.",
"Before they knew it, they had arrived at the campsite.",
"Before one knew it, the car arrived at the campsite."
],
[
"캠핑장에는 이미 텐트들이 많이 쳐 있었어요.",
"Lots of tents were already set up at the campsite."
],
[
"제리네 가족들이 주차장에 (차를) 주차하고 다 같이 텐트를 쳤어요.",
"Jerry's family parked (the car) in the parking lot and put up the tent together."
],
[
"제리가 작년에 아버지한테 텐트 치는 방법을 배워서 텐트를 잘 쳐요.",
"Jerry learned how to put up a tent from his dad last year, so he's good at it.",
"Because Jerry learned the way to pitch a tent from Dad last year, he pitches tents well."
],
[
"제리가 텐트를 치면서 대니하고 엘리스한테 텐트 치는 방법을 가르쳐 줬어요.",
"While putting up the tent, Jerry showed Danny and Alice how to do it.",
"While pitching the tent, Jerry taught Danny and Alice the way to pitch a tent."
],
[
"날씨가 너무 더워서 다들 땀을 많이 흘렸어요.",
"It was so hot that everyone was sweating a lot."
],
[
"어머니가 제리한테 편의점에 가서 물을 사오라고 시켰어요.",
"Mom told Jerry to go to the convenience store and buy some water.",
"Mom made Jerry go to the convenience store and buy and bring water."
],
[
"“캠핑장에도 편의점이 있어요?”",
"Jerry: \"There's a convenience store at the campsite too?\""
],
[
"제리가 캠핑장에도 편의점이 있는지 몰랐어요.",
"Jerry didn't know there was a convenience store at the campsite.",
"Jerry didn't know whether there was a convenience store at the campsite too."
],
[
"제리가 편의점으로 갔어요.",
"Jerry went to the convenience store."
],
[
"간판에 ‘마트’라고 쓰여 있었어요.",
"The sign said 'Mart.'",
"On the sign, 'Mart' was written."
],
[
"그런데 편의점 문이 닫혀 있었어요.",
"But the store door was closed."
],
[
"불은 켜져 있는데 안에 아무도 없었어요.",
"The lights were on, but nobody was inside."
],
[
"문에 쪽지가 붙어 있었어요.",
"There was a note stuck on the door.",
"On the door, a note was stuck."
],
[
"쪽지에 ‘잠시 기다려 주세요’ 라고 쓰여 있었어요.",
"The note said, 'Please wait a moment.'",
"On the note, 'Please wait a moment' was written."
],
[
"문 앞에 어떤 여자가 서 있었어요.",
"A woman was standing in front of the door."
],
[
"“직원이 화장실에 간 것 같아요.“",
"Woman: \"I think the clerk went to the restroom.\""
],
[
"그 여자가 직원을 기다리고 있었어요.",
"The woman was waiting for the clerk."
],
[
"잠시 후에 직원이 돌아와서 문을 열어줬어요.",
"A little later, the clerk came back and opened the door."
],
[
"제리가 편의점 안으로 들어갔어요.",
"Jerry went into the store."
],
[
"편의점 안에 생각보다 물건이 많았어요.",
"There were more things in the store than he expected.",
"Inside the convenience store, there were more items than he thought."
],
[
"제리가 물을 사서 텐트로 돌아갔어요.",
"Jerry bought water and went back to the tent."
],
[
"다들 텐트에 누워 있었어요.",
"Everyone was lying down in the tent."
],
[
"대니가 목이 너무 말라서 제리가 오자마자 물병에 입을 대고 물을 벌컥벌컥 마셨어요.",
"Danny was so thirsty that as soon as Jerry got back, he put his mouth to the water bottle and gulped it down."
],
[
"대니가 땀이 많은 편이에요.",
"Danny tends to sweat a lot.",
"Danny is on the side of having a lot of sweat."
],
[
"그래서 오늘 가족들 중에서 땀을 제일 많이 흘렸어요.",
"So today he sweated the most of anyone in the family.",
"So today, among the family, he sweated the most."
],
[
"“엄마, 여기 잔돈이요“",
"Jerry: \"Mom, here's the change.\""
],
[
"제리가 어머니께 잔돈을 드리려고 했어요.",
"Jerry tried to give his mom the change."
],
[
"그런데 주머니에 동전만 있고 지폐가 안 보였어요.",
"But there were only coins in his pocket. He couldn't see the bills.",
"But in the pocket there were only coins, and the bills weren't seen."
],
[
"“어? 지폐가 어디 갔지?”",
"Jerry: \"Huh? Where did the bills go?\""
],
[
"제리가 당황했어요.",
"Jerry panicked."
],
[
"“오다가 돈을 흘린 것 같아요. 빨리 가서 찾아볼게요”.",
"Jerry: \"I think I dropped the money on my way back. I'll go look for it, quick.\"",
"Jerry: \"While coming, I think I dropped the money. I'll quickly go and look for it.\""
],
[
"제리가 편의점 쪽으로 다시 달려갔어요.",
"Jerry ran back toward the convenience store."
],
[
"제리가 생각한 대로 돈이 편의점 앞에 떨어져 있었어요.",
"Just as Jerry thought, the money was lying on the ground in front of the store.",
"As Jerry thought, the money was fallen in front of the convenience store."
]
],
"w": [
[
"잠을 깨다",
"to wake up"
],
[
"탁구를 치다",
"to play ping-pong"
],
[
"N(이)나",
"N or something (casual suggestion)"
],
[
"-(으)ㄹ까 하다",
"to be thinking of ~ing"
],
[
"모레",
"the day after tomorrow"
],
[
"거실",
"living room"
],
[
"축구공",
"soccer ball"
],
[
"캠핑장",
"campsite"
],
[
"조수석",
"front passenger seat"
],
[
"운전석",
"driver's seat"
],
[
"뒷좌석",
"back seat"
],
[
"잠겨 있다",
"to be locked"
],
[
"어쩔 수 없이",
"having no choice"
],
[
"가위바위보",
"rock-paper-scissors"
],
[
"적당히",
"moderately"
],
[
"맑다",
"to be clear"
],
[
"내밀다",
"to stick out"
],
[
"-면 되다",
"it's enough if ~, just ~"
],
[
"길가",
"roadside"
],
[
"피어 있다",
"to be in bloom"
],
[
"어느새",
"before one knows it"
],
[
"텐트를 치다",
"to put up a tent"
],
[
"주차하다",
"to park"
],
[
"땀을 흘리다",
"to sweat"
],
[
"시키다",
"to make (someone) do"
],
[
"쓰여 있다",
"to be written"
],
[
"켜져 있다",
"to be on (lights)"
],
[
"쪽지",
"note"
],
[
"붙어 있다",
"to be stuck on"
],
[
"누워 있다",
"to be lying down"
],
[
"목이 마르다",
"to be thirsty"
],
[
"벌컥벌컥",
"gulping"
],
[
"-는 편이다",
"tend to ~"
],
[
"잔돈",
"change (money)"
],
[
"동전",
"coin"
],
[
"지폐",
"bill, paper money"
],
[
"흘리다",
"to drop, spill"
],
[
"-(으)ㄴ 대로",
"as, just as"
],
[
"떨어져 있다",
"to be lying (dropped)"
]
],
"p": [
{
"e": "N(이)나 + -(으)ㄹ까 하다 (thinking of doing N or something)",
"s": "“아, 심심해서 탁구나 같이 칠까 했지.”"
},
{
"e": "-면 되다 (it's fine as long as ~)",
"s": "“창문은 열어도 돼. 손만 내밀지 않으면 돼”",
"v": "NxXc3OfuPX8",
"t": "민수가 오늘 저녁에 부산에 가야 돼요 (Part 2/2)",
"ev": "여자 친구가 \"선물 안 사도 돼. 그냥 저녁 같이 먹으면 돼\"라고 했어요."
},
{
"e": "-아/어 있다 (is ~ed: a state)",
"s": "문에 쪽지가 붙어 있었어요."
},
{
"e": "-(으)ㄴ 대로 (just as ~)",
"s": "제리가 생각한 대로 돈이 편의점 앞에 떨어져 있었어요."
}
]
},
"제리의 철권 연습 1": {
"s": [
[
"제리가 어제 플레이스테이션을 샀어요.",
"Jerry bought a PlayStation yesterday."
],
[
"제리가 오늘 게임을 하려고 숙제를 빨리 했어요.",
"Jerry did his homework quickly today so he could play games.",
"Jerry, to play games today, did his homework fast."
],
[
"그리고 ‘철권’을 하려고 토니를 집으로 불렀어요.",
"Then he invited Tony over to play Tekken.",
"And to play 'Tekken', he called Tony to his house."
],
[
"토니가 철권을 잘해요.",
"Tony is good at Tekken."
],
[
"그래서 토니를 이기려고 연습을 많이 했어요.",
"So Jerry practiced a lot to beat Tony.",
"So, to beat Tony, he practiced a lot."
],
[
"제리하고 토니가 20번 게임을 했어요.",
"Jerry and Tony played 20 games."
],
[
"제리가 20번 중에(서) 17번을 이겼어요.",
"Jerry won 17 out of 20.",
"Jerry won 17 times out of the 20 times."
],
[
"제리하고 토니가 게임이 끝나고 케이크를 먹었어요.",
"After the games, Jerry and Tony ate cake.",
"Jerry and Tony, the games ended, and they ate cake."
],
[
"두 사람이 케이크를 먹으면서 철권 게임에 대해서 이야기했어요.",
"While eating cake, the two of them talked about Tekken."
],
[
"케이크를 다 먹고 토니가 일어났어요.",
"When they finished the cake, Tony stood up.",
"Having eaten all the cake, Tony stood up."
],
[
"“왜? 가려고?”",
"Jerry: \"What? Are you leaving?\"",
"Jerry: \"Why? Going to go?\""
],
[
"“어. 가서 철권 연습하려고, 내일 보자~”",
"Tony: \"Yeah. I'm going home to practice Tekken. See you tomorrow!\"",
"Tony: \"Yeah. I'm going to go and practice Tekken. Let's see each other tomorrow~\""
]
],
"w": [
[
"플레이스테이션",
"PlayStation"
],
[
"게임",
"(video) game"
],
[
"숙제",
"homework"
],
[
"-(으)려고",
"in order to; going to"
],
[
"철권",
"Tekken (a fighting game)"
],
[
"부르다",
"to call over, to invite"
],
[
"잘하다",
"to be good at"
],
[
"이기다",
"to win, to beat"
],
[
"연습",
"practice"
],
[
"연습하다",
"to practice"
],
[
"번",
"time(s)"
],
[
"N 중에(서)",
"out of N, among N"
],
[
"끝나다",
"to end"
],
[
"케이크",
"cake"
],
[
"-(으)면서",
"while ~ing"
],
[
"-에 대해서",
"about"
],
[
"일어나다",
"to stand up; to get up"
],
[
"내일 보자",
"see you tomorrow"
]
],
"p": [
{
"e": "-(으)려고 (in order to)",
"s": "그래서 토니를 이기려고 연습을 많이 했어요.",
"v": "iKiMIzUc2hE",
"t": "벌칙이 손목을 때리는 거 였어요 (Part 3/3)",
"ev": "복수하려고 제가 이길 때까지 기다렸어요."
},
{
"e": "-(으)려고? (are you going to ~?)",
"s": "“왜? 가려고?”",
"v": "X1aqetTA-no",
"t": "뭐 하려고? (Part 1/2)",
"ev": "민수: 왜? 가려고?"
},
{
"e": "N 중에(서) (out of N)",
"s": "제리가 20번 중에(서) 17번을 이겼어요.",
"v": "8r6AmILfVjQ",
"t": "S024 제리는 한국말을 할 수 있어요",
"ev": "제리하고 제임스 중에서 누가 한국말을 할 수 있어요?"
},
{
"e": "-(으)면서 (while ~ing)",
"s": "두 사람이 케이크를 먹으면서 철권 게임에 대해서 이야기했어요.",
"v": "P40_ef-SEjo",
"t": "제리가 울고 있어요. (Part 1/2)",
"ev": "두 사람이 웃으면서 이야기를 하고 있어요."
}
]
},
"김 대리의 회사 생활 1": {
"s": [
[
"“김대리, 이번달에 새로 가입한 고객들 정보 좀 정리해서 보내줄래요?”",
"Team Leader Park: \"Ms. Kim, could you organize the information on the customers who signed up this month and send it to me?\""
],
[
"“팀장님, 죄송한데 오늘 4시에 거래처 사장님이 회사에 오시는데, 제가 프레젠테이션을 하기로 되어 있어서 준비를 해야 돼서요“",
"Seoyun: \"I'm sorry, sir, but a client's CEO is coming to the office at 4 today, and I'm supposed to give a presentation, so I need to prepare.\"",
"Seoyun: \"Team leader, I'm sorry, but today at 4 the client's boss is coming to the company, and I am supposed to do a presentation, so I have to prepare.\""
],
[
"“아직 시간 남았네. 얼른 이거 좀 해주고 준비해요”",
"Team Leader Park: \"You still have time. Just do this quickly and then prepare.\"",
"Team Leader Park: \"There's still time left. Quickly do this for me and then prepare.\""
],
[
"“알겠습니다.”",
"Seoyun: \"Understood.\""
],
[
"서윤이 프레젠테이션 준비 때문에 바빠 죽겠는데 다른 일을 시키는 박팀장이 너무 짜증났지만, 내색을 하지 않았다.",
"Seoyun was crazy busy with the presentation, so she was really annoyed at Team Leader Park for giving her more work, but she didn't show it.",
"Seoyun was busy to death because of the presentation preparation, and Team Leader Park, who made her do other work, was so annoying, but she didn't show it on her face."
],
[
"서윤이 박팀장이 시킨 일과 프레젠테이션 준비 때문에 오늘 미친 듯이 바빴다.",
"Between the work Team Leader Park gave her and the presentation, Seoyun was insanely busy today.",
"Because of the work Team Leader Park gave her and the presentation preparation, Seoyun was busy like crazy today."
],
[
"오늘 5시에 학교에 아이를 픽업하러 가기로 되어 있어서 4시 반에 퇴근을 하려고 했다.",
"She was supposed to pick up her child from school at 5 today, so she planned to leave work at 4:30."
],
[
"그런데 갑자기 팀장이 서윤을 불렀다.",
"But suddenly, the team leader called Seoyun over."
],
[
"“김대리, 본사에서 갑자기 지난 달 실적 자료를 좀 보내달라고 연락이 왔어요. 자료 좀 정리해서 나한테 보내 줄래요? “",
"Team Leader Park: \"Ms. Kim, the head office just asked us to send last month's sales results. Could you organize the data and send it to me?\"",
"Team Leader Park: \"Assistant Manager Kim, a message suddenly came from the head office asking us to send last month's performance data. Could you organize the data and send it to me?\""
],
[
"“팀장님, 죄송한데 제가 오늘 5시에 아이를 픽업하러 가기로 되어 있어서요…”",
"Seoyun: \"I'm sorry, sir, but I'm supposed to pick up my child at 5 today...\""
],
[
"“에이… 남편한테 좀 해달라고 해요. 우리 이거 급해 지금“",
"Team Leader Park: \"Oh, come on... Ask your husband to do it. This is urgent.\"",
"Team Leader Park: \"Ah... Ask your husband to do it for you. We, this is urgent, now.\""
],
[
"“네, 알겠습니다.”",
"Seoyun: \"Yes, understood.\""
],
[
"서윤이 화가 났지만 이번에도 참았다.",
"Seoyun was angry, but she held it in again."
],
[
"서윤이 해주는 것 없이 일만 시키는 이 회사가 점점 싫어지고 있었다.",
"Seoyun was starting to hate this company more and more. It only gave her work and never did anything for her.",
"Seoyun was gradually coming to dislike this company that only makes her work without doing anything for her."
],
[
"사실 올해 서윤은 대리에서 과장으로 승진하기로 되어 있었다.",
"Actually, Seoyun was supposed to be promoted from assistant manager to manager this year."
],
[
"그런데 갑자기 회사에서 서윤이 아닌 민수를 과장으로 승진시켰다.",
"But suddenly the company promoted Minsu to manager instead of her.",
"But suddenly the company promoted Minsu, not Seoyun, to manager."
],
[
"서윤이 회사에 배신감을 느꼈다.",
"Seoyun felt betrayed by the company.",
"Seoyun felt a sense of betrayal toward the company."
],
[
"그리고 요즘에는 회사에서 일을 너무 많이 시켜서, 원래 이번 달에 가기로 되어 있던 가족여행도 취소했다.",
"And these days the company was giving her so much work that she even had to cancel the family trip they had planned for this month.",
"And these days the company made her work so much that she even canceled the family trip that was originally supposed to be this month."
]
],
"w": [
[
"대리",
"assistant manager"
],
[
"팀장(님)",
"team leader"
],
[
"가입하다",
"to sign up"
],
[
"고객",
"customer"
],
[
"정보",
"information"
],
[
"정리하다",
"to organize"
],
[
"거래처",
"client (company)"
],
[
"사장님",
"company president, CEO"
],
[
"프레젠테이션",
"presentation"
],
[
"-기로 되어 있다",
"to be supposed to"
],
[
"얼른",
"quickly"
],
[
"바빠 죽겠다",
"to be crazy busy"
],
[
"시키다",
"to make someone do"
],
[
"짜증나다",
"to be annoyed"
],
[
"내색을 하다",
"to show one's feelings"
],
[
"미친 듯이",
"like crazy"
],
[
"픽업하다",
"to pick up"
],
[
"퇴근하다",
"to leave work"
],
[
"본사",
"head office"
],
[
"실적",
"(sales) results"
],
[
"자료",
"data, materials"
],
[
"연락",
"contact, message"
],
[
"급하다",
"to be urgent"
],
[
"참다",
"to hold back, to put up with"
],
[
"점점",
"more and more"
],
[
"싫어지다",
"to come to dislike"
],
[
"과장",
"manager"
],
[
"승진하다",
"to be promoted"
],
[
"배신감",
"feeling of betrayal"
],
[
"취소하다",
"to cancel"
]
],
"p": [
{
"e": "-기로 되어 있다 (be supposed to)",
"s": "“팀장님, 죄송한데 제가 오늘 5시에 아이를 픽업하러 가기로 되어 있어서요…”"
},
{
"e": "바빠 죽겠다 (be crazy busy)",
"s": "서윤이 프레젠테이션 준비 때문에 바빠 죽겠는데 다른 일을 시키는 박팀장이 너무 짜증났지만, 내색을 하지 않았다."
},
{
"e": "미친 듯이 (like crazy)",
"s": "서윤이 박팀장이 시킨 일과 프레젠테이션 준비 때문에 오늘 미친 듯이 바빴다."
},
{
"e": "N이/가 아닌 N (not A but B)",
"s": "그런데 갑자기 회사에서 서윤이 아닌 민수를 과장으로 승진시켰다."
}
]
},
"제리네 슈퍼마켓 1": {
"s": [
[
"제리네가 슈퍼마켓을 해요.",
"Jerry's family runs a supermarket.",
"Jerry's family does a supermarket."
],
[
"제리네가 두부를 한 모에 2000원에 팔아요.",
"They sell tofu for 2,000 won a block.",
"Jerry's family sells tofu at 2,000 won per block."
],
[
"그런데 지난 주부터 두부가 팔리지 않았어요.",
"But since last week, the tofu hasn't been selling.",
"But from last week, the tofu was not sold."
],
[
"제리가 이상해서 옆집에 가 봤어요.",
"Jerry thought it was strange, so he went to check out the store next door.",
"Jerry found it strange, so he went next door to see."
],
[
"옆집에서 두부가 1500원에 팔리고 있었어요.",
"Next door, tofu was being sold for 1,500 won."
],
[
"그래서 제리네도 두부를 1500원에 팔기 시작했어요.",
"So Jerry's family also started selling tofu for 1,500 won."
],
[
"전에 제리네 슈퍼마켓 간판은 옛날 스타일 간판이었어요.",
"Jerry's supermarket used to have an old-style sign.",
"Before, Jerry's family supermarket's sign was an old-style sign."
],
[
"이번 달에(간판을) 요즘 스타일 간판으로 바꾸었어요/바꿨어요.",
"This month, they changed it to a modern-style sign.",
"This month, they changed (the sign) to a sign in today's style."
],
[
"간판이 바뀌고 나서 손님이 더 많아졌어요.",
"After the sign was changed, they got more customers.",
"After the sign got changed, the customers became more."
]
],
"w": [
[
"제리네",
"Jerry's family"
],
[
"슈퍼마켓",
"supermarket"
],
[
"두부",
"tofu"
],
[
"모",
"counter for blocks of tofu"
],
[
"팔다",
"to sell"
],
[
"팔리다",
"to be sold"
],
[
"지난주",
"last week"
],
[
"이상하다",
"to be strange"
],
[
"옆집",
"next door"
],
[
"-아/어 보다",
"to try ~ing, to go and see"
],
[
"-기 시작하다",
"to start ~ing"
],
[
"간판",
"(store) sign"
],
[
"옛날",
"old days"
],
[
"스타일",
"style"
],
[
"요즘",
"these days"
],
[
"바꾸다",
"to change (something)"
],
[
"바뀌다",
"to be changed"
],
[
"-고 나서",
"after ~ing"
],
[
"손님",
"customer"
],
[
"많아지다",
"to increase"
]
],
"p": [
{
"e": "-고 있었어요 (was being ~ed)",
"s": "옆집에서 두부가 1500원에 팔리고 있었어요."
},
{
"e": "-기 시작하다 (start ~ing)",
"s": "그래서 제리네도 두부를 1500원에 팔기 시작했어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "담배 대신에 커피를 마시기 시작했어요."
},
{
"e": "-고 나서 (after ~ing)",
"s": "간판이 바뀌고 나서 손님이 더 많아졌어요.",
"v": "6C2cyqF93mY",
"t": "토니가 배고프다고 빵집에 가자는 거예요",
"ev": "어찌저찌해서 아침 먹고 나서 학교에 가다가 토니를 만났어요."
},
{
"e": "N에 N원 (N won per ~)",
"s": "제리네가 두부를 한 모에 2000원에 팔아요."
}
]
},
"아버지와 블랙핑크 콘서트 1": {
"s": [
[
"제리가 오늘 아버지하고 블랙핑크 서울 콘서트에 갔어요.",
"Today Jerry went to Blackpink's Seoul concert with his dad."
],
[
"콘서트가 6시에 시작하지만 오늘 눈이 와서 차가 막힐 수도 있으니까 콘서트 시간에 늦지 않게 (두 사람이) 3시에 집에서 나왔어요.",
"The concert started at 6, but it was snowing and traffic might be bad, so they left home at 3 to make sure they wouldn't be late.",
"The concert starts at 6, but since it snowed today and the roads might be jammed, so as not to be late for the concert, (the two) left home at 3."
],
[
"제리가 조수석에 앉으려고 하는데 거기에 아버지 운동 가방이 있었어요.",
"Jerry was about to sit in the passenger seat, but his dad's gym bag was there.",
"Jerry was trying to sit in the passenger seat, and there was Dad's gym bag there."
],
[
"제리가 앉을 수 있게 (아버지가) 가방을 뒷좌석으로 옮겼어요.",
"Dad moved the bag to the back seat so Jerry could sit.",
"So that Jerry could sit, (Dad) moved the bag to the back seat."
],
[
"어젯밤에 눈이 많이 와서 도로가 미끄러웠어요.",
"It had snowed a lot last night, so the roads were slippery."
],
[
"그래서 아버지가 차가 미끄러지지 않게 천천히 운전했어요.",
"So Dad drove slowly so the car wouldn't slip.",
"So Dad, so that the car wouldn't slide, drove slowly."
],
[
"콘서트장에 사람들이 정말 많았어요.",
"There were so many people at the concert hall.",
"At the concert hall, people were really many."
],
[
"그래서 제리가 아버지랑 떨어지지 않게 아버지 손을 꼭 잡았어요.",
"So Jerry held his dad's hand tightly so they wouldn't get separated.",
"So, so as not to be separated from Dad, Jerry held Dad's hand tight."
],
[
"두 사람이 스탠딩석에서 콘서트를 봤는데 제리가 키가 너무 작아서 블랙핑크 멤버들이 잘 안 보였어요.",
"They watched the concert from the standing area, but Jerry was too short to see the Blackpink members well.",
"The two watched the concert in the standing area, and Jerry was too short, so the Blackpink members weren't seen well."
],
[
"그래서 아버지가 제리가 블랙핑크 멤버들 얼굴을 잘 볼 수 있게 (제리한테) 목말을 태워줬어요.",
"So Dad put Jerry on his shoulders so he could see the members' faces.",
"So Dad, so that Jerry could see the Blackpink members' faces well, gave (Jerry) a shoulder ride."
],
[
"콘서트를 다 보고 스테이크를 먹으러 갔어요.",
"After the concert, they went to eat steak.",
"Having watched the whole concert, they went to eat steak."
],
[
"제리가 어려서 칼질을 잘 못 하기 때문에 제리가 쉽게 먹을 수 있게 아버지가 스테이크를 잘라 줬어요.",
"Jerry was little and couldn't use a knife well, so Dad cut up the steak so he could eat it easily.",
"Because Jerry is young and can't use a knife well, so that Jerry could eat easily, Dad cut the steak for him."
],
[
"집에 돌아올 때 차가 많이 막혔어요.",
"On the way home, the traffic was really bad.",
"When coming back home, the cars were very jammed."
],
[
"그래서 아버지가 제리가 심심하지 않게 블랙핑크 노래를 틀어줬어요.",
"So Dad played Blackpink songs so Jerry wouldn't get bored.",
"So Dad, so that Jerry wouldn't be bored, played Blackpink songs for him."
]
],
"w": [
[
"콘서트",
"concert"
],
[
"시작하다",
"to start"
],
[
"눈이 오다",
"to snow"
],
[
"차가 막히다",
"traffic is bad"
],
[
"-(으)ㄹ 수도 있다",
"might ~"
],
[
"늦다",
"to be late"
],
[
"조수석",
"passenger seat"
],
[
"운동 가방",
"gym bag"
],
[
"뒷좌석",
"back seat"
],
[
"옮기다",
"to move (something)"
],
[
"어젯밤",
"last night"
],
[
"도로",
"road"
],
[
"미끄럽다",
"to be slippery"
],
[
"미끄러지다",
"to slip, to slide"
],
[
"운전하다",
"to drive"
],
[
"콘서트장",
"concert hall"
],
[
"떨어지다",
"to get separated"
],
[
"손을 잡다",
"to hold hands"
],
[
"꼭",
"tightly"
],
[
"스탠딩석",
"standing area"
],
[
"키가 작다",
"to be short"
],
[
"멤버",
"(group) member"
],
[
"목말을 태우다",
"to carry on one's shoulders"
],
[
"칼질",
"using a knife"
],
[
"-기 때문에",
"because"
],
[
"자르다",
"to cut"
],
[
"심심하다",
"to be bored"
],
[
"노래를 틀다",
"to play a song"
]
],
"p": [
{
"e": "-(으)ㄹ 수 있게 (so that ~ can)",
"s": "제리가 앉을 수 있게 (아버지가) 가방을 뒷좌석으로 옮겼어요.",
"r": 1
},
{
"e": "-지 않게 (so that ~ won't)",
"s": "그래서 제리가 아버지랑 떨어지지 않게 아버지 손을 꼭 잡았어요.",
"r": 1
},
{
"e": "-(으)ㄹ 수도 있으니까 (since ~ might)",
"s": "콘서트가 6시에 시작하지만 오늘 눈이 와서 차가 막힐 수도 있으니까 콘서트 시간에 늦지 않게 (두 사람이) 3시에 집에서 나왔어요.",
"r": 1
},
{
"e": "-기 때문에 (because)",
"s": "제리가 어려서 칼질을 잘 못 하기 때문에 제리가 쉽게 먹을 수 있게 아버지가 스테이크를 잘라 줬어요.",
"r": 1
}
]
},
"제리의 바쁜 주말 1": {
"s": [
[
"“띠리링”",
"\"Ring, ring!\""
],
[
"전화 벨소리가 울렸어요.",
"The phone rang.",
"The phone's ringtone rang."
],
[
"“야, 오늘 우리 집에 놀러 와라.“",
"Tony: \"Hey, come over to my place today.\"",
"Tony: \"Hey, come to our house to hang out today.\""
],
[
"토니가 자기 집에 놀러 오라고 했어요.",
"Tony told Jerry to come over to his house."
],
[
"토니 부모님이 여행을 가셔서 오늘 제리가 토니 집에서 자기로 했어요.",
"Tony's parents were away on a trip, so Jerry decided to sleep over at Tony's tonight.",
"Tony's parents went on a trip, so today Jerry decided to sleep at Tony's house."
],
[
"제리가 오후 7시에 집 앞에서 택시를 타고 7시 반에 토니 집 앞에 도착했어요.",
"Jerry took a taxi from his house at 7 p.m. and arrived at Tony's at 7:30.",
"Jerry took a taxi in front of his house at 7 p.m. and arrived in front of Tony's house at 7:30."
],
[
"제리가 토니 집 벨을 눌렀어요.",
"Jerry rang Tony's doorbell.",
"Jerry pressed Tony's house bell."
],
[
"그런데 아무도 대답하지 않았어요.",
"But nobody answered."
],
[
"제리가 조심히 대문을 열어봤어요.",
"Jerry carefully tried the gate.",
"Jerry carefully tried opening the gate."
],
[
"문이 열려 있었어요.",
"It was open."
],
[
"문이 안 잠겨 있었어요.",
"It wasn't locked."
],
[
"마당으로 들어가서 토니 집 현관문을 두드렸어요.",
"He went into the yard and knocked on Tony's front door."
],
[
"여전히 아무도 대답하지 않았어요.",
"Still, nobody answered."
],
[
"제리가 현관문을 밀어봤어요.",
"Jerry gave the front door a push.",
"Jerry tried pushing the front door."
],
[
"현관문도 대문처럼 열려 있었어요.",
"The front door was open too, just like the gate.",
"The front door also, like the gate, was open."
],
[
"“토니야”",
"Jerry: \"Tony?\""
],
[
"안에서 아무도 대답하지 않았어요.",
"Nobody answered from inside."
],
[
"거실에 불이 꺼져 있었어요.",
"The living room light was off.",
"In the living room, the light was turned off."
],
[
"신발장 위에 핸드폰이 놓여 있었어요.",
"A phone was lying on the shoe cabinet.",
"On the shoe cabinet, a phone was placed."
],
[
"제리가 신발을 벗고 토니 방으로 가서 문을 열었어요.",
"Jerry took off his shoes, went to Tony's room, and opened the door."
],
[
"그런데 거기에 토니가 쓰러져 있었어요.",
"And there was Tony, lying collapsed on the floor.",
"But there, Tony was collapsed."
],
[
"제리가 너무 놀랐어요.",
"Jerry was shocked.",
"Jerry was very surprised."
],
[
"“토니야!”",
"Jerry: \"Tony!\""
],
[
"제리가 재빨리 토니를 일으켜 세웠어요.",
"Jerry quickly pulled Tony up.",
"Jerry quickly raised Tony and set him upright."
],
[
"(토니가) 아직 숨을 쉬고 있었어요.",
"He was still breathing."
],
[
"제리가 토니가 심각한 상태인 것 같아서 급히 119에 전화하려고 했어요.",
"It looked serious, so Jerry hurried to call 119 (the emergency number).",
"Jerry thought Tony seemed to be in a serious condition, so he was about to hurriedly call 119."
],
[
"그때 토니가 갑자기 “워!”하고 제리를 놀래켰어요.",
"Just then, Tony suddenly shouted \"Boo!\" and scared Jerry.",
"At that moment, Tony suddenly went \"Boo!\" and startled Jerry."
],
[
"제리가 깜짝 놀라서 뒤로 넘어졌어요.",
"Jerry was so startled that he fell backward."
],
[
"“야! 놀랐잖아!”",
"Jerry: \"Hey! You scared me!\"",
"Jerry: \"Hey! I was surprised, you know!\""
],
[
"“많이 놀랬냐? 크크크”",
"Tony: \"Got you, huh? Hehehe.\"",
"Tony: \"Were you very surprised? Hehehe.\""
],
[
"토니가 장난치는 걸 좋아해요.",
"Tony loves playing pranks."
],
[
"그래서 제리한테 자주 장난을 쳐요.",
"So he often plays pranks on Jerry."
],
[
"“아, 짜증나. 너 두고 봐”",
"Jerry: \"Ugh, so annoying. Just you wait.\"",
"Jerry: \"Ah, it's annoying. You, wait and see.\""
],
[
"“띠리링”",
"\"Ring, ring!\""
],
[
"그 때 신발장 위에 있던 토니 핸드폰이 울렸어요.",
"Just then, Tony's phone on the shoe cabinet rang.",
"At that time, Tony's phone that was on the shoe cabinet rang."
],
[
"“여보세요“",
"Tony: \"Hello?\""
],
[
"토니가 전화를 받았어요.",
"Tony answered the phone."
],
[
"“저녁 먹었어?”",
"Mom: \"Did you have dinner?\""
],
[
"토니 어머니였어요.",
"It was Tony's mom."
],
[
"“아니요, 아직 안 먹었어요“",
"Tony: \"No, not yet.\""
],
[
"“가스렌지 위에 두부찌개 있어. 다 먹으면 상하지 않게 냉장고 안에 넣어.”",
"Mom: \"There's tofu stew on the stove. When you're done, put it in the fridge so it doesn't go bad.\"",
"Mom: \"There's tofu stew on the gas stove. When you finish eating, so it doesn't spoil, put it in the fridge.\""
],
[
"“네, 알겠어요”",
"Tony: \"Okay, got it.\""
],
[
"“그리고 춥지 않게 보일러 (온도) 올려”",
"Mom: \"And turn up the heat so you don't get cold.\"",
"Mom: \"And so it's not cold, raise the boiler (temperature).\""
],
[
"“네, 그럴게요”",
"Tony: \"Okay, I will.\""
],
[
"“아버지한테 혼나지 않게 집 어지럽히지 마.”",
"Mom: \"Don't mess up the house, or your father will scold you.\"",
"Mom: \"So you don't get scolded by your father, don't mess up the house.\""
],
[
"“아, 네~, 알았어요“",
"Tony: \"Ah, yes, okay.\""
],
[
"“그리고.. 음… 어디 보자",
"Mom: \"And... um... let's see...\""
],
[
"내일 친구(가) 배고프지 않게 배달 시켜 먹어”",
"Mom: \"Tomorrow, order delivery so your friend doesn't go hungry.\"",
"Mom: \"Tomorrow, so your friend isn't hungry, order delivery and eat.\""
],
[
"“네네. 알겠어요. 뭐 더 할 거 있어요?”",
"Tony: \"Yes, yes. Got it. Anything else?\"",
"Tony: \"Yes, yes. I understand. Is there anything more to do?\""
],
[
"“아니야. 없어. 친구하고 재미있게 놀아~”",
"Mom: \"No, that's all. Have fun with your friend!\"",
"Mom: \"No. There isn't. Play with your friend in a fun way~\""
],
[
"토니가 전화를 끊고 자기 방에 가니(까) 제리가 벌써 신나게 게임을 하고 있었어요.",
"When Tony hung up and went to his room, Jerry was already happily playing a game.",
"Tony hung up and went to his room, and (he found) Jerry was already excitedly playing a game."
],
[
"“게임 하고 있어. 나 저녁 준비할게”",
"Tony: \"Keep playing. I'll make dinner.\"",
"Tony: \"Be playing the game. I'll prepare dinner.\""
],
[
"토니가 제리(를) 혼자 게임을 하게 했어요.",
"Tony let Jerry play the game by himself.",
"Tony made Jerry play the game alone."
],
[
"싱크대 위에는 어머니가 이미 만든 두부찌개하고 해물 파전 반죽이 있었어요.",
"On the kitchen counter were the tofu stew his mom had already made and some seafood pancake batter.",
"On the sink, there were the tofu stew Mom had already made and seafood pajeon batter."
],
[
"토니네 식구는 음식을 싱겁게 먹어요.",
"Tony's family eats their food lightly salted.",
"Tony's family eats food bland."
],
[
"그런데 제리는 음식을 짜게 먹어요.",
"But Jerry likes his food salty.",
"But Jerry eats food salty."
],
[
"토니가 제리를 위해서 두부찌개에 소금을 조금 더 넣었어요.",
"So for Jerry, Tony added a little more salt to the tofu stew.",
"Tony, for Jerry, put a little more salt in the tofu stew."
],
[
"“밥(이) 다 됐어. 나와서 밥 먹어.”",
"Tony: \"Dinner's ready. Come and eat.\"",
"Tony: \"The rice is all done. Come out and eat.\""
],
[
"“우와, 맛있겠다.”",
"Jerry: \"Wow, that looks delicious.\"",
"Jerry: \"Wow, it must be delicious.\""
],
[
"제리가 빠르게 식탁 의자에 앉았어요.",
"Jerry quickly sat down at the table.",
"Jerry quickly sat on the dining table chair."
],
[
"“두부찌개하고 같이 먼저 먹어. 파전 구워 줄게.”",
"Tony: \"Start with the tofu stew. I'll make you some pajeon.\"",
"Tony: \"Eat first with the tofu stew. I'll fry pajeon for you.\""
],
[
"토니가 파전을 굽느라고 제리 먼저 먹게 했어요.",
"Tony was busy frying the pajeon, so he let Jerry eat first.",
"Because Tony was frying pajeon, he let Jerry eat first."
],
[
"“콜라 있냐?”",
"Jerry: \"Got any Coke?\"",
"Jerry: \"Is there cola?\""
],
[
"“어. 있어. 냉장고에서 꺼내(서) 먹어.”",
"Tony: \"Yeah. Grab one from the fridge.\"",
"Tony: \"Yeah. There is. Take it out of the fridge and have it.\""
],
[
"냉장고에는 콜라가 한 캔밖에 없었어요.",
"There was only one can of Coke in the fridge."
],
[
"토니도 콜라를 좋아하지만 한 캔밖에 없어서 제리가 (콜라를) 마시게 했어요.",
"Tony likes Coke too, but there was only one can, so he let Jerry have it.",
"Tony also likes cola, but there was only one can, so he let Jerry drink (the cola)."
],
[
"토니가 파전을 다 굽고 나서 제리한테 먹어보라고 했어요.",
"After frying all the pajeon, Tony told Jerry to try some.",
"After Tony fried all the pajeon, he told Jerry to try eating it."
],
[
"“오, 맛있는데? 너 파전 맛있게 굽네?”",
"Jerry: \"Oh, this is good! You make great pajeon!\"",
"Jerry: \"Oh, it's delicious? You fry pajeon deliciously?\""
],
[
"제리가 저녁을 맛있게 먹었어요.",
"Jerry really enjoyed his dinner.",
"Jerry ate dinner deliciously."
],
[
"“아이스크림 먹을래?”",
"Tony: \"Want some ice cream?\""
],
[
"“좋지”",
"Jerry: \"Sure!\"",
"Jerry: \"That's good.\""
],
[
"“그럼 나는 아이스크림 사 올 테니까, 너는 설거지 해”",
"Tony: \"Then I'll go get ice cream, and you do the dishes.\"",
"Tony: \"Then since I'll go buy ice cream and come back, you do the dishes.\""
],
[
"토니가 자기가 아이스크림을 사러 가는 동안 제리가 설거지를 하게 했어요.",
"Tony had Jerry do the dishes while he went to buy ice cream.",
"While he himself went to buy ice cream, Tony made Jerry do the dishes."
],
[
"토니는 편의점에 달려가서 아이스크림을 사 왔어요.",
"Tony ran to the convenience store and came back with ice cream.",
"Tony ran to the convenience store and bought ice cream and came back."
],
[
"제리는 그 사이에 설거지를 끝냈어요.",
"Meanwhile, Jerry finished the dishes.",
"In the meantime, Jerry finished the dishes."
],
[
"두 사람이 아이스크림을 다 먹고 게임을 시작했어요.",
"They finished the ice cream and started playing games."
],
[
"게임을 시작한 지 10분 정도 지났을 때 토니 어머니한테서 전화가 왔어요.",
"About 10 minutes after they started playing, Tony's mom called.",
"When about 10 minutes had passed since starting the game, a call came from Tony's mom."
],
[
"“잠깐만 기다려 봐“",
"Tony: \"Hold on a sec.\"",
"Tony: \"Wait just a moment.\""
],
[
"토니가 제리를 기다리게 하고 전화를 받았어요.",
"Tony made Jerry wait and answered the phone."
],
[
"“ 네, 엄마”",
"Tony: \"Yes, Mom.\""
],
[
"“우리 내일 저녁에 집에 돌아갈 거야. 그 때까지 집 청소해 놔.”",
"Mom: \"We'll be home tomorrow evening. Have the house cleaned by then.\"",
"Mom: \"We'll go back home tomorrow evening. Clean the house (and have it done) by then.\""
],
[
"“네, 알았어요”",
"Tony: \"Okay.\""
],
[
"“내일 분리수거 하는 날이니까 분리수거도 해 놔.”",
"Mom: \"Tomorrow is recycling day, so sort the recycling too.\"",
"Mom: \"Since tomorrow is the day for recycling, do the recycling too (and have it ready).\""
],
[
"“…”",
"Tony: \"...\""
],
[
"“거실 깨끗하게 치워 놔. 대충 치우지 말고”",
"Mom: \"Clean the living room properly. Don't do a sloppy job.\"",
"Mom: \"Tidy the living room clean. Don't tidy carelessly.\""
],
[
"어머니가 끝도 없이 토니한테 일을 시켰어요.",
"His mom kept giving Tony one chore after another.",
"Mom endlessly made Tony do work."
],
[
"그렇지만 어머니가 철권 최신 버전을 사준다고 했기 때문에 토니는 묵묵히 듣고만 있었어요.",
"But his mom had promised to buy him the newest version of Tekken, so Tony just listened without a word.",
"But because Mom said she would buy him the latest version of Tekken, Tony was only listening silently."
],
[
"“ 아, 참! 냉장고에 식혜 만들어 놨어. 친구하고 같이 먹어”",
"Mom: \"Oh, right! I made some sikhye and put it in the fridge. Have it with your friend.\"",
"Mom: \"Oh, right! I made sikhye (and left it) in the fridge. Eat it together with your friend.\""
],
[
"“네 알겠어요~”",
"Tony: \"Okay, got it!\""
],
[
"토니하고 제리가 그 날 밤 늦게까지 ‘철권’을 했어요.",
"Tony and Jerry played Tekken until late that night."
],
[
"총 32번 게임을 했는데 토니가 32번 중에서 23번 이겼어요.",
"They played 32 games in total, and Tony won 23 of them.",
"They played 32 games in total, and Tony won 23 out of the 32."
],
[
"-다음 날-",
"The next day"
],
[
"“야, 일어나!”",
"Tony: \"Hey, wake up!\"",
"Tony: \"Hey, get up!\""
],
[
"토니가 자고 있는 제리를 깨웠어요.",
"Tony woke Jerry up.",
"Tony woke up Jerry, who was sleeping."
],
[
"“몇 시야?”",
"Jerry: \"What time is it?\""
],
[
"제리가 눈을 비비면서 일어났어요.",
"Jerry got up, rubbing his eyes."
],
[
"“아홉시야, 짜장면하고 탕수육 시켜 놨어”",
"Tony: \"It's nine. I ordered jajangmyeon and tangsuyuk.\"",
"Tony: \"It's nine. I've ordered jajangmyeon and tangsuyuk (and they're here).\""
],
[
"거실에서 맛있는 냄새가 났어요.",
"A delicious smell was coming from the living room.",
"In the living room, there was a delicious smell."
],
[
"“빨리 먹자. 나 부모님 오시기 전까지 집청소 해 놔야 돼”",
"Tony: \"Let's eat quickly. I have to get the house cleaned before my parents come back.\"",
"Tony: \"Let's eat fast. I have to clean the house (and have it done) before my parents come.\""
],
[
"“그래, 근데 나도 도와 주고 싶은데, 오늘 이모 집에 가야 돼. 사촌동생 돌봐야 하거든“",
"Jerry: \"Okay. I'd like to help, but I have to go to my aunt's today. I'm babysitting my little cousin.\"",
"Jerry: \"Okay, but I want to help too, and I have to go to my aunt's house today. I have to look after my younger cousin, you see.\""
],
[
"“괜찮아. 혼자 해도 돼”",
"Tony: \"It's fine. I can do it alone.\"",
"Tony: \"It's okay. It's fine if I do it alone.\""
]
],
"w": [
[
"울리다",
"to ring"
],
[
"놀러 오다",
"to come over (to hang out)"
],
[
"대문",
"front gate"
],
[
"열리다",
"to be open"
],
[
"잠기다",
"to be locked"
],
[
"마당",
"yard"
],
[
"현관문",
"front door"
],
[
"두드리다",
"to knock"
],
[
"꺼지다",
"to be turned off"
],
[
"신발장",
"shoe cabinet"
],
[
"놓이다",
"to be placed"
],
[
"쓰러지다",
"to collapse"
],
[
"일으켜 세우다",
"to help someone up"
],
[
"숨을 쉬다",
"to breathe"
],
[
"심각하다",
"to be serious"
],
[
"놀래키다",
"to scare (someone)"
],
[
"장난을 치다",
"to play a prank"
],
[
"상하다",
"to go bad"
],
[
"보일러",
"(floor) heating"
],
[
"혼나다",
"to get scolded"
],
[
"어지럽히다",
"to mess up"
],
[
"싱겁다 / 짜다",
"bland / salty"
],
[
"굽다",
"to fry, to grill"
],
[
"설거지",
"washing the dishes"
],
[
"분리수거",
"sorting the recycling"
],
[
"치우다",
"to tidy up"
],
[
"묵묵히",
"silently"
],
[
"식혜",
"sikhye (sweet rice drink)"
],
[
"깨우다",
"to wake someone up"
],
[
"돌보다",
"to look after"
]
],
"p": [
{
"e": "-지 않게 (so that ~ won't)",
"s": "“그리고 춥지 않게 보일러 (온도) 올려”",
"v": "xZN67cYyIQs",
"t": "S040 제리가 앉을 수 있게 아버지가 가방을 뒷자석으로 옮겼어요",
"ev": "그리고 춥지 않게 보일러 온도 올려."
},
{
"e": "-아/어 있다 (is ~ed: a state)",
"s": "현관문도 대문처럼 열려 있었어요."
},
{
"e": "-아/어 놓다 (do it and leave it ready)",
"s": "“ 아, 참! 냉장고에 식혜 만들어 놨어. 친구하고 같이 먹어”"
},
{
"e": "-(으)ㄹ 테니까 (I'll ~, so you ~)",
"s": "“그럼 나는 아이스크림 사 올 테니까, 너는 설거지 해”"
}
]
},
"제리의 바쁜 주말 2": {
"s": [
[
"제리가 밥을 다 먹고 토니 집을 나섰어요.",
"Jerry finished eating and left Tony's house."
],
[
"오늘 제리가 이모 집에 가야 돼요.",
"Today Jerry has to go to his aunt's house."
],
[
"이모하고 이모부가 오늘(이) 결혼 기념일이어서 제리가 사촌 동생을 돌봐주기로 했어요.",
"It's his aunt and uncle's wedding anniversary today, so Jerry offered to look after his little cousin.",
"Since today is his aunt and uncle's wedding anniversary, Jerry decided to look after his younger cousin for them."
],
[
"이모 집에 도착했을 때 이모하고 이모부가 이미 나갈 준비를 하고 있었어요.",
"When he arrived, his aunt and uncle were already getting ready to go out."
],
[
"“지금 민수(가) 자고 있으니까 깨우지 말고 깰 때까지 기다려.",
"Aunt: \"Minsu is sleeping now, so don't wake him. Wait until he wakes up.\""
],
[
"낮잠시간이거든.",
"Aunt: \"It's his nap time.\""
],
[
"부엌에 밥 해 놨으니까 민수(가) 깨면 밥 먹여.",
"Aunt: \"There's rice ready in the kitchen, so feed him when he wakes up.\"",
"Aunt: \"I've cooked rice in the kitchen, so when Minsu wakes up, feed him.\""
],
[
"계란 후라이도 해서 먹여.",
"Aunt: \"Make him a fried egg too.\"",
"Aunt: \"Make a fried egg too and feed it to him.\""
],
[
"(계란후라이) 많이 좋아하거든.”",
"Aunt: \"He loves them.\"",
"Aunt: \"He likes (fried eggs) a lot, you see.\""
],
[
"“밥 먹일 때 그냥 의자에 앉히지 말고 하이체어에 앉혀.",
"Aunt: \"When you feed him, don't put him on a regular chair. Use the high chair.\"",
"Aunt: \"When you feed him, don't just seat him on a chair. Seat him in the high chair.\""
],
[
"일반 의자는 너무 낮거든“",
"Aunt: \"Regular chairs are too low.\""
],
[
"“네, 알았어요“",
"Jerry: \"Okay.\""
],
[
"“그리고 5시에 목욕시켜.",
"Aunt: \"And give him a bath at 5.\""
],
[
"목욕할 때 오리 인형 가지고 놀게 해.",
"Aunt: \"Let him play with his rubber duck in the bath.\"",
"Aunt: \"When he takes a bath, let him play with the duck toy.\""
],
[
"그거 좋아하거든.”",
"Aunt: \"He loves it.\"",
"Aunt: \"He likes that, you see.\""
],
[
"“네, 저한테 다 맡기고 편하게 놀다 오세요“",
"Jerry: \"Sure. Leave everything to me and have a good time.\"",
"Jerry: \"Yes, leave everything to me and go have fun comfortably.\""
],
[
"“목욕시키고 나서 동화책도 읽혀야 돼, 알았지?”",
"Aunt: \"After his bath, read him a storybook too, okay?\"",
"Aunt: \"After bathing him, you have to make him read a storybook too, got it?\""
],
[
"“네, 알았어요”",
"Jerry: \"Yes, got it.\""
],
[
"두 사람이 나가자마자 제리가 거실에 있는 텔레비전을 틀었어요.",
"As soon as they left, Jerry turned on the TV in the living room."
],
[
"민수가 깰까 봐 볼륨을 낮추고 TV를 봤어요.",
"He turned the volume down in case Minsu woke up.",
"Worried that Minsu might wake up, he lowered the volume and watched TV."
],
[
"30분 정도 지났을 때 민수 방에서 우는 소리가 났어요.",
"About 30 minutes later, he heard crying from Minsu's room.",
"When about 30 minutes had passed, a crying sound came from Minsu's room."
],
[
"제리가 방에 들어가서 우는 아이를 달랬어요.",
"Jerry went into the room and calmed the crying child.",
"Jerry went into the room and soothed the crying child."
],
[
"그리고 거실로 데리고 나와서 하이체어에 앉혔어요.",
"Then he brought him out to the living room and sat him in the high chair."
],
[
"30분 동안 밥을 먹이고 나서 아이하고 놀아줬어요.",
"He fed him for 30 minutes and then played with him.",
"After feeding him for 30 minutes, he played with the child."
],
[
"민수가 공원에 가고 싶다고 해서 민수를 태우고 공원에 갔어요.",
"Minsu said he wanted to go to the park, so Jerry took him there.",
"Since Minsu said he wanted to go to the park, he gave Minsu a ride and went to the park."
],
[
"공원에서 1시간쯤 놀다가 집에 돌아왔어요.",
"They played at the park for about an hour and then came home."
],
[
"시계를 보니까 5시였어요.",
"He looked at the clock. It was 5.",
"When he looked at the clock, it was 5."
],
[
"제리가 민수 옷을 벗기고 목욕을 시켰어요.",
"Jerry undressed Minsu and gave him a bath.",
"Jerry took off Minsu's clothes and bathed him."
],
[
"목욕을 끝내고 잠옷을 입혔어요.",
"After the bath, he put Minsu's pajamas on.",
"He finished the bath and dressed him in pajamas."
],
[
"그리고 책을 읽혔어요.",
"Then they read books.",
"And he had him read a book."
],
[
"한 시간 정도 책을 읽히고 나서 같이 텔레비전을 봤어요.",
"After about an hour of reading, they watched TV together.",
"After having him read for about an hour, they watched TV together."
],
[
"그리고 8시에 아이를 재웠어요.",
"And at 8, he put the child to bed."
],
[
"9시쯤에 이모하고 이모부가 돌아왔어요.",
"Around 9, his aunt and uncle came back."
],
[
"“별 일 없었어?”",
"Aunt: \"Everything okay?\"",
"Aunt: \"Nothing unusual happened?\""
],
[
"“네, (별 일)없었어요.”",
"Jerry: \"Yes, everything was fine.\"",
"Jerry: \"Yes, there was nothing (unusual).\""
],
[
"“민수가 계란 후라이 다 안 먹었네?”",
"Aunt: \"Minsu didn't finish his fried egg?\""
],
[
"“고기를 너무 많이 먹었거든요“",
"Jerry: \"He ate a lot of meat, you see.\"",
"Jerry: \"He ate too much meat, you see.\""
],
[
"“그래? 수고했어. 자, 오늘 일당”",
"Aunt: \"Really? Thanks for your hard work. Here's your pay for today.\"",
"Aunt: \"Really? You worked hard. Here, today's day pay.\""
],
[
"“감사합니다. 어? 너무 많은데요?”",
"Jerry: \"Thank you. Huh? This is too much!\"",
"Jerry: \"Thank you. Huh? It's too much?\""
],
[
"“민수(를)너무 잘 봐줘서 주는 거야.",
"Aunt: \"It's because you took such good care of Minsu.\"",
"Aunt: \"I'm giving it because you looked after Minsu so well.\""
],
[
"아 그리고 어제 이모부 보너스 받았거든”",
"Aunt: \"Oh, and your uncle got a bonus yesterday.\""
],
[
"“우와, 이모부 감사합니다!”",
"Jerry: \"Wow, thank you, Uncle!\""
],
[
"제리가 화장실에 있는 이모부를 향해(서) 큰소리로 감사하다고 외쳤어요.",
"Jerry shouted his thanks to his uncle, who was in the bathroom.",
"Jerry, facing his uncle who was in the bathroom, shouted loudly that he was thankful."
],
[
"“사실 친구들하고 제주도에 여행가는데 돈이 모자랐거든요.”",
"Jerry: \"Actually, I'm going on a trip to Jeju with my friends, and I was short of money.\""
],
[
"“제주도(에) 가는 돈은 어떻게 모았어?”",
"Aunt: \"How did you save up for Jeju?\"",
"Aunt: \"The money for going to Jeju, how did you save it?\""
],
[
"“일해서 모았어요“",
"Jerry: \"I worked and saved it.\""
],
[
"“무슨 일 했는데?”",
"Aunt: \"What kind of work did you do?\""
],
[
"“커피숍 알바도 하고 주방보조도 했어요.”",
"Jerry: \"I had a part-time job at a coffee shop, and I also worked as a kitchen helper.\""
],
[
"“너 전에 그런 일 해본 적 없잖아? 안 힘들었어?”",
"Aunt: \"You've never done that kind of work before, right? Wasn't it hard?\"",
"Aunt: \"You've never done that kind of work before, you know? Wasn't it hard?\""
],
[
"“처음에는 힘들었는데 점점 쉬워졌어요.”",
"Jerry: \"It was hard at first, but it got easier.\"",
"Jerry: \"At first it was hard, but it gradually became easier.\""
],
[
"“우리 제리 대견하네”",
"Aunt: \"I'm so proud of you, Jerry.\"",
"Aunt: \"Our Jerry is admirable.\""
],
[
"이모가 제리한테 오메기떡을 주면서 말했어요.",
"His aunt said, handing Jerry some omegi-tteok.",
"His aunt said it while giving Jerry omegi-tteok."
],
[
"“이거 정말 맛있네요. 이런 떡 처음 먹어봐요.”",
"Jerry: \"This is really good. I've never had rice cake like this before.\"",
"Jerry: \"This is really delicious. It's my first time eating this kind of rice cake.\""
],
[
"“그거 오메기떡이야. 제주도(에) 가면 많이 있어“",
"Aunt: \"That's omegi-tteok. You'll find lots of it in Jeju.\"",
"Aunt: \"That's omegi-tteok. If you go to Jeju, there's a lot.\""
],
[
"“아, 그래요? 이번에 제주도에 가면 많이 먹어야지~",
"Jerry: \"Oh, really? I'm going to eat lots of it when I go to Jeju!\"",
"Jerry: \"Oh, is that so? When I go to Jeju this time, I should eat a lot~\""
],
[
"아, 근데 아직 9시밖에 안 됐는데 왜 이렇게 일찍 왔어요?”",
"Jerry: \"Oh, but it's only 9. Why are you back so early?\"",
"Jerry: \"Oh, but it's still only 9, so why did you come this early?\""
],
[
"“이모부가 술이 약해서 조금밖에 안 마셨는데 저렇게 힘들어 해서 빨리 왔어“",
"Aunt: \"Your uncle can't handle alcohol. He only had a little, but look at him struggling, so we came back early.\"",
"Aunt: \"Your uncle is weak with alcohol, so he only drank a little, but he's having a hard time like that, so we came early.\""
],
[
"이모가 화장실에서 오바이트를 하고 있는 이모부를 가리키면서 말했어요.",
"His aunt said this, pointing at his uncle, who was throwing up in the bathroom."
],
[
"“뭐 마셨는데요?”",
"Jerry: \"What did he drink?\""
],
[
"“그냥 맥주“",
"Aunt: \"Just beer.\""
],
[
"“많이 마셨어요?”",
"Jerry: \"Did he drink a lot?\""
],
[
"“그렇게 많이 마시지(도) 않았어. 이모부가 술이 좀 약해“",
"Aunt: \"He didn't even drink that much. Your uncle is a bit of a lightweight.\"",
"Aunt: \"He didn't drink that much (either). Your uncle is a little weak with alcohol.\""
],
[
"이모가 고개를 저으면서 말했어요.",
"His aunt said, shaking her head."
],
[
"“너 오늘 우리 집에서 자고 갈 거지?”",
"Aunt: \"You're staying over tonight, right?\"",
"Aunt: \"You're going to sleep at our house today and go, right?\""
],
[
"“네. 근데 여섯 시에 나가야 돼요“",
"Jerry: \"Yes. But I have to leave at six.\""
],
[
"“뭐 그렇게 빨리 가?”",
"Aunt: \"Why so early?\"",
"Aunt: \"For what are you going that early?\""
],
[
"“내일 아침에 독서 모임 있어요.”",
"Jerry: \"I have a book club tomorrow morning.\""
]
],
"w": [
[
"이모 / 이모부",
"aunt (mom's sister) / her husband"
],
[
"결혼 기념일",
"wedding anniversary"
],
[
"사촌 동생",
"younger cousin"
],
[
"돌봐주다",
"to look after (for someone)"
],
[
"깨우다",
"to wake someone up"
],
[
"낮잠",
"nap"
],
[
"먹이다",
"to feed"
],
[
"앉히다",
"to seat (someone)"
],
[
"목욕시키다",
"to give someone a bath"
],
[
"맡기다",
"to leave (something) to someone"
],
[
"읽히다",
"to have someone read"
],
[
"-(으)ㄹ까 봐",
"in case, worried that"
],
[
"달래다",
"to calm, to soothe"
],
[
"태우다",
"to give someone a ride"
],
[
"벗기다",
"to undress (someone)"
],
[
"입히다",
"to dress (someone)"
],
[
"재우다",
"to put to bed"
],
[
"별일",
"anything unusual"
],
[
"수고했어",
"thanks for your hard work"
],
[
"일당",
"a day's pay"
],
[
"모자라다",
"to be short of"
],
[
"알바",
"part-time job"
],
[
"주방 보조",
"kitchen helper"
],
[
"대견하다",
"to be proud of (someone younger)"
],
[
"오메기떡",
"omegi-tteok (a Jeju rice cake)"
],
[
"술이 약하다",
"can't hold one's drink"
],
[
"오바이트",
"throwing up (Konglish)"
],
[
"고개를 젓다",
"to shake one's head"
],
[
"독서 모임",
"book club"
]
],
"p": [
{
"e": "먹이다 (to feed)",
"s": "부엌에 밥 해 놨으니까 민수(가) 깨면 밥 먹여.",
"v": "ARsxQtxl3UU",
"t": "어머님, 이거 좀 도와주세요",
"ev": "어머님, 노아(한테) 우유 먹이는 거 좀 도와주세요."
},
{
"e": "-거든 (you see / because)",
"s": "낮잠시간이거든.",
"v": "VqglPFATXxM",
"t": "F003  거든 /  잖아 반말",
"ev": "내가 보통 7시에 일어나거든. 근데 오늘은 피곤해서 8시에 일어났어."
},
{
"e": "-잖아 (you know, right?)",
"s": "“너 전에 그런 일 해본 적 없잖아? 안 힘들었어?”",
"v": "DG0VDVmcP7E",
"t": "아무나 / 아무도 – 토니의 소개팅 (Part 2/2)",
"ev": "“너 작년에 소개팅 많이 했잖아. 그런데 아무도 마음에 안 들었어?”"
},
{
"e": "이렇게 / 저렇게 (like this / like that)",
"s": "아, 근데 아직 9시밖에 안 됐는데 왜 이렇게 일찍 왔어요?”"
}
]
},
"대니의 소개팅 1": {
"s": [
[
"대니가 오전에 머리를 자르러 미용실에 갔어요.",
"Danny went to the hair salon in the morning to get a haircut.",
"Danny went to the hair salon in the morning to cut his hair."
],
[
"오늘 소개팅을 하기 때문에 깔끔하게 머리를 자르고 쇼핑몰에 옷을 사러 갔어요.",
"He had a blind date today, so he got a neat haircut and then went to the mall to buy clothes.",
"Because he has a blind date today, he cut his hair neatly and went to the mall to buy clothes."
],
[
"오랜만에 하는 소개팅이라서 대니가 일주일 전부터 소개팅 준비 리스트를 만들었어요.",
"It was his first blind date in a long time, so Danny had made a to-do list a week before.",
"Because it was a blind date he was doing after a long time, Danny made a blind-date prep list starting a week before."
],
[
"1. 머리 자르기 2. 새 옷 사기 3. 콘택트 렌즈 맞추기",
"1. Get a haircut 2. Buy new clothes 3. Get contact lenses"
],
[
"대니가 들뜬 마음으로 약속한 카페에 도착해서 카페 안을 둘러봤어요.",
"Full of excitement, Danny arrived at the café where they were meeting and looked around.",
"With an excited heart, Danny arrived at the promised café and looked around inside the café."
],
[
"대니가 좋아하는 스타일의 여자가 한 명 보였어요.",
"He saw a woman who was exactly his type.",
"A woman of the style Danny likes was seen."
],
[
"대니가 그 여자가 소개팅녀이기를 바랐어요.",
"Danny hoped she was his date."
],
[
"대니가 그 여자가 전화를 받기를 바라면서 소개팅녀한테 전화했어요.",
"Hoping she would pick up, Danny called his date.",
"Danny called his blind date, hoping that woman would answer the phone."
],
[
"그런데 그 여자는 전화를 받지 않았어요.",
"But the woman didn't answer."
],
[
"소개팅녀가 아직 도착하지 않은 것 같았어요.",
"It seemed his date hadn't arrived yet."
],
[
"대니가 조금 아쉬웠지만 자리에 앉아서 기다리기로 했어요.",
"Danny was a little disappointed, but he decided to sit down and wait."
],
[
"5분 정도가 지났을 때 카페 문을 열고 어떤 여자가 들어왔어요.",
"About five minutes later, a woman opened the door and came into the café.",
"When about five minutes had passed, a woman opened the café door and came in."
],
[
"대니가 싫어하는 스타일의 여자였어요.",
"She was the type Danny doesn't like.",
"She was a woman of the style Danny dislikes."
],
[
"대니가 제발 그 여자가 소개팅 상대가 아니기를 바랐어요.",
"Danny desperately hoped she wasn't his date.",
"Danny hoped, please, that the woman was not his blind-date partner."
],
[
"그 때 그 여자가 휴대폰을 꺼내서 어딘가로 전화를 했어요.",
"Just then, she took out her phone and called someone.",
"At that time, the woman took out her phone and made a call somewhere."
],
[
"그리고 대니 휴대폰 전화벨이 울렸어요.",
"And Danny's phone rang."
],
[
"네, 그 여자가 소개팅녀였어요.",
"Yes, she was his date."
],
[
"대니와 여자가 커피를 시키고 대화를 시작했어요.",
"Danny and the woman ordered coffee and started talking."
],
[
"“취미가 뭐예요?” 대니가 물었어요.",
"\"What are your hobbies?\" Danny asked."
],
[
"“요리하기예요/ 요리 하는 거예요. 그 쪽은 취미가 뭐예요? “",
"Woman: \"Cooking. What about you? What are your hobbies?\""
],
[
"“저는 책 읽기를 좋아해요/저는 책 읽는 거 좋아해요.”",
"Danny: \"I like reading.\"",
"Danny: \"I like reading books.\""
],
[
"“……”",
"\"......\""
],
[
"더 이상 대화가 이어지지 않았어요.",
"The conversation went nowhere after that.",
"The conversation didn't continue any more."
],
[
"상대방도 대니가 마음에 들지 않은 눈치였어요.",
"It seemed she didn't like Danny either.",
"The other person also seemed (from her manner) not to like Danny."
],
[
"대니가 새해 목표 중의 하나인 ‘여자 친구 사귀기’를 다음 번으로 미뤄야 할 것 같다는 생각이 들었어요.",
"Danny thought he would have to put off one of his New Year's goals, \"get a girlfriend,\" until next time.",
"Danny had the thought that he would have to postpone 'getting a girlfriend', one of his New Year's goals, to next time."
],
[
"올해도 작년처럼 싱글로 지내야 할 것 같아서 조금 우울했어요.",
"It looked like he'd be single this year too, just like last year, so he felt a little down.",
"It seemed he would have to live as a single this year too, like last year, so he was a little depressed."
],
[
"4년 전에는 대니도 여자친구가 있었어요.",
"Four years ago, Danny had a girlfriend too."
],
[
"대니가 예전처럼 여자친구랑 같이 놀이공원에 가고 싶었어요.",
"Danny wanted to go to an amusement park with a girlfriend, like before."
],
[
"4년 전처럼 빼빼로 데이에 빼빼로를 받고 싶었어요.",
"He wanted to get Pepero on Pepero Day, like four years ago."
],
[
"어색했던 소개팅이 끝나고 평소처럼 헬스장에 갔어요.",
"After the awkward blind date, he went to the gym as usual.",
"The awkward blind date ended, and like usual he went to the gym."
],
[
"오늘은 평소보다 더 열심히 운동을 했어요.",
"Today he worked out harder than usual."
],
[
"미친 듯이 운동을 했어요.",
"He worked out like crazy."
],
[
"땀을 흘리고 나니까 기분이 조금 나아졌어요.",
"After a good sweat, he felt a little better.",
"After sweating, his mood got a little better."
],
[
"집에 돌아오니까 형이 먼저 집에 와 있었어요.",
"When he got home, his older brother was already there.",
"When he came back home, his older brother had come home first and was there."
],
[
"“소개팅 잘 됐어?”",
"Jerry: \"How did the blind date go?\"",
"Jerry: \"Did the blind date go well?\""
],
[
"제리가 유튜브를 보다가 고개를 들고 물었어요.",
"Jerry looked up from the YouTube video he was watching and asked.",
"Jerry, while watching YouTube, raised his head and asked."
],
[
"“에휴… 잘 안 된 것 같아. 나도 그 여자가 별로 마음에 안 들었고”",
"Danny: \"Sigh... I don't think it went well. I didn't really like her either.\"",
"Danny: \"Sigh... It seems it didn't go well. I also didn't like that woman much.\""
],
[
"대니가 한숨을 쉬었어요.",
"Danny sighed."
],
[
"“형처럼 말을 잘하려면 어떻게 해야 돼? 소개팅만 하면 바보처럼 말이 잘 안 나와.”",
"Danny: \"How can I be good at talking like you? Every time I go on a blind date, I turn into an idiot and can't get my words out.\"",
"Danny: \"To speak well like you, what do I have to do? Whenever I have a blind date, like a fool, the words don't come out well.\""
],
[
"“형도 예전에는 너처럼 말을 잘 못했지.”",
"Jerry: \"I used to be bad at talking too, just like you.\"",
"Jerry: \"Your big brother also couldn't talk well before, like you.\""
],
[
"“근데, 어떻게 잘하게 됐어?”",
"Danny: \"So how did you get good at it?\"",
"Danny: \"But how did you come to do well?\""
],
[
"“계속 연습을 많이 하니까 잘하게 됐어“",
"Jerry: \"I just kept practicing a lot, and I got good.\"",
"Jerry: \"Because I kept practicing a lot, I came to do well.\""
],
[
"“어떻게 연습을 하면 잘하게 돼? 나 소개팅 밥 먹듯이 하는데 아직도 못하잖아”",
"Danny: \"How do I practice to get good? I go on blind dates all the time, and I'm still bad at it.\"",
"Danny: \"If I practice how, will I come to do well? I do blind dates like eating meals, but I still can't, you know.\""
],
[
"“흠… 맨입으로? “",
"Jerry: \"Hmm... for free?\"",
"Jerry: \"Hmm... with an empty mouth?\""
],
[
"“말만 해. 다 사다 줄게”",
"Danny: \"Name it. I'll buy you anything.\"",
"Danny: \"Just say it. I'll buy everything and bring it to you.\""
],
[
"그 때 엘리스가 집에 돌아왔어요.",
"Just then, Alice came home.",
"At that time, Alice came back home."
],
[
"집에 들어오자마자 냉장고에서 맥주를 꺼내서 벌컥벌컥 마시기 시작했어요.",
"As soon as she came in, she took a beer from the fridge and started gulping it down."
],
[
"화가 난 것처럼 보였어요.",
"She looked angry.",
"She looked like she was angry."
],
[
"맥주 한 캔을 다 먹고 나서 대니가 그랬던 것처럼 엘리스도 크게 한숨을 쉬었어요.",
"After finishing a whole can of beer, Alice let out a big sigh, just like Danny had.",
"After drinking a whole can of beer, just like Danny had done, Alice also sighed loudly."
],
[
"“너도 오늘 소개팅 했냐?”",
"Jerry: \"You had a blind date today too?\"",
"Jerry: \"Did you also do a blind date today?\""
],
[
"“어? 오빠가 그거 어떻게 알았어?”",
"Alice: \"Huh? How did you know?\"",
"Alice: \"Huh? How did you (big brother) know that?\""
],
[
"엘리스가 깜짝 놀라서 물었어요.",
"Alice asked, surprised.",
"Alice was startled and asked."
],
[
"“대니처럼 한숨을 크게 쉬니까 알았지 크크”",
"Jerry: \"You sighed big, just like Danny. That's how I knew. Hehe.\"",
"Jerry: \"You sighed big like Danny, so I knew. Hehe.\""
],
[
"“아~ 오늘 소개팅에 이상한 남자 나왔어.",
"Alice: \"Ugh, a weird guy showed up to my blind date today.\"",
"Alice: \"Ah~ A strange man came out to the blind date today.\""
],
[
"나한테 인터뷰하는 것처럼 별 걸 다 물어보더라고.",
"Alice: \"He asked me all kinds of things, like it was a job interview.\"",
"Alice: \"He asked me all sorts of things, as if he was interviewing me.\""
],
[
"그리고 자기가 엄청 잘생긴 것처럼 행동하는 거야.",
"Alice: \"And he acted like he was super good-looking.\"",
"Alice: \"And he was acting like he himself was super handsome.\""
],
[
"아, 완전 짜증났어.”",
"Alice: \"Ugh, it was so annoying.\"",
"Alice: \"Ah, I was totally annoyed.\""
],
[
"엘리스가 그 남자가 지금 자기 바로 앞에 있는 것처럼 인상을 썼어요.",
"Alice frowned as if the guy were right in front of her.",
"Alice frowned as if that man were right in front of her now."
],
[
"엘리스가 말이 끝나자마자 방으로 들어갔어요.",
"As soon as she finished talking, Alice went into her room.",
"As soon as her words ended, Alice went into her room."
],
[
"대니하고 제리가 말 잘하는 방법에 대해서 이야기 하다가 엘리스가 걱정이 돼서 엘리스 방에 갔어요.",
"Danny and Jerry were talking about how to be a good talker, but they got worried about Alice and went to her room.",
"Danny and Jerry were talking about ways to speak well, and then they got worried about Alice and went to her room."
],
[
"방문을 여니까 엘리스가 방바닥에 죽은 듯이 누워 있었어요.",
"When they opened the door, Alice was lying on the floor as if she were dead."
],
[
"“괜찮냐?“",
"\"You okay?\""
],
[
"“아니, 안 괜찮아”",
"Alice: \"No, I'm not okay.\""
],
[
"엘리스가 명상을 하듯이 숨을 깊게 들이마셨어요.",
"Alice took a deep breath, as if she were meditating.",
"Alice breathed in deeply, as if doing meditation."
],
[
"“내 방에서 나가 줄래?”",
"Alice: \"Could you get out of my room?\"",
"Alice: \"Will you go out of my room for me?\""
],
[
"엘리스가 더 이상 말을 하고 싶지 않다는 듯이 눈을 감았어요.",
"Alice closed her eyes, as if to say she didn't want to talk anymore."
],
[
"“야, 인생 다 끝난 것처럼 왜 그래?”",
"Jerry: \"Hey, why are you acting like your life is over?\"",
"Jerry: \"Hey, why are you like that, as if your life is all over?\""
],
[
"제리가 엘리스가 너무 오바한다는 듯이 말했어요.",
"Jerry said it as if Alice were overreacting.",
"Jerry spoke as if to say Alice was overreacting too much."
],
[
"“니가 왜 소개팅이 잘 안 되는지 알아?",
"Jerry: \"Do you know why your blind dates never work out?\"",
"Jerry: \"Do you know why your blind dates don't go well?\""
],
[
"소개팅에서도 오빠나 동생한테 하듯이 하니까 안 되는 거야“.",
"Jerry: \"It's because you act on dates the same way you act with your brothers.\"",
"Jerry: \"It doesn't work because even on blind dates you act like you do with your older or younger brother.\""
],
[
"제리가 답답하다는 듯이 충고를 했어요.",
"Jerry gave her advice, sounding frustrated.",
"Jerry gave advice as if to say he was frustrated."
],
[
"“아, 알았어~ 빨리 나가라고!“",
"Alice: \"Okay, okay! Just get out!\"",
"Alice: \"Ah, I got it~ I said get out quickly!\""
],
[
"엘리스가 귀찮다는 듯이 소리를 질렀어요.",
"Alice yelled, as if they were bothering her.",
"Alice shouted as if to say it was annoying."
]
],
"w": [
[
"소개팅",
"blind date"
],
[
"오랜만에",
"for the first time in a while"
],
[
"-기",
"~ing (makes a verb a noun)"
],
[
"렌즈를 맞추다",
"to get contact lenses fitted"
],
[
"들뜨다",
"to be excited"
],
[
"둘러보다",
"to look around"
],
[
"소개팅녀",
"one's blind date (woman, slang)"
],
[
"-기를 바라다",
"to hope that ~"
],
[
"아쉽다",
"to be a little disappointed"
],
[
"제발",
"please (desperately)"
],
[
"상대(방)",
"the other person, partner"
],
[
"이어지다",
"to continue"
],
[
"-는 눈치이다",
"to seem (from someone's manner)"
],
[
"목표",
"goal"
],
[
"사귀다",
"to date"
],
[
"미루다",
"to put off"
],
[
"우울하다",
"to feel down"
],
[
"평소",
"usual"
],
[
"-고 나니까",
"after ~ing (I found)"
],
[
"나아지다",
"to get better"
],
[
"한숨을 쉬다",
"to sigh"
],
[
"-게 되다",
"to come to ~, to end up ~"
],
[
"밥 먹듯이",
"all the time"
],
[
"맨입으로",
"for free (lit. with an empty mouth)"
],
[
"인상을 쓰다",
"to frown"
],
[
"-(ㄴ/은/는) 듯이",
"as if ~"
],
[
"오바하다",
"to overreact"
],
[
"충고",
"advice"
],
[
"귀찮다",
"to be bothered, annoyed"
],
[
"소리를 지르다",
"to yell"
]
],
"p": [
{
"e": "-기를 바라다 (to hope that ~)",
"s": "대니가 그 여자가 소개팅녀이기를 바랐어요."
},
{
"e": "-는/은 눈치였다 (seemed to ~)",
"s": "상대방도 대니가 마음에 들지 않은 눈치였어요."
},
{
"e": "-고 나니까 (after ~ing, (I found))",
"s": "땀을 흘리고 나니까 기분이 조금 나아졌어요.",
"v": "7ATCg2jnxRY",
"t": "토를 하고 나니까 속이 좀 시원해졌어요 (Part 2/2)",
"ev": "운동하고 나니까 기분이 좋아요."
},
{
"e": "-더라고 (I noticed that ~)",
"s": "나한테 인터뷰하는 것처럼 별 걸 다 물어보더라고.",
"v": "4LTAjZrG6aE",
"t": "골목 국밥집 (The Alley Gukbap Place) 1 | 거기 보기보다 맛있더라고 (Part 1/2)",
"ev": "아니야, 들어가 보니까 의외로 깨끗하더라고. 양도 엄청 넉넉해."
}
]
},
"뉴저지에서 만난 제임스 1": {
"s": [
[
"제리가 방금 뉴저지에 있는 뉴왁 공항에 도착했어요.",
"Jerry has just arrived at Newark Airport in New Jersey."
],
[
"제임스가 공항까지 (제리를) 마중(을) 나왔어요.",
"James came to the airport to pick him up.",
"James came out all the way to the airport to meet (Jerry)."
],
[
"두 사람이 작년에도 만났지만 몇 년 동안 서로를 본 적이 없는 듯(이) 쉴 새 없이 수다를 떨었어요.",
"They had met last year too, but they chatted nonstop as if they hadn't seen each other in years.",
"The two met last year too, but as if they had never seen each other for several years, they chatted without a break."
],
[
"“올 때 비행기에 사람 많았어?”",
"James: \"Were there a lot of people on the plane on your way here?\"",
"James: \"When you were coming, were there many people on the plane?\""
],
[
"“작년에 올 때보다는 사람이 적었어. 근데 작년에 왔을 때보다 공항이 많이 좋아졌네?”",
"Jerry: \"Fewer than on my flight last year. But the airport has gotten a lot nicer since I was here last year, huh?\"",
"Jerry: \"Compared to when I was coming last year, there were fewer people. But compared to when I came last year, the airport got much better?\""
],
[
"“어, 요즘 (공항에) 리모델링하고 있어. 근데 왜 이렇게 짐이 많아?”",
"James: \"Yeah, they're remodeling it these days. But why do you have so much luggage?\""
],
[
"“어, 엄마가 니네 식구 주라고 (하면서) 이것저것 많이 싸 줬어. 불고기도 있어”",
"Jerry: \"Oh, my mom packed a bunch of stuff for me to give to your family. There's bulgogi, too.\"",
"Jerry: \"Yeah, my mom, saying to give it to your family, packed lots of this and that for me. There's even bulgogi.\""
],
[
"“그래? 그럼 내일 캠핑 갈 때 가지고 가자. 너 작년에도 캠핑 갈 때 니네 어머니가 만들어 주신 불고기 가지고 갔잖아.”",
"James: \"Really? Then let's take it when we go camping tomorrow. Last year too, you brought the bulgogi your mom made when we went camping, remember?\""
],
[
"“맞아. 그때 너무 많이 먹어서 배탈 났었지. 크크”",
"Jerry: \"Right. I ate so much back then that I got an upset stomach. Hehe.\""
],
[
"제리가 그때를 기억하며/하면서 웃었어요.",
"Jerry laughed, remembering that time."
],
[
"“아! 나 지난주에 일본 갔을 때 화과자 샀는데, 그거 가지고 왔어.”",
"Jerry: \"Oh! I bought some wagashi (Japanese sweets) when I went to Japan last week. I brought them.\""
],
[
"“그래? 아싸~, 다음 주에 학교 갈 때 가지고 가야지.”",
"James: \"Really? Yay! I'll take them to school next week.\""
],
[
"제리가 제임스가 좋아하는 모습이 보기 좋았어요.",
"Jerry was happy to see James so pleased.",
"Jerry found the sight of James being happy nice to see."
],
[
"“그런데 이 차 작년에 캠핑 갈 때 니네 아버지가 운전하시던 차(가) 아니야? 이제 이거 니 차야?”",
"Jerry: \"By the way, isn't this the car your dad was driving when we went camping last year? Is it yours now?\""
],
[
"“어, 아버지가 새 차(를) 사셔서 이거 나한테 주셨어.”",
"James: \"Yeah, my dad bought a new car, so he gave this one to me.\""
]
],
"w": [
[
"방금",
"just now"
],
[
"도착하다",
"to arrive"
],
[
"마중(을) 나오다",
"to come out to meet someone"
],
[
"서로",
"each other"
],
[
"-(으)ㄴ 듯(이)",
"as if"
],
[
"쉴 새 없이",
"nonstop, without a break"
],
[
"수다를 떨다",
"to chat (a lot)"
],
[
"리모델링하다",
"to remodel"
],
[
"짐",
"luggage"
],
[
"식구",
"family members"
],
[
"니네",
"your (casual)"
],
[
"이것저것",
"this and that"
],
[
"싸 주다",
"to pack (for someone)"
],
[
"캠핑",
"camping"
],
[
"배탈(이) 나다",
"to get an upset stomach"
],
[
"기억하다",
"to remember"
],
[
"화과자",
"wagashi (Japanese sweets)"
],
[
"아싸",
"yay!"
],
[
"모습",
"look, sight"
],
[
"A-는 모습이 보기 좋다",
"to be happy to see A"
],
[
"운전하다",
"to drive"
],
[
"니 차",
"your car (casual)"
]
],
"p": [
{
"e": "-(으)ㄹ 때 (while / on the way)",
"s": "“그래? 그럼 내일 캠핑 갈 때 가지고 가자. 너 작년에도 캠핑 갈 때 니네 어머니가 만들어 주신 불고기 가지고 갔잖아.”",
"v": "xKY9tm_v1yg",
"t": "S028 누나, 내가 마시던 우유 못 봤어",
"ev": "오늘 아침에 운동할 때 니가 마시던 음료수 이름(이) 뭐야?"
},
{
"e": "-았/었을 때 (when ~ had happened)",
"s": "“아! 나 지난주에 일본 갔을 때 화과자 샀는데, 그거 가지고 왔어.”",
"v": "QICEWy4UsRI",
"t": "한 번도 돈을 안 내는 거야 (Part 2/3)",
"ev": "그래서 세번째 만났을 때, 내가 밥 값을 내면서 2차는 얻어 먹을 수 있냐고 농담으로 이야기했더니, 아니… 자기는 데이트 할 때 한 번도 돈을 내 본 적이 없다(고 말하)는 거야."
},
{
"e": "쉴 새 없이 수다를 떨다 (to chat nonstop)",
"s": "두 사람이 작년에도 만났지만 몇 년 동안 서로를 본 적이 없는 듯(이) 쉴 새 없이 수다를 떨었어요."
},
{
"e": "A-는 모습이 보기 좋다 (happy to see A)",
"s": "제리가 제임스가 좋아하는 모습이 보기 좋았어요."
}
]
},
"어느 취준생의 밤 1": {
"s": [
[
"“하…” 민수의 한숨 소리가 방 안을 가득 채웠다.",
"\"Haa...\" The sound of Minsu's sigh filled the room."
],
[
"오늘 50번째 불합격 문자를 받았다.",
"Today he got his 50th rejection text.",
"Today (he) received the 50th fail message."
],
[
"이번만은 정말 합격할 줄 알았다.",
"He had really thought he'd make it this time.",
"Just this time, (he) really thought (he) would pass."
],
[
"이제는 더 이상 지원하고 싶은 회사도 없다.",
"Now there wasn't a single company left that he wanted to apply to.",
"Now there is no more company (he) wants to apply to."
],
[
"지친 것이다.",
"He was worn out.",
"It's that (he) was exhausted."
],
[
"민수가 절망하면서 담배만 피우던 그때, 전화벨이 울렸다.",
"Just as Minsu sat in despair, doing nothing but smoking, the phone rang.",
"At that moment when Minsu, in despair, was only smoking, the phone rang."
],
[
"여자친구인 연지였다.",
"It was Yeonji, his girlfriend.",
"It was Yeonji, who is his girlfriend."
],
[
"“오빠 어떻게 됐어? 합격했어?”",
"Yeonji: \"Oppa, how did it go? Did you get in?\""
],
[
"조심스럽게 연지가 물었다.",
"Yeonji asked carefully."
],
[
"“미안…”",
"Minsu: \"Sorry...\""
],
[
"민수가 한숨을 쉬며 말했다.",
"Minsu said with a sigh."
],
[
"“괜찮아. 또 도전하면 되지. 너무 걱정하지 마. 그래도 우리 이번 여행은 계획대로 가는 거지? 합격하건 안 하건 가기로 했잖아”",
"Yeonji: \"It's okay. You can just try again. Don't worry too much. But we're still going on our trip as planned, right? We decided to go whether you got in or not.\""
],
[
"“어… 그래야지”",
"Minsu: \"Yeah... we should.\""
],
[
"자신 없는 목소리로 민수가 대답을 했다.",
"Minsu answered in an unsure voice.",
"In a voice without confidence, Minsu answered."
],
[
"그때 어머니가 노크도 없이 방문을 열고 들어왔다.",
"Just then, his mother opened his door and came in without knocking."
],
[
"민수가 연지한테 나중에 통화하자고 하면서 전화를 급하게 끊었다.",
"Minsu told Yeonji they'd talk later and quickly hung up.",
"Minsu, saying to Yeonji 'let's talk later,' hurriedly hung up."
],
[
"민수의 표정을 본 어머니가 불합격을 바로 예감했다.",
"One look at Minsu's face, and his mother knew right away he hadn't gotten in.",
"Mother, who saw Minsu's expression, sensed the failure right away."
],
[
"“떨어졌냐?”",
"Mom: \"You didn't get in?\"",
"Mom: \"Did you fail?\""
],
[
"“네…”",
"Minsu: \"No...\"",
"Minsu: \"Yes (I failed)...\""
],
[
"“학교도 좋고 성적도 괜찮은데 왜 취직을 못할까?”",
"Mom: \"You went to a good school and your grades are fine. Why can't you get a job?\"",
"Mom: \"The school is good and the grades are okay too, so why can't (you) get a job, I wonder?\""
],
[
"속상한 마음에 한숨을 쉬며 어머니가 말했다.",
"His mother said with a sigh, upset.",
"In an upset heart, sighing, mother said."
],
[
"“에이… 엄마, 취직을 못 한다기보다는 안 하는 거지. 대기업에 들어가려고.”",
"Minsu: \"Come on, Mom. It's not that I can't get a job. I'm just not taking one, because I want to get into a big company.\"",
"Minsu: \"Ei... Mom, rather than I can't get a job, it's that I don't. To get into a big company.\""
],
[
"엄마의 마음을 풀어주려고 민수가 어색한 농담을 해 보았다.",
"Minsu tried an awkward joke to cheer his mother up.",
"To loosen Mom's heart, Minsu tried making an awkward joke."
],
[
"“대기업만 지원해서 계속 떨어지느니 작은 회사라도 들어가는 게 더 낫지 않을까?”",
"Mom: \"Instead of applying only to big companies and failing again and again, wouldn't it be better to join a smaller company?\"",
"Mom: \"Rather than applying only to big companies and continuing to fail, wouldn't it be better to get into even a small company?\""
],
[
"“아니에요, 작은 회사에 들어가서 몇 달 만에 관둘 바에야 처음부터 대기업(에) 들어가는 게 더 나아요, 엄마.”",
"Minsu: \"No, Mom. If I'm just going to quit a small company after a few months, I'd rather get into a big company from the start.\"",
"Minsu: \"No, rather than getting into a small company and quitting after a few months, getting into a big company from the start is better, Mom.\""
],
[
"“알았다. 작은 회사건 큰 회사건 일단 계속 지원해 봐. 너무 속상해하지 말고.”",
"Mom: \"All right. Small company or big company, just keep applying for now. And don't be too upset.\""
],
[
"아들이 상처받을까 봐 걱정이 된 어머니가 애타는 마음을 억지로 감추며 상냥히 말했다.",
"Worried that her son would get hurt, his mother forced herself to hide her anxious heart and spoke gently.",
"Mother, who became worried that her son might get hurt, forcibly hiding her anxious heart, said gently."
],
[
"어머니가 나간 후 민수가 깊은 절망에 빠졌다.",
"After his mother left, Minsu fell into deep despair."
],
[
"중소기업에 들어가느니 차라리 백수로 지내는 게 낫다는 것이 민수의 생각이었다.",
"Minsu thought he'd rather stay jobless than join a small company.",
"That rather than joining a small company, it's better to live as a jobless person was Minsu's thought."
],
[
"연지는 민수가 중소기업에 다니건 대기업에 다니건 상관없다고 했지만 민수의 자존심이 허락을 하지 않았다.",
"Yeonji said she didn't care whether he worked at a small company or a big one, but Minsu's pride wouldn't allow it."
],
[
"‘(도)대체 왜 합격이 안 되는 거지?’",
"'Why on earth can't I get in?'"
],
[
"몹시 화가 났다.",
"He was furious.",
"(He) got very angry."
],
[
"그 회사에 화가 났다기보다는 자기 자신에게 화가 났다.",
"He wasn't so much angry at the company as angry at himself.",
"Rather than being angry at the company, he was angry at himself."
]
],
"w": [
[
"한숨(을) 쉬다",
"to sigh"
],
[
"가득 채우다",
"to fill up"
],
[
"불합격",
"failing, rejection"
],
[
"문자",
"text message"
],
[
"합격하다",
"to pass, get accepted"
],
[
"지원하다",
"to apply"
],
[
"지치다",
"to be worn out"
],
[
"절망하다",
"to despair"
],
[
"조심스럽게",
"carefully"
],
[
"도전하다",
"to try, take on a challenge"
],
[
"계획대로",
"as planned"
],
[
"자신(이) 없다",
"to lack confidence"
],
[
"통화하다",
"to talk on the phone"
],
[
"표정",
"facial expression"
],
[
"예감하다",
"to sense"
],
[
"떨어지다",
"to fail (a test), be rejected"
],
[
"성적",
"grades"
],
[
"취직하다",
"to get a job"
],
[
"속상하다",
"to be upset"
],
[
"마음을 풀어 주다",
"to cheer someone up"
],
[
"어색하다",
"to be awkward"
],
[
"대기업",
"big company"
],
[
"관두다",
"to quit"
],
[
"일단",
"for now"
],
[
"상처받다",
"to get hurt"
],
[
"애타다",
"to be anxious"
],
[
"억지로",
"forcibly, against one's will"
],
[
"감추다",
"to hide"
],
[
"절망에 빠지다",
"to fall into despair"
],
[
"중소기업",
"small or mid-sized company"
],
[
"차라리",
"rather"
],
[
"백수",
"jobless person (slang)"
],
[
"자존심",
"pride"
],
[
"허락하다",
"to allow"
],
[
"(도)대체",
"on earth"
],
[
"몹시",
"extremely"
]
],
"p": [
{
"e": "-건 -건 (whether A or B)",
"s": "“알았다. 작은 회사건 큰 회사건 일단 계속 지원해 봐. 너무 속상해하지 말고.”"
},
{
"e": "-기보다는 (not so much A as B)",
"s": "그 회사에 화가 났다기보다는 자기 자신에게 화가 났다."
},
{
"e": "-(으)면 되다 (you can just ~)",
"s": "“괜찮아. 또 도전하면 되지. 너무 걱정하지 마. 그래도 우리 이번 여행은 계획대로 가는 거지? 합격하건 안 하건 가기로 했잖아”",
"v": "NxXc3OfuPX8",
"t": "민수가 오늘 저녁에 부산에 가야 돼요 (Part 2/2)",
"ev": "여자 친구가 \"선물 안 사도 돼. 그냥 저녁 같이 먹으면 돼\"라고 했어요."
},
{
"e": "-(으)ㄹ까 봐 (worried that ~)",
"s": "아들이 상처받을까 봐 걱정이 된 어머니가 애타는 마음을 억지로 감추며 상냥히 말했다."
}
]
},
"아기 나라 1": {
"s": [
[
"민준 씨랑 제니 씨한테 나라라는 딸이 있어요.",
"Minjun and Jenny have a daughter named Nara.",
"To Minjun and Jenny, there is a daughter called Nara."
],
[
"나라는 이제 한 살이에요.",
"Nara is one year old now."
],
[
"요즘 나라가 말을 하기 시작했어요.",
"These days, Nara has started to talk."
],
[
"“맘마”, “아빠” 이런 말들을 해요.",
"She says words like \"mamma\" (food) and \"appa\" (daddy)."
],
[
"민준 씨가 너무 좋아서 영상을 찍었어요.",
"Minjun was so happy that he took a video.",
"Minjun liked it so much that he filmed a video."
],
[
"“자기야, 빨리 와봐! 나라가 또 말한다!”",
"Minjun: \"Honey, come here quick! Nara's talking again!\""
],
[
"나라가 걸음마를 뗐어요.",
"Nara has taken her first steps."
],
[
"아직 좀 비틀비틀하지만 혼자 걸어요.",
"She's still a little wobbly, but she walks by herself."
],
[
"나라가 한 발짝 내디딜 때마다 두 사람이 박수를 쳤어요.",
"Every time Nara took a step, the two of them clapped.",
"Every time Nara stepped forward one step, the two clapped."
],
[
"“잘한다, 잘한다! 그렇지! 우리 나라 최고!”",
"\"Good job, good job! That's it! Our Nara is the best!\""
]
],
"w": [
[
"딸",
"daughter"
],
[
"한 살",
"one year old"
],
[
"말을 하다",
"to talk"
],
[
"맘마",
"food (baby word)"
],
[
"영상",
"video"
],
[
"찍다",
"to film, take (a photo)"
],
[
"자기야",
"honey (to a partner)"
],
[
"걸음마를 떼다",
"to take one's first steps"
],
[
"비틀비틀하다",
"to be wobbly"
],
[
"혼자",
"alone, by oneself"
],
[
"한 발짝",
"one step"
],
[
"내디디다",
"to step forward"
],
[
"박수를 치다",
"to clap"
],
[
"잘한다!",
"good job!"
],
[
"최고",
"the best"
]
],
"p": [
{
"e": "-기 시작하다 (to start ~ing)",
"s": "요즘 나라가 말을 하기 시작했어요.",
"v": "cWkDSyMrsZM",
"t": "민지가 여동생을 매일 학교에 데려다 줘요. (Part 1/2)",
"ev": "두 사람이 학교에 가고 있는데 갑자기 비가 오기 시작했어요."
},
{
"e": "-(으)ㄹ 때마다 (every time ~)",
"s": "나라가 한 발짝 내디딜 때마다 두 사람이 박수를 쳤어요."
},
{
"e": "N(이)라는 N (a N named ~)",
"s": "민준 씨랑 제니 씨한테 나라라는 딸이 있어요."
}
]
},
"아기 나라 2": {
"s": [
[
"나라가 원래(는) 잘 잤는데 요즘에는 잠을 잘 잘 때도 있고 못 잘 때도 있어요.",
"Nara used to sleep well, but these days she sometimes sleeps well and sometimes doesn't.",
"Nara originally slept well, but these days there are times she sleeps well and times she can't."
],
[
"어떨 때는 한 번도 안 깨고 어떨 때는 한 번만 깨고, 어떨 때는 여러 번 깨요.",
"Sometimes she doesn't wake up at all, sometimes only once, and sometimes many times.",
"Sometimes she doesn't wake even once, sometimes she wakes only once, and sometimes she wakes several times."
],
[
"그리고 어떨 때는 수유하면 바로 자는데 어떨 때는 수유를 해도 바로 안 자요.",
"And sometimes she falls asleep right after nursing, but other times she doesn't fall asleep right away even after nursing.",
"And sometimes if (Jenny) nurses her, she sleeps right away, but sometimes even if (she) nurses, she doesn't sleep right away."
],
[
"낮잠은 하루에 두 번 자요.",
"She takes two naps a day.",
"As for naps, (she) sleeps twice a day."
],
[
"오전에 한 번, 오후에 한 번이에요.",
"Once in the morning and once in the afternoon."
],
[
"나라가 낮잠 잘 때 쉬어야 되는데, 일이 많아서 못 쉬어요.",
"Jenny should rest while Nara naps, but she has so much work that she can't.",
"When Nara naps, (I) should rest, but because there is a lot of work, (I) can't rest."
]
],
"w": [
[
"원래",
"originally, used to"
],
[
"잠을 자다",
"to sleep"
],
[
"깨다",
"to wake up"
],
[
"어떨 때는",
"sometimes"
],
[
"한 번도 (안)",
"(not) even once"
],
[
"한 번만",
"only once"
],
[
"여러 번",
"many times"
],
[
"수유하다",
"to nurse, breastfeed"
],
[
"바로",
"right away"
],
[
"-아/어도",
"even if"
],
[
"낮잠",
"nap"
],
[
"하루에",
"a day"
],
[
"오전",
"morning (a.m.)"
],
[
"오후",
"afternoon (p.m.)"
],
[
"쉬다",
"to rest"
],
[
"-아/어야 되다",
"should, have to"
],
[
"일이 많다",
"to have a lot of work"
]
],
"p": [
{
"e": "어떨 때는 (sometimes)",
"s": "어떨 때는 한 번도 안 깨고 어떨 때는 한 번만 깨고, 어떨 때는 여러 번 깨요."
},
{
"e": "-아/어도 (even if)",
"s": "그리고 어떨 때는 수유하면 바로 자는데 어떨 때는 수유를 해도 바로 안 자요."
},
{
"e": "-아/어야 되는데 (should ~, but)",
"s": "나라가 낮잠 잘 때 쉬어야 되는데, 일이 많아서 못 쉬어요.",
"v": "U3QPfe8c-So",
"t": "F001 먹을래?",
"ev": "나 지금 일해야 되는데, 미안하지만 오늘 니가 설거지 좀 할래?"
}
]
},
"아기 나라 3": {
"s": [
[
"제니 씨가 아직 나라한테 모유 수유를 해요.",
"Jenny is still breastfeeding Nara."
],
[
"가끔 분유도 같이 먹여요.",
"Sometimes she gives her formula, too.",
"Sometimes (she) also feeds formula together."
],
[
"전에는 한국산을 먹였는데 요즘은 엔파밀(미국산)을 먹여요.",
"She used to feed her a Korean brand, but these days she feeds her Enfamil (made in the USA).",
"Before, (she) fed Korean-made, but these days (she) feeds Enfamil (American-made)."
],
[
"분유는 베이비브레짜로 타요.",
"She makes the formula with a Baby Brezza.",
"As for formula, (she) mixes it with a Baby Brezza."
],
[
"자동으로 타줘서 너무 편해요.",
"It mixes the formula automatically, so it's really convenient.",
"Because it mixes it automatically for her, it's very convenient."
]
],
"w": [
[
"아직",
"still"
],
[
"모유 수유",
"breastfeeding"
],
[
"분유",
"baby formula"
],
[
"가끔",
"sometimes"
],
[
"먹이다",
"to feed"
],
[
"같이",
"together, also"
],
[
"한국산",
"made in Korea"
],
[
"미국산",
"made in the USA"
],
[
"수입",
"imported"
],
[
"타다",
"to mix (formula, coffee) with water"
],
[
"베이비브레짜",
"Baby Brezza (formula machine)"
],
[
"자동으로",
"automatically"
],
[
"-아/어 주다",
"to do for someone"
],
[
"편하다",
"to be convenient"
]
],
"p": [
{
"e": "먹이다 (to feed)",
"s": "가끔 분유도 같이 먹여요.",
"v": "NefAkDv8NCk",
"t": "아기가 배가 고픈 것 같아요 (Part 1/2)",
"ev": "그래서 엄마가 아기한테 분유를 먹였어요."
},
{
"e": "-았/었는데 (used to ~, but)",
"s": "전에는 한국산을 먹였는데 요즘은 엔파밀(미국산)을 먹여요."
},
{
"e": "-아/어 줘서 (because it does ~ for you)",
"s": "자동으로 타줘서 너무 편해요."
}
]
},
"아기 나라 4": {
"s": [
[
"나라는 지금 12개월이에요.",
"Nara is 12 months old now."
],
[
"나라 엄마하고 아빠가 일할 때 돌봐줄 사람이 필요해서 육아 도우미를 쓰고 있어요.",
"Nara's mom and dad need someone to look after her while they work, so they have a nanny.",
"Because (they) need a person who will look after (her) when Nara's mom and dad work, (they) are using a childcare helper."
],
[
"육아 도우미가 매일 10시에 와요.",
"The nanny comes every day at ten."
],
[
"이유식도 먹여 주고, 기저귀도 갈아 줘요.",
"She feeds Nara baby food and changes her diapers.",
"She feeds (her) baby food for them, and changes diapers too."
],
[
"낮에는 나라하고 놀아 줘요.",
"During the day, she plays with Nara."
],
[
"낮잠도 재워 줘요.",
"She also puts her down for naps.",
"(She) also puts (her) to sleep for naps."
],
[
"나라 바람 쐬러 나갈 때는 엄마 아빠가 직접 유모차에 태워서 나가요.",
"When Nara goes out for some fresh air, her mom and dad take her out in the stroller themselves.",
"When going out for Nara to get some air, mom and dad themselves put her in the stroller and go out."
],
[
"나라가 도우미 이모를 많이 좋아해요.",
"Nara really likes her nanny, her \"auntie.\""
],
[
"내년에는 어린이집에 보낼 거예요.",
"Next year, they're going to send her to daycare."
]
],
"w": [
[
"개월",
"months (of age)"
],
[
"돌보다 / 돌봐 주다",
"to look after"
],
[
"필요하다",
"to need"
],
[
"육아 도우미",
"nanny, childcare helper"
],
[
"쓰다",
"to hire, use"
],
[
"매일",
"every day"
],
[
"이유식",
"baby food"
],
[
"기저귀",
"diaper"
],
[
"갈다",
"to change"
],
[
"놀아 주다",
"to play with (a child)"
],
[
"낮잠",
"nap"
],
[
"재우다",
"to put to sleep"
],
[
"바람(을) 쐬다",
"to get some fresh air"
],
[
"직접",
"in person, oneself"
],
[
"유모차",
"stroller"
],
[
"태우다",
"to put in (a car, stroller)"
],
[
"이모",
"auntie (friendly word for a woman)"
],
[
"어린이집",
"daycare"
],
[
"보내다",
"to send"
]
],
"p": [
{
"e": "-(으)ㄹ 사람 (someone who will ~)",
"s": "나라 엄마하고 아빠가 일할 때 돌봐줄 사람이 필요해서 육아 도우미를 쓰고 있어요."
},
{
"e": "기저귀를 갈다 (to change a diaper)",
"s": "이유식도 먹여 주고, 기저귀도 갈아 줘요.",
"v": "NefAkDv8NCk",
"t": "아기가 배가 고픈 것 같아요 (Part 1/2)",
"ev": "그래서 엄마가 아기 기저귀를 갈았어요."
},
{
"e": "바람(을) 쐬러 나가다 (to go out for fresh air)",
"s": "나라 바람 쐬러 나갈 때는 엄마 아빠가 직접 유모차에 태워서 나가요."
}
]
},
"아기 나라 5": {
"s": [
[
"나라가 책 읽어 주는 걸 아주 좋아해요.",
"Nara loves being read to.",
"Nara likes (people) reading books (to her) very much."
],
[
"책을 읽어 주면 눈을 반짝이면서 집중해요.",
"When someone reads to her, her eyes light up and she focuses.",
"If (you) read a book to her, she focuses while her eyes sparkle."
],
[
"신기한 건, 책장에서 직접 책을 꺼내서 가져와요.",
"What's amazing is that she takes books off the shelf and brings them herself.",
"The amazing thing is, she takes books out of the bookshelf herself and brings them."
],
[
"요즘은 동물에 관심이 많아요.",
"These days, she's very interested in animals.",
"These days, (she) has a lot of interest in animals."
],
[
"그래서 동물 그림책을 제일 좋아해요.",
"So animal picture books are her favorite.",
"So (she) likes animal picture books the most."
]
],
"w": [
[
"읽어 주다",
"to read (to someone)"
],
[
"-는 걸 좋아하다",
"to like ~ing"
],
[
"반짝이다",
"to sparkle, light up"
],
[
"집중하다",
"to focus"
],
[
"신기하다",
"to be amazing, fascinating"
],
[
"신기한 건",
"what's amazing is"
],
[
"책장",
"bookshelf"
],
[
"직접",
"by oneself"
],
[
"꺼내다",
"to take out"
],
[
"가져오다",
"to bring"
],
[
"동물",
"animal"
],
[
"관심이 많다",
"to be very interested"
],
[
"그림책",
"picture book"
],
[
"제일",
"the most"
]
],
"p": [
{
"e": "-(으)면서 (while ~)",
"s": "책을 읽어 주면 눈을 반짝이면서 집중해요.",
"v": "BO1kS1nceV0",
"t": "귀신 (Ghost) 8",
"ev": "그러니까 갑자기 아주머니가 눈물을 흘리면서 말했어요."
},
{
"e": "-는 걸 좋아하다 (to like ~ing)",
"s": "나라가 책 읽어 주는 걸 아주 좋아해요."
},
{
"e": "N에 관심이 많다 (to be very interested in N)",
"s": "요즘은 동물에 관심이 많아요."
}
]
},
"아기 나라 6": {
"s": [
[
"나라가 보통 일곱 시쯤 일어나요.",
"Nara usually wakes up around seven."
],
[
"아침 먹이기 전에 옷을 갈아입혀요.",
"Before giving her breakfast, Jenny changes her clothes.",
"Before feeding (her) breakfast, (Jenny) changes her clothes."
],
[
"여덟 시쯤에는 아침을 먹여요.",
"Around eight, she feeds her breakfast."
],
[
"나라가 아침을 먹고 나면 놀아요.",
"After Nara eats breakfast, she plays."
],
[
"날씨가 좋으면 밖에 나가기도 해요.",
"If the weather is nice, they sometimes go outside."
],
[
"열 시 반쯤 되면 졸려하기 시작해요.",
"Around ten-thirty, she starts getting sleepy.",
"When it's about ten-thirty, she begins to act sleepy."
],
[
"열두 시까지 낮잠을 자요.",
"She naps until twelve."
],
[
"낮잠에서 깨면 점심을 먹여요.",
"When she wakes up from her nap, Jenny feeds her lunch."
],
[
"점심 먹고 나서 또 놀아요.",
"After lunch, she plays again."
],
[
"오후 세 시에서 네 시 사이에 두 번째 낮잠을 자요.",
"Between three and four in the afternoon, she takes her second nap."
],
[
"낮잠에서 깨면 또 놀아요.",
"When she wakes up from her nap, she plays again."
],
[
"날씨가 좋으면 밖에 나가기도 해요.",
"If the weather is nice, they sometimes go outside."
],
[
"다섯 시 반쯤에 저녁을 준비해서 먹여요.",
"Around five-thirty, Jenny makes dinner and feeds her."
],
[
"여섯 시 반에서 일곱 시 사이에 목욕시키고 책을 읽어 줘요.",
"Between six-thirty and seven, she gives her a bath and reads to her."
],
[
"그리고 일곱 시 반에서 여덟 시 사이에 재워요.",
"And between seven-thirty and eight, she puts her to bed."
]
],
"w": [
[
"보통",
"usually"
],
[
"-쯤",
"around, about"
],
[
"일어나다",
"to wake up, get up"
],
[
"-기 전에",
"before ~"
],
[
"갈아입히다",
"to change someone's clothes"
],
[
"먹이다",
"to feed"
],
[
"-고 나면",
"after ~"
],
[
"나가기도 하다",
"to sometimes go out"
],
[
"졸려하다",
"to look sleepy (about someone else)"
],
[
"-기 시작하다",
"to start ~ing"
],
[
"낮잠을 자다",
"to take a nap"
],
[
"깨다",
"to wake up"
],
[
"-고 나서",
"after ~"
],
[
"사이에",
"between"
],
[
"두 번째",
"second"
],
[
"준비하다",
"to prepare"
],
[
"목욕시키다",
"to give a bath"
],
[
"재우다",
"to put to bed"
]
],
"p": [
{
"e": "갈아입히다 · 먹이다 (causative: make someone ~)",
"s": "아침 먹이기 전에 옷을 갈아입혀요."
},
{
"e": "-기 시작하다 (to start ~ing)",
"s": "열 시 반쯤 되면 졸려하기 시작해요.",
"v": "cWkDSyMrsZM",
"t": "민지가 여동생을 매일 학교에 데려다 줘요. (Part 1/2)",
"ev": "두 사람이 학교에 가고 있는데 갑자기 비가 오기 시작했어요."
},
{
"e": "-고 나서 (after ~)",
"s": "점심 먹고 나서 또 놀아요."
},
{
"e": "재우다 (to put to sleep)",
"s": "그리고 일곱 시 반에서 여덟 시 사이에 재워요."
}
]
},
"태호의 운전면허 시험 1": {
"s": [
[
"태호가 운전면허 시험에서 벌써 세 번이나 떨어졌어요.",
"Taeho has already failed his driving test three times."
],
[
"연습을 정말 많이 했는데도 시험장에만 가면 손이 떨렸어요.",
"Even though he practiced a lot, his hands shook every time he got to the test site.",
"Even though he practiced really a lot, whenever he just went to the test site, his hands shook."
],
[
"준기: 야, 그냥 포기해. 서울에서는 차 없어도 돼.",
"Jungi: \"Hey, just give up. You don't need a car in Seoul.\""
],
[
"태호: 싫어. 이번에 또 떨어지더라도 한 번 더 볼 거야.",
"Taeho: \"No. Even if I fail again this time, I'm taking it one more time.\""
],
[
"준기: 또 떨어지더라도 본다고? 야, 그렇게 연습했는데도 떨어졌잖아. 이제 그만하는 게 좋을 것 같은데.",
"Jungi: \"You'd take it even if you fail again? Dude, you failed even though you practiced that much. I think you should stop now.\""
],
[
"태호: 그래도 하면 할수록 조금씩 나아지는 게 느껴져.",
"Taeho: \"Still, the more I do it, the more I can feel myself getting better, little by little.\"",
"Taeho: \"Still, the more I do it, I can feel it getting a little better.\""
],
[
"준기: 하면 할수록 더 긴장되는 거 아니고?",
"Jungi: \"Isn't it that the more you do it, the more nervous you get?\""
],
[
"태호: 이렇게 계속 하다 보면 될 거야.",
"Taeho: \"If I keep at it like this, it'll work out.\"",
"Taeho: \"If I keep doing it like this, it will happen.\""
],
[
"태호: 세 번 떨어졌다고 해서 내가 운전을 못 하는 건 아니야.",
"Taeho: \"Just because I failed three times doesn't mean I can't drive.\""
],
[
"그냥 긴장을 많이 하는 거지.",
"Taeho: \"I just get really nervous.\""
],
[
"준기: 알았어. 니 선택이니까 존중할게. 근데 또 떨어지면 나한테 와서 울지 마.",
"Jungi: \"Okay. It's your choice, so I'll respect it. But if you fail again, don't come crying to me.\""
],
[
"네 번째 시험 날, 태호가 또 손이 떨렸어요.",
"On the day of the fourth test, Taeho's hands shook again."
],
[
"그래도 포기하지 않고 끝까지 해냈어요.",
"But he didn't give up and made it through to the end."
],
[
"태호: 나 붙었어. 거봐. 나 결국 해냈잖아. 하다 보면 된다고 했잖아.",
"Taeho: \"I passed. See? I did it in the end, didn't I? I told you it works out if you keep at it.\""
],
[
"준기: 축하해. 근데 사실 나도 다섯 번 떨어졌었다.",
"Jungi: \"Congrats. But actually, I failed five times too, back then.\""
],
[
"태호: 뭐? 근데 왜 포기하라고 했어?",
"Taeho: \"What? Then why did you tell me to give up?\""
],
[
"준기: 니가 나처럼 고생할까 봐 그랬지.",
"Jungi: \"Because I didn't want you to struggle like I did.\"",
"Jungi: \"I did it because I was worried you might have a hard time like me.\""
]
],
"w": [
[
"운전면허",
"driver's license"
],
[
"시험",
"test, exam"
],
[
"떨어지다",
"to fail (a test)"
],
[
"벌써",
"already"
],
[
"~(이)나",
"as many as"
],
[
"연습",
"practice"
],
[
"시험장",
"test site"
],
[
"손이 떨리다",
"hands shake"
],
[
"포기하다",
"to give up"
],
[
"시험을 보다",
"to take a test"
],
[
"그렇게",
"that much"
],
[
"그만하다",
"to stop, quit"
],
[
"조금씩",
"little by little"
],
[
"나아지다",
"to get better"
],
[
"느껴지다",
"to be felt"
],
[
"긴장되다",
"to get nervous"
],
[
"긴장하다",
"to be nervous"
],
[
"-다 보면",
"if you keep ~ing"
],
[
"선택",
"choice"
],
[
"존중하다",
"to respect"
],
[
"울다",
"to cry"
],
[
"네 번째",
"fourth"
],
[
"끝까지",
"to the end"
],
[
"해내다",
"to manage to do, pull off"
],
[
"붙다",
"to pass (a test)"
],
[
"거봐",
"see? told you"
],
[
"결국",
"in the end"
],
[
"축하하다",
"to congratulate"
],
[
"사실",
"actually"
],
[
"-았/었었-",
"had (done, back then)"
],
[
"고생하다",
"to have a hard time"
]
],
"p": [
{
"e": "벌써 ~(이)나 (already as many as)",
"s": "태호가 운전면허 시험에서 벌써 세 번이나 떨어졌어요.",
"v": "lFWq-q9x5TI",
"t": "귀신 (Ghost) 6",
"ev": "10분이나 기다렸는데 여자가 돌아오지 않아서 민우가 101호로 갔어요."
},
{
"e": "-(으)면 -(으)ㄹ수록 (the more ~, the more ~)",
"s": "태호: 그래도 하면 할수록 조금씩 나아지는 게 느껴져.",
"v": "47vHnJ25CTQ",
"t": "하면 할수록 재미있어",
"ev": "수현: 어, 그냥 회사 끝나고 심심해서 회사 사람들하고 같이 시작했는데, (하면) 할수록 (더) 재미있어."
},
{
"e": "-다고 해서 -는 건 아니다 (just because ~ doesn't mean ~)",
"s": "태호: 세 번 떨어졌다고 해서 내가 운전을 못 하는 건 아니야."
},
{
"e": "-(으)ㄹ까 봐 (worried that ~)",
"s": "준기: 니가 나처럼 고생할까 봐 그랬지."
}
]
},
"딸기 우유 대신 케이크 1": {
"s": [
[
"하은: 나 잠깐 편의점에 갔다 올게.",
"Ha-eun: \"I'm going to run to the convenience store.\"",
"Ha-eun: \"I'll go to the convenience store for a moment and come back.\""
],
[
"서연: 나가는 김에 딸기 우유 하나만 사 와 줘.",
"Seo-yeon: \"While you're out, can you grab me a strawberry milk?\"",
"Seo-yeon: \"Since you're going out anyway, buy and bring me just one strawberry milk.\""
],
[
"하은: 또? 니가 좀 나가. 하루 종일 누워만 있잖아.",
"Ha-eun: \"Again? You go out for once. You've been lying around all day.\""
],
[
"서연: 나 오늘은 그냥 집에서 쉴까 싶어. 어제 너무 피곤했거든.",
"Seo-yeon: \"I'm thinking I'll just stay home and rest today. I was so tired yesterday.\""
],
[
"하은: 그럼 저녁에 역 앞에 새로 생긴 카페 가자.",
"Ha-eun: \"Then let's go to the new café in front of the station tonight.\""
],
[
"거기 진짜 가 볼 만하대. 케이크가 그렇게 맛있대.",
"Ha-eun: \"I heard it's really worth checking out. Apparently the cake is amazing.\"",
"Ha-eun: \"They say it's really worth going to. They say the cake is so delicious.\""
],
[
"서연: 음… 생각해 볼게. 일단 딸기 우유.",
"Seo-yeon: \"Hmm... I'll think about it. Strawberry milk first.\""
],
[
"그런데 하은이가 한 시간이 지나도 안 왔어요.",
"But an hour went by, and Ha-eun still wasn't back.",
"But even after an hour passed, Ha-eun didn't come."
],
[
"가는 김에 그 카페에도 들렀는데, 사람이 너무 많이 몰리는 바람에 늦은 거였어요.",
"While she was out, she dropped by that café too, but it got so crowded that she ended up late.",
"Since she was going anyway, she stopped by that café too, but because too many people crowded in, she was late."
],
[
"하은이가 문을 열고 들어왔어요.",
"Ha-eun opened the door and came in."
],
[
"손에는 딸기 우유 대신 케이크 상자가 있었어요.",
"Instead of strawberry milk, she had a cake box in her hand.",
"In her hand, instead of strawberry milk, there was a cake box."
],
[
"서연: 딸기 우유는?",
"Seo-yeon: \"Where's my strawberry milk?\"",
"Seo-yeon: \"And the strawberry milk?\""
],
[
"하은: 아, 맞다. 까먹었어.",
"Ha-eun: \"Oh, right. I forgot.\""
],
[
"서연이가 마음이 좀 상했어요.",
"Seo-yeon's feelings were a little hurt.",
"Seo-yeon's heart was a little hurt."
],
[
"서연: 나 하나만 부탁했잖아. 딱 그거 하나만.",
"Seo-yeon: \"I only asked you for one thing. Just that one thing.\""
],
[
"하은: 미안, 미안. 대신 이거 먹어 봐. 줄 서서 산 거야.",
"Ha-eun: \"Sorry, sorry. Try this instead. I waited in line to get it.\"",
"Ha-eun: \"Sorry, sorry. Instead, try eating this. It's something I stood in line and bought.\""
],
[
"서연이가 한 입 먹었어요.",
"Seo-yeon took a bite."
],
[
"그리고 아무 말도 안 했어요.",
"Then she didn't say a word."
],
[
"하은: 왜? 맛없어?",
"Ha-eun: \"What? Is it not good?\""
],
[
"서연: …아니. 오히려 잘됐어. 딸기 우유보다 이게 훨씬 낫네.",
"Seo-yeon: \"...No. If anything, it turned out better. This is way better than strawberry milk.\""
],
[
"하은: 그치? 오히려 나한테 고마워해야 돼. 줄 설 만했지?",
"Ha-eun: \"Right? If anything, you should be thanking me. It was worth waiting in line for, right?\""
],
[
"서연: 응. 근데 이제 나 이거 없으면 못 살 것 같아. 니가 책임져.",
"Seo-yeon: \"Yeah. But now I don't think I can live without this. It's your responsibility.\"",
"Seo-yeon: \"Yeah. But now I think I can't live without this. You take responsibility.\""
],
[
"하은: 뭘 책임져?",
"Ha-eun: \"Take responsibility for what?\""
],
[
"서연: 다음 주에도 사 와. 나가는 김에.",
"Seo-yeon: \"Bring me one next week too. While you're out.\""
]
],
"w": [
[
"잠깐",
"for a moment"
],
[
"편의점",
"convenience store"
],
[
"갔다 오다",
"to go and come back"
],
[
"딸기 우유",
"strawberry milk"
],
[
"사 오다",
"to buy and bring"
],
[
"-는 김에",
"while you're at it"
],
[
"하루 종일",
"all day"
],
[
"눕다 / 누워 있다",
"to lie down / be lying down"
],
[
"쉬다",
"to rest"
],
[
"-(으)ㄹ까 싶다",
"I'm thinking maybe ~"
],
[
"역",
"station"
],
[
"새로 생기다",
"to newly open"
],
[
"-(으)ㄹ 만하다",
"to be worth ~ing"
],
[
"-대",
"they say, I heard"
],
[
"일단",
"first, for now"
],
[
"지나다",
"to pass (time)"
],
[
"들르다",
"to drop by"
],
[
"몰리다",
"to crowd in"
],
[
"-는 바람에",
"because (something unexpected)"
],
[
"상자",
"box"
],
[
"N 대신",
"instead of N"
],
[
"아, 맞다",
"oh, right"
],
[
"까먹다",
"to forget (casual)"
],
[
"마음이 상하다",
"to have hurt feelings"
],
[
"부탁하다",
"to ask a favor"
],
[
"딱",
"just, exactly"
],
[
"줄(을) 서다",
"to wait in line"
],
[
"한 입",
"one bite"
],
[
"아무 말도",
"not a word"
],
[
"잘됐다",
"it worked out"
],
[
"오히려",
"rather, if anything"
],
[
"훨씬",
"much (more)"
],
[
"낫다",
"to be better"
],
[
"그치?",
"right?"
],
[
"고마워하다",
"to be thankful"
],
[
"책임지다",
"to take responsibility"
]
],
"p": [
{
"e": "갔다 오다 (to go and come back)",
"s": "하은: 나 잠깐 편의점에 갔다 올게.",
"v": "_WGhGcOhUEI",
"t": "아니거든, 바삭하거든! (Part 2/2)",
"ev": "\"야, 나 속이 좀 메슥거려. 화장실 좀 갔다 올게.\""
},
{
"e": "-(으)ㄹ까 싶다 (I'm thinking maybe ~)",
"s": "서연: 나 오늘은 그냥 집에서 쉴까 싶어. 어제 너무 피곤했거든."
},
{
"e": "-는 바람에 (because of something unexpected)",
"s": "가는 김에 그 카페에도 들렀는데, 사람이 너무 많이 몰리는 바람에 늦은 거였어요."
},
{
"e": "N 대신 (instead of N)",
"s": "손에는 딸기 우유 대신 케이크 상자가 있었어요.",
"v": "gZjAcxq6fkc",
"t": "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)",
"ev": "담배 대신에 커피를 마시기 시작했어요."
}
]
},
"웬 호박전이에요? 1": {
"s": [
[
"제리: 웬 호박전이에요?",
"Jerry: What's with the zucchini pancakes?",
"Jerry: What kind of zucchini pancakes are these?"
],
[
"엄마: 마트에 갔는데 호박이 세일 하더라구. (그래서 좀 샀지).",
"Mom: I went to the supermarket, and zucchini was on sale. (So I bought some.)",
"Mom: I went to the mart, and I saw zucchini was on sale. (So I bought some, of course.)"
],
[
"제리: 아, 그래요? 엘리스하고 같이 갔어요?",
"Jerry: Oh, really? Did you go with Alice?"
],
[
"엄마: 아니, 엘리스가 갑자기 친구 만나야 된다(고) 하더라구. 그래서 혼자 갔지.",
"Mom: No, Alice said she suddenly had to meet a friend. So I went alone.",
"Mom: No, Alice said she suddenly has to meet a friend. So I went by myself, you know."
]
],
"w": [
[
"웬",
"what kind of ~ / why is there ~ (surprise)"
],
[
"호박전",
"zucchini pancakes"
],
[
"호박",
"zucchini; pumpkin"
],
[
"마트",
"supermarket"
],
[
"세일하다",
"to be on sale"
],
[
"-더라구",
"I noticed that ~ (spoken -더라고)"
],
[
"갑자기",
"suddenly"
],
[
"만나야 되다",
"to have to meet"
],
[
"혼자",
"alone"
],
[
"어느 거",
"which one"
],
[
"누구 거",
"whose (thing)"
],
[
"거",
"thing (spoken form of 것)"
],
[
"제 거",
"mine"
]
],
"p": [
{
"e": "웬 ~? (what's with ~? / where did ~ come from?)",
"s": "제리: 웬 호박전이에요?"
},
{
"e": "-더라구 (I noticed that ~)",
"s": "마트에 갔는데 호박이 세일 하더라구.",
"v": "1CyhVulrfbw",
"t": "이번에는  100kg 바벨을 들어봤는데 이번에는 너무 무겁더라구 (Part 1/2)",
"ev": "근데 (바벨이) 나한테 너무 가볍더라구. 그래서 너무 쉽게 들었어."
},
{
"e": "-다고/-라고 하더라구 (he/she said that ~)",
"s": "엘리스가 갑자기 친구 만나야 된다(고) 하더라구.",
"v": "yub5cU9E3oI",
"t": "어제 가족들이랑 다 같이 햄버거를 시켜서 먹었는데 엘리스가 또 햄버거를 다 안 먹고 남긴 거야",
"ev": "그러니까 엘리스가 자기는 배부르다고 하면서 나한테 자기 거 먹으라고 하더라구."
}
]
},
"소개팅녀랑 잘 돼 가냐? 1": {
"s": [
[
"제리: 너 요즘에 소개팅녀랑 잘 돼 가냐?",
"Jerry: So how's it going with the girl from your blind date these days?",
"Jerry: Are things going well with the blind-date girl these days?"
],
[
"토니: 아니. 더 이상 안 만나려고 (해).",
"Tony: No. I'm not going to see her anymore."
],
[
"제리: 왜? 완전 니 스타일이라며?",
"Jerry: Why? I thought you said she was totally your type.",
"Jerry: Why? You said she was totally your style?"
],
[
"토니: 아니, 걔가 술을 너무 좋아하더라구. 이 때까지 세 번 만났는데 세 번 다 꽐라될 때까지 마셨다니까?",
"Tony: No, it turns out she likes drinking way too much. We've met three times so far, and all three times she drank until she was wasted. I'm telling you!",
"Tony: No, I found she likes alcohol too much. Until now we met three times, and all three times she drank until she got wasted, I'm telling you?"
],
[
"제리: 근데 너 이미 알고 있었잖아. 괜찮다며?",
"Jerry: But you already knew that. You said it was fine, didn't you?"
],
[
"토니: 아니, 나는 맥주만 마시는 줄 알았지. 알고 보니까 완전 소주광이더라구.",
"Tony: No, I thought she only drank beer. Turns out she's a total soju lover.",
"Tony: No, I thought she only drinks beer. When I found out, she was a complete soju maniac."
],
[
"토니: 그게 다가 아냐(=아니야). 이 때까지 세 번 만났잖아. 세 번 다 1차로 저녁 먹고 2차로 호프집에 갔거든.",
"Tony: That's not all. We've met three times, right? All three times we had dinner first and then went to a beer pub.",
"Tony: That isn't all. Until now we met three times, you know. All three times, as the first round we ate dinner, and as the second round we went to a beer pub, you see."
],
[
"근데 (이 여자가) 한 번도 돈을 안 내는 거야.",
"But she never paid, not even once. Can you believe it?",
"But (this woman) doesn't pay money even once, you know."
],
[
"그래서 세번째 만났을 때, 내가 밥 값을 내면서 2차는 얻어 먹을 수 있냐고 농담으로 이야기했더니, 아니… 자기는 데이트 할 때 한 번도 돈을 내 본 적이 없다(고 말하)는 거야.",
"So the third time we met, I paid for dinner and joked, \"Can you treat me at the second place?\" And she said... she has never once paid on a date!",
"So when we met the third time, while I paid for the meal I talked as a joke asking if I could get treated for the second round, and no... she says she has never paid money even once on a date."
],
[
"완전 어이 없지 않냐?",
"Isn't that totally ridiculous?"
],
[
"제리: 어, 진짜 어이 없네.",
"Jerry: Yeah, that's really ridiculous."
],
[
"토니: 그치? 그래서 나도 n분의 1 안 한거 이번이 처음이라고 했더니 막 똥 씹은 표정 짓는 거 있지.",
"Tony: Right? So I said this was my first time not splitting the bill too, and you know what? She made a face like she'd bitten into something nasty.",
"Tony: Right? So when I said it's my first time too not doing 1/n, she made a face like she chewed poop, you know."
],
[
"“2차는 얻어 먹을 수 있는 거죠?ㅋ”",
"\"So you'll treat me at the second place, right? Haha\""
],
[
"“어… 저는 데이트할 때 한번도 돈을 내본 적이 없는데요?”",
"\"Um... I've never paid on a date, not even once.\""
],
[
"“그래요? 저도 n분의 1 안 한 거 처음인데요”",
"\"Really? Well, this is my first time not splitting the bill too.\""
],
[
"(여자가 똥 씹은 표정을 지으면서 아무 말도 안 한다)",
"(The woman makes a sour face and doesn't say anything.)",
"(The woman, making a face like she chewed poop, doesn't say any word.)"
],
[
"“......”",
"\"......\""
]
],
"w": [
[
"소개팅녀",
"the girl from a blind date"
],
[
"잘 돼 가다",
"to be going well"
],
[
"더 이상",
"(not) anymore"
],
[
"스타일",
"type (of person)"
],
[
"걔",
"he/she (= 그 애)"
],
[
"이때까지",
"until now, so far"
],
[
"꽐라가 되다",
"to get wasted (slang)"
],
[
"알고 보니까",
"it turned out"
],
[
"소주광",
"soju lover"
],
[
"1차 / 2차",
"first round / second round (of a night out)"
],
[
"호프집",
"beer pub"
],
[
"밥값",
"the bill for a meal"
],
[
"얻어 먹다",
"to get a meal for free (someone treats you)"
],
[
"농담",
"joke"
],
[
"진담",
"serious talk"
],
[
"어이없다",
"to be ridiculous, absurd"
],
[
"그치",
"right? (= 그렇지)"
],
[
"n분의 1",
"splitting the bill equally"
],
[
"씹다",
"to chew"
],
[
"표정을 짓다",
"to make a facial expression"
],
[
"똥 씹은 표정",
"a sour, disgusted face"
]
],
"p": [
{
"e": "-다며? / -(이)라며? (but you said ~, didn't you?)",
"s": "왜? 완전 니 스타일이라며?",
"r": 1
},
{
"e": "알고 보니까 (it turned out)",
"s": "알고 보니까 완전 소주광이더라구.",
"r": 1
},
{
"e": "-는 거야 (and she ~, can you believe it?)",
"s": "근데 (이 여자가) 한 번도 돈을 안 내는 거야.",
"r": 2
},
{
"e": "-는 거 있지 (you know what she did?)",
"s": "막 똥 씹은 표정 짓는 거 있지.",
"r": 4
}
]
},
"장화홍련 보러 간 날 1": {
"s": [
[
"A: 나 목요일에 민수랑 모모코랑 영화 보러 다녀왔거든? 뭐 봤는 줄 알아?",
"A: I went to see a movie with Minsu and Momoko on Thursday. Guess what we saw?",
"A: On Thursday I went and came back from seeing a movie with Minsu and Momoko, you see? Do you know what we saw?"
],
[
"B: 뭐 봤는데?",
"B: What did you see?"
],
[
"A: 장화홍련.",
"A: A Tale of Two Sisters (Janghwa Hongryeon)."
],
[
"B: 어? 그거 옛날 영화 아냐?",
"B: Huh? Isn't that an old movie?"
],
[
"A: 맞아. 20년도 넘은 영환데 재개봉 한다는 소리 듣고 깜짝 놀랐잖아.",
"A: Yeah. It's more than 20 years old, so I was so surprised when I heard it was being re-released.",
"A: Right. It's a movie over 20 years old, and hearing the news that it's re-released, I was really surprised, you know."
],
[
"A: 쨌든 영화 보기 전에 민수랑 코엑스에서 만나기로 해서, 삼성역에서 내려서 코엑스(로) 가는데, 아 삼성역 꽤 복잡하더라.",
"A: Anyway, I was meeting Minsu at COEX before the movie, so I got off at Samseong Station and headed to COEX, and wow, that station is really confusing.",
"A: Anyway, since I planned to meet Minsu at COEX before seeing the movie, I got off at Samseong Station and was going to COEX, and ah, Samseong Station was pretty complicated."
],
[
"나 가는 데 좀 헤맸잖아.",
"I got a little lost on the way.",
"I wandered a bit going there, you know."
],
[
"B: 아, 거기 요즘에 공사해서 좀 헷갈려.",
"B: Oh, there's construction there these days, so it's a bit confusing.",
"B: Oh, they're doing construction there these days, so it's a bit confusing."
],
[
"A: 어, 그렇더라구. 겨우 민수 만나서 영화관으로 올라갔어.",
"A: Yeah, I noticed. I finally met Minsu, and we went up to the theater."
],
[
"(그 영화관을) 겉에서 볼 땐 영화관(이) 아닌 줄 알았는데, 들어가니까 와.. 팝콘 냄새 죽이더라.",
"From the outside I didn't think it was a movie theater, but when we went in, wow... the popcorn smelled amazing.",
"When I saw (the theater) from the outside, I thought it wasn't a movie theater, but when I went in, wow.. the popcorn smell was killing it."
],
[
"다이어트만 아니었어도 폭풍흡입 하는 건데. 아..",
"If I weren't on a diet, I would have wolfed it all down. Ugh..",
"If only it weren't for the diet, I would have done storm-suction. Ah.."
],
[
"B: 야, 니가 무슨 다이어트야. 엄청 날씬한데.",
"B: Hey, why would you need a diet? You're super slim.",
"B: Hey, what kind of diet are you on? You're very slim."
],
[
"A: 아니야. 니가 몰라서 그래. 나 요즘에 살 많이 쪘어.",
"A: No. You just don't know. I've gained a lot of weight lately.",
"A: No. You say that because you don't know. I gained a lot of weight these days."
],
[
"어쨌든 키오스크에서 표 사려고 하는데, 좋은 자리는 이미 다 팔렸더라구.",
"Anyway, when I went to buy tickets at the kiosk, the good seats were already sold out."
],
[
"그래서 그나마 괜찮은 자리(를) 사서 자리에 앉아서 모모코를 기다렸어.",
"So I bought the best seats that were left, sat down, and waited for Momoko.",
"So I bought the at-least-okay seats, sat in the seats, and waited for Momoko."
],
[
"근데 모모코가 아무리 기다려도 안 오는 거야!!",
"But no matter how long we waited, Momoko just didn't come!!"
],
[
"제임스가 모모코(가) 길치라고 (말했어).. 그래서 좀 걱정이 됐어.",
"James told me Momoko is bad with directions.. so I got a little worried.",
"James (said) that Momoko is a person who gets lost easily.. so I became a bit worried."
],
[
"B: 맞아. 걔 좀 길치야.",
"B: Right. She's kind of bad with directions."
],
[
"A: 결국엔 영화 시작이 6시인데 6시 넘어서 도착했어.",
"A: In the end, the movie started at 6, and she got there after 6.",
"A: In the end, the movie start was 6, and she arrived past 6."
],
[
"B: 근데 보통 영화하기 전에 광고 하지 않아?",
"B: But don't they usually show ads before the movie?"
],
[
"A: 어, 맞아. 광고 시간이 꽤 길더라. 그래서 영화 시작하기 전에 왔어.",
"A: Yeah, right. The ads were pretty long. So she got there before the movie started."
],
[
"A: (영화가) 재개봉한 옛날 영화라(서) 크게 기대가 없었는데 민수가 젤 좋아하는 영화라고도 (말)하고 염정아랑 문근영 같은 유명한 배우들도 나온다고(도) (말)해서 좀 기대감이 생겼어.",
"A: Since it was an old movie being re-released, I didn't expect much, but Minsu said it was his favorite movie, and he also said famous actors like Yum Jung-ah and Moon Geun-young are in it, so I started to look forward to it.",
"A: Because (the movie) was a re-released old movie, I didn't have big expectations, but Minsu said it's the movie he likes best, and also said famous actors like Yum Jung-ah and Moon Geun-young come out, so some expectation came up."
],
[
"영화 시작 전에 민수가 이 영화 OST 좋아한다고 했는데, 시작할 때 나오는 노래 듣고 ‘아 이 노래~’ 했지.",
"Before the movie, Minsu said he loves its soundtrack, and when I heard the song at the beginning, I went, \"Oh, this song~\"",
"Before the movie started, Minsu said he likes this movie's OST, and hearing the song that plays at the start, I went 'Ah, this song~', of course."
],
[
"B: 아, 나도 그 영화 OST 좋다고 들은 것 같아.",
"B: Oh, I think I've heard that movie's soundtrack is good too."
],
[
"A: 처음 시작 부분은 ‘이게 공포영화라고?’ 싶을 정도로 약간 지브리 영화 도입부랑 비슷하다 싶었는데 (계속 보니까) 아니더라?….. 완전 반전의 반전…",
"A: The very beginning felt a bit like the opening of a Ghibli movie, so much that I thought, \"This is a horror movie?\" But (as I kept watching) it wasn't... twist after twist...",
"A: The first starting part, to the point of thinking 'This is a horror movie?', I felt was a bit similar to a Ghibli movie's opening, but (as I kept watching) it wasn't?..... A complete twist of a twist..."
],
[
"‘어? 살아 있는 게 아니라구? 어? 진짜 사람이 아니었다구? 에? 왜 그렇게 된 건데? 왜? 왜? 왜?’ 싶은 영화였어.",
"It was the kind of movie that makes you go, \"Huh? She's not alive? Huh? She really wasn't a person? What? How did that happen? Why? Why? Why?\"",
"It was a movie where I felt, 'Huh? You say she isn't alive? Huh? You say she really wasn't a person? What? Why did it become like that? Why? Why? Why?'"
],
[
"영화가 너무 좋아서 깜짝 놀래키는 부분을 왜 넣었나 싶을 정도였다니까?",
"The movie was so good that I even wondered why they put in the jump scares, I'm telling you!",
"The movie was so good that it was to the point of wondering why they put in the parts that startle you, I'm telling you?"
],
[
"좀 더 찾아보고 싶어지는 영화였고 너무 만족스러운 영화였어.",
"It made me want to look up more about it, and I was really satisfied with it.",
"It was a movie that makes you want to look up more, and it was a very satisfying movie."
],
[
"역시 유명한 건 그냥 유명한 게 아니구나 싶은(영화였어)?",
"It was the kind of movie that makes you think, \"Famous things aren't famous for nothing.\"",
"(It was a movie) where I felt, 'As expected, a famous thing isn't just famous for no reason'?"
]
],
"w": [
[
"다녀오다",
"to go and come back"
],
[
"재개봉하다",
"to be re-released (a movie)"
],
[
"소리",
"talk, news (here)"
],
[
"깜짝 놀라다",
"to be very surprised"
],
[
"어쨌든 (쨌든)",
"anyway"
],
[
"내리다",
"to get off"
],
[
"복잡하다",
"to be crowded, confusing"
],
[
"헤매다",
"to wander around, get lost"
],
[
"공사하다",
"to do construction work"
],
[
"헷갈리다",
"to be confusing"
],
[
"겨우",
"barely, finally"
],
[
"겉 / 속",
"outside / inside"
],
[
"죽이다",
"to be amazing (slang; lit. to kill)"
],
[
"폭풍흡입",
"wolfing food down (lit. storm suction)"
],
[
"날씬하다",
"to be slim"
],
[
"살이 찌다",
"to gain weight"
],
[
"팔리다",
"to be sold"
],
[
"그나마",
"at least (not the best, but better)"
],
[
"아무리 -아/어도",
"no matter how much ~"
],
[
"길치",
"someone with no sense of direction"
],
[
"결국엔 (결국에는)",
"in the end"
],
[
"넘다",
"to go past, exceed"
],
[
"광고",
"commercial, ad"
],
[
"기대감",
"expectation"
],
[
"젤 (제일)",
"the most"
],
[
"도입부",
"opening part"
],
[
"반전",
"twist"
],
[
"놀래키다",
"to startle, scare (spoken)"
],
[
"만족스럽다",
"to be satisfying"
],
[
"역시",
"as expected"
]
],
"p": [
{
"e": "-거든? (you see / I'm telling you)",
"s": "나 목요일에 민수랑 모모코랑 영화 보러 다녀왔거든?",
"r": 1
},
{
"e": "-잖아 (you know)",
"s": "나 가는 데 좀 헤맸잖아.",
"r": 1
},
{
"e": "-는 거야 (and then ~, can you believe it?)",
"s": "근데 모모코가 아무리 기다려도 안 오는 거야!!",
"r": 2
},
{
"e": "-(이)라고도 하고 -다고도 해서 (because they said ~ and also said ~)",
"s": "민수가 젤 좋아하는 영화라고도 (말)하고 염정아랑 문근영 같은 유명한 배우들도 나온다고(도) (말)해서 좀 기대감이 생겼어.",
"r": 4
}
]
},
"나라의 돌잔치 1": {
"s": [
[
"고모: 어머, 티나 더 예뻐졌네~ 잘 지냈어?",
"Aunt: Oh my, Tina, you've gotten even prettier! How have you been?"
],
[
"나: 고모님도 잘 지내셨어요? 바쁘신데 와주셔서 감사합니다.",
"Me: Have you been well too? Thank you for coming even though you're busy.",
"Me: Aunt, have you also been well? You're busy, but thank you for coming."
],
[
"고모: 아이고, 우리 나라 좀 봐! 어쩜 이렇게 엄마를 쏙 빼닮았니? 눈매가 아주 아빠 어릴 때랑 똑같다!",
"Aunt: Oh my, look at our Nara! How can she look so exactly like her mom? But her eyes are just like her dad's when he was little!",
"Aunt: Aigo, look at our Nara! How does she so completely take after her mom? Her eye shape is exactly the same as dad's when he was young!"
],
[
"나: 네, 다들 붕어빵이래요. 그래도 웃을 때 아빠 모습도 있는 것 같아요. (웃음)",
"Me: Yes, everyone says she's my spitting image. But I think when she smiles, you can see her dad in her too. (laughs)",
"Me: Yes, everyone says she's a fish-shaped bun. Still, when she smiles, it seems there's her dad's look too. (laughter)"
],
[
"고모: 그래, 그래, 엄마 닮아서 피부도 뽀얗고 예쁘네. 벌써 돌이라니 시간 참 빠르다. 그동안 키우느라 고생 많았어.",
"Aunt: Yes, yes, she takes after her mom, so her skin is fair and pretty. I can't believe she's already one. Time flies. You've worked so hard raising her all this time.",
"Aunt: Yes, yes, she resembles mom, so her skin is fair and pretty too. Already first birthday, time is really fast. All this time, you had a lot of hardship raising her."
],
[
"아기 엄마: 아니에요. 어머님, 아버님께서 많이 도와주셔서 잘 키울 수 있었어요. 바쁘신데 이렇게 와주셔서 정말 감사합니다.",
"Baby's mom: Not at all. Mother and Father helped me a lot, so I could raise her well. Thank you so much for coming even though you're busy."
]
],
"w": [
[
"고모",
"aunt (father's sister)"
],
[
"예뻐지다",
"to become prettier"
],
[
"와주다",
"to come (for someone)"
],
[
"어쩜",
"how (on earth) (surprise)"
],
[
"쏙 빼닮다",
"to look exactly like"
],
[
"닮다",
"to resemble"
],
[
"눈매",
"the shape of the eyes"
],
[
"어릴 때",
"when (someone) was little"
],
[
"똑같다",
"to be exactly the same"
],
[
"붕어빵",
"spitting image (lit. fish-shaped bun)"
],
[
"모습",
"look, appearance"
],
[
"피부",
"skin"
],
[
"뽀얗다",
"to be fair and milky (skin)"
],
[
"돌",
"a baby's first birthday"
],
[
"돌잔치",
"first birthday party"
],
[
"-라니",
"I can't believe ~"
],
[
"키우다",
"to raise (a child)"
],
[
"고생하다",
"to go through hardship, work hard"
],
[
"어머님, 아버님",
"mother, father (polite; often in-laws)"
]
],
"p": [
{
"e": "쏙 빼닮다 (to look exactly like)",
"s": "어쩜 이렇게 엄마를 쏙 빼닮았니?"
},
{
"e": "붕어빵이래요 (they say she's a spitting image)",
"s": "네, 다들 붕어빵이래요."
},
{
"e": "벌써 ~(이)라니 (I can't believe it's already ~)",
"s": "벌써 돌이라니 시간 참 빠르다."
},
{
"e": "-느라 고생 많았어 (you worked hard ~ing)",
"s": "그동안 키우느라 고생 많았어."
}
]
},
"민수의 후회 1": {
"s": [
[
"민수가 민지한테 화를 냈어.",
"Minsu got angry at Minji."
],
[
"그런데 지금 민수가 후회해.",
"But now Minsu regrets it.",
"But now Minsu regrets."
],
[
"“그 말을 하지 말 걸 그랬어.”",
"\"I shouldn't have said that.\"",
"\"I should have not said that word.\""
],
[
"민수가 약속에 늦을 뻔했어.",
"Minsu was almost late for the appointment."
],
[
"급하게 뛰어가다가 넘어질 뻔했어.",
"Running in a hurry, he almost fell down.",
"While running in a hurry, he almost fell down."
],
[
"민지 얼굴을 보고 울 뻔했어.",
"He almost cried when he saw Minji's face.",
"Seeing Minji's face, he almost cried."
],
[
"민수가 화가 나서 다 말해 버렸어.",
"Minsu got angry and ended up saying everything.",
"Minsu got angry, so he went and said it all."
],
[
"민지가 울면서 가 버렸어.",
"Minji left in tears.",
"Minji, while crying, went away."
],
[
"그래서 민수가 후회했어.",
"So Minsu regretted it.",
"So Minsu regretted."
]
],
"w": [
[
"화를 내다",
"to get angry (at someone)"
],
[
"화가 나다",
"to get mad"
],
[
"후회하다",
"to regret"
],
[
"그 말",
"that remark"
],
[
"사과하다",
"to apologize"
],
[
"먼저",
"first"
],
[
"약속",
"appointment, plans"
],
[
"늦다",
"to be late"
],
[
"급하게",
"in a hurry"
],
[
"뛰어가다",
"to run (to)"
],
[
"넘어지다",
"to fall down"
],
[
"울다",
"to cry"
],
[
"얼굴",
"face"
],
[
"다",
"all, everything"
],
[
"울면서",
"while crying"
],
[
"가 버리다",
"to go away, leave"
]
],
"p": [
{
"e": "화를 내다 (to get angry at someone)",
"s": "민수가 민지한테 화를 냈어.",
"v": "QlO1iR3mZqk",
"t": "미주가 강아지를 집에 데리고 왔어요 (Part 2/2)",
"ev": "엄마가 강아지를 보고 미주한테 화를 냈어요."
},
{
"e": "-지 말 걸 그랬어 (I shouldn't have ~)",
"s": "“그 말을 하지 말 걸 그랬어.”"
},
{
"e": "-(으)ㄹ 뻔했어 (almost ~)",
"s": "급하게 뛰어가다가 넘어질 뻔했어."
},
{
"e": "-아/어 버렸어 (ended up ~ / went and ~)",
"s": "민지가 울면서 가 버렸어."
}
]
},
"아픈 지 얼마나 됐어? 1": {
"s": [
[
"민지가 감기에 걸렸어요.",
"Minji caught a cold."
],
[
"그래서 요즘에 많이 아파요.",
"So she's been really sick lately.",
"So these days (she) is very sick."
],
[
"기침도 하고 콧물도 나요.",
"She's coughing and has a runny nose.",
"(She) does coughing too, and a runny nose comes out too."
],
[
"민지가 오늘 커피숍에서 오랜만에 토니를 만났어요.",
"Today Minji met Tony at a coffee shop for the first time in a while.",
"Minji met Tony at a coffee shop today after a long time."
],
[
"민지가 많이 아파 보여서 토니가 물었어요.",
"Minji looked really sick, so Tony asked.",
"Minji seeming very sick, Tony asked."
],
[
"토니: 아픈 지 얼마나 됐어?",
"Tony: \"How long have you been sick?\"",
"Tony: \"Since being sick, how long has it become?\""
],
[
"민지: 음... (아픈 지) 2주일 정도 됐어.",
"Minji: \"Hmm... it's been about two weeks.\"",
"Minji: \"Hmm... (since being sick,) it has become about 2 weeks.\""
],
[
"토니가 한국어 공부 책을 가지고 있었어요.",
"Tony had a Korean textbook with him.",
"Tony was holding a Korean study book."
],
[
"그래서 민지가 물었어요.",
"So Minji asked."
],
[
"민지: 너 한국어 공부한 지 얼마나 됐어?",
"Minji: \"How long have you been studying Korean?\"",
"Minji: \"You, since studying Korean, how long has it become?\""
],
[
"토니: 음... 1년 됐어. 한국어 공부한 지 1년 됐어.",
"Tony: \"Hmm... it's been a year. I've been studying Korean for a year.\"",
"Tony: \"Hmm... it has become 1 year. Since studying Korean, it has become 1 year.\""
],
[
"민지: 이야, 1년 치고는 한국말 진짜 잘하네.",
"Minji: \"Wow, your Korean is really good for just one year!\"",
"Minji: \"Wow, for 1 year, (you) really speak Korean well!\""
],
[
"토니: 그래? 고마워. 아, 배고파.",
"Tony: \"Really? Thanks. Ugh, I'm hungry.\"",
"Tony: \"Is that so? Thank you. Ah, (I'm) hungry.\""
],
[
"민지: 너 점심 안 먹었어?",
"Minji: \"Didn't you eat lunch?\"",
"Minji: \"You didn't eat lunch?\""
],
[
"토니: 아니, 오늘 점심 일찍 먹었어. 밥 먹은 지 벌써 3시간 됐어.",
"Tony: \"No, I did. I ate lunch early today. It's already been three hours since I ate.\"",
"Tony: \"No, today (I) ate lunch early. Since eating a meal, it has already become 3 hours.\""
]
],
"w": [
[
"감기에 걸리다",
"to catch a cold"
],
[
"요즘(에)",
"these days, lately"
],
[
"아프다",
"to be sick, to hurt"
],
[
"기침(을) 하다",
"to cough"
],
[
"콧물(이) 나다",
"to have a runny nose"
],
[
"오랜만에",
"for the first time in a while"
],
[
"커피숍",
"coffee shop"
],
[
"-아/어 보이다",
"to look, to seem"
],
[
"묻다 (물었어요)",
"to ask"
],
[
"-(으)ㄴ 지 + time + 되다",
"it's been (time) since ~"
],
[
"얼마나",
"how long, how much"
],
[
"2주일",
"two weeks"
],
[
"정도",
"about, around"
],
[
"공부 책",
"study book"
],
[
"가지고 있다",
"to have, to hold"
],
[
"1년",
"one year"
],
[
"N 치고는",
"for (a) N, considering it's N"
],
[
"한국말",
"Korean (language)"
],
[
"잘하다",
"to be good at"
],
[
"배고프다",
"to be hungry"
],
[
"점심",
"lunch"
],
[
"일찍",
"early"
],
[
"밥",
"meal, rice"
],
[
"벌써",
"already"
],
[
"시간",
"hour(s), time"
]
],
"p": [
{
"e": "-(으)ㄴ 지 얼마나 됐어?",
"s": "토니: 아픈 지 얼마나 됐어?",
"r": 1
},
{
"e": "-(으)ㄴ 지 + time + 됐어",
"s": "토니: 음... 1년 됐어. 한국어 공부한 지 1년 됐어.",
"r": 1
},
{
"e": "벌써 + time + 됐어",
"s": "토니: 아니, 오늘 점심 일찍 먹었어. 밥 먹은 지 벌써 3시간 됐어.",
"r": 1
}
]
},
"아기 좀 잠깐 봐 주실래요? 1": {
"s": [
[
"저녁 여덟 시였어요.",
"It was eight in the evening.",
"(It) was evening, eight o'clock."
],
[
"제이크가 일 끝나고 집에 왔어요.",
"Jake came home after work.",
"Jake, work finishing, came home."
],
[
"수진이가 방에서 자고 있었어요.",
"Sujin was sleeping in the bedroom.",
"Sujin was sleeping in the room."
],
[
"장모님이 거실에서 하늘이를 (돌)보고 있었어요.",
"His mother-in-law was taking care of Haneul in the living room."
],
[
"하늘이가 울고 있었어요.",
"Haneul was crying."
],
[
"제이크: \"어머님, 저 왔어요.\"",
"Jake: \"Mother, I'm home.\"",
"Jake: \"Mother, I came.\""
],
[
"장모님: \"왔어? 오늘도 늦었네. 힘들겠다.\"",
"Mother-in-law: \"You're back? You're late again today. You must be tired.\"",
"Mother-in-law: \"(You) came? Today too (you) are late. (It) must be hard.\""
],
[
"제이크: \"네, 오늘도 일이 늦게 끝났어요.\"",
"Jake: \"Yes, work finished late again today.\"",
"Jake: \"Yes, today too work finished late.\""
],
[
"제이크: \"어머님, 제가 안을게요.\"",
"Jake: \"Mother, I'll hold him.\"",
"Jake: \"Mother, I will hold (him).\""
],
[
"제이크가 하늘이를 안았어요.",
"Jake held Haneul."
],
[
"그런데 하늘이가 계속 울었어요.",
"But Haneul kept crying.",
"But Haneul cried continuously."
],
[
"제이크: \"하늘이가 배(가) 고픈 것 같아요.\"",
"Jake: \"I think Haneul is hungry.\"",
"Jake: \"Haneul seems (his) stomach (is) hungry.\""
],
[
"장모님: \"아니야, 방금 분유 먹였어.\"",
"Mother-in-law: \"No, I just fed him formula.\"",
"Mother-in-law: \"No, just now (I) fed (him) formula.\""
],
[
"제이크: \"그럼… 졸린 것 같아요.\"",
"Jake: \"Then… I think he's sleepy.\"",
"Jake: \"Then… (he) seems sleepy.\""
],
[
"장모님: \"아니야, 아까 잤어.\"",
"Mother-in-law: \"No, he slept a little while ago.\"",
"Mother-in-law: \"No, a little while ago (he) slept.\""
],
[
"그때 냄새가 났어요.",
"Just then, there was a smell.",
"At that time, a smell came out."
],
[
"제이크: \"어? 하늘이가 똥(을) 싼 것 같아요. 제가 씻기고 기저귀 갈아 줄게요.\"",
"Jake: \"Huh? I think Haneul pooped. I'll wash him and change his diaper.\"",
"Jake: \"Huh? Haneul seems to have pooped. I will wash (him) and change the diaper for (him).\""
],
[
"제이크가 하늘이를 씻기고 기저귀를 갈았어요.",
"Jake washed Haneul and changed his diaper.",
"Jake washed Haneul and changed the diaper."
],
[
"그리고 새 옷을 입혔어요.",
"And he put new clothes on him.",
"And (he) dressed (him in) new clothes."
],
[
"하늘이가 웃었어요.",
"Haneul smiled."
],
[
"제이크: \"이제 기분이 좋은 것 같아요.\"",
"Jake: \"I think he feels good now.\"",
"Jake: \"Now (his) mood seems good.\""
],
[
"장모님: \"우리 사위, 잘하네!\"",
"Mother-in-law: \"My son-in-law is doing great!\"",
"Mother-in-law: \"Our son-in-law does well!\""
],
[
"제이크: \"어머님도 이제 쉬세요. 제가 하늘이 재울게요.\"",
"Jake: \"You should rest now too, Mother. I'll put Haneul to sleep.\"",
"Jake: \"Mother too, now please rest. I will put Haneul to sleep.\""
],
[
"장모님이 소파에 앉았어요.",
"His mother-in-law sat down on the sofa."
],
[
"제이크가 하늘이를 재웠어요.",
"Jake put Haneul to sleep."
],
[
"하늘이가 잠이 들었어요.",
"Haneul fell asleep.",
"Haneul entered sleep."
],
[
"그런데 제이크도 하늘이 옆에서 잠이 들었어요.",
"But Jake fell asleep next to Haneul, too.",
"But Jake too fell asleep beside Haneul."
],
[
"장모님: \"아이고, 둘 다 자네.\"",
"Mother-in-law: \"Oh my, they're both asleep.\"",
"Mother-in-law: \"Oh my, both (of them) are sleeping.\""
],
[
"장모님이 웃었어요.",
"His mother-in-law smiled."
]
],
"w": [
[
"저녁",
"evening"
],
[
"방",
"room"
],
[
"자고 있었어요",
"was sleeping"
],
[
"장모님",
"mother-in-law (wife's mother)"
],
[
"거실",
"living room"
],
[
"(돌)보다",
"take care of (a child)"
],
[
"울었어요",
"cried"
],
[
"어머님",
"Mother (polite, to a mother-in-law)"
],
[
"저",
"I (polite)"
],
[
"늦었네",
"you're late"
],
[
"힘들겠다",
"must be tired (hard)"
],
[
"안을게요",
"I'll hold (him)"
],
[
"안았어요",
"held"
],
[
"그런데",
"but"
],
[
"계속",
"keep (doing)"
],
[
"배(가) 고파요",
"is hungry"
],
[
"-(으)ㄴ 것 같아요",
"I think ~ / seems ~"
],
[
"방금",
"just now"
],
[
"분유",
"baby formula"
],
[
"먹였어",
"fed"
],
[
"그럼",
"then"
],
[
"졸려요",
"is sleepy"
],
[
"아까",
"a little while ago"
],
[
"잤어",
"slept"
],
[
"그때",
"just then"
],
[
"냄새가 나요",
"it smells"
],
[
"똥",
"poop"
],
[
"싸요",
"poops"
],
[
"씻기다",
"wash (someone)"
],
[
"갈아 줄게요",
"I'll change (it for him)"
],
[
"기저귀",
"diaper"
],
[
"갈았어요",
"changed"
],
[
"새 옷",
"new clothes"
],
[
"입히다",
"dress (someone)"
],
[
"웃었어요",
"smiled"
],
[
"이제",
"now"
],
[
"기분이 좋아요",
"feels good"
],
[
"사위",
"son-in-law"
],
[
"잘하네",
"you're doing well"
],
[
"-도",
"too, also"
],
[
"쉬세요",
"please rest"
],
[
"재우다",
"put (someone) to sleep"
],
[
"소파",
"sofa"
],
[
"앉았어요",
"sat down"
],
[
"재웠어요",
"put to sleep"
],
[
"잠이 들었어요",
"fell asleep"
],
[
"옆에서",
"next to"
],
[
"아이고",
"oh my"
],
[
"둘 다",
"both"
]
],
"p": [
{
"e": "갈게 / 갈게요",
"s": "제이크: \"어? 하늘이가 똥(을) 싼 것 같아요. 제가 씻기고 기저귀 갈아 줄게요.\"",
"r": 1
},
{
"e": "먹였어? / 먹이셨어요?",
"s": "장모님: \"아니야, 방금 분유 먹였어.\"",
"r": 2
},
{
"e": "재워 줄래? / 재워 주실래요?",
"s": "제이크: \"어머님도 이제 쉬세요. 제가 하늘이 재울게요.\"",
"r": 3
},
{
"e": "안을게 / 안을게요",
"s": "제이크: \"어머님, 제가 안을게요.\"",
"r": 4
},
{
"e": "씻겼어? / 씻기셨어요?",
"s": "제이크가 하늘이를 씻기고 기저귀를 갈았어요.",
"r": 5
},
{
"e": "입혀 줄래? / 입혀 주실래요?",
"s": "그리고 새 옷을 입혔어요.",
"r": 6
}
]
},
"같이 식사하실래요? 1": {
"s": [
[
"수진: 식사하셨어요?",
"Sujin: \"Have you eaten?\"",
"Sujin: \"Meal, did you have it?\""
],
[
"민수: 아니요, 바빠가지고 아직… (못 먹었어요.)",
"Minsu: \"No, I've been too busy… not yet.\"",
"Minsu: \"No, because I was busy, not yet… (I couldn't eat.)\""
],
[
"수진: 식사하러 갈 건데, 같이 식사하실래요?",
"Sujin: \"I'm heading out to eat. Would you like to join me?\"",
"Sujin: \"I'm going to go to eat, so would you like to eat together?\""
],
[
"민수: 그럴까요?",
"Minsu: \"Sure, why not?\"",
"Minsu: \"Shall we do that?\""
],
[
"수진: 뭐 좋아해요?",
"Sujin: \"What kind of food do you like?\"",
"Sujin: \"What do you like?\""
],
[
"민수: 아무거나 괜찮아요.",
"Minsu: \"Anything's fine with me.\"",
"Minsu: \"Anything is okay.\""
],
[
"수진: 비빔밥 괜찮아요? 제가 비빔밥 잘하는 데 알아요.",
"Sujin: \"How about bibimbap? I know a great place for it.\"",
"Sujin: \"Is bibimbap okay? I know a place that does bibimbap well.\""
],
[
"민수: 좋죠.",
"Minsu: \"Sounds good.\"",
"Minsu: \"Good, of course.\""
]
],
"w": [
[
"식사하다",
"to have a meal (polite)"
],
[
"식사하셨어요?",
"Have you eaten? (polite greeting)"
],
[
"바쁘다 → 바빠가지고",
"because (I was) busy (-아/어 가지고, spoken)"
],
[
"아직",
"not yet, still"
],
[
"-(으)러 가다",
"to go (in order) to ~"
],
[
"-(으)ㄹ 건데",
"I'm going to ~, so…"
],
[
"같이",
"together"
],
[
"-(으)실래요?",
"would you like to ~? (polite offer)"
],
[
"그럴까요?",
"Shall we? / Sure, why not?"
],
[
"아무거나",
"anything"
],
[
"괜찮다",
"to be okay, fine"
],
[
"잘하는 데",
"a place that's good at (a food)"
],
[
"알다 → 알아요",
"to know"
],
[
"좋죠",
"sounds good, sure"
]
],
"p": [
{
"e": "같이 -(으)실래요? (would you like to ~ together?)",
"s": "수진: 식사하러 갈 건데, 같이 식사하실래요?",
"r": 1
},
{
"e": "-아/어 가지고 (because, spoken)",
"s": "민수: 아니요, 바빠가지고 아직… (못 먹었어요.)",
"r": 1
},
{
"e": "-(으)러 갈 건데 (I'm going to go ~, so…)",
"s": "수진: 식사하러 갈 건데, 같이 식사하실래요?",
"r": 1
},
{
"e": "N 잘하는 데 (a place good at N)",
"s": "수진: 비빔밥 괜찮아요? 제가 비빔밥 잘하는 데 알아요.",
"r": 1
}
]
},
"민수가 그 킬러를 죽이려고 킬러가 됐어요 1": {
"s": [
[
"민수의 부모님이 킬러한테 죽었어요.",
"Minsu's parents were killed by a killer.",
"Minsu's parents died by a killer."
],
[
"그래서 민수가 부모님을 죽인 킬러를 죽이려고 킬러가 됐어요.",
"So Minsu became a killer to kill the killer who killed his parents.",
"So Minsu, in order to kill the killer who killed his parents, became a killer."
],
[
"어느 날 보스한테(서) 문자가 왔어요.",
"One day, a text came from the boss.",
"One day, from the boss, a text came."
],
[
"‘이 남자를 죽이러 가라.’",
"\"Go kill this man.\""
],
[
"그런데 그 남자가 타겟이었어요.",
"And it turned out that man was the target.",
"But that man was the target."
],
[
"민수가 그 남자를 죽이러 / 죽이려고 부산에 갔어요.",
"Minsu went to Busan to kill that man."
],
[
"들키지 않으려고 모자하고 선글라스를 썼어요.",
"So that he wouldn't get caught, he put on a hat and sunglasses.",
"In order not to get caught, he wore a hat and sunglasses."
],
[
"밤 10시에 그 남자(의) 집 앞에 도착했어요.",
"At 10 p.m., he arrived in front of the man's house."
],
[
"밤 11시에 그 남자가 일(을) 끝내고 집에 왔어요.",
"At 11 p.m., the man finished work and came home."
],
[
"민수가 (총을 꺼내려고) 가방을 열었는데, 그 남자가 민수를 보고 도망갔어요.",
"Minsu opened his bag to take out his gun, but the man saw him and ran away."
],
[
"민수가 그 남자를 죽이러 / 죽이려고 쫓아갔어요.",
"Minsu chased after the man to kill him.",
"Minsu, to kill that man, chased after him."
],
[
"그리고 그 남자를 죽였어요.",
"And he killed the man."
],
[
"민수가 보스한테 그 남자를 죽였다고 말하려고 핸드폰을 꺼냈어요.",
"Minsu took out his phone to tell the boss that he had killed the man.",
"Minsu, in order to say to the boss that he killed that man, took out his phone."
]
],
"w": [
[
"부모님",
"parents"
],
[
"킬러",
"killer"
],
[
"죽다",
"to die"
],
[
"죽이다",
"to kill"
],
[
"~한테",
"by (a person)"
],
[
"되다",
"to become"
],
[
"-(으)려고",
"in order to"
],
[
"어느 날",
"one day"
],
[
"보스",
"boss"
],
[
"문자",
"text message"
],
[
"-(으)러 가다",
"to go to do"
],
[
"남자",
"man"
],
[
"타겟",
"target"
],
[
"부산",
"Busan"
],
[
"들키다",
"to get caught"
],
[
"-지 않으려고",
"so as not to"
],
[
"모자",
"hat"
],
[
"선글라스",
"sunglasses"
],
[
"쓰다",
"to wear (on the head or face)"
],
[
"앞",
"front"
],
[
"도착하다",
"to arrive"
],
[
"끝내다",
"to finish"
],
[
"총",
"gun"
],
[
"꺼내다",
"to take out"
],
[
"가방",
"bag"
],
[
"열다",
"to open"
],
[
"도망가다",
"to run away"
],
[
"쫓아가다",
"to chase"
],
[
"-었다고 말하다",
"to say that (one) did"
],
[
"핸드폰",
"cell phone"
]
],
"p": [
{
"e": "N한테 죽다 (to be killed by N)",
"s": "민수의 부모님이 킬러한테 죽었어요.",
"r": 1
},
{
"e": "-(으)려고 (in order to)",
"s": "그래서 민수가 부모님을 죽인 킬러를 죽이려고 킬러가 됐어요.",
"r": 1
},
{
"e": "-지 않으려고 (so as not to ~)",
"s": "들키지 않으려고 모자하고 선글라스를 썼어요.",
"r": 2
},
{
"e": "-았/었다고 말하다 (to say that one did ~)",
"s": "민수가 보스한테 그 남자를 죽였다고 말하려고 핸드폰을 꺼냈어요.",
"r": 3
}
]
},
"수학을 잘 가르친다고 해서 인성까지 좋은 건 아니야 1": {
"s": [
[
"야, 나 고등학교 3학년 때 진짜 개미친 일 하나 있었어.",
"Hey, something totally insane happened to me in my last year of high school.",
"Hey, when I was a high school senior, there was one really freaking crazy thing."
],
[
"그때 나 18살이었고, 학교 끝나면 바로 수학 학원에 갔거든.",
"I was 18 then, and right after school I'd go straight to a math cram school.",
"Back then I was 18, and when school ended, I went right to the math cram school, you see."
],
[
"수업이 가끔 새벽 2시까지 이어질 정도로 빡셌어.",
"The classes were so intense they sometimes went on until 2 a.m.",
"The classes were tough to the point of sometimes continuing until 2 in the morning."
],
[
"몸도 피곤한 데다가 수능 때문에 초조하기도 했는데, 그래도 쌤 믿고 열심히 따라갔지.",
"I was exhausted, and on top of that anxious about the college entrance exam, but I trusted my teacher and worked hard to keep up.",
"My body was tired, and on top of that I was also anxious because of the exam, but still, trusting the teacher, I followed along hard."
],
[
"수학쌤이 그때 34살이었는데 서울대 출신이었어.",
"My math teacher was 34 at the time, and he was a Seoul National University graduate."
],
[
"여자친구도 있었고 다음 해에 결혼할 예정이었거든.",
"He had a girlfriend, too, and they were planning to get married the next year."
],
[
"나는 그 사람이 진짜 개멋있고 대단하다고 생각했어.",
"I thought he was freaking cool and amazing.",
"I thought that that person was really super-cool and amazing."
],
[
"처음에는 그냥 존경하는 마음이었는데, 자꾸 보다 보니까 은근히 호감도 생기더라고.",
"At first I just respected him, but as I kept seeing him, I low-key started to like him, too.",
"At first it was just a feeling of respect, but as I kept seeing him, a liking also quietly grew, I found."
],
[
"근데 호감이 있다고 해서 진짜 사귀고 싶었던 건 아니야.",
"But just because I liked him doesn't mean I actually wanted to date him.",
"But just because there was a liking, it's not that I really wanted to date him."
],
[
"그냥 선생님으로서 멋있다고 생각했던 거지.",
"I just thought he was cool as a teacher."
],
[
"그때까지만 해도 그 사람이 나한테 그런 말을 할 거라는 건 진짜 상상도 못 했어.",
"Up until then, I never could have imagined he'd say something like that to me.",
"Even up to that time, that that person would say such words to me, I really couldn't even imagine."
],
[
"사실 내가 그 쌤을 그렇게 좋아했던 이유가 있긴 해.",
"Actually, there is a reason I liked that teacher so much."
],
[
"그때 내가 수학을 진짜 못했거든.",
"Back then, I was really bad at math, you see."
],
[
"다른 애들에 비해 진도도 느리고 자꾸 뒤처지는 느낌이었어.",
"Compared to the other kids, I was slow, and I kept feeling like I was falling behind.",
"Compared to other kids, my pace was slow too, and it felt like I kept falling behind."
],
[
"어려운 문제는 아예 풀 엄두도 안 났고.",
"I couldn't even bring myself to try the hard problems.",
"Hard problems, I didn't even have the nerve to solve at all."
],
[
"근데 쌤이 의외로 설명을 엄청 잘해주는 거야.",
"But surprisingly, he was really good at explaining things.",
"But the teacher, surprisingly, explained things really well (for me)."
],
[
"내가 이해 못 하면 이해할 때까지 몇 번이고 설명해 줬어.",
"If I didn't get it, he'd explain it again and again until I did."
],
[
"“지금 못한다고 너무 걱정하지 마. 계속 하다 보면 늘어.”",
"\"Don't worry too much just because you can't do it now. If you keep at it, you'll get better.\"",
"\"Don't worry too much saying you can't do it now. If you keep doing it, it improves.\""
],
[
"이런 말도 자주 해줬거든.",
"He often said things like that to me, too."
],
[
"그러다 보니까 나도 점점 자신감이 생기더라.",
"And as that went on, I slowly started to feel more confident.",
"As that kept happening, I too gradually got confidence, I found."
],
[
"혼자서는 절대 못 풀 것 같았던 문제도 결국 풀어냈어.",
"In the end, I even managed to solve problems I thought I could never solve on my own.",
"Even problems that seemed like I could never solve alone, I managed to solve in the end."
],
[
"와, 그때 진짜 개뿌듯했음ㅋㅋㅋ.",
"Wow, I was so freaking proud back then, lol."
],
[
"나를 잘 이끌어주는 사람이라고 생각했지.",
"I thought he was someone who really guided me well."
],
[
"쌤이 좀 무뚝뚝해 보이는 데다가 첫인상도 살짝 무서웠는데, 막상 알고 보니까 잘 챙겨주더라고.",
"He looked kind of gruff, and on top of that his first impression was a little scary, but once I actually got to know him, he really looked out for me.",
"The teacher looked a bit gruff, and on top of that the first impression was slightly scary too, but when it came to it, once I knew him, he looked after me well, I found."
],
[
"그래서 더 믿었던 것 같아.",
"I think that's why I trusted him even more."
],
[
"내가 그렇게 믿었던 사람이 나중에 그런 말을 할 줄 누가 알았겠냐고.",
"Who could've known that someone I trusted so much would later say something like that?",
"Who would have known that a person I trusted that much would later say such words, I'm saying."
],
[
"어느 날 밤이었어.",
"It was one night."
],
[
"수업이 끝나고 나는 다른 방에 남아서 혼자 공부하고 있었거든.",
"Class was over, and I'd stayed behind in another room, studying by myself."
],
[
"근데 쌤이 나한테 다가오더니 뜬금없이 따로 부르더라.",
"But the teacher came up to me and, out of nowhere, called me aside.",
"But the teacher came up to me and then randomly called me separately, I saw."
],
[
"“잠깐 나 좀 볼래?”",
"\"Can I see you for a minute?\"",
"\"Will you see me for a moment?\""
],
[
"그래서 별생각 없이 따라갔지.",
"So I followed him without thinking much of it."
],
[
"근데 갑자기 쌤이 나한테 이렇게 말하는 거야.",
"But then he suddenly said this to me."
],
[
"“나 너 진짜 좋아해.”",
"\"I really like you.\""
],
[
"너무 갑자기 훅 들어와서 순간 머리가 하얘졌어.",
"It came at me so suddenly that for a moment my mind went blank.",
"It came in so suddenly that for a moment my head went white."
],
[
"무슨 뜻인지도 모르겠고, 어떻게 반응해야 될지 감도 안 왔어.",
"I didn't even know what he meant, and I had no clue how to react.",
"I didn't even know what it meant, and I didn't even get a feel for how I should react."
],
[
"그래서 내가 물어봤지.",
"So I asked him."
],
[
"“네? 뭐라고요? 저 잘한다고 좋아하신다는 거예요?”",
"\"Sorry? What? You mean you like me because I'm doing well?\"",
"\"Yes? What did you say? You're saying you like me because I do well?\""
],
[
"내가 혹시 혼자 넘겨짚은 건가 싶었거든.",
"I thought maybe I was just jumping to conclusions on my own.",
"I thought, by any chance, was it that I jumped to conclusions alone."
],
[
"근데 쌤이 고개를 저으면서 그러더라.",
"But he shook his head and said,",
"But the teacher, shaking his head, said this, I saw."
],
[
"“아니, 그런 거 아니고. 나 너 진짜 진심으로 좋아해.”",
"\"No, it's not like that. I really, truly like you.\""
],
[
"와, 그 말 듣자마자 진짜 뇌 정지 옴.",
"Wow, the second I heard that, my brain just froze.",
"Wow, as soon as I heard those words, a brain freeze really came."
],
[
"순간 몸이 굳어 버렸어.",
"For a moment, my whole body froze.",
"For a moment, my body went completely stiff."
],
[
"그래서 내가 바로 그 자리에서 물어봤어.",
"So I asked him right then and there."
],
[
"“선생님, 내년에 결혼하신다면서요?”",
"\"Sir, I heard you're getting married next year, aren't you?\"",
"\"Teacher, you're getting married next year, I heard?\""
],
[
"근데 결혼할 사람이 있는데도 아무렇지도 않게 웃으면서 진심이라고 하는 거야.",
"But even though he had someone he was going to marry, he just smiled like it was nothing and said he meant it.",
"But even though there was a person to marry, smiling as if it were nothing, he said it was from his heart."
],
[
"그리고 뭐라고 했는지 알아?",
"And you know what he said?"
],
[
"“결혼은 꼭 사랑해서만 하는 게 아니야. 나이가 되면 그냥 하게 되는 경우도 있어.”",
"\"You don't only get married because you're in love. Sometimes you just end up doing it when you reach a certain age.\"",
"\"Marriage isn't something you do only because you love. There are also cases where, when the age comes, you just end up doing it.\""
],
[
"와… 그 말 듣는 순간 완전 현타 옴.",
"Wow... the moment I heard that, reality totally hit me.",
"Wow... the moment I heard those words, a total reality check came."
],
[
"처음에는 내가 뭔가 잘못 이해했나 싶었는데, 들으면 들을수록 어이가 없는 거야.",
"At first I thought maybe I'd misunderstood something, but the more I listened, the more ridiculous it got.",
"At first I thought maybe I understood something wrong, but the more I heard, the more absurd it was."
],
[
"아니, 아무리 나이가 차서 결혼한다고 해도 그렇지.",
"I mean, even if he was getting married just because he'd reached that age, come on.",
"No, even if (he) says (he's) getting married because his age had filled up, still (that's not right)."
],
[
"결혼할 사람까지 있는 사람이 고등학생한테 그런 말을 하는 게 맞아?",
"Is it okay for someone who's even engaged to say that to a high school student?",
"A person who even has someone to marry saying such words to a high schooler, is that right?"
],
[
"진짜 소름 돋더라.",
"It honestly gave me chills.",
"I really got goosebumps, I found."
],
[
"내가 존경했던 사람이 대놓고 그런 말을 하니까 너무 충격적이었어.",
"It was so shocking that someone I'd respected would say that so openly.",
"Because the person I respected said such words openly, it was so shocking."
],
[
"그동안 쌓였던 존경심이랑 호감이 한꺼번에 와르르 무너졌지.",
"All the respect and liking I'd built up came crashing down at once.",
"The respect and liking that had piled up all that time collapsed with a crash all at once."
],
[
"심지어 그 사람이 싫어지기까지 하더라.",
"I even started to dislike him.",
"It even got to the point that I came to dislike that person, I found."
],
[
"진짜 개에바였음.",
"It was seriously way too much.",
"It was really freaking over the top."
],
[
"솔직히 아무리 존경했던 사람이라도 그건 너무 지나쳤잖아.",
"Honestly, no matter how much I respected him, that went way too far, right?",
"Honestly, even if it's a person I respected, no matter how much, that went too far, you know."
],
[
"그 사람이 나한테 잘해줬다고 해서 그런 행동까지 봐줄 수 있는 건 아니니까.",
"Just because he was good to me doesn't mean I could let that kind of behavior slide.",
"Because just because that person treated me well, it's not that I can overlook even that kind of behavior."
],
[
"그래서 확실하게 선을 그어야겠다 싶었어.",
"So I felt I had to draw a clear line.",
"So I thought, I should draw the line clearly."
],
[
"더 이상 얘기 듣기도 싫어서 그날 바로 학원 때려치우고 연락도 끊었어.",
"I didn't even want to hear any more, so I quit the cram school that very day and cut off contact.",
"Because I didn't even want to hear any more talk, that day I quit the cram school right away and cut contact too."
],
[
"엄마한테도 무슨 일이 있었는지 다 말했는데, 엄마가 이유를 듣고 완전 난리 났지.",
"I told my mom everything that happened, too, and when she heard why, she totally lost it.",
"I told Mom too all about what happened, and Mom heard the reason and a total uproar broke out."
],
[
"엄마가 쌤한테 다시는 나한테 연락하지 말라고 경고했고, 또 연락하면 신고할 거라고 했어.",
"My mom warned him never to contact me again, and said she'd report him if he did.",
"Mom warned the teacher not to contact me ever again, and said that if he contacted me again, she would report him."
],
[
"그렇게 끝났어.",
"And that was the end of it.",
"It ended like that."
],
[
"며칠 뒤에 친한 친구한테도 그 얘기를 다 했거든.",
"A few days later, I told a close friend the whole story, too."
],
[
"혼자 계속 곱씹는 것보다 누군가한테 마음을 터놓는 게 나을 것 같았어.",
"I felt opening up to someone would be better than going over it again and again by myself.",
"Rather than chewing it over alone, opening my heart to someone seemed better."
],
[
"근데 친구 반응이 진짜 개웃겼음.",
"But my friend's reaction was freaking hilarious."
],
[
"친구: “야, 미친 거 아니야? 잠깐만. 그 쌤 결혼한다며?”",
"Friend: \"Hey, is he crazy? Wait. Isn't that teacher getting married?\"",
"Friend: \"Hey, isn't he crazy? Wait a sec. That teacher's getting married, you said?\""
],
[
"나: “그러니까 내 말이ㅋㅋㅋ.”",
"Me: \"That's exactly what I'm saying, lol.\""
],
[
"친구: “혹시 예전부터 너한테 간 보고 있었던 거 아니야?”",
"Friend: \"Maybe he'd been feeling you out for a while?\"",
"Friend: \"By any chance, wasn't he testing the waters with you from before?\""
],
[
"나: “몰라. 근데 그런 건 딱히 못 느꼈는데?”",
"Me: \"I don't know. But I didn't really notice anything like that.\""
],
[
"친구: “아니, 걔가 너를 너무 만만하게 본 거 아니냐고.”",
"Friend: \"No, I'm saying, didn't he think you'd be an easy target?\"",
"Friend: \"No, I'm asking, didn't that guy see you as too easy?\""
],
[
"친구가 나보다 더 빡쳐 가지고 당장 쌤한테 따지고 싶다고 하는 거야.",
"My friend was even angrier than I was and wanted to go confront the teacher right away.",
"My friend got more pissed off than me and was saying they wanted to go argue with the teacher right now."
],
[
"내가 괜히 혼자 넘겨짚는 걸 수도 있으니까 예전에 있었던 일까지 하나하나 의미 부여하고 싶지는 않았어.",
"I might just be jumping to conclusions on my own, so I didn't want to read meaning into every little thing from before.",
"Since it could be that I'm needlessly jumping to conclusions alone, I didn't want to give meaning one by one even to things that happened before."
],
[
"근데 친구랑 얘기하다 보니까 좀 걸리는 게 있긴 하더라.",
"But as I kept talking with my friend, a few things did start to nag at me.",
"But as I kept talking with my friend, there was something that caught (on my mind) a bit, I found."
],
[
"내가 그 사람을 너무 믿는 바람에 이상한 행동을 했어도 그냥 넘어갔을 수도 있겠다는 생각이 들었어.",
"It hit me that because I trusted him so much, I might have just let weird things slide.",
"The thought came that because I trusted that person too much, even if he did strange things, I might have just passed over them."
],
[
"친구가 마지막에 그러더라고.",
"At the end, my friend said this:",
"My friend said this at the end, I found."
],
[
"친구: “아무리 좋아하는 사람이라도 선 넘으면 바로 손절해야 돼. 상대방이 기분 나빠하더라도 니가 참을 필요는 없어.”",
"Friend: \"No matter how much you like someone, if they cross the line, cut them off right away. Even if they get upset, you don't have to put up with it.\"",
"Friend: \"Even if it's a person you like, no matter how much, if they cross the line, you have to cut them off right away. Even if the other person feels bad, there's no need for you to endure it.\""
],
[
"듣고 보니까 맞는 말이더라.",
"When I heard it, I realized my friend was right.",
"Having heard it, it was the right words, I found."
],
[
"근데 학원을 갑자기 그만둔 바람에 수학 공부가 좀 애매해졌어.",
"But because I quit the cram school so suddenly, my math studying was kind of up in the air.",
"But because I suddenly quit the cram school, math studying became a bit unclear."
],
[
"수능도 얼마 안 남았는데 새로운 학원 알아보려니까 너무 번거로운 거야.",
"The exam was coming up soon, and looking for a new cram school felt like such a hassle.",
"The exam didn't have much time left either, and trying to look into a new cram school was so troublesome."
],
[
"그렇다고 공부에 아예 손을 놓을 수도 없잖아.",
"But that doesn't mean I could just give up on studying completely, right?",
"Even so, I can't completely let go of studying either, you know."
],
[
"그래서 일단 다른 학원을 알아보기로 했지.",
"So for now, I decided to look for another cram school."
],
[
"처음에는 새로운 쌤한테 적응하는 것도 좀 힘들었어.",
"At first, even getting used to a new teacher was a bit hard."
],
[
"괜히 또 이상한 사람일까 봐 은근히 경계하게 되더라고.",
"I worried the new teacher might be another weird one, so I found myself quietly on guard.",
"Worried that it might be a strange person again for no reason, I came to be quietly wary, I found."
],
[
"근데 몇 번 수업을 들어 보고 나서야 좀 마음이 놓였어.",
"But it was only after taking a few classes that I could relax a little.",
"But only after trying a few classes did my mind settle a bit."
],
[
"생각해 보면 이상한 선생님 한 명 만났다고 해서 모든 선생님이 이상한 건 아니잖아.",
"If you think about it, just because I met one weird teacher doesn't mean all teachers are weird."
],
[
"그 일 때문에 다른 사람한테까지 선입견을 갖고 싶지는 않았어.",
"I didn't want that to give me prejudices about other people, too.",
"Because of that thing, I didn't want to have prejudice even toward other people."
],
[
"시간이 지나면서 그때 일도 조금씩 털어낼 수 있었고, 공부에 다시 집중하게 됐지.",
"As time went by, I was able to shake off what happened little by little, and I got back to focusing on studying."
],
[
"물론 완전히 잊어버린 건 아니야.",
"Of course, it's not like I've completely forgotten it."
],
[
"근데 뭐, 내가 잘못한 것도 아닌데 그 일 때문에 계속 스트레스받으면 나만 손해 보는 거잖아.",
"But hey, I didn't do anything wrong, so if I keep stressing over it, I'm the only one who loses out.",
"But well, it's not even that I did wrong, and if I keep getting stressed because of that, it's only me who loses, you know."
],
[
"가끔 SNS에 그 사람이 뜨는데, 지금은 결혼해서 애도 있고 평범하게 잘 사는 것처럼 보이더라고.",
"Sometimes he pops up on social media, and now he seems to be married with a kid, living a normal, happy life.",
"Sometimes that person shows up on social media, and now he got married, has a kid too, and looks like he's living well in an ordinary way, I saw."
],
[
"근데 그날 밤에 했던 말은 아직도 기억나.",
"But I still remember what he said that night."
],
[
"지금 와서 그때를 되돌아보면, 내가 그 사람을 너무 좋게만 봤던 것 같아.",
"Looking back on it now, I think I only ever saw the good in him.",
"Coming to now and looking back at that time, I think I saw that person only too positively."
],
[
"서울대 출신이고 수학을 잘 가르친다고 해서 인성까지 좋은 건 아닌데 말이야.",
"Just because he went to Seoul National University and taught math well doesn't mean he was a good person.",
"Just because he's a Seoul National University graduate and teaches math well, it's not that even his character is good, you know."
],
[
"그 일을 계기로 사람을 보는 시각도 좀 달라진 것 같아.",
"I think that experience changed how I see people a bit.",
"With that incident as a turning point, the way I see people also seems to have changed a bit."
],
[
"아무리 대단한 사람이라도 무조건 믿기보다는 어떤 사람인지 알아가면서 판단해야겠다는 생각이 들더라고.",
"I realized that no matter how impressive someone is, instead of trusting them blindly, I should get to know what kind of person they are and then judge.",
"The thought came that, even if it's a great person, rather than believing unconditionally, I should judge while getting to know what kind of person they are."
],
[
"지금도 가끔 그때 일을 곱씹어 보면 좀 씁쓸해.",
"Even now, when I go back over what happened, it leaves a bitter taste.",
"Even now, sometimes when I chew over what happened then, it's a bit bitter."
],
[
"내가 그렇게 대단하다고 믿었던 사람이 한순간에 완전히 다르게 보인 날이었으니까.",
"Because that was the day someone I'd believed was so amazing suddenly looked completely different.",
"Because it was the day the person I believed was so great looked completely different in one moment."
]
],
"w": [
[
"썰",
"a juicy true story (slang)"
],
[
"고3 (고등학교 3학년)",
"high school senior"
],
[
"쌤",
"teacher (casual, short for 선생님)"
],
[
"개-",
"super-, freaking (slang prefix)"
],
[
"학원",
"cram school, private academy"
],
[
"빡세다",
"really tough, intense (slang)"
],
[
"수능",
"Korean college entrance exam"
],
[
"초조하다",
"anxious, on edge"
],
[
"출신",
"graduate of, from"
],
[
"존경하다",
"to respect"
],
[
"호감",
"a liking, good feeling"
],
[
"은근히",
"subtly, low-key"
],
[
"사귀다",
"to date"
],
[
"뒤처지다",
"to fall behind"
],
[
"엄두가 안 나다",
"too daunting to even try"
],
[
"의외로",
"surprisingly"
],
[
"늘다",
"to improve"
],
[
"뿌듯하다",
"proud"
],
[
"이끌어주다",
"to guide"
],
[
"무뚝뚝하다",
"gruff, curt"
],
[
"챙겨주다",
"to look after"
],
[
"뜬금없이",
"out of the blue"
],
[
"훅 들어오다",
"to come at you out of nowhere"
],
[
"감도 안 오다",
"to have no clue"
],
[
"넘겨짚다",
"to jump to conclusions"
],
[
"뇌 정지",
"brain freeze, too shocked to think (slang)"
],
[
"굳다",
"to freeze, stiffen"
],
[
"현타",
"reality check (slang)"
],
[
"어이가 없다",
"ridiculous, absurd"
],
[
"나이가 차다",
"to reach marrying age"
],
[
"소름 돋다",
"to get chills"
],
[
"대놓고",
"openly"
],
[
"에바",
"too much, over the top (slang)"
],
[
"지나치다",
"to go too far"
],
[
"봐주다",
"to let something slide"
],
[
"선을 긋다",
"to draw a line"
],
[
"때려치우다",
"to quit (slang)"
],
[
"신고하다",
"to report (to the police)"
],
[
"곱씹다",
"to go over again and again"
],
[
"마음을 터놓다",
"to open up"
],
[
"간을 보다",
"to test the waters, feel someone out"
],
[
"만만하다",
"easy to push around"
],
[
"빡치다",
"to get pissed off (slang)"
],
[
"따지다",
"to confront, argue"
],
[
"걸리다",
"to bother, weigh on one's mind"
],
[
"손절하다",
"to cut someone off (slang)"
],
[
"애매하다",
"unclear, up in the air"
],
[
"번거롭다",
"a hassle"
],
[
"경계하다",
"to be on guard"
],
[
"선입견",
"prejudice"
],
[
"털어내다",
"to shake off"
],
[
"손해 보다",
"to lose out"
],
[
"인성",
"character, personality"
],
[
"계기",
"turning point"
],
[
"씁쓸하다",
"bitter"
]
],
"p": [
{
"e": "-다고 해서 -는 건 아니다 (just because ~ doesn't mean ~)",
"s": "근데 호감이 있다고 해서 진짜 사귀고 싶었던 건 아니야.",
"v": "9LbVN7vp4A8",
"r": 2
},
{
"e": "-다 보니까 (as I kept ~ing)",
"s": "처음에는 그냥 존경하는 마음이었는데, 자꾸 보다 보니까 은근히 호감도 생기더라고.",
"v": "mbSuRXc_Mnc",
"r": 3
},
{
"e": "-는 데다가 (on top of ~)",
"s": "몸도 피곤한 데다가 수능 때문에 초조하기도 했는데, 그래도 쌤 믿고 열심히 따라갔지.",
"v": "xY0KYSY8Ey4",
"r": 1
},
{
"e": "-는 바람에 (because ~, with a bad result)",
"s": "근데 학원을 갑자기 그만둔 바람에 수학 공부가 좀 애매해졌어.",
"v": "mbSuRXc_Mnc",
"r": 3
}
]
}
};
