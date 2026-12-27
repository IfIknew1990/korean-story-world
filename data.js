/* =====================================================================
   K-Storyteller Library — 데이터 파일 (이 파일 하나만 고치면 돼요)
   =====================================================================

   ■ 새 영상 추가: 아래 VIDEOS에서 그 영상이 들어 있는 유튜브 재생목록 칸을 찾아,
     videos: [ ... ] 안에 한 줄 복사해서 붙이고 고치기 (위에서 아래 순서대로 화면에 나와요)
       { title: "영상 제목", youtube: "https://youtu.be/xxxx", date: "2026-11-01" },
     - title: 유튜브 제목을 그대로 붙여 넣어요. 화면에는 앞뒤 반복 부분("Beginner Korean Shadowing |",
       "| S0001" 등)을 빼고 짧게 보여 주고, 번호(S022, EP1 등)는 작은 회색 글씨로 따로 보여 줘요
     - full: 긴 영상을 Part로 나눴을 때 그 Part 카드에 전체본 링크를 적으면 "Full version" 링크가 보여요: full: "https://youtu.be/xxxx",
     - youtube: 유튜브 공유 링크를 그대로 붙여 넣으면 돼요(주소 모양은 상관없어요)
     - date: 사이트에 새로 올린 날짜. 날짜를 적은 영상·책만 첫 화면 "Just added" 줄에 나와요
       (최근 날짜 순으로 8개). 예전 영상처럼 date가 없으면 그 줄에 안 나와요

   ■ 새 재생목록(칸) 추가: { section: ... } 덩어리 하나를 통째로 복사해서 붙이고 고치기
     - section: "story" = Story Videos / "shadowing" = Shadowing / "hangul" = Hangul
     - playlist: 유튜브 재생목록 이름 그대로. 탭에는 마지막 " | " 뒤 부분만 보여요
       (예: "Korean Shadowing | Beginner 2" → 탭 이름 "Beginner 2")
     - ko: 탭에 영어 아래 작게 보일 한글 이름(예: "초급 2"). 없어도 돼요

   ■ 새 책 에피소드 추가: EPISODES 맨 아래에 아래 덩어리를 복사해서 붙이고 고치기
     {
       book: "책 이름", level: "Beginner 1", episode: 2, title: "에피소드 제목(없어도 됨)",
       date: "2026-11-01",          // 올린 날짜. 7일 동안 "New" 표시가 붙고, 첫 화면 New 줄에도 나와요
       images: ["tina-2.png", "tina-3.png"],   // 1~2장. 첫째는 글 맨 위, 둘째는 이야기 중간
       en: "영어 제목(없어도 됨. 책 목록과 이야기 맨 위에 작게 나와요)",
       audio: "https://drive.google.com/file/d/xxxx/view?usp=sharing",   // 드라이브 공유 링크
       text: `
     첫 번째 문단.

     두 번째 문단. 문단 사이는 빈 줄 하나로 나눠요.
     `,
     },
     - 책 레벨: Beginner 1, Beginner 2, Beginner 3, Intermediate 1, Intermediate 2, Real-Life Korean 중 하나
     - 삽화: 그림 원본을 originals 폴더에 넣고 shrink-images.bat을 더블클릭하세요.
       images에는 원본 파일 이름을 그대로 적으면 돼요(예: "tina-2.png").
     - 둘째 그림을 원하는 곳(글 끝도 됨)에 넣고 싶으면 글 안에 [그림] 이라고 한 줄 적어요. 없으면 이야기 중간에 들어가요.
     - 오디오가 유튜브 영상이면: audio: "유튜브 링크", start: "2:15"  (그 시간부터 재생)
     - 반복 영상(유튜브 쉐도잉 영상) 버튼: repeatVideos: ["유튜브 링크", "유튜브 링크"],  (여러 개면 "Repeat video 1, 2"로 나란히. 링크가 없거나 빈 따옴표면 버튼이 안 보여요)
     - 오디오를 곧 올릴 예정이면 audio 대신 audioSoon: true, (그러면 "Audio coming soon" 칸이 보여요. 링크를 넣을 땐 이 줄을 지워요)
     - 오디오가 없으면 audio 줄을 지워요. 그러면 재생 창과 모드 버튼이 숨겨져요.
     - 글 안에 ` (백틱) 글자는 쓰지 마세요.
     - 본문 위 "Target structure" 안내 상자를 넣으려면 text 위에 아래 덩어리를 붙여요(없으면 상자가 안 나와요).
       banmal은 없어도 되고, 예문은 본문에 있는 문장 그대로 적어요.
       target: {
         title: "문형",
         banmal: "반말 문형",
         note: "영어 설명 한두 문장",
         verbs: ["가요 / 갔어요 (go / went)"],   // 동사 짝이 필요할 때만
         examples: [["본문 문장", "영어 뜻"], ["본문 문장", "영어 뜻"]],
       },

   ■ 이야기의 핵심 표현(연습 영상), 단어 목록, 번역은 reading.js 파일에 따로 있어요.
     없는 이야기는 그 부분만 안 나와요. 본문을 고치면 reading.js의 문장도 같이 고쳐요.

   ■ 영상이나 책이 하나도 없는 칸(탭)은 화면에 나오지 않아요.
   ===================================================================== */

var VIDEOS = [

  // ==================== Story Videos ====================
  { section: "story", playlist: "Learn Korean Through Stories | Beginner", ko: "초급", videos: [
    { title: "Beginner Korean Story | Peter Hates Bananas? EP1", youtube: "https://youtu.be/tPmjW4tIt5I", date: "2026-10-20" },
    { title: "Beginner Korean Story | A Gorilla Works at Starbucks? EP2", youtube: "https://youtu.be/zlph8Dxw7MM", date: "2026-10-20" },
  ]},
  // 새 공개 채널(Korean Teacher Hanssaem) 영상: 주오가 직접 시킨 예외(2026-12-20). 자동으로 늘리지 않아요.
  { section: "story", playlist: "Korean Teacher Hanssaem | Beginner 2", ko: "초급 2", videos: [
    { title: "At a Korean Convenience Store 🏪", youtube: "https://youtu.be/1DX9COCaIKE", date: "2026-12-20" },
    { title: "A Part-Time Job at a Café ☕", youtube: "https://youtu.be/ZZMtiLStQIY", date: "2026-12-27" },
  ]},

  // ==================== Shadowing ====================
  { section: "shadowing", playlist: "Korean Shadowing | Beginner 1 (old)", ko: "초급 1", videos: [
    { title: "S011-2 제리가 마트에서 키위를 많이 샀어요.", youtube: "https://youtu.be/SnzDwWsADNo" },
    { title: "S000-2 요코도 한국에 있어요?", youtube: "https://youtu.be/0B-YhjdRlWI" },
    { title: "S002-X 제리가 언제 일해요?", youtube: "https://youtu.be/5er8QsD3Fzw" },
    { title: "S002-4 제리가 매일 맥도날드에 가요", youtube: "https://youtu.be/KOGGMMWlXdo" },
    { title: "S003 너 이 버스를  타?", youtube: "https://youtu.be/QvcqGIyoKEw" },
    { title: "S003-1 오늘은 음악을 안 들었어", youtube: "https://youtu.be/0PDhWHAcjoQ" },
    { title: "S000 제리가 한국에 있어요", youtube: "https://youtu.be/j0WrUE7zo6c" },
    { title: "S000-1 제리가 지금 학교에 있어요.", youtube: "https://youtu.be/YEgfIudEQ60" },
    { title: "S001 제리가 사람이에요", youtube: "https://youtu.be/u0ddWsLXtsU" },
    { title: "S001-1 고릴라가 사람이 아니에요", youtube: "https://youtu.be/OHydusXOWWA" },
    { title: "S002-3 요코가 비건이에요", youtube: "https://youtu.be/vaacbII9KK4" },
    { title: "S002 요코가 레이디 가가랑 일요일에 맥도날드에서 일해요", youtube: "https://youtu.be/DfhUcsQuL-E" },
    { title: "S002-1  제리가 버거킹에서 일해요? 맥도날드에서 일해요?", youtube: "https://youtu.be/yOOXFUVmmx0" },
    { title: "S002-2  제리가 버거킹에서 일해요? 공부해요?", youtube: "https://youtu.be/DF56oSKsAf8" },
    { title: "S003-1 내가 매일 아침에 버스에서 음악을 듣잖아", youtube: "https://youtu.be/F0UEYuF6ngw" },
    { title: "수영을 배우고 싶어요 (Part 1/2)", youtube: "https://youtu.be/LT8BFWj3RgA", full: "https://youtu.be/1Yy8DJlV_4Y" },
    { title: "수영을 배우고 싶어요 (Part 2/2)", youtube: "https://youtu.be/5Xb6YVbz3zA", full: "https://youtu.be/1Yy8DJlV_4Y" },
    { title: "수고하셨습니다", youtube: "https://youtu.be/tS_TBmRu-ks" },
    { title: "S004 제리가     강아지가  있어요", youtube: "https://youtu.be/c1vUxwRw3m4" },
    { title: "오트밀이 없으면 뭐 먹어요", youtube: "https://youtu.be/Dlf_oYZ-CF4" },
    { title: "요코는 술을 많이 마셔도 다음 날 머리가 안 아파요", youtube: "https://youtu.be/EfVOH1XqaKM" },
    { title: "S004-1 제리가 강아지가 한 마리 있어요.", youtube: "https://youtu.be/tCrsDPc_iFE" },
    { title: "날씨가 좋으면 밖에서 요가를 해요", youtube: "https://youtu.be/gKX3FDtpTXM" },
    { title: "어제 아침에 날씨가 좋아서 제리가 밖에서 요가를 했어요", youtube: "https://youtu.be/DDl_W_waUZc" },
    { title: "민수가 지금 서울에 살아요 전에는 부산에 살았어요", youtube: "https://youtu.be/8FCa-GB_Qc4" },
    { title: "오늘 토요일이에요", youtube: "https://youtu.be/0KBCcjHUjOU" },
    { title: "티나가 고모 집에서 살아요 (Part 1/2)", youtube: "https://youtu.be/BQSi9yKcR24", full: "https://youtu.be/Y7-my-X0j-w" },
    { title: "티나가 고모 집에서 살아요 (Part 2/2)", youtube: "https://youtu.be/1uyrHo_GPY4", full: "https://youtu.be/Y7-my-X0j-w" },
    { title: "요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.", youtube: "https://youtu.be/QnVll_ZWJwM" },
    { title: "티나가 몇 시에 일어났어요 (Part 1/3)", youtube: "https://youtu.be/Kg5OaEwq6F0", full: "https://youtu.be/2XZJMZI9C2M" },
    { title: "티나가 몇 시에 일어났어요 (Part 2/3)", youtube: "https://youtu.be/BCePAVAxpu8", full: "https://youtu.be/2XZJMZI9C2M" },
    { title: "티나가 몇 시에 일어났어요 (Part 3/3)", youtube: "https://youtu.be/W4vVRS5oCGw", full: "https://youtu.be/2XZJMZI9C2M" },
    { title: "아, 배 아파", youtube: "https://youtu.be/jede514O3Yg" },
    { title: "제리가 주로 8시에 학교에 가요 (Part 1/2)", youtube: "https://youtu.be/w3W9819x3QU", full: "https://youtu.be/rztKRwsQdZw", date: "2026-11-11" },
    { title: "제리가 주로 8시에 학교에 가요 (Part 2/2)", youtube: "https://youtu.be/6JECx7mJ8vM", full: "https://youtu.be/rztKRwsQdZw", date: "2026-11-11" },
    { title: "제리가 온라인으로 한국어를 공부해요. (Part 1/2)", youtube: "https://youtu.be/Kt5DKCrK7YQ", full: "https://youtu.be/dOnlq7ucbQQ", date: "2026-11-11" },
    { title: "제리가 온라인으로 한국어를 공부해요. (Part 2/2)", youtube: "https://youtu.be/ZR1rDjxuXYc", full: "https://youtu.be/dOnlq7ucbQQ", date: "2026-11-11" },
    { title: "너 오늘도 게임할 거야? (Part 1/2)", youtube: "https://youtu.be/GCyvap6uT_E", full: "https://youtu.be/UvmqrS3ApRs", date: "2026-11-11" },
    { title: "너 오늘도 게임할 거야? (Part 2/2)", youtube: "https://youtu.be/A-NJNrQ8S1U", full: "https://youtu.be/UvmqrS3ApRs", date: "2026-11-11" },
    { title: "민수가 자고 있어요 (Part 1/2)", youtube: "https://youtu.be/p9KFjY8Mj2g", full: "https://youtu.be/SNMXROWVl0s", date: "2026-11-18" },
    { title: "민수가 자고 있어요 (Part 2/2)", youtube: "https://youtu.be/W3AriiGB8hU", full: "https://youtu.be/SNMXROWVl0s", date: "2026-11-18" },
    { title: "제리가 울고 있어요. (Part 1/2)", youtube: "https://youtu.be/P40_ef-SEjo", full: "https://youtu.be/p82QZWmL5Gw", date: "2026-11-18" },
    { title: "제리가 울고 있어요. (Part 2/2)", youtube: "https://youtu.be/LMqbZBAwR30", full: "https://youtu.be/p82QZWmL5Gw", date: "2026-11-18" },
    { title: "요코가 일요일에 일 안 해요.", youtube: "https://youtu.be/6kt6rTN8qMo", date: "2026-12-04" },
    { title: "9시에 스쿼트를 10번 해요", youtube: "https://youtu.be/8xUefbqpjV0", date: "2026-12-10" },
    { title: "제리가 버스로 마트에 가요 (-(으)로: by bus / by taxi)", youtube: "https://youtu.be/6ZTfqJe4fM0", date: "2026-12-11" },
  ]},
  { section: "shadowing", playlist: "Korean Shadowing | Beginner 2", ko: "초급 2", videos: [
    { title: "S018-1 제리는 미국 사람이고 토니는 영국사람이에요", youtube: "https://youtu.be/Y9QlQyF8bWg" },
    { title: "S022 제리는 강아지를 가지고 싶어해요 Audio only", youtube: "https://youtu.be/UC4a4QyhRwk" },
    { title: "S023 제리는 강아지를 사러 갔어요", youtube: "https://youtu.be/zoFsR02O5Yg" },
    { title: "간접화법", youtube: "https://youtu.be/w52HMaNf0b8" },
    { title: "간접화법 3", youtube: "https://youtu.be/puLLAeS_4SI" },
    { title: "간접화법 4", youtube: "https://youtu.be/_gM4JRbBXBA" },
    { title: "S022 제리는 강아지를 가지고 싶어해요 Part 1", youtube: "https://youtu.be/fvXfltW6y6w" },
    { title: "S022 제리는 강아지를 가지고 싶어해요 Part 2", youtube: "https://youtu.be/C1upUISb21Q" },
    { title: "S022 제리는 강아지를 가지고 싶어해요 Part 3", youtube: "https://youtu.be/8HNzPtbpY3k" },
    { title: "S024 제리는 한국말을 할 수 있어요", youtube: "https://youtu.be/8r6AmILfVjQ" },
    { title: "간접화법 5", youtube: "https://youtu.be/SEfQFY4nl90" },
    { title: "벌칙이 손목을 때리는 거 였어 (Part 1/3)", youtube: "https://youtu.be/dLfdER4Ci78", full: "https://youtu.be/uRtQ0Xvehog" },
    { title: "벌칙이 손목을 때리는 거 였어 (Part 2/3)", youtube: "https://youtu.be/ohWY36RqaLc", full: "https://youtu.be/uRtQ0Xvehog" },
    { title: "벌칙이 손목을 때리는 거 였어 (Part 3/3)", youtube: "https://youtu.be/ngPb-fhCbQ0", full: "https://youtu.be/uRtQ0Xvehog" },
    { title: "벌칙이 손목을 때리는 거 였어요 (Part 1/3)", youtube: "https://youtu.be/af7Br7K_2aY", full: "https://youtu.be/zDV5zTmAKBA" },
    { title: "벌칙이 손목을 때리는 거 였어요 (Part 2/3)", youtube: "https://youtu.be/sF1LR_4dgbw", full: "https://youtu.be/zDV5zTmAKBA" },
    { title: "벌칙이 손목을 때리는 거 였어요 (Part 3/3)", youtube: "https://youtu.be/iKiMIzUc2hE", full: "https://youtu.be/zDV5zTmAKBA" },
    { title: "어제 가족들이랑 다 같이 햄버거를 시켜서 먹었는데 엘리스가 또 햄버거를 다 안 먹고 남긴 거야", youtube: "https://youtu.be/yub5cU9E3oI" },
    { title: "오늘 제리가 가족들이랑 다 같이 햄버거를 시켜서 먹었어요 (Part 1/2)", youtube: "https://youtu.be/w2eP7BetU74", full: "https://youtu.be/6fgBL8GjgeQ" },
    { title: "오늘 제리가 가족들이랑 다 같이 햄버거를 시켜서 먹었어요 (Part 2/2)", youtube: "https://youtu.be/Bn5Lc6arPOc", full: "https://youtu.be/6fgBL8GjgeQ" },
    { title: "제리가 롯데월드에 가자고 했어요 (Indirect Speech: Story) (Part 1/2)", youtube: "https://youtu.be/sR-jg_UdeE0", full: "https://youtu.be/-WR5O1aksE8" },
    { title: "제리가 롯데월드에 가자고 했어요 (Indirect Speech: Story) (Part 2/2)", youtube: "https://youtu.be/Jue7_90Ygf8", full: "https://youtu.be/-WR5O1aksE8" },
    { title: "어제 나하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든 (Part 1/2)", youtube: "https://youtu.be/AZQy3P7cj8s", full: "https://youtu.be/EL0FAHmog2s" },
    { title: "어제 나하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든 (Part 2/2)", youtube: "https://youtu.be/LrBfm3ji3ks", full: "https://youtu.be/EL0FAHmog2s" },
    { title: "(반말) 어제가 생일이라서 강아지들한테 ‘강아지 쿠키’를 만들어 주고 싶었거든 (Part 1/2)", youtube: "https://youtu.be/9yz-8ANkN_k", full: "https://youtu.be/RELFnmDTdO0" },
    { title: "(반말) 어제가 생일이라서 강아지들한테 ‘강아지 쿠키’를 만들어 주고 싶었거든 (Part 2/2)", youtube: "https://youtu.be/I6X8mI4jDVY", full: "https://youtu.be/RELFnmDTdO0" },
    { title: "(존댓말) 어제가 생일이라서 강아지들한테 ‘강아지 쿠키’를 만들어 주고 싶었거든요 (Part 1/2)", youtube: "https://youtu.be/5f4tz92RdzQ", full: "https://youtu.be/f_zus_HmkDM" },
    { title: "(존댓말) 어제가 생일이라서 강아지들한테 ‘강아지 쿠키’를 만들어 주고 싶었거든요 (Part 2/2)", youtube: "https://youtu.be/yCi-S_xixqc", full: "https://youtu.be/f_zus_HmkDM" },
    { title: "제리가 강아지를 사고 싶어해요 (Part 1/2)", youtube: "https://youtu.be/kogBj4G9FQ0", full: "https://youtu.be/j8owXkzlmZw" },
    { title: "제리가 강아지를 사고 싶어해요 (Part 2/2)", youtube: "https://youtu.be/K2YFd6_PJeg", full: "https://youtu.be/j8owXkzlmZw" },
    { title: "민수가 오늘 저녁에 부산에 가야 돼요 (Part 1/2)", youtube: "https://youtu.be/_DeuGGtX_L4", full: "https://youtu.be/ofh9H4HdIzA" },
    { title: "민수가 오늘 저녁에 부산에 가야 돼요 (Part 2/2)", youtube: "https://youtu.be/NxXc3OfuPX8", full: "https://youtu.be/ofh9H4HdIzA" },
    { title: "이번에는 100kg 바벨을 들어봤는데 이번에는 너무 무겁더라구 (Part 1/2)", youtube: "https://youtu.be/1CyhVulrfbw", full: "https://youtu.be/A3gp6p15oaQ" },
    { title: "이번에는 100kg 바벨을 들어봤는데 이번에는 너무 무겁더라구 (Part 2/2)", youtube: "https://youtu.be/BsUXeNC7f-s", full: "https://youtu.be/A3gp6p15oaQ" },
    { title: "먹지 마 그거 상했어 (Part 1/2)", youtube: "https://youtu.be/sh3igBK8PUc", full: "https://youtu.be/5QM8y4Kia7M" },
    { title: "먹지 마 그거 상했어 (Part 2/2)", youtube: "https://youtu.be/FNbKMGDWTgQ", full: "https://youtu.be/5QM8y4Kia7M" },
    { title: "S023 new 제리가 강아지를 사러 갔어요 (Part 1/3)", youtube: "https://youtu.be/wg41exRazmc", full: "https://youtu.be/Xbw441soIzU" },
    { title: "S023 new 제리가 강아지를 사러 갔어요 (Part 2/3)", youtube: "https://youtu.be/laytI8g17uQ", full: "https://youtu.be/Xbw441soIzU" },
    { title: "S023 new 제리가 강아지를 사러 갔어요 (Part 3/3)", youtube: "https://youtu.be/UKn1QfgdlsY", full: "https://youtu.be/Xbw441soIzU" },
    { title: "제리가 반바지를 입고 나갔어요 (Part 1/2)", youtube: "https://youtu.be/xhRbtgQQocE", full: "https://youtu.be/t8JmTWejN3o", date: "2026-10-26" },
    { title: "제리가 반바지를 입고 나갔어요 (Part 2/2)", youtube: "https://youtu.be/6xSGu73y4W0", full: "https://youtu.be/t8JmTWejN3o", date: "2026-10-26" },
    { title: "돈이 2천원 밖에 없었어요 (Part 1/2)", youtube: "https://youtu.be/N0S2GY1TdA0", full: "https://youtu.be/0bjJatCxJWM" },
    { title: "돈이 2천원 밖에 없었어요 (Part 2/2)", youtube: "https://youtu.be/N6j-Pzt703g", full: "https://youtu.be/0bjJatCxJWM" },
    { title: "민수가 오늘 아침을 조금밖에 안 먹었어요 (Part 1/2)", youtube: "https://youtu.be/XlV9SaarDqI", full: "https://youtu.be/2qX2iZCCe1M" },
    { title: "민수가 오늘 아침을 조금밖에 안 먹었어요 (Part 2/2)", youtube: "https://youtu.be/FPVQ7IgeTIo", full: "https://youtu.be/2qX2iZCCe1M" },
    { title: "토니가 직업이 의사예요 (Part 1/2)", youtube: "https://youtu.be/OxHw2JDoNhE", full: "https://youtu.be/8JIhoPqQo_g" },
    { title: "토니가 직업이 의사예요 (Part 2/2)", youtube: "https://youtu.be/hMSDFcL8cKQ", full: "https://youtu.be/8JIhoPqQo_g" },
    { title: "제리 할아버지가 담배를 끊기로 했어요 (Part 1/2)", youtube: "https://youtu.be/gZjAcxq6fkc", full: "https://youtu.be/X8bAik9LpnE" },
    { title: "제리 할아버지가 담배를 끊기로 했어요 (Part 2/2)", youtube: "https://youtu.be/2-1Dyagoneg", full: "https://youtu.be/X8bAik9LpnE" },
    { title: "\"가자\" → \"가자고 했어요\" (Indirect Speech: Practice) (Part 1/2)", youtube: "https://youtu.be/xpm_HzDTTQE", full: "https://youtu.be/59w1dyTxdqg" },
    { title: "\"가자\" → \"가자고 했어요\" (Indirect Speech: Practice) (Part 2/2)", youtube: "https://youtu.be/9HvmxUk51-w", full: "https://youtu.be/59w1dyTxdqg" },
    { title: "제리가 오늘 비가 오는데 밖에서 축구를 해서 옷이 다 젖었어요. (Part 1/3)", youtube: "https://youtu.be/sBc2PkX43as", full: "https://youtu.be/kP6PqxpOmfA" },
    { title: "제리가 오늘 비가 오는데 밖에서 축구를 해서 옷이 다 젖었어요. (Part 2/3)", youtube: "https://youtu.be/7vKKp75ZyJo", full: "https://youtu.be/kP6PqxpOmfA" },
    { title: "제리가 오늘 비가 오는데 밖에서 축구를 해서 옷이 다 젖었어요. (Part 3/3)", youtube: "https://youtu.be/B73MR10KLTs", full: "https://youtu.be/kP6PqxpOmfA" },
    { title: "제리가 제일 좋아하는 음식은 돈까스예요. (Part 1/2)", youtube: "https://youtu.be/7ldWwj5E1YY", full: "https://youtu.be/Tt_oNk8LuPk" },
    { title: "제리가 제일 좋아하는 음식은 돈까스예요. (Part 2/2)", youtube: "https://youtu.be/zw-uyOuu3tM", full: "https://youtu.be/Tt_oNk8LuPk" },
    { title: "미주가 배가 아파서 엄마가 미주를 병원에 데리고 갔어요. (Part 1/3)", youtube: "https://youtu.be/vYRWNff9teY", full: "https://youtu.be/s3U9-j2fl3s" },
    { title: "미주가 배가 아파서 엄마가 미주를 병원에 데리고 갔어요. (Part 2/3)", youtube: "https://youtu.be/lOjLx-A-yoQ", full: "https://youtu.be/s3U9-j2fl3s" },
    { title: "미주가 배가 아파서 엄마가 미주를 병원에 데리고 갔어요. (Part 3/3)", youtube: "https://youtu.be/1v-arM6fR5E", full: "https://youtu.be/s3U9-j2fl3s" },
    { title: "뭐 하려고? (Part 1/2)", youtube: "https://youtu.be/X1aqetTA-no", full: "https://youtu.be/I-8nxp6h2kY" },
    { title: "뭐 하려고? (Part 2/2)", youtube: "https://youtu.be/YPc1ifswrjY", full: "https://youtu.be/I-8nxp6h2kY" },
    { title: "미주가 강아지를 집에 데리고 왔어요 (Part 1/2)", youtube: "https://youtu.be/bIJGyZ1Wo7I", full: "https://youtu.be/ep6u4ypk3N4", date: "2026-10-26" },
    { title: "미주가 강아지를 집에 데리고 왔어요 (Part 2/2)", youtube: "https://youtu.be/QlO1iR3mZqk", full: "https://youtu.be/ep6u4ypk3N4", date: "2026-10-26" },
    { title: "민수가 공부를 잘 못해요. ( 그렇지만) 서울 대학교에 가고 싶어해요. (Part 1/2)", youtube: "https://youtu.be/yWQLsaF0bDM", full: "https://youtu.be/51PYqobRMB4", date: "2026-10-26" },
    { title: "민수가 공부를 잘 못해요. ( 그렇지만) 서울 대학교에 가고 싶어해요. (Part 2/2)", youtube: "https://youtu.be/q0dKxL6f6xQ", full: "https://youtu.be/51PYqobRMB4", date: "2026-10-26" },
    { title: "태형이하고 민주가 강아지를 주인한테 데려다 줬어요.", youtube: "https://youtu.be/nS9T5G3mznQ", date: "2026-10-26" },
    { title: "이 사람이 지금 앉아서 물을 마시고 있어요 (Part 1/2)", youtube: "https://youtu.be/9iJdLYkginI", full: "https://youtu.be/YdADhVvJGkg", date: "2026-10-27" },
    { title: "이 사람이 지금 앉아서 물을 마시고 있어요 (Part 2/2)", youtube: "https://youtu.be/9ea6IqfX-i0", full: "https://youtu.be/YdADhVvJGkg", date: "2026-10-27" },
    { title: "민수가 수영을 할 수 있어요 (Part 1/2)", youtube: "https://youtu.be/JgfK_Ygj4RM", full: "https://youtu.be/APyeZiKEfaM", date: "2026-10-27" },
    { title: "민수가 수영을 할 수 있어요 (Part 2/2)", youtube: "https://youtu.be/MFMBDTplvnc", full: "https://youtu.be/APyeZiKEfaM", date: "2026-10-27" },
    { title: "민수가 바벨을 10kg에서 100kg으로 바꿨어요 (Part 1/2)", youtube: "https://youtu.be/9KhHCEkZ8w0", full: "https://youtu.be/4XkidYDgFxQ", date: "2026-10-27" },
    { title: "민수가 바벨을 10kg에서 100kg으로 바꿨어요 (Part 2/2)", youtube: "https://youtu.be/c9pcKUFy2Fo", full: "https://youtu.be/4XkidYDgFxQ", date: "2026-10-27" },
    { title: "제리가 보통 안경을 끼고 학교에 가요 (Part 1/2)", youtube: "https://youtu.be/EGwKoVR9xYk", full: "https://youtu.be/1EX2R9IzAjM", date: "2026-10-27" },
    { title: "제리가 보통 안경을 끼고 학교에 가요 (Part 2/2)", youtube: "https://youtu.be/piWT52mEQyY", full: "https://youtu.be/1EX2R9IzAjM", date: "2026-10-27" },
    { title: "민수가 그 킬러를 죽이려고 킬러가 됐어요. (Part 1/3)", youtube: "https://youtu.be/F7KtHWaxHGU", full: "https://youtu.be/J7RrbkxQkuo", date: "2026-10-29" },
    { title: "민수가 그 킬러를 죽이려고 킬러가 됐어요. (Part 2/3)", youtube: "https://youtu.be/pWHtFJ4xiBo", full: "https://youtu.be/J7RrbkxQkuo", date: "2026-10-29" },
    { title: "민수가 그 킬러를 죽이려고 킬러가 됐어요. (Part 3/3)", youtube: "https://youtu.be/ywdoBDugBBA", full: "https://youtu.be/J7RrbkxQkuo", date: "2026-10-29" },
    { title: "미나가 너무 당황했어요. 그렇지만 재빨리 \"죄송합니다\"라고 했어요 (Part 1/2)", youtube: "https://youtu.be/XG2E-jgaxEE", full: "https://youtu.be/qo-JE7awjIY", date: "2026-11-01" },
    { title: "미나가 너무 당황했어요. 그렇지만 재빨리 \"죄송합니다\"라고 했어요 (Part 2/2)", youtube: "https://youtu.be/Jvqwez3OOM0", full: "https://youtu.be/qo-JE7awjIY", date: "2026-11-01" },
    { title: "이 옷이 저한테 안 맞는 것 같아요 (Part 1/2)", youtube: "https://youtu.be/pdQHHzprOVQ", full: "https://youtu.be/2Srsg75XAbQ", date: "2026-11-03" },
    { title: "이 옷이 저한테 안 맞는 것 같아요 (Part 2/2)", youtube: "https://youtu.be/htSwcCMuqKo", full: "https://youtu.be/2Srsg75XAbQ", date: "2026-11-03" },
    { title: "이 사람이 남자인 것 같아요", youtube: "https://youtu.be/HEeWDDJFCp8", date: "2026-11-03" },
    { title: "민지가 여동생을 매일 학교에 데려다 줘요. (Part 1/2)", youtube: "https://youtu.be/cWkDSyMrsZM", full: "https://youtu.be/x2JCPYQIu1M", date: "2026-11-09" },
    { title: "민지가 여동생을 매일 학교에 데려다 줘요. (Part 2/2)", youtube: "https://youtu.be/ErEIh6IRNTI", full: "https://youtu.be/x2JCPYQIu1M", date: "2026-11-09" },
    { title: "아기가 배가 고픈 것 같아요 (Part 1/2)", youtube: "https://youtu.be/NefAkDv8NCk", full: "https://youtu.be/trw1cgzgOP0", date: "2026-11-12" },
    { title: "아기가 배가 고픈 것 같아요 (Part 2/2)", youtube: "https://youtu.be/xQyJdUVTqDw", full: "https://youtu.be/trw1cgzgOP0", date: "2026-11-12" },
    { title: "뭐 / 어디 / 누구 / 언제 – what? or something?", youtube: "https://youtu.be/Kk2i3eljgzU", date: "2026-12-01" },
    { title: "이거 좀 비싸지 않아?", youtube: "https://youtu.be/8vBV5JDf2aQ", date: "2026-12-04" },
    { title: "수지는 햄버거를 좋아하는데, 민수는 좋아하지 않아요.", youtube: "https://youtu.be/sU3VBiHysr4", date: "2026-12-04" },
    { title: "귀신 (Ghost) 1", youtube: "https://youtu.be/3XLFfgzyYEM", full: "https://youtu.be/gOATjVCwjSw", date: "2026-12-05" },
    { title: "귀신 (Ghost) 2", youtube: "https://youtu.be/Af8cE64LRh8", full: "https://youtu.be/gOATjVCwjSw", date: "2026-12-05" },
    { title: "귀신 (Ghost) 3", youtube: "https://youtu.be/seQingsuKKc", full: "https://youtu.be/gOATjVCwjSw", date: "2026-12-05" },
    { title: "귀신 (Ghost) 4", youtube: "https://youtu.be/wERstAnv2s0", full: "https://youtu.be/gOATjVCwjSw", date: "2026-12-05" },
    { title: "귀신 (Ghost) 5", youtube: "https://youtu.be/M0q4pf8qH0E", full: "https://youtu.be/GlA22-wRdYA", date: "2026-12-05" },
    { title: "귀신 (Ghost) 6", youtube: "https://youtu.be/lFWq-q9x5TI", full: "https://youtu.be/GlA22-wRdYA", date: "2026-12-05" },
    { title: "귀신 (Ghost) 7", youtube: "https://youtu.be/_1hrLq5mygk", full: "https://youtu.be/GlA22-wRdYA", date: "2026-12-05" },
    { title: "귀신 (Ghost) 8", youtube: "https://youtu.be/BO1kS1nceV0", full: "https://youtu.be/GlA22-wRdYA", date: "2026-12-05" },
    { title: "아기1 (내가 기저귀 갈게)", youtube: "https://youtu.be/cyY6hAlqpM8", date: "2026-12-10" },
    { title: "아기2 (아기 분유 먹이셨어요?)", youtube: "https://youtu.be/Y-7K6kCBctQ", date: "2026-12-10" },
    { title: "아기3 (아기 좀 재워 줄래?)", youtube: "https://youtu.be/GXWZAixfEfE", date: "2026-12-10" },
    { title: "아기4 (내가 아기 안을게)", youtube: "https://youtu.be/LtprBX7ypbs", date: "2026-12-10" },
    { title: "아기5 (아기 씻기셨어요?)", youtube: "https://youtu.be/7QBDxKXfXLI", date: "2026-12-10" },
    { title: "아기6 (아기 옷 좀 입혀 줄래?)", youtube: "https://youtu.be/vpWXYeB_dbo", date: "2026-12-10" },
    { title: "아버지, 창문 좀 열까요? (-(으)ㄹ까요 / -아/어 줄래?)", youtube: "https://youtu.be/IFO2GDggtic", date: "2026-12-11" },
    { title: "이사 오신 지 얼마나 됐어요?", youtube: "https://youtu.be/3V5WgKSalLU", date: "2026-12-18" },
    { title: "주말에 뭐 하고 시간 보내요?", youtube: "https://youtu.be/jZWKwUhngag", date: "2026-12-18" },
    { title: "전에는 수업을 들었는데, 이제는 혼자 해요.", youtube: "https://youtu.be/NflTiZxgzuc", date: "2026-12-18" },
    { title: "제리가 요즘에도 아버지랑 일해요?", youtube: "https://youtu.be/4AqhmEnFDig", date: "2026-12-18" },
    { title: "커피숍에 뭐 하러 갔어요?", youtube: "https://youtu.be/RhpKtcqKee0", date: "2026-12-19" },
    { title: "S023 new 제리가 강아지를 사러 갔어요 (Part 3/3)", youtube: "https://youtu.be/UKn1QfgdlsY", full: "https://youtu.be/Xbw441soIzU", date: "2026-12-25" },
    { title: "제리와 티나의 식당 대화", youtube: "https://youtu.be/9A1Rqou_wMw", date: "2026-12-28" },
  ]},
  { section: "shadowing", playlist: "Korean Shadowing | Beginner 3", ko: "초급 3", videos: [
    { title: "토니가 배고프다고 빵집에 가자는 거야", youtube: "https://youtu.be/tPYKTtj2vcM" },
    { title: "토니가 배고프다고 빵집에 가자는 거예요", youtube: "https://youtu.be/6C2cyqF93mY" },
    { title: "헤어지자는 말이야 (Part 1/3)", youtube: "https://youtu.be/qQyOSsu02p8", full: "https://youtu.be/yrc7Arrtie4" },
    { title: "헤어지자는 말이야 (Part 2/3)", youtube: "https://youtu.be/d0l64Wy4r-4", full: "https://youtu.be/yrc7Arrtie4" },
    { title: "헤어지자는 말이야 (Part 3/3)", youtube: "https://youtu.be/mGaQQQSx5lw", full: "https://youtu.be/yrc7Arrtie4" },
    { title: "내가 이제 그만하자고 하니까 무슨 말이냐고 묻는 거야.", youtube: "https://youtu.be/rjdRDbSmaL8" },
    { title: "어머님, 이거 좀 도와주세요", youtube: "https://youtu.be/ARsxQtxl3UU" },
    // ↓ "Long Repetition" 재생목록에서 이 칸으로 옮긴 영상 (재생목록 순서 그대로)
    { title: "S043   내일 일찍 일어나야 돼요", youtube: "https://youtu.be/7gy7KhXBPSw" },
    { title: "S042    맛있는 거 먹는 거 좋아해?", youtube: "https://youtu.be/bVvi0XwCLHo" },
    { title: "S041  이거 니 거야?", youtube: "https://youtu.be/pmNeZp0IpU8" },
    { title: "S040 제리가 앉을 수 있게 아버지가 가방을 뒷자석으로 옮겼어요", youtube: "https://youtu.be/xZN67cYyIQs" },
    { title: "S039  제리는 보통 아침을 먹기 전에 이를 닦아요", youtube: "https://youtu.be/Nf6aZajSBso" },
    { title: "S038 민수야 오늘 비 올지도 모르니까 우산 세 개만 챙겨", youtube: "https://youtu.be/U2Pu4lcsTOU" },
    { title: "S037 배우는 연기를 잘 해야 돼요.", youtube: "https://youtu.be/z17MG6ybAbk" },
    { title: "S036 너 하루에 몇 시간 자?", youtube: "https://youtu.be/jVHxXAHvwM4" },
    { title: "S035 제리가 매일 15번 버스를 타고 학교에 가요", youtube: "https://youtu.be/t4aILpXaFOU" },
    { title: "S034 어제 공원에서 2시간 동안 걸었어요", youtube: "https://youtu.be/TTitkxebJ8k" },
    { title: "S033 제리가 캠핑을 가기로 했어요", youtube: "https://youtu.be/x4dKLKf7Is0" },
    { title: "S031 제리는 오늘 비가 오는데 밖에서 축구를 해서 제리옷이 다 젖었어요", youtube: "https://youtu.be/F9JEuWN_z9s" },
    { title: "S030 티나는 전에 비건이 아니었어요", youtube: "https://youtu.be/j4WAE5YFzm8" },
    { title: "S029 현빈은 주인공이어서 사랑의 불시착에 많이 나와요", youtube: "https://youtu.be/WmLcvubxwP8" },
    { title: "S028 누나, 내가 마시던 우유 못 봤어", youtube: "https://youtu.be/xKY9tm_v1yg" },
    { title: "S027 어렸을 때 자주 가던 식당 이름이 기억이 안나요", youtube: "https://youtu.be/dhf7yD2Z1so" },
    { title: "S026 제가 제일 좋아하는 한국 음식은 떡볶이예요", youtube: "https://youtu.be/CmU6RSyK35A" },
    { title: "S025 삼성 핸드폰이 있어야 삼성 페이를 쓸 수 있어요", youtube: "https://youtu.be/XqqpZi0Ee1c" },
    { title: "간접화법 2 Amended", youtube: "https://youtu.be/KlmRMcPgBco" },
    // ↓ 새로 추가한 영상
    { title: "비가 와서 그런지 파전이 더 맛있었어요", youtube: "https://youtu.be/My0sj9RZ5g4", date: "2026-10-20" },
    { title: "이 집 파전은 좀 비싸기는 한데 맛있어.", youtube: "https://youtu.be/y1BBV_Y5ZUY", date: "2026-10-20" },
    { title: "아니거든, 바삭하거든! (Part 1/2)", youtube: "https://youtu.be/kBM6jubkgys", full: "https://youtu.be/qIqn167HrEs", date: "2026-10-26" },
    { title: "아니거든, 바삭하거든! (Part 2/2)", youtube: "https://youtu.be/_WGhGcOhUEI", full: "https://youtu.be/qIqn167HrEs", date: "2026-10-26" },
    { title: "토를 하고 나니까 속이 좀 시원해졌어요 (Part 1/2)", youtube: "https://youtu.be/hoAuivIm5Jk", full: "https://youtu.be/oHG9oL6wS6g", date: "2026-10-31" },
    { title: "토를 하고 나니까 속이 좀 시원해졌어요 (Part 2/2)", youtube: "https://youtu.be/7ATCg2jnxRY", full: "https://youtu.be/oHG9oL6wS6g", date: "2026-10-31" },
    { title: "맞아, 그래도 여기가 맛있긴 해 (Part 1/3)", youtube: "https://youtu.be/qtZ_XT8PRCk", full: "https://youtu.be/FlwgbeQA-Eg", date: "2026-11-11" },
    { title: "맞아, 그래도 여기가 맛있긴 해 (Part 2/3)", youtube: "https://youtu.be/MCAeHIEjtgY", full: "https://youtu.be/FlwgbeQA-Eg", date: "2026-11-11" },
    { title: "맞아, 그래도 여기가 맛있긴 해 (Part 3/3)", youtube: "https://youtu.be/ygTOeFbCDb8", full: "https://youtu.be/FlwgbeQA-Eg", date: "2026-11-11" },
    { title: "아무나 / 아무도 – 토니의 소개팅 (Part 1/2)", youtube: "https://youtu.be/yL0xlupXIAg", full: "https://youtu.be/KvFmBMwAuQQ", date: "2026-11-27" },
    { title: "아무나 / 아무도 – 토니의 소개팅 (Part 2/2)", youtube: "https://youtu.be/DG0VDVmcP7E", full: "https://youtu.be/KvFmBMwAuQQ", date: "2026-11-27" },
    { title: "\"아니거든, 바삭하거든\" 막 이러는 거야.", youtube: "https://youtu.be/RXziWx__0AM", date: "2026-12-03" },
    { title: "하면 할수록 재미있어", youtube: "https://youtu.be/47vHnJ25CTQ", date: "2026-12-05" },
    { title: "많으면 많을수록 좋아", youtube: "https://youtu.be/3LkCSpr0cls", date: "2026-12-05" },
    { title: "아픈 지 얼마나 됐어?", youtube: "https://youtu.be/jns1izVQNxQ", date: "2026-12-08" },
  ]},
  { section: "shadowing", playlist: "Korean Shadowing | Intermediate", ko: "중급", videos: [
    { title: "너 요즘에 소개팅녀랑 잘 되가냐?", youtube: "https://youtu.be/momhd8AzhW0" },
    { title: "한 번도 돈을 안 내는 거야 (Part 1/3)", youtube: "https://youtu.be/GUfca0jK-cA", full: "https://youtu.be/VvdpMBLnkAI" },
    { title: "한 번도 돈을 안 내는 거야 (Part 2/3)", youtube: "https://youtu.be/QICEWy4UsRI", full: "https://youtu.be/VvdpMBLnkAI" },
    { title: "한 번도 돈을 안 내는 거야 (Part 3/3)", youtube: "https://youtu.be/nx4_rf1gp4g", full: "https://youtu.be/VvdpMBLnkAI" },
    { title: "나 목요일에 민수랑 모모코랑 영화 보러 다녀왔거든", youtube: "https://youtu.be/IZda9ebomtQ" },
    { title: "키오스크에서 표 사려고 하는데, 좋은 자리는 이미 다 팔렸더라구", youtube: "https://youtu.be/rsnrmAJMlP0" },
    { title: "민수가 젤 좋아하는 영화라고도 말하고 염정아랑 문근영 같은 유명한 배우들도 나온다고도 말해서 좀 기대감이 생겼어 (Part 1/4)", youtube: "https://youtu.be/7oJZvWrJYyo", full: "https://youtu.be/C0F8A9XZf-0" },
    { title: "민수가 젤 좋아하는 영화라고도 말하고 염정아랑 문근영 같은 유명한 배우들도 나온다고도 말해서 좀 기대감이 생겼어 (Part 2/4)", youtube: "https://youtu.be/AZgd5G3YNLg", full: "https://youtu.be/C0F8A9XZf-0" },
    { title: "민수가 젤 좋아하는 영화라고도 말하고 염정아랑 문근영 같은 유명한 배우들도 나온다고도 말해서 좀 기대감이 생겼어 (Part 3/4)", youtube: "https://youtu.be/MOG9bBdz4Ik", full: "https://youtu.be/C0F8A9XZf-0" },
    { title: "민수가 젤 좋아하는 영화라고도 말하고 염정아랑 문근영 같은 유명한 배우들도 나온다고도 말해서 좀 기대감이 생겼어 (Part 4/4)", youtube: "https://youtu.be/A2YDpJ89nNw", full: "https://youtu.be/C0F8A9XZf-0" },
    // ↓ "Long Repetition" 재생목록에서 이 칸으로 옮긴 영상 (재생목록 순서 그대로)
    { title: "서울에 맛집 좀 추천해 주세요.", youtube: "https://youtu.be/Mxh4MnC2mcU" },
    { title: "준호야 오랜만이야", youtube: "https://youtu.be/6JHuBziWL-k" },
    { title: "야, 햄버거가 당기는데땡기는데, 롯데리아 갈래", youtube: "https://youtu.be/WVjU24paufA" },
    { title: "골목 국밥집 (The Alley Gukbap Place) 1 | 거기 보기보다 맛있더라고 (Part 1/2)", youtube: "https://youtu.be/4LTAjZrG6aE", full: "https://youtu.be/CECZnSE7H6U", date: "2026-11-15" },
    { title: "골목 국밥집 (The Alley Gukbap Place) 1 | 거기 보기보다 맛있더라고 (Part 2/2)", youtube: "https://youtu.be/pPwzNgQ-Nrg", full: "https://youtu.be/CECZnSE7H6U", date: "2026-11-15" },
    { title: "골목 국밥집 (The Alley Gukbap Place) 2 | 은근히 괜찮더라고 (Part 1/2)", youtube: "https://youtu.be/JlHzzNUCADI", full: "https://youtu.be/m5TNCI5RXsI", date: "2026-11-16" },
    { title: "골목 국밥집 (The Alley Gukbap Place) 2 | 은근히 괜찮더라고 (Part 2/2)", youtube: "https://youtu.be/3QlQ7xNaqkk", full: "https://youtu.be/m5TNCI5RXsI", date: "2026-11-16" },
    { title: "서울대 출신이고 수학을 잘 가르친다고 해서 인성까지 좋은 건 아닌데 말이야", youtube: "https://youtu.be/9LbVN7vp4A8", date: "2026-12-25" },
    { title: "처음에는 그냥 존경하는 마음이었는데, 자꾸 보다 보니까 은근히 호감도 생기더라고", youtube: "https://youtu.be/mbSuRXc_Mnc", date: "2026-12-25" },
    { title: "내가 평생 크레이프만 먹고 살 수 있을 정도로 크레이프를 좋아해", youtube: "https://youtu.be/xY0KYSY8Ey4", date: "2026-12-26" },
  ]},
  { section: "shadowing", playlist: "Beginner Korean Shadowing | Series 1", ko: "시리즈 1", videos: [
    { title: "Beginner Korean Shadowing | Where Is Jerry? | S0001", youtube: "https://youtu.be/zUzSxWer1bw", date: "2026-10-20" },
    { title: "Beginner Korean Shadowing | Jerry Is at School | S0002", youtube: "https://youtu.be/I1SaaJyJJL0", date: "2026-10-20" },
    { title: "Beginner Korean Shadowing | Do You Like Coffee? | S0003", youtube: "https://youtu.be/GwCR2M6txvc", date: "2026-10-20" },
    { title: "Beginner Korean Shadowing | Do You Eat Kimchi? | S0004", youtube: "https://youtu.be/OC-3qYe1lhY", date: "2026-10-20" },
  ]},
  { section: "shadowing", playlist: "Korean Shadowing | Sentence Endings", ko: "문장 종결 어미", videos: [
    { title: "F001 먹을래?", youtube: "https://youtu.be/U3QPfe8c-So" },
    { title: "F002 우리 내일 영화 볼까", youtube: "https://youtu.be/bosuXygZUYU" },
    { title: "F003  거든 /  잖아 반말", youtube: "https://youtu.be/VqglPFATXxM" },
    { title: "F004  거든요  잖아요 존댓말", youtube: "https://youtu.be/zsbY6KNjdhg" },
    { title: "여기요 주문할게요 (Part 1/3)", youtube: "https://youtu.be/5z03JktHJT8", full: "https://youtu.be/IsCthFcIx00", date: "2026-11-20" },
    { title: "여기요 주문할게요 (Part 2/3)", youtube: "https://youtu.be/WZqrpOq2pn4", full: "https://youtu.be/IsCthFcIx00", date: "2026-11-20" },
    { title: "여기요 주문할게요 (Part 3/3)", youtube: "https://youtu.be/TPrsCbh_PI0", full: "https://youtu.be/IsCthFcIx00", date: "2026-11-20" },
  ]},
  { section: "shadowing", playlist: "Korean Shadowing | Real-Life Situations", ko: "상황별 한국어", videos: [
    { title: "식당 한국어", youtube: "https://youtu.be/c2iIca8ocYs" },
    { title: "상황별 미국 식당 1 순두부 식당 (Part 1/4)", youtube: "https://youtu.be/aDd0qHMxgCY", full: "https://youtu.be/p5FfHK1JB-Y", date: "2026-11-14" },
    { title: "상황별 미국 식당 1 순두부 식당 (Part 2/4)", youtube: "https://youtu.be/SYvnJEyFeG0", full: "https://youtu.be/p5FfHK1JB-Y", date: "2026-11-14" },
    { title: "상황별 미국 식당 1 순두부 식당 (Part 3/4)", youtube: "https://youtu.be/TJon_61rQ2M", full: "https://youtu.be/p5FfHK1JB-Y", date: "2026-11-14" },
    { title: "상황별 미국 식당 1 순두부 식당 (Part 4/4)", youtube: "https://youtu.be/EnGlIROnBnQ", full: "https://youtu.be/p5FfHK1JB-Y", date: "2026-11-14" },
    { title: "상황별 미국 식당 2 중국집 (Part 1/4)", youtube: "https://youtu.be/BfhatcTUeeo", full: "https://youtu.be/gU-TRUjsuQQ", date: "2026-11-14" },
    { title: "상황별 미국 식당 2 중국집 (Part 2/4)", youtube: "https://youtu.be/jIruQK6brFE", full: "https://youtu.be/gU-TRUjsuQQ", date: "2026-11-14" },
    { title: "상황별 미국 식당 2 중국집 (Part 3/4)", youtube: "https://youtu.be/vMuQKHxCPYA", full: "https://youtu.be/gU-TRUjsuQQ", date: "2026-11-14" },
    { title: "상황별 미국 식당 2 중국집 (Part 4/4)", youtube: "https://youtu.be/DkqGHOKc3Gg", full: "https://youtu.be/gU-TRUjsuQQ", date: "2026-11-14" },
    { title: "같이 식사하실래요?", youtube: "https://youtu.be/beAiX5rZEiI", date: "2026-12-12" },
  ]},

  // ==================== Hangul ====================
  { section: "hangul", playlist: "한글 (Korean Alphabet)", videos: [
    { title: "한글 1 (아 야 어 여 가 갸 거 겨 나 냐 너 녀)", youtube: "https://youtu.be/IcHob0k5S8k" },
  ]},
];

var EPISODES = [
  {
    book: "티나 이야기", level: "Beginner 1", episode: 1, title: "티나가 배가 아파요.",
    date: "2026-09-07",
    repeatVideos: ["https://youtu.be/BQSi9yKcR24", "https://youtu.be/1uyrHo_GPY4", "https://youtu.be/Kg5OaEwq6F0", "https://youtu.be/BCePAVAxpu8", "https://youtu.be/W4vVRS5oCGw"],
    images: ["tina-1.png"],
    audio: "https://drive.google.com/file/d/1MNvgjT1EupnOzarGHiNsj5AQRl6KRkpI/view?usp=drive_link",
    target: {
      title: "everyday verbs — present -아/어요 and past -았/었어요",
      note: "Common verbs you will hear in this story, in the present and the past.",
      verbs: [
        "가요 / 갔어요 (go / went)",
        "아파요 / 아팠어요 (hurts / hurt (past))",
        "좋아해요 / 좋아했어요 (like / liked)",
        "마셔요 / 마셨어요 (drink / drank)",
        "먹어요 / 먹었어요 (eat / ate)",
        "살아요 / 살았어요 (live / lived)",
      ],
      examples: [
        ["매주 일요일에 서울에 가요.", "She goes to Seoul every Sunday."],
        ["제로 콜라를 다섯 캔 마셨어요.", "She drank five cans of Coke Zero."],
      ],
    },
    text: `
티나가 미국 사람이에요. 그런데 지금 미국에 안 살아요. 한국에 살아요. 아빠하고 엄마는 지금 미국에 있어요.

티나가 고모 집에서 살아요. 고모 집이 수원에 있어요. 티나가 BTS를 좋아해요. BTS 회사 빌딩이 서울에 있어요. 그래서 자주 서울에 가요. 매주 일요일에 서울에 가요. 버스로 서울에 가요.

오늘 일요일이에요. 티나가 아침 다섯 시에 일어났어요. "어? 다섯 시네." 너무 일찍 일어났어요. 그래서 다시 잤어요. 그리고 일곱 시에 다시 일어났어요. "티나야, 밥 먹어!" 고모가 토스트를 만들었어요. 티나가 토스트를 좋아해요. 그래서 토스트를 다섯 개 먹었어요. 많이 먹었어요. 티나가 콜라도 좋아해요. 그래서 콜라도 마셨어요. 그런데 티나가 다이어트를 해요. 그래서 제로 콜라를 마셨어요. 제로 콜라를 다섯 캔 마셨어요.

"아, 배 아파." 티나가 배가 아팠어요. 그래서 화장실에 갔어요. 그런데 배가 또 아팠어요. 그래서 또 화장실에 갔어요. 그런데 배가 또 아팠어요. 그래서 또 화장실에 갔어요. 티나가 오늘 아침에 화장실에 세 번 갔어요. 티나가 계속 배가 아팠어요. 그래서 오늘 서울에 안 갔어요.
`,
  },

  {
    book: "금고", level: "Beginner 3", episode: 1, title: "",
    date: "2026-10-01",
    images: ["safe-1.png", "safe-2.png"],   // 둘째 그림은 결말 장면이라 글 끝([그림])에 둠
    audio: "https://drive.google.com/file/d/14kY8WI1GHgnZHgw9-SSZ0OVvP7bi44eo/view",
    target: {
      title: "-(으)ㄹ 거예요 / -았/었을 거예요",
      banmal: "-(으)ㄹ 거야 / -았/었을 거야",
      note: "Here, this is not the future. It means \"probably\" or \"I guess.\" The speaker can't see it, so they are guessing.",
      examples: [
        ["돈이 다 가게 금고에 있을 거야.", "The money is probably all in the store's safe."],
        ["지금쯤 공항에 도착했을 거야.", "He has probably arrived at the airport by now."],
      ],
    },
    text: `
"너 지나 분식이라고 알아?" 민수가 물었다.

"어, 알아."

"거기 내 중학교 때 친구가 하는 가게인데, 이 동네에서 장사가 제일 잘되는 식당이야."

"동창 누구? 지훈이?"

"어. 걔네 은근히 부자야."

"근데 그게 왜?"

"재미있는 게 말이야… 걔네 집은 금고가 가게에 있어. 집이 아니고."

민수와 태호는 백수였다. 얼마 전에 두 사람은 회사에서 잘렸다. 그동안 모은 돈은 카지노에서 다 잃었다. 빚도 있었다. 민수는 2천만 원, 태호는 천만 원이었다. 두 사람은 지금 당장 돈이 필요했다.

"돈이 다 가게 금고에 있을 거야." 민수가 말했다.

"왜 은행이 아니고 가게에 있어?"

"걔네 부모님이 이상하게 은행을 싫어해."

"금고에 돈이 많아?"

"많을 거야. 지훈이 엄마 가게도 잘되고, 지훈이 아빠도 사업이 잘되거든."

"가게를 털자고?"

"응."

중학교 때 민수와 지훈이는 진짜 친했다. 민수는 그 가게에서 매일 김밥을 먹었다. 부엌 안에 있는 작은 금고도 그때 봤다.

태호가 잠깐 생각했다.

"근데 걔네 집, 가게 바로 위 아니야?"

지훈이네 집은 2층집이었다. 1층은 가게고, 2층은 지훈이네가 사는 집이었다.

"맞아."

"그럼 안 되지. 밤에도 같은 건물에 있을 거 아냐."

"그래서 다음 주에 털 생각이야."

"왜? 다음 주에는 집에 사람이 없어?"

"어, 다음 주에 지훈이네가 시골 할머니 집에 가."

"니가 어떻게 알아?"

"지난주에 지훈이를 만났어. 다 같이 할머니 집에 간다고 했어."

"다 가? 지훈이 부모님도?"

"응, 다 가. 다음 주에는 지훈이네 집에 아무도 없을 거야."

태호가 씩 웃었다. "좋아. 그럼 니가 가서 금고 한번 보고 와."

"알았어."

아직 8시 30분이라 지훈이네 가게가 영업 중이었다.

"어머, 민수야! 이게 얼마 만이야?"

아주머니가 웃으면서 나왔다. 민수도 어색하게 웃었다. 자연스러운 척하려고 했지만 쉽지 않았다.

"안녕하세요, 어머니."

"너희 엄마는 잘 계셔?"

"네. 엄마는 요즘 좀 바쁘세요."

"동생은?"

"고3이라서 요즘에 공부 열심히 해요. 지금도 학교에서 공부하고 있을 거예요."

"그래? 우리 지훈이도 지금 회사에서 일하고 있을 거야. 요즘에 야근을 많이 해. 너는 어때? 많이 바쁘지?"

민수는 웃으면서 "네"라고 했다. 사람들은 민수가 회사에서 잘린 걸 몰랐다.

"아버님은요?"

"지훈이 아빠는 사업 때문에 일본에 가. 지금쯤 공항에 도착했을 거야."

"아… 네…"

민수는 대화를 하는 척하면서 가게 안을 구석구석 봤다. 부엌 안에 그 금고가 아직 있었다. '돈이 다 저 금고 안에 있을 거야.' 민수가 속으로 생각했다.

[그림]
`,
  },

  {
    book: "우리 사이, 괜찮지 않아요", level: "Intermediate 2", episode: 1, title: "최악의 첫 만남",
    date: "2026-10-20",
    images: ["urisai-1.jpeg"],
    audio: "https://youtu.be/Hqq2thiCE38", start: "0:00",
    text: `
지수가 오늘 새 직장에 첫 출근을 했다. 너무 긴장해서 아침을 못 먹었다. 밥을 먹으려고 했는데 입이 안 열렸다. 위장도 꽉 닫혀 있는 것 같았다.

지하철을 타고 가는데 갑자기 배가 고팠다. 긴장할 때는 안 고프다가, 지하철에 앉으니까 갑자기 허기가 몰려왔다. 가방 안에서 아까 편의점에서 산 샌드위치를 꺼냈다. '조금만 먹자. 첫날인데 배고프면 안 되지.'

그 순간 지하철이 흔들렸다.

샌드위치가 손에서 날아갔다. 지수의 시간이 느려졌다. 샌드위치가 공중에서 한 바퀴 돌더니, 옆에 서 있던 남자의 흰색 양복 위에 그대로 떨어졌다.

"아!"

지수가 소리를 질렀다. 남자가 천천히 아래를 내려다봤다. 흰 양복에 샌드위치 자국이 선명하게 남아 있었다. 지수가 가방에서 휴지를 꺼내서 닦으려고 했다. 그런데 닦을수록 더 번졌다.

"죄송합니다. 죄송합니다."

손이 떨렸다. 얼굴이 뜨거워졌다.

남자가 지수를 봤다. 화를 내지 않았다. 소리를 지르지도 않았다. 그냥 조용히 말했다.

"됐어요."

딱 한 마디였다. 그런데 그 한 마디가 화를 내는 것보다 훨씬 무거웠다. 지수는 그 남자의 눈을 똑바로 볼 수가 없었다.

다음 역에서 그 남자가 내렸다. 남자는 한 번도 뒤를 돌아보지 않았다.

지수는 빈 자리에 주저앉았다. 심장이 아직도 두근거렸다. 손에는 반쯤 뭉개진 휴지만 남아 있었다.

'다시는 안 볼 사람이지만 미안하네.' 지수는 그렇게 생각했다.

그 생각이 완전히 틀렸다는 걸 그 때는 몰랐다.
`,
  },

  {
    book: "우리 사이, 괜찮지 않아요", level: "Intermediate 2", episode: 2, title: "그 남자가 사장님이다",
    date: "2026-10-20",
    images: ["urisai-2.jpeg"],
    audio: "https://youtu.be/Hqq2thiCE38", start: "2:37",
    text: `
회사 인사팀 앞에서 기다리는 동안 지수는 심호흡을 세 번 했다. '오늘부터 진짜 시작이다. 잘할 수 있다.' 속으로 계속 생각했지만 가슴이 조금 떨렸다.

그 때 복도에서 발소리가 들렸다. 지수가 고개를 들었다.

심장이 내려앉았다.

아까 지하철에서 만난 그 남자였다. 흰 양복은 이미 다른 옷으로 갈아입었지만, 그 얼굴은 틀림없었다. 차갑고 표정이 없는, 그 얼굴.

남자가 지수 앞에서 멈췄다.

"오늘부터 일하는 신입이에요?"

지수는 입이 안 열렸다. 뭐라고 말해야 할지 몰랐다. 머릿속이 하얘졌다.

옆에서 인사팀 직원이 말했다. "네, 이지수씨예요. 지수씨, 이분이 우리 회사 대표님이에요. 강하준 대표님."

사장님이었다.

지수는 그 자리에서 조용히 죽고 싶었다. 첫날부터, 사장님 양복에 샌드위치를 던진 것이다.

강하준이 지수를 봤다. 딱 한 번 봤다. 그리고 말했다.

"열심히 해요."

그게 다였다. 강하준은 지나갔다. 지수는 그 뒷모습을 보면서 생각했다.

'나 잘릴 수도 있겠다.'
`,
  },

  {
    book: "우리 사이, 괜찮지 않아요", level: "Intermediate 2", episode: 3, title: "무서운 것 같으면서도 안 무서운 대표님",
    date: "2026-10-20",
    images: ["urisai-3.jpeg"],
    audio: "https://youtu.be/Hqq2thiCE38", start: "4:25",
    text: `
일주일이 지났다. 지수는 조금씩 회사에 익숙해졌다. 그러면서 한 가지를 알게 됐다.

대표님은 좀 이상한 사람이었다.

매일 아침 7시에 출근하고 밤 11시에 퇴근했다. 밥은 항상 혼자 먹었다. 웃는 걸 거의 본 적이 없었다. 직원들은 그를 무서워했고, 지수도 처음에는 무서웠다.

그런데 어느 날 밤, 지수가 야근을 하고 있을 때였다. 밤 9시였다. 사무실에 지수 혼자 남아 있었다. 눈이 뻑뻑하고 배가 고팠지만, 일이 아직 끝나지 않았다.

그 때 강하준이 지수 자리 옆을 지나갔다. 그리고 멈췄다.

"저녁 먹었어요?"

지수가 고개를 들었다. 강하준이 자신을 보고 있었다. 지수는 순간 무슨 말인지 못 알아들었다.

"네?"

"밥 먹었냐구요"

"아, 아직요."

강하준이 뭔가를 지수 책상 위에 놓았다. 그리고 아무 말 없이 자기 방으로 들어갔다.

편의점 삼각김밥이었다.

지수는 삼각김밥을 한참 봤다. 그리고 웃음이 나왔다. 저도 모르게 나온 웃음이었다.

'이상한 사람이네.' 지수가 생각했다. 그런데 기분이 나쁘지 않았다. 오히려 배가 고픈 것도 잠깐 잊었다.

*저도 모르게 = 자기도 모르게 without realizing it
`,
  },

  {
    book: "우리 사이, 괜찮지 않아요", level: "Intermediate 2", episode: 4, title: "대표님의 비밀",
    date: "2026-10-20",
    images: ["urisai-4.jpeg"],
    audio: "https://youtu.be/Hqq2thiCE38", start: "6:26",
    text: `
한 달이 지났다. 지수는 강하준이 조금씩 궁금해졌다. 왜 항상 혼자인지, 왜 그렇게 오래 일하는지, 집에는 가는지.

어느 날 지수가 자료를 찾으러 문서 보관실에 들어갔다. 그런데 자료실 한쪽에 그림들이 세워져 있었다. 지수가 가까이 가서 봤다.

숨이 멈출 정도로 아름다운 그림들이었다. 온기가 느껴지는 그림들이었다. 그림 속 사람들이 살아있는 것 같았다.

지수가 그림을 보면서 혼자 중얼거렸다.

'누구 그림이지?'

갑자기 뒤에서 목소리가 들렸다.

"내 그림이에요."

지수가 깜짝 놀라서 뒤를 돌아봤다. 강하준이었다.

"죄송해요! 자료 찾으러 왔다가…"

지수가 다시 그림을 봤다. 그리고 강하준을 봤다. 이 차갑고 말이 없는 사람이, 이렇게 따뜻한 그림을 그렸다는 게 잘 믿기지 않았다.

"이렇게 아름다운 그림들을 왜 여기 숨겨놨어요?"

강하준이 그림들을 바라봤다. 잠시 동안 아무 말도 없었다. 주변이 조용해졌다. 지수는 그 침묵이 어색했다.

"아무한테도 말하지 마요."

그가 나갔다.

지수는 혼자 남아서 그림들을 다시 둘러봤다. 그림 속 여자가 웃고 있었다. 왜 숨겨놨을까. 궁금했다. 그리고 왠지 모르게 신경이 쓰였다.
`,
  },

  {
    book: "우리 사이, 괜찮지 않아요", level: "Intermediate 2", episode: 5, title: "전 남자친구가 나타났다",
    date: "2026-10-20",
    images: ["urisai-5.jpeg"],
    audio: "https://youtu.be/zE4ozICWFpk", start: "0:00",
    text: `
다음 날 아침, 지수가 회사 로비를 지나 엘리베이터를 타려고 할 때였다. 지수보다 먼저 엘리베이터를 기다리고 있던 어떤 남자와 눈이 마주쳤다. 1년 전에 헤어진 전 남자친구 서준이었다. 엘리베이터 문이 열렸는데도 지수는 그 자리에서 꼼짝할 수 없었다. 머릿속이 혼란스러웠다.

어느 날 갑자기 이유도 제대로 말하지 않고 헤어지자고 했던 이 사람을 지수는 지금 어떻게 대해야 할지 몰랐다.

"오랜만이다." 서준이 웃으면서 말했다.

지수는 웃지 않았다.

"어, 오랜만이네. 우리 회사엔 무슨 일로?"

"나 이번에 이 회사에 컨설팅 들어왔어. 한 달 동안 여기서 일해."

한 달. 지수는 속으로 한숨을 쉬었다. 한 달이나 이 사람 얼굴을 봐야 한다는 게 너무 싫었다.

그 때 뒤에서 강하준이 걸어왔다. 서준이 강하준을 보고 먼저 인사를 했다.

"안녕하십니까, 대표님"

"네, 안녕하세요"

강하준의 목소리는 언제나 그렇듯이 차가웠다.

강하준이 지수를 봤다. 지수는 표정 관리를 못 하고 있었다. 눈동자는 불안했고 얼굴은 굳어 있었다. 강하준은 그걸 봤지만 아무 말도 하지 않았다.

그날 지수는 하루 종일 모니터가 눈에 안 들어왔다. 화면을 보면서도 머릿속에는 온통 다른 생각들뿐이었다. 지수는 아직도 서준이 왜 헤어지자고 했는지 모른다. 분명 서로 사랑하고 있다고 생각했고 영원할 거라고 믿었다. 헤어진 후 힘들었던 날이 머릿속에 계속 떠올랐다. 이 남자는 왜 이제 와서 내 앞에 나타난 걸까?
`,
  },

  {
    book: "우리 사이, 괜찮지 않아요", level: "Intermediate 2", episode: 6, title: "옥상에서",
    date: "2026-10-20",
    images: ["urisai-6.jpeg"],
    audio: "https://youtu.be/zE4ozICWFpk", start: "2:20",
    text: `
며칠이 지났다. 공교롭게도 서준은 지수와 같은 층에서 일을 했다. 지수는 서준을 최대한 피하려고 했다. 사무실에서 서준이 말을 걸면 짧게 대답하고 자리를 피했다. 그게 지수가 할 수 있는 최선이었다.

어느 날 점심시간에 지수는 옥상으로 올라갔다. 팀원들이 같이 밥을 먹자고 했지만 지수는 혼자 밥을 먹는 게 좋았다. 가끔은 아무도 없는 곳에서 쉬고 싶었다.

그런데 강하준이 거기 있었다. 혼자 도시락을 먹고 있었다.

'뭐야? 회사 대표가 혼자 옥상에서 도시락을 먹는다고?'

지수는 이 광경이 너무 낯설었다.

두 사람이 서로를 봤다.

"맛있게 드세요. 제가 다른 데로 갈게요." 지수가 말했다.

"여기 넓어요." 강하준이 말했다.

지수는 멀리 떨어져 앉았다. 두 사람이 말없이 밥을 먹었다. 어색했다. 그런데 이상하게, 그 침묵이 불편하지 않았다. 사무실에서 다른 사람들과 억지로 웃으며 대화하는 것보다 오히려 편했다.

"손서준씨 알아요?" 강하준이 갑자기 물었다.

지수가 젓가락질을 멈췄다. "네…아는 사람이에요."

"많이 힘들어 보였어요. 며칠 동안."

지수가 강하준을 봤다. 강하준은 지수를 보지 않고 도시락만 쳐다보면서 먹었다.

"괜찮아요." 지수가 말했다.

"그 말은 괜찮지 않을 때 하는 말이에요." 강하준이 조용히 말했다.

지수는 아무 말도 하지 못했다. 맞는 말이었다. 지수 자신도 알고 있었다. 괜찮지 않다는 걸. 그냥 괜찮다고 말하는 게 편해서 그렇게 말하고 있었다는 걸.

바람이 불었다. 지수는 하늘을 봤다.
`,
  },

  {
    book: "우리 사이, 괜찮지 않아요", level: "Intermediate 2", episode: 7, title: "서준의 과거",
    date: "2026-10-20",
    images: ["urisai-7.jpeg"],
    audio: "https://youtu.be/zE4ozICWFpk", start: "4:45",
    text: `
퇴근 시간에 지수가 엘리베이터를 기다리고 있었다. 그 때 서준이 엘리베이터 쪽으로 걸어왔다. 지수의 표정이 굳어졌다.

"지수야, 우리 얘기 좀 할까? 잠깐이면 돼"

"나 바빠." 지수가 말했다. 물론 바쁘지 않았다. 간신히 지운 과거로 다시 돌아가고 싶지 않았다.

"딱 5분만." 서준이 말했다.

지수가 대답하지 않았다. 서준은 그걸 허락으로 받아들이고 지수 옆에 서서 말했다.

"나 다시 시작하고 싶어."

엘리베이터 문이 열렸다. 지수가 들어갔다. 서준도 따라 들어왔다.

"지수야…"

"됐어. 다 끝난 일이잖아." 지수가 말했다. 지수의 목소리는 차가웠다.

서준은 어떤 말을 하려고 하다가 한숨을 쉬며 입을 닫았다.

문이 열렸다. 지수가 나갔다. 뒤를 돌아보지 않았다.

건물 밖으로 나오니까 11월 밤공기가 차가웠다. 지수가 크게 숨을 들이쉬었다. 기분이 이상했다. 슬프지 않았다. 더 이상 답답하지도 않았다. 오히려 몸이 가벼웠다. 오랫동안 들고 있던 무거운 걸 내려놓은 것 같은 느낌이었다.

── ☆ ──

그 시각, 서준은 회사 근처 작은 술집 구석 자리에 혼자 앉아 있었다. 한 모금도 마시지 않은 맥주잔을 두 손으로 잡고만 있었다.

형이 떠난 건 7년 전이었다.

교통사고였다. 모두에게 너무 갑작스러운 일이었다. 어머니는 한 달 동안 방에서 나오지 않았고, 아버지는 웃지 않았다. 형의 죽음은 서준에게 슬픔보다 압박감을 주었다.

'니 형이 되어줘.'

아무도 서준에게 그 말을 하지 않았다. 그러나 서준은 자기가 무엇을 해야 하는지 알았다.

서준은 원래 건축학과였다. 공간을 설계하는 게 좋았다. 사람들이 살아가는 장소를 만드는 일이 의미 있다고 생각했다. 그런데 형이 죽은 후, 그 꿈이 사치처럼 느껴지기 시작했다.

원래 부모님이 기대했던 건 서준이 아니라, 형이었다. MBA를 따고 막 컨설팅 회사에 들어간 형. 이제 집안을 일으킬 형. 그러나 이제 형은 없다. 서준이 그 자리를 채워야 했다. 그래서 건축을 포기했다. 형처럼 MBA를 땄다. 그리고 형처럼 컨설팅 회사에 들어갔다. 부모님이 조금씩 웃기 시작했다. 이제 부모님은 서준에게 기대를 하기 시작했다.

지수를 만난 건 그 즈음이었다.

서준은 지수랑 있을 때만 숨이 쉬어졌다. 지수는 서준에게 형 얘기도, 집안 얘기도 묻지 않았다. 그냥 옆에 있었다. 그게 좋았다. 그런데 어느 순간부터 그 편안함이 두려워졌다. 내가 다른 사람에게 이렇게 기대도 되나. 이렇게 행복해도 되나. 나는 성공해야 되는데.

결국 서준은 도망쳤다.

이유도 말하지 않고. 변명도 없이. 그냥 헤어지자고 했다. 이해할 수 없다는 지수의 표정을 지금도 기억한다.

서준이 맥주잔을 들었다. 한 모금 마셨다. 맥주가 더 이상 차갑지 않았다.

늦었다는 걸 알고 있었다. 알면서도 지수 옆에 있고 싶었다. 서준은 자기가 지수한테 돌아가고 싶은 건지, 아니면 그 편안함으로 돌아가고 싶은 건지 혼란스러웠다.

잔을 내려놓았다. 11월의 밤은 너무 쓸쓸했다.
`,
  },

  {
    book: "시어머니와 주방 청소", level: "Beginner 3", episode: 1, title: "식초물",
    date: "2026-11-14",
    images: ["mil-1.jpg", "mil-2.jpg", "mil-3.jpg", "mil-4.jpg"],   // 컷1 맨 위, 컷2~4는 [그림] 줄 자리
    audio: "https://drive.google.com/file/d/14H6PnQ6e6iXqnitnPegWYBX01TDFHl2-/view?usp=drivesdk",
    target: {
      title: "-지 마세요 / -(으)ㄹ 뻔했다",
      banmal: "-지 마 / -(으)ㄹ 뻔했어",
      note: "-지 마세요 means \"please don't ~.\" -(으)ㄹ 뻔했다 means \"almost did ~\" (but it didn't happen).",
      examples: [
        ["어머니, 마시지 마세요!", "Mother, please don't drink it!"],
        ["아이고, 식초(를) 마실 뻔했네.", "Oh my, I almost drank vinegar."],
      ],
    },
    text: `
어머니: 민지야, 식초 냄새(가) 나네.

민지: 네, 어머니. 지금 청소하고 있어요.

[그림]

어머니: 어, 물 끓였네. 나 커피 한 잔 마셔야겠다.

민지: 어머니, 마시지 마세요! 그거 식초물이에요.

[그림]

어머니: 아이고, 식초(를) 마실 뻔했네. 포트에 식초는 왜 넣었어?

민지: 식초(를) 넣고 끓여야 포트가 깨끗해져요.

어머니: 그래? 그럼 이 물(은) 버려야겠다.

민지: 버리지 마세요! 여기 큰 그릇에 부으면 돼요.

어머니: 이걸로 뭐 하려고?

민지: 식으면 싱크대 위쪽 문(을) 닦으려고요.

[그림]

어머니: 그 높은 데까지? 내가 할게.

민지: 아니에요, 앉아 계세요. 금방 끝나요.
`,
  },

  {
    book: "시어머니와 주방 청소", level: "Beginner 3", episode: 2, title: "시금치물",
    date: "2026-11-14",
    images: ["mil-5.jpg", "mil-6.jpg", "mil-7.jpg", "mil-8.jpg"],
    audio: "https://drive.google.com/file/d/1aE7poF6jLEZtiNSBTgEyxUjdjwcm4zUu/view?usp=drivesdk",
    target: {
      title: "-지 마세요 / -(으)려고요",
      banmal: "-지 마 / -(으)려고",
      note: "-지 마세요 means \"please don't ~.\" -(으)려고요 tells your plan or reason: \"I'm going to ~.\"",
      examples: [
        ["어머니, 버리지 마세요!", "Mother, please don't throw it out!"],
        ["그 물(로) 후드(를) 닦으려고요.", "I'm going to wipe the hood with that water."],
      ],
    },
    text: `
어머니: 이거 시금치 데친 물이지? 내가 버릴게.

민지: 어머니, 버리지 마세요! 그 물(로) 후드(를) 닦으려고요.

[그림]

어머니: 시금치 물로? 후드는 세제로 닦아야지. 기름때가 얼마나 심한데.

민지: 세제 안 써도 돼요. 이 물에 베이킹소다(를) 한 스푼 넣으면 돼요.

어머니: 그걸로 기름때가 닦여? 이리 줘. 내가 해 볼게.

[그림]

어머니: 어머, 진짜 깨끗해졌네!

민지: 네, 진짜 잘 닦여요.

어머니: 다음엔 나도 시금치 데친 물(은) 안 버려야겠다.

[그림]

어머니: 어, 근데 이 행주(에서) 식초 냄새가 나네.

민지: 베란다 건조대에 널려고요. 햇빛에 말려야 냄새가 안 나요.

어머니: 이제 청소 다 끝났지? 그럼 나 커피 마셔도 돼?

민지: 아, 맞다! 잠깐만요, 새 물(로) 금방 끓일게요.
`,
  },

  {
    book: "순두부 식당에서", level: "Real-Life Korean", episode: 1, title: "",
    en: "At a Sundubu Restaurant (a Korean restaurant in the US)",
    date: "2026-11-14",
    images: ["sundubu-1.jpg", "sundubu-2.jpg", "sundubu-3.jpg", "sundubu-4.jpg"],
    audio: "https://drive.google.com/file/d/1ZzzannRkR6xsaQa5ZiiK4fej25STh0Pe/view?usp=drivesdk",
    target: {
      title: "ordering at a restaurant",
      note: "Four phrases you will hear and use again and again when you order food in Korean.",
      verbs: [
        "-(으)시겠어요? (would you…? polite)",
        "N(으)로 할게요 (I'll have N)",
        "N은/는 빼고 주세요 (without N, please)",
        "-게 해 주세요 (make it …, please)",
      ],
      examples: [
        ["주문하시겠어요?", "Are you ready to order?"],
        ["저는 해물로 할게요.", "I'll have the seafood."],
        ["얼음은 빼고 주세요.", "No ice, please."],
        ["저는 조금 맵게 해 주세요.", "Make mine a little spicy, please."],
      ],
    },
    text: `
호스트: 안녕하세요. 예약하셨어요?
제임스: 아니요, 예약은 안 했어요.
호스트: 몇 분이세요?
제임스: 두 명이요.
호스트: 지금 자리가 다 차서 10분 정도 기다리셔야 해요. 괜찮으세요?
제임스: 네, 괜찮아요.
호스트: 성함이 어떻게 되세요?
제임스: 제임스요.
호스트: 자리 나면 불러 드릴게요.
제임스: 네, 감사합니다.

[그림]

웨이터: 안녕하세요. 음료는 뭘로 드릴까요?
제임스: 저는 물 주세요. 얼음은 빼고 주세요.
친구: 저는 따뜻한 보리차 주세요.
웨이터: 네, 금방 가져다 드릴게요. 메뉴 천천히 보세요.

[그림]

제임스: 결정했어?
친구: 응, 난 순두부 콤보로 할래. 너는?
제임스: 나도 순두부 콤보 할게. 그럼 주문할까?
친구: 응, 주문하자.

[그림]

웨이터: 주문하시겠어요?
제임스: 순두부 콤보 두 개 주세요.
웨이터: 순두부는 해물, 김치, 소고기, 야채 중에 어떤 걸로 하시겠어요?
제임스: 저는 해물로 할게요.
친구: 저는 김치로 할게요.
웨이터: 콤보에는 고기가 같이 나와요. 돼지 불고기, 제육볶음, 소불고기, 보쌈 중에 고르실 수 있어요.
제임스: 저는 소불고기요.
친구: 저는 보쌈으로 할게요.
웨이터: 밥은 백미로 드릴까요, 잡곡밥으로 드릴까요?
제임스: 저는 백미요. 흰쌀밥이요.
친구: 저는 잡곡밥으로 주세요.
웨이터: 맵기는 순한 맛, 보통 맛, 조금 매운 맛, 아주 매운 맛이 있어요.
제임스: 저는 보통으로 해 주세요.
친구: 저는 조금 맵게 해 주세요.
`,
  },

  {
    book: "중국집에서", level: "Real-Life Korean", episode: 1, title: "",
    en: "At a Korean-Chinese Restaurant (a Korean restaurant in the US)",
    date: "2026-11-14",
    images: ["chinese-1.jpg", "chinese-2.jpg", "chinese-3.jpg", "chinese-4.jpg", "chinese-5.jpg", "chinese-6.jpg"],
    audio: "https://drive.google.com/file/d/1ck1GokflNVHEvrOqfwiMiCWjDIX1Yqxr/view?usp=drivesdk",
    target: {
      title: "at a Korean-Chinese restaurant",
      note: "Four phrases for asking, ordering and paying at a restaurant.",
      verbs: [
        "N 있어요? (Do you have N?)",
        "A랑 B 주세요 (A and B, please)",
        "따로 계산해 주세요 (separate checks, please)",
        "각자 먹은 걸로 해 주세요 (by what each of us ate)",
      ],
      examples: [
        ["따뜻한 보리차 있어요?", "Do you have warm barley tea?"],
        ["짬뽕 두 개랑 탕수육 하나 주세요.", "Two jjamppong and one tangsuyuk, please."],
        ["그리고 따로 계산해 주세요.", "And separate checks, please."],
        ["각자 먹은 걸로 해 주세요.", "By what each of us ate, please."],
      ],
    },
    text: `
호스트: 안녕하세요. 예약하셨어요?
제임스: 네, 6시에 예약했어요. 제임스라는 이름으로요.
호스트: 확인했습니다. 두 분이시죠? 이쪽으로 오세요.

[그림]

웨이터: 안녕하세요. 음료는 뭘로 드릴까요?
제임스: 따뜻한 보리차 있어요?
웨이터: 죄송해요, 보리차는 없어요. 물이랑 콜라, 사이다는 있어요.
제임스: 그럼 그냥 물 주세요.
친구: 저는 콜라 주세요.
웨이터: 네, 금방 가져다 드릴게요. 메뉴 천천히 보세요.

[그림]

제임스: 결정했어?
친구: 응, 나는 짬뽕 먹을래. 너는?
제임스: 나도 짬뽕. 탕수육도 하나 주문할까? 탕수육은 내가 낼게.
친구: 좋아, 그러자. 고마워, 다음엔 내가 살게.
웨이터: 주문하시겠어요?
제임스: 짬뽕 두 개랑 탕수육 하나 주세요.
웨이터: 짬뽕은 맵기를 1에서 5까지 고르실 수 있어요. 1이 제일 순하고 5가 제일 매워요.
제임스: 저는 1로 주세요.
친구: 저는 2로 주세요.
웨이터: 알겠습니다.

[그림]

제임스: 저기요, 투고 박스 좀 주세요.
웨이터: 몇 개 드릴까요?
제임스: 두 개 주세요.
웨이터: 네, 알겠습니다.

[그림]

제임스: 저기요, 계산서 좀 주세요. 그리고 따로 계산해 주세요.
웨이터: 네, 어떻게 나눠 드릴까요?
제임스: 각자 먹은 걸로 해 주세요. 저는 짬뽕이랑 탕수육이요.
친구: 저는 짬뽕이랑 콜라요.
웨이터: 네, 알겠습니다.

[그림]

제임스: 여기 카드요.
웨이터: 네, 잠시만요.

웨이터: 여기 카드랑 영수증 있습니다. 여기에 사인해 주세요.
`,
  },

  {
    book: "같이 식사하실래요?", level: "Real-Life Korean", episode: 1, title: "",
    en: "Would You Like to Eat Together?",
    date: "2026-12-12",
    images: ["meal-1.jpg", "meal-2.jpg", "meal-3.jpg", "meal-4.jpg"],
    audio: "https://drive.google.com/file/d/1vG-4TqeEK9jcwM4OnW8wr4yVZPcB0o8G/view?usp=drivesdk",
    repeatVideos: ["https://youtu.be/beAiX5rZEiI"],
    target: {
      title: "같이 -(으)실래요?",
      banmal: "같이 -(으)ㄹ래?",
      note: "같이 V-(으)실래요? is a polite way to invite someone: \"Would you like to ~ together?\" Also in this talk: -아/어 가지고 = \"because\" (spoken, like -아/어서): 바쁘다 → 바빠가지고.",
      examples: [
        ["수진: 식사하러 갈 건데, 같이 식사하실래요?", "Sujin: \"I'm heading out to eat. Would you like to join me?\""],
        ["민수: 아니요, 바빠가지고 아직… (못 먹었어요.)", "Minsu: \"No, I've been too busy… not yet.\""],
      ],
    },
    text: `
수진: 식사하셨어요?
민수: 아니요, 바빠가지고 아직… (못 먹었어요.)

[그림]

수진: 식사하러 갈 건데, 같이 식사하실래요?
민수: 그럴까요?

[그림]

수진: 뭐 좋아해요?
민수: 아무거나 괜찮아요.

[그림]

수진: 비빔밥 괜찮아요? 제가 비빔밥 잘하는 데 알아요.
민수: 좋죠.
`,
  },

  {
    book: "골목 국밥집", level: "Intermediate 1", episode: 1, title: "",
    date: "2026-11-15",
    images: ["gukbap-1.jpg", "gukbap-2.jpg", "gukbap-3.jpg", "gukbap-4.jpg", "gukbap-5.jpg", "gukbap-6.jpg", "gukbap-7.jpg"],   // 첫째는 글 맨 위, 나머지는 [그림] 줄 자리
    audio: "https://drive.google.com/file/d/1LPGruKxugQNemySdyicL7_v1kPYkvtjJ/view?usp=drivesdk",
    // 반복 영상: 유튜브에 올린 뒤 아래 빈 따옴표 안에 링크를 넣으면 버튼이 나타나요. (비어 있으면 버튼이 안 보여요)
    repeatVideos: ["https://youtu.be/4LTAjZrG6aE", "https://youtu.be/pPwzNgQ-Nrg", "https://youtu.be/JlHzzNUCADI", "https://youtu.be/3QlQ7xNaqkk"],
    target: {
      title: "-더라고",
      note: "Use it when you tell someone what you saw or experienced yourself. It sounds like \"I went there, and you know what, it was…\"",
      examples: [
        ["거기 보기보다 맛있더라고.", "That place was better than it looks, I found."],
        ["들어가 보니까 의외로 깨끗하더라고.", "When I went in, it was surprisingly clean."],
      ],
    },
    text: `
수진이가 회사 앞 골목에 있는 작은 국밥집에 처음 가 봤어요. 간판이 아주 낡았어요.
[그림]
다음 날 수진이가 민호한테 말했어요.

수진: 야, 너 회사 앞 골목에 있는 국밥집 알지? 거기 보기보다 맛있더라고. 같이 한번 가자.
민호: 어, 알지. 근데 거기 싫어. 거기 완전 더럽잖아. 나는 앞에만 지나가도 냄새 나던데.
[그림]
수진: 아니야, 들어가 보니까 의외로 깨끗하더라고. 양도 엄청 넉넉해.
민호: 양이 아무리 넉넉해도 거기서는 먹기 싫은데. 너무 더러울 것 같아.
수진: 아니라니까, 진짜 깨끗하다니까. 아 그리고 우리 맨날 가는 회사 지하 국밥집 있지. 거기서 먹고 나면 항상 배가 고팠거든. 근데 이번에 골목 국밥집에서 먹어 보고 나서야 알았어. 지하 국밥집 양이 적다는 걸. 골목 국밥집은 지하 국밥집에 비해 양이 두 배야.
[그림]
민호: 그래도 거기는 너무 더러워. 가게만 봐도 알아.
수진: 너는 맨날 겉만 보고 넘겨짚더라. 한 번 가 보고 말해.

민호가 대답 안 하고 커피만 마셨어요.

[그림]
그런데 며칠 뒤에 수진이가 그 국밥집에서 민호가 나오는 걸 봤어요. 민호가 이쑤시개를 물고 가게에서 나오다가 수진이한테 들켰어요. 수진이가 웃으면서 말했어요.

수진: 맛있었냐? 같이 가자니까 싫다며?

민호가 눈을 피했어요.

민호: 어? 아니… 그냥 지나가다가… 배가 고파서.
수진: 그래서 어땠어?

[그림]
민호가 한참 있다가 작게 말했어요.

민호: …은근히 괜찮더라고.
수진: 은근히 정도가 아니라 완전 맛있지?
민호: …응. 내일 같이 갈래?

[그림]
`,
  },

  {
    // 뉴스타일 기초 2.pptx 56~65번 슬라이드(시험판, 2026-12-05). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 수영 배우기」, 옛 주소는 app.js BOOK_ALIAS).
    book: "수영 선생님은 수영을 할 수 있어요", level: "Beginner 2", episode: 1, title: "",
    en: "The Swimming Teacher Can Swim",
    date: "2026-12-05",
    images: ["swim-1.jpg", "swim-2.jpg", "swim-3.jpg", "swim-4.jpg"],   // 첫째는 글 맨 위, 나머지는 [그림] 줄 자리(슬라이드 59·62·64의 그림 두 장씩)
    audioSoon: true,
    repeatVideos: ["https://youtu.be/JgfK_Ygj4RM", "https://youtu.be/MFMBDTplvnc"],
    target: {
      title: "-(으)ㄹ 수 있어요 / 못 해요",
      banmal: "-(으)ㄹ 수 있어 / 못 해",
      note: "-(으)ㄹ 수 있어요 means \"can.\" 못 before a verb means \"can't.\" The story also uses N한테 -(으)러 갔어요: \"went to (someone) to do ~.\"",
      examples: [
        ["민수가 수영을 할 수 있어요.", "Minsu can swim."],
        ["그런데 민지는 수영을 못 해요.", "But Minji can't swim."],
      ],
    },
    text: `
민수가 수영을 할 수 있어요.
그런데 민지는 수영을 못 해요.
그래서 민지가 수영을 배우고 싶어해요.

[그림]

그래서 민지가 영어 선생님한테 수영을 배우러 갔어요.
그 영어 선생님이 영어를 할 수 있어요.
그런데 그 영어 선생님이 수영은 못 해요.
그래서 민지가 실망했어요.

[그림]

이번에는 민지가 피아노 선생님한테 수영을 배우러 갔어요.
그 피아노 선생님이 피아노를 칠 수 있어요.
수영도 할 수 있어요. 그렇지만 잘 못 해요.
그래서 민지가 이번에도 또 실망했어요.

[그림]

드디어 민지가 수영 선생님한테 수영을 배우러 갔어요.
수영 선생님은 수영을 할 수 있어요.
그래서 오늘 민지가 수영 선생님한테(서) 수영을 배웠어요.
그래서 민지가 기분이 좋았어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #2 (11–27) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-09 제목 바꿈(옛 제목 「맥도날드에서 만난 요코」, 옛 주소는 app.js BOOK_ALIAS).
    book: "제리가 오늘 맥도날드에 갔어요", level: "Beginner 1", episode: 1, title: "",
    en: "Jerry Went to McDonald's Today",
    date: "2026-12-06",
    images: ["g1-02-1.jpg", "g1-02-2.jpg", "g1-02-3.jpg", "g1-02-4.jpg", "g1-02-5.jpg", "g1-02-6.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/vaacbII9KK4", "https://youtu.be/KOGGMMWlXdo", "https://youtu.be/DfhUcsQuL-E"],
    target: {
      title: "N-이에요/예요 / N-이/가 아니에요",
      banmal: "N-이야/야 / N-이/가 아니야",
      note: "-이에요/예요 means \"am / is / are\" after a noun (-이에요 after a consonant, -예요 after a vowel). N-이/가 아니에요 means \"is not N.\"",
      examples: [
        ["요코가 비건이에요.", "Yoko is vegan."],
        ["제리는 비건(이) 아니에요.", "Jerry is not vegan."],
      ],
    },
    text: `
제리가 미국 사람이에요.
제리가 한국 사람 아니에요.
요코가 일본 사람이에요.
요코가 한국 사람 아니에요.

[그림]

요코가 비건이에요.
(요코가) 햄버거를 안 좋아해요.
(요코가) 햄버거를 싫어해요.
(요코가) 김밥을 좋아해요.

[그림]

제리는 비건(이) 아니에요.
햄버거를 좋아해요.
많이 좋아해요.
진짜 좋아해요.
그래서 (제리가) 매일 햄버거를 먹어요.

[그림]

(제리가) 매일 맥도날드에서 햄버거를 먹어요.
토요일에 치즈 버거를 먹어요.
일요일에 불고기 버거를 먹어요.

[그림]

제리가 매일 맥도날드에 가요.
(제리가) 오늘도 맥도날드에 갔어요.

[그림]

그런데 (오늘) 맥도날드에 요코가 있었어요.
요코가 레이디 가가랑 일요일에 맥도날드에서 일해요.
“어? 너 여기서 뭐 해?”
“나 여기서 일해”
맥도날드에 요코 언니도 있었어요.
“누나, 안녕하세요~”
제리가 요코 언니한테 인사했어요.
“어, 안녕~”
요코 언니도 제리한테 인사했어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #3 (28–34) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "너 이 버스 타?", level: "Beginner 1", episode: 1, title: "",
    en: "Do You Take This Bus?",
    date: "2026-12-06",
    images: ["g1-03-1.jpg", "g1-03-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/QvcqGIyoKEw"],
    target: {
      title: "N(으)로 / N(이)랑",
      note: "N(으)로 tells how you go: 버스로 = by bus. N(이)랑 means \"with N.\"",
      examples: [
        ["제리가 보통 동생이랑 버스로 학교에 가요.", "Jerry usually goes to school by bus with his younger sibling."],
        ["(제리가) 요코랑 이야기했어요.", "Jerry talked with Yoko."],
      ],
    },
    text: `
제리가 보통 동생이랑 버스로 학교에 가요.
(제리가) 보통 버스에서 음악을 들어요.

[그림]

“어? 너 이 버스(를) 타?”
“어. 나 이 버스 타. 너도 이 버스 타?”
“어. 나도 이 버스 타”
오늘 버스에 요코가 있었어요.
제리가 오늘은 버스에서 음악을 안 들었어요.
(제리가) 요코랑 이야기했어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #4 (35–40) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-09 제목 바꿈(옛 제목 「제리의 강아지와 고양이」, 옛 주소는 app.js BOOK_ALIAS). 2026-12-11 주오 녹음 붙이고 본문을 녹음에 맞춤.
    book: "제리가 강아지가 있어요", level: "Beginner 1", episode: 1, title: "",
    en: "Jerry Has a Dog",
    date: "2026-12-06",
    images: ["g1-04-1.jpg", "g1-04-2.jpg"],
    audio: "https://drive.google.com/file/d/15W-7LHSPYjn9lnP5Kes5CxVBgoVD7Fh4/view?usp=drivesdk",   // 2026-12-11 주오 녹음 Recording (15) → 드라이브 B1, 사본 originals/audio/
    repeatVideos: ["https://youtu.be/c1vUxwRw3m4"],
    target: {
      title: "N이/가 N이/가 있어요",
      banmal: "N이/가 N이/가 있어",
      note: "제리가 강아지가 있어요 means \"Jerry has a dog.\" The owner comes first, then the thing + 이/가 있어요.",
      examples: [
        ["제리가 강아지가 있어요.", "Jerry has a dog."],
        ["제리가 고양이도 있어요.", "Jerry has a cat, too."],
      ],
    },
    text: `
제리가 강아지가 있어요.
그 강아지가 진짜 커요.
제리가 고양이도 있어요.
그 고양이가 진짜 작아요.
‘강아지하고 고양이’가 항상 싸워요.
오늘도 싸웠어요.

[그림]

제리가 동생이 있어요.
제리가 남동생이 있어요.
여동생도 있어요.
제리 남동생이 커요.
제리 여동생은 작아요.
남동생하고 여동생이 항상 싸워요.
오늘도 싸웠어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #5 (41–45) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-09 제목 바꿈(옛 제목 「강아지 한 마리, 고양이 한 마리」, 옛 주소는 app.js BOOK_ALIAS).
    book: "제리가 고양이가 한 마리 있어요", level: "Beginner 1", episode: 1, title: "",
    en: "Jerry Has One Cat",
    date: "2026-12-06",
    images: ["g1-05-1.jpg", "g1-05-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/tCrsDPc_iFE"],
    target: {
      title: "N이/가 [숫자] 마리/명 있어요",
      banmal: "N이/가 [숫자] 마리/명 있어",
      note: "마리 counts animals and 명 counts people. The number (한, 두) comes before the counter: 한 마리 = one (animal), 두 명 = two (people).",
      examples: [
        ["제리가 강아지가 한 마리 있어요.", "Jerry has one dog."],
        ["제리가 동생이 두 명 있어요.", "Jerry has two younger siblings."],
      ],
    },
    text: `
제리가 강아지가 한 마리 있어요.
그 강아지가 진짜 무거워요.
제리가 고양이도 한 마리 있어요.
그 고양이가 진짜 가벼워요.
강아지하고 고양이가 항상 같이 놀아요.
오늘도 같이 놀았어요.

[그림]

제리가 동생이 두 명 있어요.
제리가 남동생이 한 명 있어요.
제리가 여동생도 한 명 있어요.
남동생하고 여동생이 같이 안 놀아요.
오늘도 같이 안 놀았어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #10 (96–103) — 슬라이드에서 옮김(2026-12-06). 오디오 2026-12-08 주오 녹음(Recording (7).mp3). 2026-12-08 「제리가 배가 아팠어요」 Part 1로 묶음(옛 책 이름 「제리의 지각」 주소는 app.js BOOK_ALIAS로 여기로 옴).
    book: "제리가 배가 아팠어요", level: "Beginner 1", episode: 1, title: "", label: "Part 1",
    en: "Jerry Has a Stomachache (Part 1)",
    date: "2026-12-06",
    images: ["g1-10-1.jpg", "g1-10-2.jpg", "g1-10-3.jpg", "g1-10-4.jpg"],
    audio: "https://drive.google.com/file/d/14JUVmR0tC1EDdH61EChLE7jV62HLVOqE/view?usp=drivesdk",
    repeatVideos: ["https://youtu.be/w3W9819x3QU", "https://youtu.be/6JECx7mJ8vM"],
    target: {
      title: "N(을/를) 타고 가요 / N을/를 탔어요",
      banmal: "N(을/를) 타고 가 / N을/를 탔어",
      note: "N(을/를) 타고 means \"by (taking) N\": 버스(를) 타고 학교에 가요 = \"goes to school by bus.\" 타다 means \"to ride / to take\" a bus, a taxi, or the subway.",
      examples: [
        ["주로 버스 타고 학교에 가요.", "He usually goes to school by bus."],
        ["그래서 택시를 탔어요.", "So he took a taxi."],
      ],
    },
    text: `
제리가 주로 여덟(8)시에 학교에 가요.
주로 버스 타고 학교에 가요.
그리고 보통 8시 반에 학교에 도착해요.

[그림]

그런데 오늘 아침에 배가 많이 아팠어요.
그래서 화장실에 네 번 갔어요.

[그림]

그래서 시간이 없었어요.
그래서 택시를 탔어요.
8시50분에 택시를 탔어요.

[그림]

그리고 9시 5분에 학교에 도착했어요.
`,
  },
  {
    // 뉴스타일 기초 1.pptx 기초 1 #7 (65–68) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-08 「제리의 지각」과 한 권으로 묶어 Part 2(모리 지시·주오 결정), "또" 넣음.
    book: "제리가 배가 아팠어요", level: "Beginner 1", episode: 2, title: "", label: "Part 2",
    en: "Jerry Has a Stomachache (Part 2)",
    date: "2026-12-06",
    images: ["g1-07-1.jpg", "g1-07-2.jpg", "g1-07-3.jpg"],
    audioSoon: true,
    target: {
      title: "[숫자] + 잔 / 개 / 번",
      note: "Korean uses counter words after numbers: 잔 for cups or glasses, 개 for things, 번 for times. The pattern is N을/를 + number + counter + verb.",
      examples: [
        ["(제리가) 물을 두 잔 마셨어요.", "Jerry drank two glasses of water."],
        ["(제리가) 화장실에 세 번 갔어요.", "Jerry went to the bathroom three times."],
      ],
    },
    text: `
제리가 학교에서 물을 많이 마셨어요.
(제리가) 물을 두 잔 마셨어요.

[그림]

(제리가) 빵도 먹었어요.
(제리가) 빵을 네 개 먹었어요.

[그림]

그런데 (제리가) 또 배가 아팠어요.
그래서 (제리가) 학교에서도 화장실에 갔어요.
(제리가) 화장실에 세 번 갔어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #8 (85–89) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "날씨가 좋으면", level: "Beginner 1", episode: 1, title: "",
    en: "If the Weather Is Nice",
    date: "2026-12-06",
    images: ["g1-08-1.jpg", "g1-08-2.jpg", "g1-08-3.jpg", "g1-08-4.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/gKX3FDtpTXM"],
    target: {
      title: "-(으)면",
      note: "-(으)면 means \"if\" or \"when.\" Use -으면 after a consonant (좋으면, 없으면) and -면 after a vowel (오면).",
      examples: [
        ["날씨가 좋으면 밖에서 요가를 해요.", "If the weather is nice, he does yoga outside."],
        ["비가 오면 아빠 차로 학교에 가요.", "If it rains, he goes to school in his dad's car."],
      ],
    },
    text: `
제리가 보통 여섯(6)시에 일어나요.

[그림]

날씨가 좋으면 밖에서 요가를 해요.
그런데 날씨가 안 좋으면 집에서 요가를 해요.

[그림]

그리고 일곱(7)시에 아침(을) 먹어요.
보통 아침에 떡볶이를 먹어요.
그런데 떡볶이가 없으면 (제리가) 삼겹살을 먹어요.

[그림]

제리가 주로 8시에 학교에 가요.
비가 오면 아빠 차로 학교에 가요.
비가 안 오면 탱크로 학교에 가요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #9 (90–95) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "어제는 밖에서, 오늘은 집에서", level: "Beginner 1", episode: 1, title: "",
    en: "Yesterday Outside, Today at Home",
    date: "2026-12-06",
    images: ["g1-09-1.jpg", "g1-09-2.jpg", "g1-09-3.jpg", "g1-09-4.jpg", "g1-09-5.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/DDl_W_waUZc"],
    target: {
      title: "-아서/어서 (so, because)",
      note: "-아서/어서 links a reason to a result: \"A, so B.\" The past tense goes only at the end of the sentence (좋아서 … 했어요).",
      examples: [
        ["어제 날씨가 좋아서 제리가 밖에서 요가를 했어요.", "The weather was nice yesterday, so Jerry did yoga outside."],
        ["오늘 비가 와서 제리가 아빠 차로 학교에 갔어요.", "It rained today, so Jerry went to school in his dad's car."],
      ],
    },
    text: `
제리가 어제 여섯(6)시에 일어났어요.
어제 날씨가 좋아서 제리가 밖에서 요가를 했어요.

[그림]

그런데 오늘은 날씨가 안 좋아서 집에서 요가를 했어요.

[그림]

제리가 어제 아침에 떡볶이를 먹었어요.
그런데 오늘 아침에는 떡볶이가 없어서 삼겹살을 먹었어요.

[그림]

오늘 비가 와서 제리가 아빠 차로 학교에 갔어요.

[그림]

어제는 비가 안 와서 탱크로 학교에 갔어요.
`,
  },


  {
    // 뉴스타일 기초 1.pptx 기초 1 #11 (104–115) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-09 제목 바꿈(옛 제목 「제리의 피곤한 하루」, 옛 주소는 app.js BOOK_ALIAS).
    book: "4시에 학교가 끝나요", level: "Beginner 1", episode: 1, title: "",
    en: "School Ends at Four",
    date: "2026-12-06",
    images: ["g1-11-1.jpg", "g1-11-2.jpg"],
    audioSoon: true,
    target: {
      title: "N시에 끝나요 / N부터 N까지",
      banmal: "N시에 끝나 / N부터 N까지",
      note: "N시에 means \"at N o'clock.\" N부터 N까지 means \"from N to N.\" The story also contrasts 보통 (usually) with 오늘은 (today).",
      examples: [
        ["보통 제리가 4시에 학교가 끝나요.", "Jerry's school usually ends at four."],
        ["제리가 보통 9시부터 10시까지 넷플릭스를 봐요.", "Jerry usually watches Netflix from nine to ten."],
      ],
    },
    text: `
보통 제리가 4시에 학교가 끝나요.
오늘도 4시에 학교가 끝났어요.
보통 제리가 4시 반에 집에 도착해요.
그런데 오늘은 친구들하고 축구를 했어요.
그래서 집에 6시에 왔어요.
제리가 보통 9시부터 10시까지 넷플릭스를 봐요.

[그림]

그런데 오늘은 피곤했어요.
그래서 넷플릭스를 안 봤어요.
그냥 8시에 잤어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #12 (116–128) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-09 제목 바꿈(옛 제목 「사냥개들 시즌 2」, 옛 주소는 app.js BOOK_ALIAS).
    book: "제리가 넷플릭스를 봤어요", level: "Beginner 1", episode: 1, title: "",
    en: "Jerry Watched Netflix",
    date: "2026-12-06",
    images: ["g1-12-1.jpg", "g1-12-2.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어서 -았/었어요",
      banmal: "-아/어서 -았/었어",
      note: "-아/어서 links a reason to its result: 너무 재미있어서 4화까지 봤어요 = \"It was so fun that he watched up to episode 4.\" The story also uses -까지 (until) and -만 (only).",
      examples: [
        ["너무 재미있어서 4화까지 봤어요.", "It was so good that he watched up to episode 4."],
        ["그런데 어젯밤에 늦게까지 넷플릭스를 봐서 오늘 오후에 너무 졸렸어요.", "But he watched Netflix late last night, so he was really sleepy this afternoon."],
      ],
    },
    text: `
오늘(은) 수요일이에요.
월요일에 넷플릭스에 사냥개들 시즌 2가 나왔어요.
그런데 제리가 월요일에 바빴어요.
그래서 화요일에 봤어요.
너무 재미있어서 4화까지 봤어요.
너무 재미있어서 새벽 2시까지 봤어요.
그래서 늦게 잤어요.

[그림]

제리가 보통 오전에만 커피를 마셔요.
오후에는 커피를 안 마셔요.
그런데 어젯밤에 늦게까지 넷플릭스를 봐서 오늘 오후에 너무 졸렸어요.
그래서 오후에도 커피를 마셨어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #13 (129–146) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-09 제목 바꿈(옛 제목 「거꾸로 가는 밤」, 옛 주소는 app.js BOOK_ALIAS).
    book: "제리하고 민수가 자고 있어요", level: "Beginner 1", episode: 1, title: "",
    en: "Jerry and Minsu Are Sleeping",
    date: "2026-12-06",
    images: ["g1-13-1.jpg", "g1-13-2.jpg", "g1-13-3.jpg", "g1-13-4.jpg", "g1-13-5.jpg", "g1-13-6.jpg", "g1-13-7.jpg", "g1-13-8.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/p9KFjY8Mj2g", "https://youtu.be/W3AriiGB8hU", "https://youtu.be/P40_ef-SEjo", "https://youtu.be/LMqbZBAwR30"],
    target: {
      title: "-고 있어요 / -(으)면서",
      banmal: "-고 있어 / -(으)면서",
      note: "-고 있어요 means \"is ~ing\" (happening right now). -(으)면서 means \"while ~ing\": doing two things at the same time.",
      examples: [
        ["민수가 침대에서 자고 있어요.", "Minsu is sleeping in the bed."],
        ["두 사람이 웃으면서 이야기(를) 하고 있어요.", "They're talking and laughing."],
      ],
    },
    text: `
지금 오후 11시예요.
민수가 침대에서 자고 있어요.
제리는 바닥에서 자고 있어요.

[그림]

지금 오후 10시예요.
두 사람이 민수 집에서 맥주를 마시고 있어요.
민수가 테라(를) 마시고 있어요.
제리는 카스(를) 마시고 있어요.

[그림]

지금 오후 9시예요.
두 사람이 길에서 싸우고 있어요.
두 사람이 여자 때문에 싸우고 있어요.

[그림]

지금 오후 8시 반이에요.
두 사람이 회를 먹고 있어요.
두 사람이 소주를 마시고 있어요.
두 사람이 싸우고 있어요.

[그림]

지금 오후 8시예요.
두 사람이 회를 먹고 있어요.
두 사람이 소주를 마시고 있어요.
두 사람이 웃고 있어요.

[그림]

지금 오후 7시 반이에요.
두 사람이 이야기(를) 하고 있어요.
두 사람이 웃으면서 이야기(를) 하고 있어요.
두 사람이 이야기(를) 하면서 웃고 있어요.

지금 오후 7시 10분이에요.
민수가 말하고 있어요.
제리가 (민수 말을) 듣고 있어요.

[그림]

지금 오후 7시예요.
제리가 울고 있어요.
그래서 민수가 제리를 달래고 있어요.
“울지 마.”

[그림]

지금 오후 6시 반이에요.
민수가 버스에 타고 있어요.
제리가 지하철에 타고 있어요.
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #14 (147–150, 152–153) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "너 오늘도 게임할 거야?", level: "Beginner 1", episode: 1, title: "",
    en: "Are You Gaming Again Today?",
    date: "2026-12-06",
    images: ["g1-14-1.jpg", "g1-14-2.jpg", "g1-14-3.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/GCyvap6uT_E", "https://youtu.be/A-NJNrQ8S1U"],
    target: {
      title: "-(으)ㄹ 거예요",
      banmal: "-(으)ㄹ 거야",
      note: "-(으)ㄹ 거예요 talks about plans: \"will / going to.\" Jerry uses polite 거예요 with his parents, and his parents use casual 거야 with him.",
      examples: [
        ["“이따가 10시에 민수 집에 갈 거예요.”", "\"Later, at ten, I'm going to Minsu's house.\""],
        ["“너 오늘도 게임할 거야?”", "\"Are you going to play games again today?\""],
      ],
    },
    text: `
오늘 토요일이에요.
제리가 보통 아침을 7시에 먹어요.
그런데 오늘은 학교에 안 가서 7시 반에 먹었어요.

“너 오늘도 게임할 거야?” 엄마가 물었어요.
“아니요. 오늘은 게임 안 할 거예요.” 제리가 말했어요.
“오늘 뭐 할 거야?” 엄마가 물었어요.
“이따가 10시에 민수 집에 갈 거예요.” 제리가 말했어요.

[그림]

“민수 집에서 뭐 할 거야?” 아빠가 물었어요.
“공부할 거예요.” 제리가 말했어요.
“몇 시에 집에 올 거야?” 엄마가 물었어요.
“4시에 집에 올 거예요.” 제리가 말했어요.

[그림]

“그래? 우리는 오늘 등산 갈 거야.” 아빠가 말했어요.
“진짜요? 오늘 진짜 등산 갈 거예요?” 제리가 물었어요.
“어. 갈 거야.” 아빠가 말했어요.
“오늘 진짜 추워요.” 제리가 말했어요.
“괜찮아. 내복 입을 거야.” 엄마가 말했어요.
`,
  },


  {
    // 뉴스타일 기초 2.pptx 기초 2 #1 (1–6) — 슬라이드에서 옮김(2026-12-06). 2026-12-11 민수 큰 검은 강아지 문장·요코 덧말("> " 줄) 더함, 오디오 붙임. 2026-12-10 제목 바꿈(옛 제목 「민수의 강아지」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민수가 강아지를 사고 싶어해요", level: "Beginner 2", episode: 1, title: "",
    en: "Minsu Wants to Buy a Puppy",
    date: "2026-12-06",
    images: ["g2-01-1.jpg", "g2-01-2.jpg", "g2-01-3.jpg"],
    audio: "https://drive.google.com/file/d/1AD3-fsQkkAeoCBLwAD7eYMAB8muXEe3v/view?usp=drivesdk",   // 2026-12-11 주오 녹음 Recording (6) → 드라이브 B2, 사본 originals/audio/
    repeatVideos: ["https://youtu.be/wg41exRazmc", "https://youtu.be/laytI8g17uQ", "https://youtu.be/UKn1QfgdlsY"],
    target: {
      title: "-고 싶어해요 / -(으)러 갔어요",
      banmal: "-고 싶어해 / -(으)러 갔어",
      note: "-고 싶어해요 is used when someone else (not me) wants to do something. -(으)러 갔어요 means \"went (somewhere) to do ~.\"",
      examples: [
        ["민수가 강아지를 사고 싶어해요.", "Minsu wants to buy a puppy."],
        ["민수가 강아지를 사러 갔어요.", "Minsu went to buy a puppy."],
      ],
    },
    text: `
민수가 강아지를 사고 싶어해요.
민수가 큰 검은색 강아지를 한 마리 사고 싶어해요.

> 요코는 작은 핑크색 돼지를 두 마리 사고 싶어해요.

[그림]

민수가 강아지를 사러 갔어요.
그런데 콘서트장에 강아지가 없었어요.
그래서 민수가 많이 실망했어요.

[그림]

민수가 이번에(는) 펫샵에 강아지를 사러 갔어요.
그 펫샵에 강아지가 한 마리 있었어요.
그런데 (그 펫샵에) 흰색 강아지만 있었어요.
검은색 강아지는 없었어요.
민수가 검은색 강아지를 사고 싶어했어요.
그런데 검은색 강아지가 없어서 흰색 강아지를 샀어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #3 (37–46) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 부산 스시」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 스시를 먹으러 횟집에 갔어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Went to a Raw Fish Restaurant to Eat Sushi",
    date: "2026-12-06",
    images: ["g2-03-1.jpg", "g2-03-2.jpg", "g2-03-3.jpg", "g2-03-4.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)러 갔어요 / -고 싶어했어요",
      banmal: "-(으)러 갔어 / -고 싶어했어",
      note: "-(으)러 갔어요 means \"went (somewhere) to do ~.\" -고 싶어했어요 means someone else \"wanted to do ~\" (past).",
      examples: [
        ["그래서 (민지가) 스시를 먹으러 횟집에 갔어요.", "So Minji went to a raw fish restaurant to eat sushi."],
        ["민지가 어제 부산에 놀러 갔어요.", "Yesterday Minji went to Busan for fun."],
      ],
    },
    text: `
민지가 어제 부산에 놀러 갔어요.
민지가 부산에서 스시를 먹고 싶어했어요.

[그림]

그래서 (민지가) 스시를 먹으러 횟집에 갔어요.
그런데 그 횟집에 스시가 없었어요.
회만 있었어요.
그런데 민지가 회를 안 좋아해요.
그래서 민지가 다른 횟집에 갔어요.

[그림]

그래서 두 번째 횟집에 갔어요.
두 번째 횟집에는 스시가 있었어요.
그런데 그 횟집은 (스시가) 너무 비쌌어요.
그래서 그 횟집에서 스시를 안 먹었어요.

[그림]

그래서 다른 횟집에 갔어요.
세 번째 횟집에 갔어요.
그 횟집에도 스시가 있었어요.
그리고 그 횟집은 (스시가) 안 비쌌어요.
그래서 그 횟집에서 스시를 먹었어요.
민지가 드디어 스시를 먹었어요.
그래서 민지가 기분이 좋았어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #6 (69–81) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지와 민수의 맛있는 하루」, 옛 주소는 app.js BOOK_ALIAS).
    book: "떡볶이가 많이 매웠어요", level: "Beginner 2", episode: 1, title: "",
    en: "The Tteokbokki Was Really Spicy",
    date: "2026-12-06",
    images: ["g2-06-1.jpg", "g2-06-2.jpg", "g2-06-3.jpg", "g2-06-4.jpg"],
    audioSoon: true,
    target: {
      title: "매웠어요 / 매운 음식 (-았/었어요 vs -(으)ㄴ N)",
      banmal: "매웠어 / 매운 음식",
      note: "매웠어요 tells how something was (\"It was spicy.\"). 매운 음식 describes a noun (\"spicy food\"). The same goes for 짰어요/짠, 달았어요/단, 셨어요/신, 썼어요/쓴.",
      examples: [
        ["떡볶이가 많이 매웠어요.", "The tteokbokki was very spicy."],
        ["두 사람 다 매운 음식을 좋아해요.", "Both of them like spicy food."],
      ],
    },
    text: `
민지는 민수하고 오늘 오전에 탁구장에서 탁구를 쳤어요.
9시 30분부터 11시 30분까지 쳤어요.
두 사람은 배가 고팠어요.
그래서 탁구장 앞에 식당에 갔어요.
민지와 민수는 떡볶이하고 라면을 주문했어요.
떡볶이가 많이 매웠어요.
두 사람 다 매운 음식을 좋아해요.
그런데 라면은 너무 짰어요.
민수는 라면을 안 먹었어요.
민지만 라면을 먹었어요.
민지는 짠 음식을 좋아해요.
민수는 짠 음식을 안 좋아해요.

[그림]

두 사람은 아직 배가 고팠어요.
그래서 아이스크림 가게에 갔어요.
민지는 단 음식을 좋아해요.
민지는 초콜릿 아이스크림을 주문했어요.
초콜릿 아이스크림은 달았어요.
민수는 체리 아이스크림을 주문했어요.
체리 아이스크림은 셨어요.
민수는 신 음식을 좋아해요.

[그림]

민지하고 민수는 오후에 공부를 했어요.
그런데 졸렸어요.
그래서 커피숍에 갔어요.

[그림]

민지는 카라멜 마끼아또를 마셨어요.
민지는 단 커피를 좋아해요.
민수는 에스프레소를 마셨어요.
민수는 쓴 커피를 좋아해요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #7 (82–85, 88–90) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 첫 헬스장」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 100kg 바벨을 들어봤어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Tried Lifting a 100kg Barbell",
    date: "2026-12-06",
    images: ["g2-07-1.jpg", "g2-07-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/1CyhVulrfbw", "https://youtu.be/BsUXeNC7f-s"],
    target: {
      title: "-아/어 봤어요",
      banmal: "-아/어 봤어",
      note: "-아/어 봤어요 means \"tried doing ~ (to see how it is).\" 들어봤어요 = lifted it to see how heavy it was. The story also uses 너무 (too) and 적당했어요 (was just right).",
      examples: [
        ["처음에 ‘10kg 바벨’을 들어봤어요.", "First, she tried lifting a 10kg barbell."],
        ["이번에는 적당했어요.", "This time it was just right."],
      ],
    },
    text: `
민지가 어제 처음으로 헬스장에 갔어요.
처음에 런닝머신 (위)에서 천천히 걸었어요.
3km로 걸었어요.
그런데 (속도가) 너무 느렸어요.
그래서 민지가 빨리 달렸어요.
12km로 달렸어요.
그런데 이번에는 (속도가) 너무 빨랐어요.
그래서 민지가 조금 (더) 천천히 달렸어요.
8km로 달렸어요.
이번에는 적당했어요.

[그림]

러닝을 다 하고 웨이트를 했어요.
처음에 ‘10kg 바벨’을 들어봤어요.
그런데 (바벨이) 민지한테 너무 가벼웠어요.
그래서 너무 쉽게 들었어요.
그래서 민지가 이번에는 100kg 바벨을 들어봤어요.
그런데 민지한테 너무 무거웠어요.
그래서 못 들었어요.
그래서 민지가 이번에는 50kg 바벨을 들어봤어요.
(50kg) 바벨이 민지한테 적당했어요.
그래서 민지가 이 날 50kg 바벨로 운동했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #8 (86–87) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「빠른 민지」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 항상 밥을 빨리 먹어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Always Eats Fast",
    date: "2026-12-06",
    images: ["g2-08-1.jpg", "g2-08-2.jpg"],
    audioSoon: true,
    target: {
      title: "빨리 / 천천히, 제일",
      banmal: "빨리 먹어 / 천천히 먹어",
      note: "빨리 means \"fast, quickly\" and 천천히 means \"slowly.\" 제일 means \"the most\": 제일 빨라요 = is the fastest.",
      examples: [
        ["민지가 항상 밥을 빨리 먹어요.", "Minji always eats fast."],
        ["민지는 반에서 제일 빨라요.", "Minji is the fastest in her class."],
      ],
    },
    text: `
민지가 항상 밥을 빨리 먹어요.
오늘도 밥을 빨리 먹었어요.
어머니가 “좀 천천히 먹어”라고 (말)했어요.
그래서 민지가 밥을 천천히 먹었어요.

[그림]

민지가 오늘 학교에서 ‘달리기 연습’을 했어요.
민지는 반에서 제일 빨라요.
토니는 반에서 제일 느려요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #9 (91–104) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지네·민수네 태국 여행」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지네 가족은 태국에 안 가 봤어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji's Family Has Never Been to Thailand",
    date: "2026-12-06",
    images: ["g2-09-1.jpg", "g2-09-2.jpg", "g2-09-3.jpg", "g2-09-4.jpg", "g2-09-5.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어 봤어요 / -아/어 보고 싶어해요",
      banmal: "-아/어 봤어 / -아/어 보고 싶어해",
      note: "-아/어 봤어요 means \"have done ~ before / have tried ~.\" 안 -아/어 봤어요 = have never done it. -아/어 보고 싶어해요 = he/she wants to try ~.",
      examples: [
        ["민수네 가족은 전에 태국에 가 봤어요.", "Minsu's family has been to Thailand before."],
        ["그래서 민지가 이번에 그린커리를 먹어 보고 싶어해요.", "So Minji wants to try green curry this time."],
      ],
    },
    text: `
민지네 가족이 내일 민수네 가족하고 태국에 여행(을) 가요.
민수네 가족은 전에 태국에 가 봤어요.
그런데 민지네 가족은 태국에 안 가 봤어요.

[그림]

민지가 그린커리를 아직 안 먹어 봤어요.
그래서 민지가 태국에서 그린커리를 먹고 싶어해요.
그린커리는 매워요.
민지가 매운 음식을 좋아해요.
그래서 민지가 이번에 그린커리를 먹어 보고 싶어해요.
민수는 그린커리를 먹어 봤어요.
민수는 작년에 태국에서 가족들하고 그린커리를 먹어 봤어요.
그렇지만 이번에는 그린커리를 안 먹고 싶어해요.
민수는 매운 음식을 안 좋아해요.
그런데 민수한테 그린커리는 매워요.
이번에는 똠양꿍을 먹어 보고 싶어해요.

[그림]

‘민지네 가족하고 민수네 가족’이 이번에/ 이번 여행 때 같이 스쿠버 다이빙을 할 거예요.
민수네 가족은 스쿠버 다이빙을 해 봤어요.
올해 뉴질랜드에서 스쿠버 다이빙을 해 봤어요.
그런데 민지네 가족은 아직 스쿠버 다이빙을 안 해 봤어요.
민수는 스쿠버 다이빙을 할 수 있어요.
그렇지만 잘 못해요.
민지는 스쿠버 다이빙을 못 해요.
그래서 민지하고 민수가 이번 여행 때 ‘스쿠버 다이빙 강사’한테(서) 같이 스쿠버 다이빙을 배울 거예요.
‘스쿠버 다이빙 강사’는 스쿠버 다이빙을 잘해요.

[그림]

민수가 태국 마사지를 받아 봤어요.
작년에 태국에서 가족들하고 태국 마사지를 받아 봤어요.
민지는 태국 마사지를 아직 안 받아 봤어요.
이번 여행 때 민지하고 민수가 같이 태국 마사지를 받을 거예요.

[그림]

민수는 ‘쑤타이’를 입어 봤어요.
작년 여행 때 입어 봤어요.
민지는 쑤타이를 아직 안 입어 봤어요.
남자 쑤타이는 멋있어요.
여자 쑤타이는 예뻐요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #10 (126–127) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「6시에 일어난 민지」, 옛 주소는 app.js BOOK_ALIAS).
    book: "아침에 밥을 먹고 스트레칭을 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Ate Breakfast and Then Stretched",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "A고 B (A and then B)",
      banmal: "A고 B했어",
      note: "-고 joins two actions in order: \"did A, and then B.\" With adjectives (춥고 흐렸어요) it simply means \"and.\"",
      examples: [
        ["아침에 밥을 먹고 스트레칭을 했어요.", "In the morning, she ate and then stretched."],
        ["오늘 날씨가 춥고 흐렸어요.", "Today the weather was cold and cloudy."],
      ],
    },
    text: `
민지가 오늘 아침에 6시에 일어났어요.
오늘 날씨가 춥고 흐렸어요.

아침에 밥을 먹고 스트레칭을 했어요.
그리고 운동을 하고 샤워를 했어요.

12시에 점심을 먹었어요.
그리고 넷플릭스를 보고 게임을 했어요.

3시에 스트레칭을 하고 낮잠을 잤어요.

6시에 저녁을 먹었어요.
그리고 숙제를 하고 넷플릭스를 봤어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #11 (128–129) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「오늘은 조금 달라요」, 옛 주소는 app.js BOOK_ALIAS).
    book: "오늘 아침에는 아침을 먹고 학교에 갔어요", level: "Beginner 2", episode: 1, title: "",
    en: "This Morning She Ate Breakfast and Went to School",
    date: "2026-12-06",
    images: ["g2-11-1.jpg", "g2-11-2.jpg", "g2-11-3.jpg"],
    audioSoon: true,
    target: {
      title: "A-고 B / 그런데 · 그래서",
      banmal: "A-고 B / 근데 · 그래서",
      note: "-고 joins two actions in order: do A, then do B. 그런데 means \"but,\" and 그래서 means \"so.\"",
      examples: [
        ["그래서 오늘 아침에는 아침을 먹고 학교에 갔어요.", "So this morning she ate breakfast and then went to school."],
        ["그래서 10시까지 넷플릭스를 보고 잤어요.", "So she watched Netflix until 10 and then went to sleep."],
      ],
    },
    text: `
민지가 보통 아침을 안 먹어요.
그런데 오늘 아침에는 너무 배(가) 고팠어요.
그래서 오늘 아침에는 아침을 먹고 학교에 갔어요.

[그림]

민지가 6시에 집에 왔어요.
드라마를 보고 싶어했어요.
그런데 숙제가 많이 있었어요.
그래서 숙제를 (다) 하고 드라마를 봤어요.

[그림]

민지가 주로 9시에 자요.
그런데 오늘은 9시에 잠이 안 왔어요.
그래서 10시까지 넷플릭스를 보고 잤어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #12 (130–141) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 토요일」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 오후에 민수를 만나서 영화를 봤어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Met Minsu in the Afternoon and Saw a Movie",
    date: "2026-12-06",
    images: ["g2-12-1.jpg", "g2-12-2.jpg", "g2-12-3.jpg", "g2-12-4.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어서 (two linked actions)",
      banmal: "-아/어서",
      note: "-아/어서 joins two actions that belong together: you make toast and then eat that toast, or go to the library and study there. If the two actions are not connected, use -고.",
      examples: [
        ["민지가 아침에 토스트를 만들어(서) 먹었어요.", "In the morning, Minji made toast and ate it."],
        ["민지가 저녁에 도서관에 가서 공부했어요.", "In the evening, Minji went to the library and studied there."],
      ],
    },
    text: `
오늘 토요일이에요.
민지가 아침에 토스트를 만들어(서) 먹었어요.

[그림]

민지가 오후에 민수를 만나서 영화를 봤어요.

[그림]

민지가 저녁에 도서관에 가서 공부했어요.

[그림]

그리고 밤에 집에 와서 숙제를 했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #13 (143) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민수의 하루」, 옛 주소는 app.js BOOK_ALIAS).
    book: "편의점에 가서 커피를 사 마셨어요", level: "Beginner 2", episode: 1, title: "",
    en: "He Went to the Convenience Store and Bought a Coffee",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-아/어(서) / -고",
      banmal: "-아/어(서) / -고",
      note: "-아/어(서) joins two linked actions (go to the library and study there; buy coffee and drink it). -고 simply lists actions in order (finish the homework, then sleep).",
      examples: [
        ["10시에 도서관에 가(서) 공부를 했어요.", "At 10, he went to the library and studied."],
        ["숙제를 다 하고 잤어요.", "He finished all his homework and then went to sleep."],
      ],
    },
    text: `
민수가 아침에 토스트를 만들어 먹었어요.
그리고 편의점에 가(서) 커피를 사 마셨어요.
10시에 도서관에 가(서) 공부를 했어요.
그리고 4시에 친구를 만나(서) 영화를 봤어요.
저녁에 집에 와(서) 숙제를 했어요.
숙제를 다 하고 잤어요.
다음 날 아침에 일어나서 밥을 먹고 넷플릭스를 봤어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #14 (144–147) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "학교 가다가 사고가 났어요", level: "Beginner 2", episode: 1, title: "",
    en: "An Accident on the Way to School",
    date: "2026-12-06",
    images: ["g2-14-1.jpg", "g2-14-2.jpg", "g2-14-3.jpg"],
    audioSoon: true,
    target: {
      title: "-다가 / -아/어서 (how)",
      banmal: "-다가 / -아/어서",
      note: "V-다가 means something happened while you were in the middle of V, for example on the way somewhere. 운전해서 and 걸어서 tell how you go: by driving, on foot.",
      examples: [
        ["그런데 오늘 아침에 학교에 가다가 사고가 났어요.", "But this morning, on his way to school, he had an accident."],
        ["그리고 걸어서 학교에 갔어요.", "And he walked to school."],
      ],
    },
    text: `
토니가 보통 운전(을) 해서 학교에 가요.

[그림]

그런데 오늘 아침에 학교에 가다가 사고가 났어요.
그래서 차에서 내렸어요.

[그림]

그리고 걸어서 학교에 갔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #15 (152–155) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「요코의 시험 준비」, 옛 주소는 app.js BOOK_ALIAS).
    book: "내일 시험이 있어서 늦게까지 공부했어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Has a Test Tomorrow, So She Studied Late",
    date: "2026-12-06",
    images: ["g2-15-1.jpg", "g2-15-2.jpg", "g2-15-3.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/QnVll_ZWJwM"],
    target: {
      title: "-아/어서 (because)",
      banmal: "-아/어서",
      note: "-아/어서 after a verb or adjective gives the reason for what comes next: \"It was cold, so …\"",
      examples: [
        ["날씨가 추워서 요코가 오늘 코트를 입었어요.", "It was cold, so Yoko wore a coat today."],
        ["내일 시험이 있어서 늦게까지 공부했어요.", "She has a test tomorrow, so she studied until late."],
      ],
    },
    text: `
요코가 오늘 아침에 스터디 카페에 시험을 준비하러 갔어요.
날씨가 추워서 요코가 오늘 코트를 입었어요.

[그림]

어젯밤에 눈이 많이 와서 (오늘) 길이 많이 미끄러웠어요.

[그림]

배(가) 고파서 편의점에 들러서 샌드위치를 샀어요.
목(이) 말라서 생수도 샀어요.
어제 (신용) 카드를 잃어버려서 현금으로 (돈을) 냈어요.
내일 시험이 있어서 늦게까지 공부했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #16 (156–157, 317–320) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「식빵도 원두도 없어요」, 옛 주소는 app.js BOOK_ALIAS).
    book: "오늘은 식빵이 없어서 샌드위치를 못 만들었어요", level: "Beginner 2", episode: 1, title: "",
    en: "There Was No Bread Today, So She Couldn't Make a Sandwich",
    date: "2026-12-06",
    images: ["g2-16-1.jpg", "g2-16-2.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어서 (because) / 못 V",
      banmal: "-아/어서 / 못 V",
      note: "-아/어서 gives a reason: \"She loves sandwiches, so …\" 못 before a verb means \"couldn't.\"",
      examples: [
        ["그런데 오늘은 식빵이 없어서 샌드위치를 못 만들었어요.", "But today she had no bread, so she couldn't make a sandwich."],
        ["그런데 오늘 커피 원두가 없어서 커피를 못 내렸어요.", "But today she had no coffee beans, so she couldn't brew any coffee."],
      ],
    },
    text: `
민지가 샌드위치를 너무 좋아해서 매일 아침에 집에서 샌드위치를 만들어(서) 먹어요.
그런데 오늘은 식빵이 없어서 샌드위치를 못 만들었어요.

[그림]

민지가 커피를 진짜 좋아해서 매일 아침에 집에서 커피를 내려(서) 마셔요.
그런데 오늘 커피 원두가 없어서 커피를 못 내렸어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #18 (164–169) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「더운 날 제리의 옷차림」, 옛 주소는 app.js BOOK_ALIAS).
    book: "제리가 반팔 티셔츠하고 반바지를 입고 나갔어요", level: "Beginner 2", episode: 1, title: "",
    en: "Jerry Went Out in a T-Shirt and Shorts",
    date: "2026-12-06",
    images: ["g2-18-1.jpg", "g2-18-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/xhRbtgQQocE", "https://youtu.be/6xSGu73y4W0"],
    target: {
      title: "입고 / 신고 / 쓰고",
      banmal: "입고 / 신고 / 쓰고",
      note: "Korean uses different verbs for wearing: 입다 for clothes, 신다 for shoes, 쓰다 for hats and glasses. -고 나갔어요 means \"went out wearing ~,\" and -고 있어요 means \"is wearing ~ now\" (지금 입었어요 means the same).",
      examples: [
        ["그래서 제리가 반팔 티셔츠하고 반바지를 입고 (밖에) 나갔어요.", "So Jerry went out in a short-sleeved T-shirt and shorts."],
        ["토니가 지금 스니커즈를 신고 있어요.", "Tony is wearing sneakers now."],
      ],
    },
    text: `
오늘 날씨가 너무 더웠어요.
그래서 제리가 반팔 티셔츠하고 반바지를 입고 (밖에) 나갔어요.
제리가 슬리퍼를 신고 자전거를 탔어요.
토니는 스니커즈를 신고 (밖에) 나갔어요.
제리가 지금 반바지하고 반팔 티셔츠를 입고 있어요.
토니가 지금 스니커즈를 신고 있어요.

[그림]

제리가 오늘 빨간(색) 모자를 쓰고 밖에 나갔어요.
토니는 모자를 안 쓰고 나갔어요.
제리는 지금 모자를 쓰고 있어요. 토니는 지금 모자를 안 쓰고 있어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #19 (170–173) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「비 오는 날 축구」, 옛 주소는 app.js BOOK_ALIAS).
    book: "오늘 비가 오는데 제리가 밖에서 축구를 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "It Was Raining Today, but Jerry Played Soccer Outside",
    date: "2026-12-06",
    images: ["g2-19-1.jpg", "g2-19-2.jpg", "g2-19-3.jpg", "g2-19-4.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/sBc2PkX43as", "https://youtu.be/7vKKp75ZyJo", "https://youtu.be/B73MR10KLTs", "https://youtu.be/F9JEuWN_z9s"],
    target: {
      title: "-는데 (background)",
      banmal: "-는데",
      note: "-는데 sets the scene or gives background before the main point: \"It was raining, (and) Jerry played soccer outside.\" It often feels like \"but\" or \"and.\"",
      examples: [
        ["오늘 비가 오는데 제리가 밖에서 축구를 해서 옷이 다 젖었어요.", "It was raining today, but Jerry played soccer outside, so his clothes got soaked."],
        ["감기에 걸렸는데 다음 날 학교에 갔어요.", "He had a cold, but he went to school the next day."],
      ],
    },
    text: `
오늘 비가 오는데 제리가 밖에서 축구를 해서 옷이 다 젖었어요.
그런데 핸드폰은 조금밖에 안 젖었어요.

[그림]

모자가 다 젖어서 (모자를) 벗고 축구를 했어요.

[그림]

몸이 다 젖었는데 계속 축구를 했어요.
그래서 감기에 걸렸어요.

[그림]

감기에 걸렸는데 다음 날 학교에 갔어요.
그래서 감기가 훨씬 (더) 심해졌어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #20 (174–177, 250) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「제리의 소개팅」, 옛 주소는 app.js BOOK_ALIAS).
    book: "손가락에 반지를 많이 끼고 있었어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Was Wearing a Lot of Rings",
    date: "2026-12-06",
    images: ["g2-20-1.jpg", "g2-20-2.jpg", "g2-20-3.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/EGwKoVR9xYk", "https://youtu.be/piWT52mEQyY"],
    target: {
      title: "끼고 / 매고 (wearing)",
      banmal: "끼고 / 매고",
      note: "끼다 is for glasses, contact lenses and rings; 매다 is for scarves and ties. -고 가요/갔어요 means \"goes/went wearing ~.\" The story also uses N인 것 같았어요: \"it seemed to be N.\"",
      examples: [
        ["제리가 보통 안경을 끼고 학교에 가요.", "Jerry usually wears glasses to school."],
        ["날씨가 추워서 코트를 입고 목도리를 매고 갔어요.", "It was cold, so he went in a coat and a scarf."],
      ],
    },
    text: `
제리가 보통 안경을 끼고 학교에 가요.
그런데 오늘은 수업 끝나고 소개팅이 있어서 (콘택트) 렌즈를 끼고 학교에 갔어요.
날씨가 추워서 코트를 입고 목도리를 매고 갔어요.

[그림]

학교(가) 끝나고 제리가 학교 앞에 (있는) 커피숍에 갔어요.
커피숍에 손님이 한 명밖에 없었어요.
그 여자 손님이 소개팅녀인 것 같았어요.
목에 스카프를 매고 있었어요.

[그림]

그리고 (그 여자가) 손가락에 반지를 많이 끼고 있었는데 조금 이상했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #21 (178–201) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「지은이의 빨간 팔찌」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민수가 선물한 팔찌하고 똑같았어요", level: "Beginner 2", episode: 1, title: "",
    en: "It Was Exactly Like the Bracelet Minsu Gave Her",
    date: "2026-12-06",
    images: ["g2-21-1.jpg", "g2-21-2.jpg", "g2-21-3.jpg", "g2-21-4.jpg", "g2-21-5.jpg", "g2-21-6.jpg", "g2-21-7.jpg", "g2-21-8.jpg"],
    audioSoon: true,
    target: {
      title: "V-ㄴ/은 + N (past: the N someone did)",
      note: "Put -ㄴ (no final consonant) or -은 (final consonant) on a verb stem to describe a noun with a finished action: 선물한 팔찌 = the bracelet (he) gave, 죽은 지은이 = Jieun, who died.",
      examples: [
        ["(그 팔찌는) 민수가 선물한 팔찌였어요.", "Minsu had given her that bracelet."],
        ["그런데 얼굴도… 죽은 지은이하고 똑같았어요.", "And even her face... looked exactly like Jieun, who had died."],
      ],
    },
    text: `
민수 여자친구 지은이가 일 년 전에 죽었어요.
지은이가 항상 빨간 팔찌를 차고 다녔어요.
(그 팔찌는) 민수가 선물한 팔찌였어요.
그리고 민수가 지금도 지은이가 선물한 시계를 차고 다녀요.
커플 시계예요.
민수가 지금도 슬퍼요.
그리고 외로워요.
그래서 매일 혼자 밥을 먹고, 혼자 커피를 마셔요.

[그림]

오늘도 민수가 커피숍에 갔어요.
지은이하고 자주 간 커피숍이에요.
그런데 창가에 어떤 여자가 혼자 앉아 있었는데, 빨간 팔찌를 차고 있었어요.
민수가 선물한 팔찌하고 똑같았어요.
그리고 목걸이도 하고 있었는데, 그것도 지은이 목걸이하고 똑같았어요.

[그림]

그런데 얼굴도… 죽은 지은이하고 똑같았어요.
민수 심장이 빨리 뛰었어요.
‘뭐지? 지은이인가? 귀신인가? 아니면… 도둑인가?’

[그림]

창가에 앉은 여자가 일어나서 밖에 나갔어요.
민수도 따라 나갔어요.
여자가 천천히 걸었어요.
그래서 민수도 천천히 걸었어요.
여자가 꽃 가게에 들어갔는데, 하얀 꽃을 샀어요.
지은이가 제일 좋아한 꽃이었어요.

[그림]

여자가 꽃을 들고 버스를 탔어요.
민수가 모자를 쓰고 마스크를 쓰고 그 버스를 탔어요.
여자는 앞자리에 앉았고, 민수는 뒷자리에 앉았어요.
그런데 여자가 운동화 끈을 다시 맸어요.
그때 여자 발이 보였어요.

[그림]

여자가 발찌를 차고 있었어요.
지은이 발찌하고 똑같은 발찌였어요.
조금 뒤에 여자가 시간을 봤어요.
그때 여자가 찬 시계가 보였어요.
민수가 찬 시계하고 똑같았어요.
커플 시계였어요.
민수 손이 떨렸어요.

[그림]

여자가 망우리 공원 근처에서 내렸어요.
민수도 내렸어요.
여자가 어떤 무덤 앞에 앉았는데, 지은이 무덤이었어요.
여자가 하얀 꽃을 놓았어요.
그리고 오랫동안 아무 말도 안 했어요.

[그림]

그때 여자가 뒤를 돌아봤어요.
그리고 웃었어요.
“민수야, 오늘도 내가 선물한 시계 차고 왔네?”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #22 (207–208) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민수와 도서관 여학생」, 옛 주소는 app.js BOOK_ALIAS).
    book: "그렇지만 다음 주에 시험이 있어요", level: "Beginner 2", episode: 1, title: "",
    en: "But He Has an Exam Next Week",
    date: "2026-12-06",
    images: ["g2-22-1.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/yWQLsaF0bDM", "https://youtu.be/q0dKxL6f6xQ"],
    target: {
      title: "그렇지만 / 그런데",
      note: "그렇지만 = but (the next sentence goes against what you expect). 그런데 = but / and then, used when something new or unexpected happens in a story.",
      examples: [
        ["그렇지만 서울 대학교에 가고 싶어해요.", "But he wants to go to Seoul National University."],
        ["그런데 그 자리에 어떤 여학생이 앉아 있었어요.", "But a girl was sitting in that seat."],
      ],
    },
    text: `
민수가 공부를 잘 못해요.
그렇지만 서울 대학교에 가고 싶어해요.
그래서 열심히 공부해요.
주말에도 도서관에 가서 공부를 해요.
오늘도 도서관에 갔어요.
민수가 오늘도 항상 앉는 자리에 앉으려고 했어요.
그런데 그 자리에 어떤 여학생이 앉아 있었어요.
민수가 조금 짜증이 났어요.
그렇지만 그냥 그 옆 자리에 앉아서 공부를 했어요.
그런데 그 여학생이 갑자기 민수한테 말을 했어요.
“저… 혹시 강남 고등학교 2학년 3반 학생(이) 아니에요?”
그 여학생은 옆 반 학생이었어요.
민수가 반가웠어요.
그렇지만 수줍어서 반가운 내색을 하지 않았어요.
그런데 그 여학생이 갑자기 내일 롯데월드에 같이 가자고 했어요.
민수도 가고 싶었어요.
그렇지만 다음 주에 시험이 있어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #23 (209) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「미나의 알바 첫날」, 옛 주소는 app.js BOOK_ALIAS).
    book: "그렇지만 재빨리 \"죄송합니다\"라고 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "But She Quickly Said, \"I'm Sorry\"",
    date: "2026-12-06",
    images: ["g2-23-1.jpg", "g2-23-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/XG2E-jgaxEE", "https://youtu.be/Jvqwez3OOM0"],
    target: {
      title: "그렇지만 / 그런데",
      note: "그렇지만 = but (the next sentence goes against what you expect). 그런데 = but / and then, used when something new or unexpected happens.",
      examples: [
        ["그렇지만 새 핸드폰을 사고 싶어해요.", "But she wants to buy a new phone."],
        ["그런데 실수로 커피를 손님 옷에 쏟았어요.", "But she accidentally spilled coffee on a customer's clothes."],
      ],
    },
    text: `
미나가 요즘에 돈이 별로 없어요.
그렇지만 새 핸드폰을 사고 싶어해요.
그래서 카페에서 알바를 시작했어요.
첫날이었어요.
미나가 열심히 일을 했어요.
그런데 실수로 커피를 손님 옷에 쏟았어요.
미나가 너무 당황했어요.
그렇지만 재빨리 "죄송합니다"라고 했어요.
손님이 처음에는 화가 났어요.
그렇지만 미나가 너무 열심히 사과를 해서 그냥 웃으면서 괜찮다고 했어요.

[그림]

퇴근할 시간이 됐어요.
그런데 사장님이 (미나한테) 오늘 야근을 해달라고 했어요.
미나가 피곤했어요.
그렇지만 돈이 필요해서 그러겠다고 했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #24 (210) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「비행기가 무서운 준호」, 옛 주소는 app.js BOOK_ALIAS).
    book: "그렇지만 아직도 무서웠어요", level: "Beginner 2", episode: 1, title: "",
    en: "But He Was Still Scared",
    date: "2026-12-06",
    images: ["g2-24-1.jpg", "g2-24-2.jpg"],
    audioSoon: true,
    target: {
      title: "그렇지만 / 그런데",
      note: "그렇지만 = but (the next sentence goes against what you expect). 그런데 = but / and then, used when something new or unexpected happens.",
      examples: [
        ["그렇지만 제주도에 가고 싶어했어요.", "But he wanted to go to Jeju Island."],
        ["그런데 비행기가 두 시간 연착됐어요.", "But the flight was delayed two hours."],
      ],
    },
    text: `
준호가 비행기를 무서워해요.
그렇지만 제주도에 가고 싶어했어요.
용기를 내서 비행기 표를 샀어요.
드디어 공항에 도착했어요.
그런데 비행기가 두 시간 연착됐어요.
준호가 심심했어요.
그래서 공항 카페에서 책을 읽었어요.

[그림]

드디어 비행기를 탔어요.
준호가 무서워서 눈을 꼭 감았어요.
그런데 옆 자리 할아버지가 말을 걸었어요.
"처음 타요?"
준호가 부끄러웠어요.
그렇지만 솔직하게 "네, 무서워요"라고 했어요.
할아버지가 웃으면서 손을 잡아줬어요.
준호가 감동 받았어요.
그렇지만 아직도 무서웠어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #25 (211) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「소연이의 다이어트」, 옛 주소는 app.js BOOK_ALIAS).
    book: "그렇지만 다이어트 중이라서 거절했어요", level: "Beginner 2", episode: 1, title: "",
    en: "But She Said No Because She's on a Diet",
    date: "2026-12-06",
    images: ["g2-25-1.jpg", "g2-25-2.jpg"],
    audioSoon: true,
    target: {
      title: "그렇지만 / 하지만 / 그런데",
      note: "그렇지만 and 하지만 both mean \"but.\" 그런데 also means \"but,\" and is often used when something new or unexpected happens in a story.",
      examples: [
        ["그렇지만 다이어트를 시작했어요.", "But she started a diet."],
        ["그런데 냉장고에 초콜릿이 있었어요.", "But there was chocolate in the fridge."],
      ],
    },
    text: `
소연이가 달콤한 걸 정말 좋아해요.
그렇지만 다이어트를 시작했어요.
오늘도 열심히 샐러드를 먹었어요.
그런데 친구가 갑자기 케이크를 사왔어요.
소연이가 먹고 싶었어요.
그렇지만 다이어트 중이라서 거절했어요.
친구가 "한 입만 먹어"라고 했어요.
하지만 소연이가 고개를 저었어요.

[그림]

친구가 집에 돌아갔어요.
소연이가 3시간 동안 공부했어요.
목이 말라서 냉장고 문을 열었어요.
그런데 냉장고에 초콜릿이 있었어요.
소연이가 결국 초콜릿을 먹었어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #26 (221–223) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「엄마는 몰라요」, 옛 주소는 app.js BOOK_ALIAS).
    book: "엄마는 민지가 학교를 싫어하는 거 몰라요", level: "Beginner 2", episode: 1, title: "",
    en: "Mom Doesn't Know Minji Hates School",
    date: "2026-12-06",
    images: ["g2-26-1.jpg"],
    audioSoon: true,
    target: {
      title: "-는 거 (the fact that ~)",
      note: "Add -는 거 to a verb to turn a whole sentence into a noun: 민지가 학교에 안 가는 거 = (the fact) that Minji isn't going to school. 거 is the spoken form of 것.",
      examples: [
        ["그런데 민지 엄마는 민지가 학교에 안 가는 거 몰라요.", "But Minji's mom doesn't know that Minji isn't going to school."],
        ["민지가 학교 가는 거 싫어해요.", "Minji hates going to school."],
      ],
    },
    text: `
민지가 5일 동안 학교에 안 갔어요.
그런데 민지 엄마는 민지가 학교에 안 가는 거 몰라요.
민지가 학교 가는 거 싫어해요.
그런데 엄마는 민지가 학교를 싫어하는 거 몰라요.
엄마가 민지한테 관심이 없어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #27 (224–225) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「티나의 짝사랑」, 옛 주소는 app.js BOOK_ALIAS).
    // 2026-12-11 그림에 맞춰 티나 → 민수(옛 제목 「민지는 티나가 자기를 좋아하는 거 몰라요」도 BOOK_ALIAS).
    book: "민지는 민수가 자기를 좋아하는 거 몰라요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Doesn't Know Minsu Likes Her",
    date: "2026-12-06",
    images: ["g2-27-1.jpg"],
    audioSoon: true,
    target: {
      title: "-는 거 몰라요 (doesn't know that ~)",
      note: "-는 거 turns a sentence into a noun, so you can say what someone doesn't know: 민수가 자기를 좋아하는 거 몰라요 = doesn't know that Minsu likes her.",
      examples: [
        ["그런데 민지는 민수가 자기를 좋아하는 거(를) 몰라요.", "But Minji doesn't know that Minsu likes her."],
        ["그런데 민지는 민수가 항상 자기를 바라보는 거 몰라요.", "But Minji doesn't know that Minsu is always looking at her."],
      ],
    },
    text: `
민수가 민지를 짝사랑해요.
그런데 민지는 민수가 자기를 좋아하는 거(를) 몰라요.
민수가 학교에서 항상 민지를 바라봐요.
그런데 민지는 민수가 항상 자기를 바라보는 거 몰라요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #28 (231–232) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지와 티나의 모자 쇼핑」, 옛 주소는 app.js BOOK_ALIAS).
    book: "흰 게 더 예뻐", level: "Beginner 2", episode: 1, title: "",
    en: "The White One Is Prettier",
    date: "2026-12-06",
    images: ["g2-28-1.jpg", "g2-28-2.jpg"],
    audioSoon: true,
    target: {
      title: "-ㄴ 거 / -ㄴ 게 (the ~ one)",
      note: "거 means \"thing\" in speech. 흰 거 = the white one. When 이 comes after 거, it becomes 게: 흰 게 더 예뻐 = The white one is prettier.",
      examples: [
        ["“예뻐. 근데 흰 거도 써 봐”", "\"Pretty. But try the white one too.\""],
        ["“흰 게 더 예뻐.”", "\"The white one is prettier.\""],
      ],
    },
    text: `
민지가 오늘 티나하고 쇼핑몰에 쇼핑을 갔어요.
1층에는 화장품이 있고 2층에는 여자 옷이 있었어요.
3층에는 남자 옷이 있고 4층에는 아이들 옷이 있었어요.
그리고 5층에는 스포츠 브랜드가 있었어요.

[그림]

에스컬레이터를 타고 5층으로 올라갔어요.
티나가 나이키에서 노란색 모자를 쓰고 민지한테 물었어요.
“나 어때?”
“예뻐. 근데 흰 거도 써 봐”
티나가 흰 모자도 썼어요.
“어때?”
“흰 게 더 예뻐.”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #29 (240–243) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「멤버들의 숙소 회의」, 옛 주소는 app.js BOOK_ALIAS).
    book: "우리 멤버들이 다 같이 아침 먹으면 좋을 것 같아", level: "Beginner 2", episode: 1, title: "",
    en: "It Would Be Nice If All of Us Ate Breakfast Together",
    date: "2026-12-06",
    images: ["g2-29-1.jpg", "g2-29-2.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)면 좋을 것 같아요 / -는 게 좋을 것 같아요",
      banmal: "-(으)면 좋을 것 같아 / -는 게 좋을 것 같아",
      note: "Polite ways to give your opinion. -(으)면 좋을 것 같아요 = I think it would be nice if ~. -는 게 좋을 것 같아요 = I think it's better to ~.",
      examples: [
        ["“나는 우리 멤버들이 다 같이 아침 먹으면 좋을 것 같아”", "\"I think it would be nice if all of us members ate breakfast together.\""],
        ["저는 일주일에 한 번 청소를 하는 게 좋을 것 같아요.", "I think it's better to clean once a week."],
      ],
    },
    text: `
“나는 우리 멤버들이 다 같이 아침 먹으면 좋을 것 같아”
티나가 말했어요.
그런데 소현이는 티나하고 생각이 달라요.
“저는 언니하고 조금 생각이 달라요.
저는 아침을 따로 먹는 게 (더) 좋을 것 같아요.
우리 멤버들 아침에 너무 바쁘잖아요.
너는 어떻게 생각해?”
소현이가 민주한테 물었어요.
소현이가 민주하고 나이가 같아요.
그래서 반말을 해요.

[그림]

“나는 한 달에 한 번만 숙소 청소를 하면 좋을 것 같아”
티나가 소현이한테 말했어요.
소현이는 티나하고 생각이 달라요.
“저는 언니하고 조금 생각이 달라요.
저는 일주일에 한 번 청소를 하는 게 좋을 것 같아요.
너무 더러워요.
너는 어떻게 생각해?”
소현이가 민주한테 물었어요.
소현이가 민주하고 나이가 같아요.
그래서 반말을 해요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #31 (255–259) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지 어디 있어?」, 옛 주소는 app.js BOOK_ALIAS).
    book: "자기 방에서 자고 있을 거예요", level: "Beginner 2", episode: 1, title: "",
    en: "She's Probably Sleeping in Her Room",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-고 있을 거예요 / -았/었을 거예요",
      banmal: "-고 있을 거야 / -았/었을 거야",
      note: "-(으)ㄹ 거예요 can be a guess: 'probably'. -고 있을 거예요 = 'is probably doing', -았/었을 거예요 = 'probably did'.",
      examples: [
        ["“자기 방에서 자고 있을 거예요 = 방에서 잘 거예요”", "Minsu: She's probably sleeping in her room."],
        ["“아마 자고 있었을 거예요”", "Minsu: She was probably sleeping."],
      ],
    },
    text: `
민수가 거실에서 플레이스테이션을 하고 있는데, 엄마가 일을 마치고 집에 돌아왔어요.
“민지 어디 있어?”
“자기 방에서 자고 있을 거예요 = 방에서 잘 거예요”
“민지(가) 숙제 했어?”
“안 했을 거예요. 근데 내일 (아마) 학교 안 갈 거예요. 그래서 안 했을 거예요.”
“내가 한 시간 전에 전화 했는데 민지가 전화를 안 받았어”
“아마 자고 있었을 거예요”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #32 (260–265) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 일기」, 옛 주소는 app.js BOOK_ALIAS).
    book: "그냥 화해하기로 했다", level: "Beginner 2", episode: 1, title: "",
    en: "I Decided to Just Make Up",
    date: "2026-12-06",
    images: ["g2-32-1.jpg"],
    audioSoon: true,
    target: {
      title: "-기로 했다",
      banmal: "-기로 했어",
      note: "-기로 하다 means 'to decide (or agree) to do'. A diary is written in the -다 style, so it becomes -기로 했다.",
      examples: [
        ["그냥 화해하기로 했다.", "I decided to just make up with him."],
        ["7시에 지하철 역 앞에서 만나기로 했다.", "We agreed to meet in front of the subway station at 7."],
      ],
    },
    text: `
-4월 5일-
7시에 알람이 울렸다.
일어나서 창문을 열었다.
조깅하기 좋은 날씨였지만 귀찮아서 오늘은 안 하기로 했다.
요리하기 귀찮아(서) 그냥 토스트를 먹었다.

민수한테 전화가 왔다.
어제 싸운 것/거 때문에 (민수가) 전화한 것 같았다.
전화(를) 받기 싫었다.
그래서 안 받았다.
또 전화가 왔다.
받기 싫었지만 받았다.

“어, 왜?”
“우리 동네에 냉면 집(이) 새로 생겼는데 저녁에 냉면 먹으러 갈래?”
“….. 그래”

그냥 화해하기로 했다.
냉면집에 가기로 했다.
7시에 지하철 역 앞에서 만나기로 했다.

저녁 약속(시간)까지 시간이 많이 있어서 시간을 죽이러 ‘컴포즈 커피’에 갔다.
‘민수 동네 컴포즈 커피’는 사람이 많이 없어서 책(을) 읽기(에) 좋다.
‘라떼 붕어빵 콤보’를 주문했다.
(붕어빵 콤보가) 붕어빵이 작아서 먹기(에) 좋았다.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #33 (268–272) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지와 할머니」, 옛 주소는 app.js BOOK_ALIAS).
    book: "이번 주에는 할머니 집에 못 갔어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Couldn't Go to Grandma's This Week",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "하루에/일주일에/한 달에/일년에 한 번 + 못 -았/었어요",
      banmal: "못 -았/었어",
      note: "하루에 한 번 = once a day, 일주일에 한 번 = once a week. 못 + verb in the past means 'couldn't (do it)'.",
      examples: [
        ["민지가 보통 하루에 한 번 할머니한테 전화 해요.", "Minji usually calls her grandma once a day."],
        ["그래서 이번 주에는 할머니 집에 못 갔어요.", "So this week she couldn't go to her grandma's house."],
      ],
    },
    text: `
민지가 보통 하루에 한 번 할머니한테 전화 해요.
그런데 오늘 너무 바빴어요.
진짜 바빴어요.
그래서 오늘은 할머니한테 전화를 못 했어요.

민지가 보통 일주일에 한 번 할머니 집에 가요.
그런데 이번 주에 수학 여행을 갔어요.
그래서 이번 주에는 할머니 집에 못 갔어요.

할머니가 보통 한 달에 한 번 민지네 집에 와요/오세요.
그런데 할머니가 최근에 많이 아팠어요/아프셨어요.
그래서 이번 달에는 민지네 집에 못 왔어요/ 오셨어요.

민지네 가족이 할머니하고 일년에 한 번 여행을 가요.
그런데 올해 아버지가 너무 바빴어요/바쁘셨어요.
엄청 바쁘셨어요.
진짜 바쁘셨어요.
그래서 올해는 여행을 못 갔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #34 (274) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「지훈이의 소개팅」, 옛 주소는 app.js BOOK_ALIAS).
    book: "지훈이가 자기가 옷을 잘 입는 줄 알아요", level: "Beginner 2", episode: 1, title: "",
    en: "Jihun Thinks He Dresses Well",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-는 줄 알아요",
      banmal: "-는 줄 알아",
      note: "-는 줄 알다 means someone believes something that isn't true: 'thinks (wrongly) that ~'.",
      examples: [
        ["그런데 (지훈이가) 자기가 옷을 잘 입는 줄 알아요.", "But he thinks he dresses well."],
        ["지훈이가 옷을 못 입어요.", "Jihun has no sense of style."],
      ],
    },
    text: `
지훈이가 옷을 못 입어요.
그런데 (지훈이가) 자기가 옷을 잘 입는 줄 알아요.
지훈이가 얼굴이 평범해요.

오늘 소개팅에 노란색 티셔츠하고 오렌지색 반바지를 입고 갔어요.
흰색 양말하고 검은색 운동화를 신었는데 양말이 너무 길었어요.
빨간색 모자도 썼는데 너무 빨갰어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #35 (278–279) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 일요일」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 전에 김밥을 안 만들어 봤어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Had Never Made Gimbap Before",
    date: "2026-12-06",
    images: ["g2-35-1.jpg", "g2-35-2.jpg", "g2-35-3.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어 봤어요",
      banmal: "-아/어 봤어",
      note: "-아/어 보다 means 'to try doing'. 안 -아/어 봤어요 means 'have never done (it)'.",
      examples: [
        ["민지가 전에 김밥을 안 만들어 봤어요.", "Minji had never made gimbap before."],
        ["오늘 처음 만들어 봤어요.", "Today she tried making it for the first time."],
      ],
    },
    text: `
오늘은 일요일이에요.
민지가 오늘 오전에 방에서 레고로 자동차를 만들었어요.

[그림]

오전에는 방에서 혼자 자동차를 만들고 오후에는 부모님하고 같이 밖에서 눈사람을 만들었어요.

[그림]

저녁에는 어머니하고 같이 김밥을 만들었어요.
민지가 전에 김밥을 안 만들어 봤어요.
오늘 처음 만들어 봤어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #36 (286–287) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지가 아픈 날」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 오늘 아침에 몸이 좋지 않았어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Didn't Feel Well This Morning",
    date: "2026-12-06",
    images: ["g2-36-1.jpg", "g2-36-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/sU3VBiHysr4"],
    target: {
      title: "-지 않아요 / -지 않았어요",
      banmal: "-지 않아 / -지 않았어",
      note: "-지 않다 is another way to say 안 + verb: 'don't / didn't'. 가지 않았어요 = 안 갔어요.",
      examples: [
        ["그래서 학교에 가지 않았어요.", "So she didn't go to school."],
        ["그렇지만 민지는 딸기를 좋아하지 않아요.", "But Minji doesn't like strawberries."],
      ],
    },
    text: `
민지가 오늘 아침에 몸이 좋지 않았어요.
그래서 학교에 가지 않았어요.
(오늘) 아침에 밥을 먹고 싶지 않았어요.
그래서 밥 대신에 닭죽을 먹었어요.
민지가 요즘에 매일 조깅을 해요.
그런데 오늘은 조깅을 하지 않았어요.

[그림]

민지가 오후에는 아프지 않았어요.
몸이 괜찮았어요.
그래서 마트에 갔어요.
마트에서 딸기를 세일하고 있었어요.
딸기가 아주 쌌어요.
그렇지만 민지는 딸기를 좋아하지 않아요.
그래서 (민지는) 딸기를 사지 않았어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #37 (288–289) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「티나의 생일 선물」, 옛 주소는 app.js BOOK_ALIAS).
    book: "티나 흰색 싫어하지 않아?", level: "Beginner 2", episode: 1, title: "",
    en: "Doesn't Tina Hate White?",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/8vBV5JDf2aQ"],
    target: {
      title: "-지 않아?",
      banmal: "-지 않아? (polite: -지 않아요?)",
      note: "-지 않아? with rising intonation asks the other person to agree: 'Isn't it ~?' / 'Doesn't she ~?'",
      examples: [
        ["근데 이거 좀 비싸지 않아?", "But isn't this a bit expensive?"],
        ["근데 티나(가) 흰색 싫어하지 않아?", "But doesn't Tina hate white?"],
      ],
    },
    text: `
민수하고 서준이가 백화점에 갔어요.
민수가 티나 생일 선물로 흰색 티셔츠를 샀어요.
티나는 민수 여자 친구예요.
서준이가 “야, 티나(가) 블라우스만 입지 않아?”라고 물었어요.
민수가 “아니야, 티셔츠도 입어”라고 했어요.
서준이가 다시 “근데 티나(가) 흰색 싫어하지 않아?”
민수가 “아니야, 좋아해” 라고 했어요.
서준이가 다시 “근데 이거 좀 비싸지 않아?”
민수가 “괜찮아. 어제 알바비 받았어”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #38 (290–291) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지와 티나의 에버랜드」, 옛 주소는 app.js BOOK_ALIAS).
    book: "티나가 롤러코스터를 타지 못해요", level: "Beginner 2", episode: 1, title: "",
    en: "Tina Can't Ride Roller Coasters",
    date: "2026-12-06",
    images: ["g2-38-1.jpg", "g2-38-2.jpg"],
    audioSoon: true,
    target: {
      title: "-지 못해요 / -지 못해서",
      banmal: "-지 못해 / -지 못해서",
      note: "-지 못하다 means the same as 못 + verb: 'can't'. With -아/어서 it gives the reason: 'because (she) can't ~'.",
      examples: [
        ["그런데 티나가 롤러코스터를 타지 못해요.", "But Tina can't ride roller coasters."],
        ["그런데 티나가 술을 마시지 못해서 호프집 대신에 커피숍에 갔어요.", "But Tina can't drink, so they went to a coffee shop instead of a pub."],
      ],
    },
    text: `
민지가 오늘 아침에 티나하고 에버랜드에 갔어요.
민지가 롤러코스터를 타고 싶어했어요.
그런데 티나가 롤러코스터를 타지 못해요.
그래서 (두 사람이) 롤러코스터를 타지 않았어요.
그런데 티나가 롤러코스터를 타지 못해서 (두 사람이) 타지 않았어요.
그냥 동물원만 구경했어요.

[그림]

민지가 떡볶이를 먹고 싶어했어요.
그런데 티나가 매운 음식을 먹지 못해요.
그래서 먹지 않았어요.
티나가 매운 음식을 먹지 못해서 (두 사람이 떡볶이를) 먹지 않았어요.
그냥 핫도그만 먹었어요.

저녁에 두 사람이 홍대에 갔어요.
민지가 맥주를 마시고 싶어했어요.
그런데 티나가 술을 마시지 못해서 호프집 대신에 커피숍에 갔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #39 (330–331) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「호프집에 간 민지와 민수」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지는 술을 많이 마시면 다음 날 머리가 아파요", level: "Beginner 2", episode: 1, title: "",
    en: "When Minji Drinks a Lot, She Gets a Headache the Next Day",
    date: "2026-12-06",
    images: ["g2-39-1.jpg", "g2-39-2.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)면 / -아/어도",
      banmal: "-(으)면 / -아/어도",
      note: "-(으)면 means 'if'. -아/어도 means 'even if'.",
      examples: [
        ["민지는 술을 많이 마시면 다음 날 머리가 아파요.", "If Minji drinks a lot, she gets a headache the next day."],
        ["민수는 술을 많이 마셔도 다음 날 머리가 안 아파요.", "Even if Minsu drinks a lot, he doesn't get a headache the next day."],
      ],
    },
    text: `
민지가 일요일에 친구들이랑 술을 마시러 호프집에 갔어요.

[그림]

민지는 술을 많이 마시면 다음 날 머리가 아파요.
“나는 술 많이 마시면 내일 머리 아파. 조금만 마실래”
다음 날 시험이 있어서 민지가 (술을) 많이 안 마셨어요.
민수는 술을 많이 마셔도 다음 날 머리가 안 아파요.
“나는 술 많이 마셔도 괜찮아”
그래서 술을 많이 마셨어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #40 (332–343) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 한식 뷔페 가는 날」, 옛 주소는 app.js BOOK_ALIAS).
    book: "친구들하고 한식 뷔페에 점심을 먹으러 가기로 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Decided to Go to a Korean Buffet for Lunch with Friends",
    date: "2026-12-06",
    images: ["g2-40-1.jpg", "g2-40-2.jpg", "g2-40-3.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)러 가기로 했어요 / 더 이상 -(으)ㄹ 수 없었어요",
      banmal: "-(으)러 가기로 했어 / 더 이상 -(으)ㄹ 수 없었어",
      note: "-(으)러 가기로 했어요 = 'decided (made plans) to go to do ~'. 더 이상 + a negative = 'not any more'.",
      examples: [
        ["민지가 오늘 친구들하고 한식 뷔페에 점심을 먹으러 가기로 했어요.", "Today Minji made plans to go to a Korean buffet for lunch with her friends."],
        ["더 이상 (음식을) 먹을 수 없었어요.", "She couldn't eat any more (food)."],
      ],
    },
    text: `
민지가 오늘 친구들하고 한식 뷔페에 점심을 먹으러 가기로 했어요.
그래서 아침을 안 먹고 공원에 조깅을 하러 갔어요.
그런데 밥을 안 먹어서 조깅할 때 힘이 없었어요.
힘이 없어서 (민지의) 달리는 속도가 느려졌어요.
결국 조깅을 5분밖에 못 했어요.

[그림]

민지가 집에 와서 샤워를 했어요.
그리고 친구들하고 (같이) 한식 뷔페에 갔어요.
식당에 음식이 엄청 많았어요.
민지가 아침을 안 먹어서 배가 고팠어요.
그래서 음식을 엄청 많이 먹어서 배가 많이 불렀어요.
민지의 먹는 속도가 느려졌어요.
더 이상 (음식을) 먹을 수 없었어요.

[그림]

그리고 민지하고 친구들이 술 마시러 갔어요.
민지가 맥주를 많이 마셨어요.
맥주를 열 잔 마셨어요.
민지의 마시는 속도가 느려졌어요.
배가 불러서 더 이상 맥주를 마실 수 없었어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #41 (346–347) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민수의 머리」, 옛 주소는 app.js BOOK_ALIAS).
    book: "너 머리 염색했어?", level: "Beginner 2", episode: 1, title: "",
    en: "Did You Dye Your Hair?",
    date: "2026-12-06",
    images: ["g2-41-1.jpg", "g2-41-2.jpg"],
    audioSoon: true,
    target: {
      title: "-았/었어? / “…”라고 말했어요",
      banmal: "-았/었어? / “…”라고 말했어",
      note: "-았/었어? is a casual past question: 'Did you ~?'. Put someone's words in quotes before 라고 말했어요 to tell what they said.",
      examples: [
        ["“민수야, 너 염색했어?”", "Teacher: \"Minsu, did you dye your hair?\""],
        ["오늘 선생님이 민수한테 “너 왜 이렇게 머리가 길어? 내일까지 머리 잘라.” 라고 말했어요.", "Today the teacher said to Minsu, \"Why is your hair so long? Get it cut by tomorrow.\""],
      ],
    },
    text: `
민수가 머리가 갈색이에요.
그래서 사람들이 항상 민수한테 물어요.
“너 머리(를) 염색했어?”

[그림]

오늘 선생님이 민수한테 물었어요.
“민수야, 너 염색했어?”
“아니요, 저 염색 안 했어요. 저는 머리가 원래 갈색이에요”.
“진짜야?” 선생님이 물었어요.
“네, 진짜예요”. 민수가 대답했어요.

민수가 머리가 길어요.
오늘 선생님이 민수한테 “너 왜 이렇게 머리가 길어? 내일까지 머리 잘라.” 라고 말했어요.
민수가 긴 머리가 좋아요.
그래서 머리를 안 자르고 싶어해요.
`,
  },

  // 「민수의 소개팅」(기초 2 #2, 슬라이드 353–356)은 주오가 나중에 다시 쓸 이야기라 사이트에서 뺌(2026-12-06). 슬라이드는 그대로.

  {
    // 뉴스타일 기초 2.pptx 기초 2 #3 (357–362) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지와 큰 개」, 옛 주소는 app.js BOOK_ALIAS).
    book: "점점 숨이 빨라졌어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Breathed Faster and Faster",
    date: "2026-12-06",
    images: ["g2b-03-1.jpg", "g2b-03-2.jpg", "g2b-03-3.jpg"],
    audioSoon: true,
    target: {
      title: "A-아/어지다 (점점)",
      banmal: "A-아/어졌어",
      note: "Add -아/어지다 to an adjective to say something changes: 따뜻하다 (warm) → 따뜻해지다 (to get warm). 점점 means 'little by little'.",
      examples: [
        ["낮에는 날씨가 따뜻해졌어요.", "In the afternoon, it got warmer."],
        ["얼굴이 점점 빨개졌어요.", "Her face got redder and redder."],
      ],
    },
    text: `
오늘 아침에 날씨가 추웠어요.
너무 추워서 민지가 조깅하러 안 갔어요.
낮에는 날씨가 따뜻해졌어요.
그래서 민지가 공원에 조깅을 하러 갔어요.
처음에는 천천히 달렸어요.
천천히 숨을 쉬면서 달렸어요.

[그림]

그런데 갑자기 어떤 큰 개가 민지를 따라왔어요.
민지가 (그 개가) 너무 무서웠어요.
그래서 빨리 달렸어요.
점점 숨이 빨라졌어요.
얼굴이 점점 빨개졌어요.
그 개가 계속 따라왔어요.
5분 동안 계속 따라왔어요.
개가 으르렁대면서 따라왔어요.
민지가 너무 오래 달렸어요.
다리가 점점 무거워졌어요.
‘민지의 달리는 속도’가 점점 느려졌어요.
민지가 (그 개가) 너무 무서웠어요.
그렇지만 (민지가) 힘(이) 들어서 더 이상 달릴 수 없었어요.

[그림]

그 때 갑자기 어떤 여자 목소리가 들렸어요.
“해피야~” “해피야~”
그 여자가 그 개를 불렀어요.
그 목소리가 점점 커졌어요.
민지가 무서웠지만 (뒤를) 돌아봤어요.
그 개가 어느새 그 여자한테 달려가고 있었어요.
개의 모습이 점점 작아졌어요.
민지의 숨소리도 점점 작아졌어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #4 (363–370) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 시험 공부와 데이트」, 옛 주소는 app.js BOOK_ALIAS).
    book: "오늘 티나하고 데이트를 하기로 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Planned a Date with Tina Today",
    date: "2026-12-06",
    images: ["g2b-04-1.jpg", "g2b-04-2.jpg", "g2b-04-3.jpg", "g2b-04-4.jpg"],
    audioSoon: true,
    target: {
      title: "V-기로 하다",
      banmal: "V-기로 했어",
      note: "Use -기로 하다 to say someone decided, planned, or promised to do something: 택시를 타기로 했어요 = (she) decided to take a taxi.",
      examples: [
        ["그래서 택시를 타기로 했어요.", "So she decided to take a taxi."],
        ["(민지가) 오늘 티나하고 데이트를 하기로 했어요.", "Minji had planned a date with Tina today."],
      ],
    },
    text: `
민지가 내일 영어 시험이 있어요.
이 영어 시험이 어려워요
그래서 오늘 도서관에서 공부(를) 하기로 했어요.
아침에 도서관에 공부하러 갔어요.
민지 집에서 도서관이 멀어요.
지하철로 한 시간 반 걸려요.
민지 집에서 도서관까지 택시로 40분 (정도) 걸려요.
그래서 택시를 타기로 했어요.
민지가 8시 50분에 도서관에 도착했어요.
9시에 공부를 시작했어요.

[그림]

“아, 맞다!”
갑자기 데이트 약속이 생각났어요.
(민지가) 오늘 티나하고 데이트를 하기로 했어요.
(민지가) 오전 10시에 강남에서 티나하고 (같이) 영화를 보기로 했어요.
그런데 지금은 9시 반이에요.
민지가 지금 수원에 있어요.
수원에서 강남까지 버스로 1 시간 정도 걸려요.
수원에서 강남까지 차로 35분 정도 걸려요.
영화 시간까지 30분 남았어요.
민지가 시간이 (많이) 없었어요.
그래서 택시를 타고 가기로 했어요.
민지가 비싸지만 택시를 탔어요.

[그림]

민지가 10시 5분에 영화관 앞에 도착했어요.
민지가 5분 늦었어요.
영화가 벌써 시작했어요.
그래서 티나가 조금 화가 났어요.
그렇지만 화를 내지(는) 않았어요.
“미안, 미안” 시간이 없어서 민지가 급하게 사과했어요.
영화관이 4층에 있었어요.
처음에는 엘리베이터를 기다렸어요.
“왜 이렇게 안 와?”
두 사람이 엘리베이터가 빨리 안 내려와서 에스컬레이터를 타고 올라가기로 했어요.

[그림]

두 사람이 12시까지 영화를 봤어요.
티나가 배가 고팠어요.
그래서 스파게티를 먹고 싶어 했어요.
티나가 “우리 스파게티 먹자” 라고 말했어요.
그런데 민지가 오늘부터 헬스장에서 웨이트를 (/ 웨이트 트레이닝을) 하기로 했어요.
“미안, 나 오늘부터 헬스장에서 헬스(를) 하기로 했어.＂
민지가 티나하고 (같이) 스파게티를 먹으러 안 갔어요.
혼자 헬스장에 운동하러 갔어요.
민지가 이상해요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #5 (371–372) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 새해 결심」, 옛 주소는 app.js BOOK_ALIAS).
    book: "매일 아침에 조깅을 하기로 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Decided to Go Jogging Every Morning",
    date: "2026-12-06",
    images: ["g2b-05-1.jpg"],
    audioSoon: true,
    target: {
      title: "V-기로 (결심)하다",
      banmal: "V-기로 했어",
      note: "-기로 하다 can mean 'to make up your mind (to do something)'. Use it for plans and resolutions.",
      examples: [
        ["민지가 오늘부터 매일 아침에 조깅을 하기로 했어요.", "Minji decided to go jogging every morning starting today."],
        ["한 달에 두 번(씩) 등산도 가기로 했어요.", "She also decided to go hiking twice a month."],
      ],
    },
    text: `
오늘은 새해 첫날이에요.
민지가 오늘부터 매일 아침에 조깅을 하기로 했어요.
그리고 하루에 50분(씩) 일본어를 공부하기로 했어요.
일주일에 세 번(씩) 수영도 배우기로 했어요.
한 달에 두 번(씩) 등산도 가기로 했어요.
한 달이 지났어요.
그런데 민지는 아무것도 안 했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #6 (376–377, 526–527) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「어머니께 커피 타 드리기」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 어머니한테 커피를 타 드렸어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Made Coffee for Her Mother",
    date: "2026-12-06",
    images: ["g2b-06-1.jpg"],
    audioSoon: true,
    target: {
      title: "V-아/어 드리다",
      banmal: "V-아/어 줘",
      note: "Use -아/어 주다 when you do something for someone. For parents or older people, use the polite 드리다: 커피를 타 드렸어요 = made coffee for her.",
      examples: [
        ["그리고 (민지가) 어머니한테 커피를 타 드렸어요.", "Then Minji made coffee for her mother."],
        ["그래서 민지가 어머니 것도/어머니 거도 끓여 드렸어요.", "So Minji made some for her mother too."],
      ],
    },
    text: `
“아, 커피 마시고 싶다“
어머니가 커피를 마시고 싶다고 (말)하셨어요.
그래서 민지가 물을 끓였어요.
그리고 (민지가) 어머니한테 커피를 타 드렸어요.
민지가 자주 라면을 끓여(서) 먹어요.
아침에 민지가 라면을 끓이고 있었어요.
그런데 어머니도 라면을 먹고 싶다고 하셨어요.
그래서 민지가 어머니 것도/어머니 거도 끓여 드렸어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #7 (379–384) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「엘리스는 음식을 남겨요」, 옛 주소는 app.js BOOK_ALIAS).
    book: "제리는 절대 음식을 안 남겨요", level: "Beginner 2", episode: 1, title: "",
    en: "Jerry Never Leaves Food on His Plate",
    date: "2026-12-06",
    images: ["g2b-07-1.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/w2eP7BetU74", "https://youtu.be/Bn5Lc6arPOc", "https://youtu.be/yub5cU9E3oI"],
    target: {
      title: "절대 안 V / N을/를 남기다",
      banmal: "절대 안 V / N을/를 남겨",
      note: "남기다 means to leave something (like food) instead of finishing it. 절대 + a negative means 'never'.",
      examples: [
        ["제리는 절대 음식을 안 남겨요.", "Jerry never leaves food on his plate."],
        ["그런데 엘리스가 오늘도 햄버거를 다 안 먹고 남겼어요.", "But today, too, Alice didn't finish her hamburger and left some."],
      ],
    },
    text: `
제리는 절대 음식을 안 남겨요.
근데 엘리스는 항상 음식을 남겨요.
오늘 제리가 가족들이랑 (다 같이) 햄버거를 시켜(서) 먹었어요.
그런데 엘리스가 오늘도 햄버거를 다 안 먹고 남겼어요.
“야, 너 왜 다 안 먹고 남겨?”
엄마가 짜증난 목소리로 엘리스를 혼냈어요.
“배불러요. 오빠, 내 거 먹을래?”
“콜!“
제리가 자기 거 다 먹고 엘리스가 남긴 거도 먹었어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #8 (388–389) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「너무 더운 날」, 옛 주소는 app.js BOOK_ALIAS). 2026-12-11 민지 → 제리(그림이 아들).
    book: "아버지, 창문 좀 열까요?", level: "Beginner 2", episode: 1, title: "",
    en: "Dad, Shall I Open the Window?",
    date: "2026-12-06",
    images: ["g2b-08-1.jpg", "g2b-08-2.jpg"],
    audio: "https://drive.google.com/file/d/1Be-oBdaJGUXT_Xo-J44qVdGVIHFMZgnH/view?usp=drivesdk",   // 2026-12-11 주오 녹음 Recording (8) → 드라이브 B2, 사본 originals/audio/
    repeatVideos: ["https://youtu.be/IFO2GDggtic"],
    target: {
      title: "V-(으)ㄹ까요?",
      banmal: "V-(으)ㄹ까?",
      note: "Use -(으)ㄹ까요? to offer or suggest something: 'Shall I ~? / Shall we ~?' The answer can be -자 (let's) or -아/어 줄래? (will you ~ for me?).",
      examples: [
        ["“우와… 너무 덥다. 아버지 창문 좀 열까요?”", "Wow... it's so hot. Dad, shall I open the window?"],
        ["“설탕 넣을까요?”", "Shall I put in sugar?"],
      ],
    },
    text: `
오늘 날씨가 너무 더웠어요.
제리가 아버지하고 거실에서 영화를 보고 있었어요.
“우와… 너무 덥다. 아버지 창문 좀 열까요?”
“응, 열자”
그런데 여전히 더웠어요.
“아직도 덥네. 아버지, 베란다 문도 열까요?”
“어, 좀 열어 줄래?”
여전히 더웠어요.
“아직도 덥네. 아버지, 창문하고 베란다 문 닫고 에어컨 틀까요/켤까요?”
“그래, 에어컨 틀자/켜자”

[그림]

제리 집 에어컨이 오래 됐어요.
그래서 여전히 더웠어요.
제리가 커피를 마시고 싶었어요.
“아직도 덥네. 아버지, 아이스 커피 드실래요?” 제리가 물었어요.
“어, 한 잔 만들어 줄래?” 아버지가 대답했어요.
“설탕 넣을까요?”
“어, 두 스푼만 넣어줘“
“얼음 많이 넣을까요?”
“아니, 조금만 넣어“
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #9 (391–398) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「미주가 배가 아파요」, 옛 주소는 app.js BOOK_ALIAS).
    book: "엄마가 미주를 점집에 데리고 갔어요", level: "Beginner 2", episode: 1, title: "",
    en: "Mom Took Miju to a Fortune-Teller",
    date: "2026-12-06",
    images: ["g2b-09-1.jpg", "g2b-09-2.jpg", "g2b-09-3.jpg", "g2b-09-4.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/vYRWNff9teY", "https://youtu.be/lOjLx-A-yoQ", "https://youtu.be/1v-arM6fR5E"],
    target: {
      title: "N을/를 데리고 가다 / N을/를 가지고 가다·오다",
      banmal: "데리고 가 / 가지고 가·와",
      note: "Use 데리고 가다 when you take a person or an animal somewhere. Use 가지고 가다/오다 when you take or bring a thing.",
      examples: [
        ["그래서 엄마가 미주를 작은 병원에 데리고 갔어요.", "So her mom took Miju to a small clinic."],
        ["아빠가 점집에 현금을 가지고 왔어요.", "Dad brought cash to the fortune-teller's."],
      ],
    },
    text: `
미주가 아침에 배가 아팠어요.
점심에도 배가 아팠어요.
하루 종일 배가 아팠어요.
다음 날까지 아팠어요.
이틀 동안 배가 아팠어요.
그래서 엄마가 미주를 작은 병원에 데리고 갔어요.

[그림]

의사 선생님이 미주를 진찰했어요.
아무 문제가 없었어요.
의사 선생님이 “아무 문제도 없어요“ 라고 (말)했어요.
의사 선생님이 아무 문제도 없다고 (말)했어요.
그래서 엄마가 미주를 더 큰 병원으로 데리고 갔어요.

[그림]

큰 병원 의사가 미주를 진찰했어요.
이번에도 아무 문제가 없었어요.
의사가 “아무 문제도 없어요“ 라고 말했어요.
의사가 아무 문제도 없다고 말했어요.
그래서 이번에는 엄마가 미주를 점집에 데리고 갔어요.

[그림]

그런데 엄마가 점집에 현금을 안 가지고 갔어요.
이 점집은 카드가 안 돼요.
그래서 아빠한테 전화했어요.
"나 지금 점집에 있는데, 현금(을) 안 가지고 왔어. 현금 좀 가지고 (여기로) 와.“
아빠가 점집에 현금을 가지고 왔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #10 (399–404) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「미주와 주인 없는 강아지」, 옛 주소는 app.js BOOK_ALIAS).
    book: "왜 더러운 강아지를 집에 데리고 왔어?", level: "Beginner 2", episode: 1, title: "",
    en: "Why Did You Bring a Dirty Dog Home?",
    date: "2026-12-06",
    images: ["g2b-10-1.jpg", "g2b-10-2.jpg", "g2b-10-3.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/bIJGyZ1Wo7I", "https://youtu.be/QlO1iR3mZqk", "https://youtu.be/nS9T5G3mznQ"],
    target: {
      title: "데리고 오다 / 데려다 주다",
      banmal: "데리고 와 / 데려다 줘",
      note: "데리고 오다 = to bring a person or animal with you. 데려다 주다 = to take someone (or an animal) to a place for them.",
      examples: [
        ["그런데 (강아지가) 너무 귀여워서 (강아지를) 집에 데리고 왔어요.", "The puppy was so cute that she brought it home."],
        ["태형이가 미주를 학원에 (차로) 데려다 줬어요.", "Taehyung drove Miju to her academy."],
      ],
    },
    text: `
미주가 강아지를 너무 좋아해요.
오늘 밖에서 주인(이) 없는 강아지를 봤어요.
그런데 (강아지가) 너무 귀여워서 (강아지를) 집에 데리고 왔어요.
“왜 더러운 강아지를 집에 데리고 왔어?“
엄마가 강아지를 보고 미주한테 화를 냈어요.
“어디서 데리고 왔어?“
“공원에서 데리고 왔어요“
강아지 목에 목걸이가 있었어요.
목걸이에 전화번호가 있었어요.
목걸이에 ‘강아지 주인 전화번호’가 있었어요.
그래서 엄마가 강아지 주인한테 전화했어요.

[그림]

<잠시 뒤>
“태형아, 이 강아지(를) 주인한테 데려다 줘.”
엄마가 태형이한테 강아지를 주인한테 데려다 주라고 했어요.
그래서 태형이가 미주하고 같이 강아지를 주인한테 데려다 줬어요.

[그림]

“오빠, 지금 몇 시야?”
“지금 4시 반(이야)“
“아, 나(가) 지금 학원(에) 갈 시간이야. 나(를) 학원(에) 좀 데려다 줘“
태형이가 미주를 학원에 (차로) 데려다 줬어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #11 (405–419) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「비 오는 날 학교 가는 길」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 여동생을 매일 학교에 데려다 줘요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Takes Her Little Sister to School Every Day",
    date: "2026-12-06",
    images: ["g2b-11-1.jpg", "g2b-11-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/cWkDSyMrsZM", "https://youtu.be/ErEIh6IRNTI"],
    target: {
      title: "데려다 주다 / 데리러 가다",
      banmal: "데려다 줘 / 데리러 가",
      note: "데려다 주다 means to take someone somewhere and drop them off. 데리러 가다 means to go and pick someone up.",
      examples: [
        ["그래서 민지가 (여동생을) 매일 학교에 데려다 줘요.", "So Minji takes her sister to school every day."],
        ["어머니가 매일 엘리스를 데리러 학교에 가요.", "Mom goes to school every day to pick up Alice."],
      ],
    },
    text: `
민지 여동생이 다섯 살이에요.
어려요.
그래서 민지가 (여동생을) 매일 학교에 데려다 줘요.
오늘 아침에 비가 안 와서 민지가 우산을 안 가지고 (집에서) 나갔어요.
두 사람이 학교에 가고 있는데 갑자기 비가 오기 시작했어요.
그래서 우산을 가지러 집에 돌아갔어요.
이번에는 (집에서) 우산을 두 개 가지고 나왔어요.
민지가 동생을 (동생) 학교에 데려다 주고 (자기) 학교에 갔어요.

[그림]

오후 3시가 됐어요.
어머니가 매일 엘리스를 데리러 학교에 가요.
밖에 아직(도) 비가 오고 있었어요.
그래서 어머니가 우산을 두 개 가지고 나갔어요.
3시 15분에 학교에 도착하니까 엘리스가 학교 현관에서 어머니를 기다리고 있었어요.
어머니가 (학교에서) 엘리스를 집에 데리고 왔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #12 (420–424) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「엘리스의 캠핑과 버너」, 옛 주소는 app.js BOOK_ALIAS).
    book: "버너를 안 가지고 왔어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Didn't Bring the Burner",
    date: "2026-12-06",
    images: ["g2b-12-1.jpg", "g2b-12-2.jpg"],
    audioSoon: true,
    target: {
      title: "가지고 오다 / 가지러 가다",
      banmal: "가지고 와 / 가지러 가",
      note: "가지고 오다 means you bring a thing with you. 가지러 가다 means you go somewhere to get a thing you don't have yet.",
      examples: [
        ["그래서 (캠핑장에) 삼겹살을 가지고 왔어요.", "So she brought pork belly (to the campsite)."],
        ["그래서 버너를 가지러 다시 집에 돌아갔어요.", "So they went back home to get the burner."],
      ],
    },
    text: `
엘리스가 오늘 친구들하고 캠핑을 했어요.
민지가 엘리스를 캠핑장에 데려다 줬어요.
두 사람이 오전 10시에 캠핑장에 도착했어요.
엘리스가 삼겹살을 좋아해요.
그래서 (캠핑장에) 삼겹살을 가지고 왔어요.

[그림]

그런데 버너를 (잊어버리고) 안 가지고 왔어요.
그래서 버너를 가지러 다시 집에 돌아갔어요.
민지가 집 앞에 주차를 하고 집 (안)에 들어갔어요.
집에서 버너를 가지고 나왔어요.
민지가 버너를 가지고 차에 탔어요.

민지가 엘리스를 (캠핑장에) 데려다 주고 집에 돌아갔어요.
그리고 다음 날 아침에 엘리스를 데리러 캠핑장에 다시 갔어요.
엘리스가 캠핑장 입구에서 민지를 기다렸어요.
민지가 엘리스를 데리고 집에 왔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #13 (425–427) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "엄마, 우산 좀 가져다 주세요", level: "Beginner 2", episode: 1, title: "",
    en: "Mom, Please Bring Me an Umbrella",
    date: "2026-12-06",
    images: ["g2b-13-1.jpg", "g2b-13-2.jpg"],
    audioSoon: true,
    target: {
      title: "가져다 주다 / 가지고 오다",
      banmal: "가져다 줘 / 가지고 와",
      note: "가져다 주다 means to bring something to someone for them. 가지고 오다 means to come with something.",
      examples: [
        ["이따가 우산 좀 가져다 주세요.", "Please bring me an umbrella later."],
        ["엄마가 우산을 가지고 왔어요.", "His mom brought the umbrella."],
      ],
    },
    text: `
제리가 오늘 8시 반에 학교에 도착했어요.
첫 번째 수업이 영어였어요.
첫 번째 수업이 9시에 시작했어요.
그리고 9시 45분에 끝났어요.
그 때 갑자기 비가 오기 시작했어요.
그런데 제리가 오늘 학교에 우산을 안 가지고 왔어요.
그래서 엄마한테 전화했어요.
“엄마, 저 오늘 우산 안 가지고 왔어요. 이따가 우산 좀 가져다 주세요.”

[그림]

3시에 마지막 수업이 끝났어요.
선생님이 제리한테 물으셨어요.
“너 우산 가지고 왔어?”
“아니요. 근데 엄마가 우산을 가지고 올 거예요”
제리가 학교 현관에서 엄마를 기다렸어요.
엄마가 우산을 가지고 왔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #14 (428–433) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「또 못 한 데이트」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 티나랑 뮤지컬을 보려고 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Was Going to See a Musical with Tina",
    date: "2026-12-06",
    images: ["g2b-14-1.jpg", "g2b-14-2.jpg", "g2b-14-3.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)려고 했어요 / -기로 했어요",
      banmal: "-(으)려고 했어 / -기로 했어",
      note: "-(으)려고 했어요 means someone was going to do something (but it didn't happen). -기로 했어요 means someone decided or agreed to do something.",
      examples: [
        ["민지가 오늘 종로에서 티나랑 뮤지컬을 보려고 했어요.", "Minji was going to see a musical with Tina in Jongno today."],
        ["이틀 뒤에 데이트를 하기로 했어요.", "They decided to go on a date two days later."],
      ],
    },
    text: `
오늘은 일요일이에요.
민지가 오늘 종로에서 티나랑 뮤지컬을 보려고 했어요.
그런데 아침에 티나한테(서) 전화가 왔어요.
민지가 전화를 받았어요.
티나가 “미안, 나 오늘 바빠서 못 가”라고 했어요.
그래서 (두 사람이) 일주일 뒤에 데이트 하기로 했어요.

[그림]

일주일이 지났어요.
민지가 오늘 티나하고 등산을 하려고 했어요.
그런데 갑자기 아침에 비가 왔어요.
그래서 등산을 안 하기로 했어요.
이틀 뒤에 데이트를 하기로 했어요.

[그림]

이틀이 지났어요.
오늘은 공휴일이에요.
민지가 오늘 티나하고 에버랜드에 가려고 했어요.
그런데 아침에 티나한테 전화가 왔어요.
티나가 “미안, 나 오늘 아파서 못 가.”라고 했어요.
그래서 다음 주에 데이트를 하기로 했어요.
민지가 불쌍해요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #15 (434–441) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 바쁜 하루」, 옛 주소는 app.js BOOK_ALIAS).
    book: "내일 일찍 일어나려고 오늘 일찍 잤어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Went to Bed Early to Get Up Early Tomorrow",
    date: "2026-12-06",
    images: ["g2b-15-1.jpg", "g2b-15-2.jpg", "g2b-15-3.jpg", "g2b-15-4.jpg", "g2b-15-5.jpg", "g2b-15-6.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)려고",
      banmal: "-(으)려고",
      note: "A-(으)려고 B means you do B in order to do A. It shows the purpose of an action.",
      examples: [
        ["그래서 (내일) 일찍 일어나려고 (오늘) 일찍 잤어요.", "So she went to bed early so she could get up early."],
        ["돈을 모으려고 알바를 해요.", "She works part-time to save money."],
      ],
    },
    text: `
민지가 내일부터 아침에 조깅을 하기로 했어요.
그래서 (내일) 일찍 일어나려고 (오늘) 일찍 잤어요.

[그림]

다음 날 아침에 일찍 일어나서 공원에서 조깅을 했어요.

[그림]

집에 와서 샤워를 했어요.
오믈렛을 만들려고 냉장고에서 계란을 네 개 꺼냈어요.

[그림]

동생하고 같이 먹으려고 오믈렛을 두 개 만들었어요.
그리고 동생하고 같이 오믈렛을 먹었어요.

[그림]

민지가 햄버거 가게에서 알바를 해요.
그래서 아침을 먹고 햄버거 가게에 알바 하러 갔어요.

[그림]

민지가 나이키 에어맥스를 사고 싶어해요.
그래서 그 신발을 사려고 요즘에 돈을 모아요.
돈을 모으려고 알바를 해요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #16 (444–447) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 태국 비행기표」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 태국에 가려고 돈을 모았어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Saved Money to Go to Thailand",
    date: "2026-12-06",
    images: ["g2b-16-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)려고 / 가격이 N(으)로 올랐어요",
      banmal: "-(으)려고 / 가격이 N(으)로 올랐어",
      note: "-(으)려고 shows a purpose: in order to. 가격이 N(으)로 올랐어요 means the price went up to N.",
      examples: [
        ["그래서 민지가 태국에 가려고 돈을 모았어요.", "So Minji saved money to go to Thailand."],
        ["그런데 비행기 티켓 가격이 70만원으로 올랐어요.", "But the ticket price went up to 700,000 won."],
      ],
    },
    text: `
민지가 태국에 가고 싶어 했어요.
태국에 가는 비행기 티켓이 50만원이었어요.
그래서 민지가 태국에 가려고 돈을 모았어요.
(민지가) 돈을 모으려고 두 달 동안 일(을) 했어요.
마침내 50만원을 다 모았어요.
그런데 비행기 티켓 가격이 70만원으로 올랐어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #17 (448–449) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 에어 조던」, 옛 주소는 app.js BOOK_ALIAS).
    book: "돈을 모으려고 네 달 동안 일을 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Worked for Four Months to Save Money",
    date: "2026-12-06",
    images: ["g2b-17-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)려고 / N이/가 모자라다",
      banmal: "-(으)려고 / N이/가 모자라",
      note: "-(으)려고 shows a purpose: in order to. 모자라다 means there is not enough of something.",
      examples: [
        ["그래서 그 신발을 사려고 돈을 모았어요.", "So she saved money to buy those shoes."],
        ["돈이 10만원(이) 모자랐어요.", "She was 100,000 won short."],
      ],
    },
    text: `
민지가 나이키 에어 조던을 사고 싶어 했어요.
그런데 신발 가격이 100만원이었어요.
그래서 그 신발을 사려고 돈을 모았어요.
돈을 모으려고 네 달 동안 일을 했어요.
마침내 100만원을 다 모았어요.
그런데 신발 가격이 110만원으로 올랐어요.
돈이 10만원(이) 모자랐어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #18 (450–451) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지와 토니의 철권」, 옛 주소는 app.js BOOK_ALIAS).
    book: "토니한테 이기려고 연습을 많이 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Practiced a Lot to Beat Tony",
    date: "2026-12-06",
    images: ["g2b-18-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)려고",
      banmal: "-(으)려고",
      note: "A-(으)려고 B means you do B in order to do A. In casual speech, 가려고? asks about someone's plan: \"Are you going to leave?\"",
      examples: [
        ["오늘 게임을 하려고 숙제를 빨리 했어요.", "Today she did her homework quickly so she could play games."],
        ["그래서 (민지가) 토니한테 이기려고 연습을 많이 했어요.", "So Minji practiced a lot to beat Tony."],
      ],
    },
    text: `
민지가 어제 플레이스테이션을 샀어요.
오늘 게임을 하려고 숙제를 빨리 했어요.
그리고 같이 ‘철권’을 하려고 토니를 집으로 불렀어요.
토니가 철권을 잘 해요.
그래서 (민지가) 토니한테 이기려고 연습을 많이 했어요.
두 사람이 21번 게임을 했어요.
민지가 21번 중에(서) 17번 이겼어요.

민지하고 토니가 게임(이) 끝나고 케이크를 먹었어요.
케이크를 먹으면서 ‘철권’에 대해서 이야기했어요.
케이크를 다 먹고 토니가 일어났어요.
“왜? 가려고?”
“어. (집에) 가서 철권 연습하려고. 내일 보자~”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #19 (456–457) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 주중과 주말」, 옛 주소는 app.js BOOK_ALIAS).
    book: "주중에 일찍 일어나야 돼요", level: "Beginner 2", episode: 1, title: "",
    en: "On Weekdays She Has to Get Up Early",
    date: "2026-12-06",
    images: ["g2b-19-1.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어야 돼요 / 안 -아/어도 돼요",
      banmal: "-아/어야 돼 / 안 -아/어도 돼",
      note: "-아/어야 돼요 means \"have to.\" 안 -아/어도 돼요 means \"don't have to.\"",
      examples: [
        ["그래서 주중에 일찍 일어나야 돼요.", "So she has to get up early on weekdays."],
        ["주말에는 학교에 안 가도 돼요.", "On weekends, she doesn't have to go to school."],
      ],
    },
    text: `
민지가 주중에 학교에 가야 돼요.
그래서 주중에 일찍 일어나야 돼요.
주말에는 학교에 안 가도 돼요.
그래서 주말에 맥도날드에서 일해요.
맥도날드에서 오후 한 시부터 일해요.
그래서 주말에 일찍 안 일어나도 돼요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #20 (464–465) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민수의 발렌타인 선물」, 옛 주소는 app.js BOOK_ALIAS).
    book: "오늘 선물을 사야 돼요", level: "Beginner 2", episode: 1, title: "",
    en: "He Has to Buy a Gift Today",
    date: "2026-12-06",
    images: ["g2b-20-1.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/_DeuGGtX_L4", "https://youtu.be/NxXc3OfuPX8"],
    target: {
      title: "-아/어야 돼요 / -(으)면 안 돼요",
      banmal: "-아/어야 돼 / -(으)면 안 돼",
      note: "-아/어야 돼요 means \"have to.\" -(으)면 안 돼요 means \"must not.\" (Also: 안 -아/어도 돼 = don't have to, -(으)면 돼 = it's enough if.)",
      examples: [
        ["그래서 민수가 오늘 저녁에 부산에 가야 돼요.", "So Minsu has to go to Busan this evening."],
        ["(민수가) 비싼 선물을 사면 안 돼요.", "Minsu must not buy an expensive gift."],
      ],
    },
    text: `
내일(이) 발렌타인데이예요.
근데 민수 여자 친구가 부산에 한 달 동안 출장 갔어요.
그래서 민수가 오늘 저녁에 부산에 가야 돼요.
근데 민수가 아직 발렌타인 선물을 안 사서 오늘 선물을 사야 돼요.
백화점이 (집에서) 멀어서 버스를 타야 돼요.
여자 친구가 민수한테 “선물 안 사도 돼. 그냥 저녁 같이 먹으면 돼”라고 했어요.
그렇지만 민수는 선물을 주고 싶었어요.
(민수가) 비싼 선물을 사면 안 돼요.
여자친구가 비싼 선물을 싫어해요.
그래서 (비싼 선물을 사면) (민수가) 여자친구한테 혼나요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #21 (466–467) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 한국어 수업」, 옛 주소는 app.js BOOK_ALIAS).
    book: "수업시간에 하품을 해도 돼요", level: "Beginner 2", episode: 1, title: "",
    en: "You Can Yawn in Class",
    date: "2026-12-06",
    images: ["g2b-21-1.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어도 돼요 / -(으)면 안 돼요",
      banmal: "-아/어도 돼 / -(으)면 안 돼",
      note: "-아/어도 돼요 means something is allowed: \"it's okay to ...\". -(으)면 안 돼요 means it is not allowed: \"you must not ...\".",
      examples: [
        ["수업시간에 물을 마셔도 돼요.", "It's okay to drink water during class."],
        ["그렇지만 음식을 먹으면 안 돼요.", "But you must not eat food."],
      ],
    },
    text: `
제리가 오늘 ‘한국어 수업’을 들었어요.
수업 시간에 물을 마셨어요.
수업시간에 물을 마셔도 돼요.
그렇지만 음식을 먹으면 안 돼요.
제리가 수업시간에 하품을 했어요.
수업시간에 하품을 해도 돼요.
그렇지만 자면 안 돼요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #22 (472–474) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「BTS 알아요?」, 옛 주소는 app.js BOOK_ALIAS).
    book: "잘 생겼죠?", level: "Beginner 2", episode: 1, title: "",
    en: "They're Handsome, Right?",
    date: "2026-12-06",
    images: ["g2b-22-1.jpg"],
    audioSoon: true,
    target: {
      title: "-죠? / -네요",
      banmal: "-지? / -네",
      note: "-죠? (short for -지요?) asks the listener to agree: \"..., right?\" -네요 shows you have just noticed something or agree: \"Oh, it really is ...!\"",
      examples: [
        ["토니: 노래 좋죠?", "Tony: The song is good, right?"],
        ["미정: 네 좋네요.", "Mijeong: Yes, it really is good!"],
      ],
    },
    text: `
토니: BTS 알아요?
미정: 아니요. 몰라요.
토니: 그래요? 제가 사진(을) 보여 줄게요. 잠깐만요.
토니가 미정한테 BTS 사진을 보여 줬어요.
토니: 잘 생겼죠?
미정: 네 잘 생겼네요.

토니: 블랙핑크 알아요?
미정: 아니요. 몰라요.
토니: 그래요? 제가 노래(를) 들려 줄게요. 잠깐만요.
토니가 미정한테 블랙핑크 노래를 들려 줬어요.
토니: 노래 좋죠?
미정: 네 좋네요.

토니: BTS 콘서트 갈 거죠?
미정: 네 갈 거예요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #23 (500–512) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지와 토니의 추억」, 옛 주소는 app.js BOOK_ALIAS).
    book: "버스에서 내릴 때 발목을 접질렸어", level: "Beginner 2", episode: 1, title: "",
    en: "I Sprained My Ankle Getting Off the Bus",
    date: "2026-12-06",
    images: ["g2b-23-1.jpg", "g2b-23-2.jpg", "g2b-23-3.jpg", "g2b-23-4.jpg", "g2b-23-5.jpg", "g2b-23-6.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ 때 / -았/었을 때",
      banmal: "-(으)ㄹ 때 / -았/었을 때",
      note: "-(으)ㄹ 때 means \"when / while (doing)\", often for habits or actions in progress. -았/었을 때 means \"when (something had already happened)\" for a finished action.",
      examples: [
        ["그런데 민지가 버스에 탔을 때 누가 민지를 불렀어요.", "But when Minji got on the bus, someone called her."],
        ["민지가 버스(를) 탈 때 보통 음악을 들어요.", "Minji usually listens to music when she rides the bus."],
      ],
    },
    text: `
오늘은 일요일이지만 민지가 오늘 도서관에 공부하러 가기로 했어요.
민지가 보통 집 근처에 있는 도서관에서 공부하지만 오늘은 토니 집 근처에 있는 도서관에서 토니하고 같이 공부하기로 했어요.
(집에서) 그 도서관까지 버스를 타면 50분 걸리고 지하철을 타면 40분 걸려요.
그런데 민지가 지하철(을) 타는 거(를) 별로 안 좋아해서 오늘 버스를 타고 가기로 했어요.
민지가 8시에 집에서 출발했어요.
8시 10분에 버스 정류장에 도착해서 버스를 기다렸어요.
(버스를) 기다리는 동안 심심해서 핸드폰 게임을 했어요.
잠시 후에 버스가 왔어요.
민지가 핸드폰을 바지 주머니에 넣고 버스에 탔어요.
그런데 민지가 버스에 탔을 때 누가 민지를 불렀어요.

[그림]

엄마였어요.
민지가 가방을 안 가지고 가서 엄마가 버스로 급하게 민지 가방을 가지고 왔어요.
민지가 엄마한테(서) 가방을 받았어요.
사람들이 민지를 쳐다봤어요.
조금 창피해서 뒷자리로 갔어요.
민지가 버스(를) 탈 때 보통 음악을 들어요.
그래서 오늘도 이어폰을 끼고 음악을 들었어요.
그런데 너무 졸려서 잠이 들었어요.

[그림]

10분 정도가 지났어요.
민지가 잠에서 깼어요.
민지가 (잠에서) 깼을 때, 버스가 이미 성수동에 와(서) 있었어요.
민지가 버스에서 급하게 내렸어요.
그런데 (버스에서) 내릴 때 너무 급하게 내려서 발목을 접질렸어요.
민지가 발목이 너무 아파서 빨리 걷지 못했어요.
그래서 민지가 도서관에 천천히 걸어갔어요.
두 사람이 9시에 만나기로 했어요.
그런데 민지가 도서관에 도착했을 때(는) 벌써 9시 10분이었어요.
“어? 너 왜 그래?”
민지가 이상하게 걸어서 토니가 민지를 보고 놀라서 물었어요.

[그림]

“버스에서 내릴 때 발목을 접질렸어.”
“너 병원(에) 안 가도 돼?”
“괜찮아. 오늘은 그냥 공부하고 내일 시험 끝나고 병원에 갈 거야.”
“집에 갈 때는 어떻게 할 거야?”
“엄마한테 전화했어. 이따가 엄마가 나(를) 데리러 올 거야”
민지가 발목이 아팠지만 참고 12시까지 도서관에서 공부했어요.
12시에 민지하고 토니가 식당에 밥을 먹으러 갔어요.
‘민지 발목’ 때문에 두 사람이 천천히 걸어서 식당에 갔어요.
식당에 도착해서 라면하고 김밥을 주문했어요.

[그림]

“너 기억 나? 너 초등학교 6학년 때도 발목 다쳤잖아”
“어, 기억나. 그 때 니가 학교에서 우리 집까지 데려다 줬잖아”
민지하고 토니가 어렸을 때부터/어릴 때부터 친구예요/였어요.
민지가 초등학교 6학년 때 토니네 학교로 전학왔어요.
두 사람이 어렸을 때/어릴 때 키가 아주 컸어요.
민지가 전학왔을 때 토니가 제일 뒤에 앉아 있었어요.
그리고 그 때 토니가 짝이 없었어요.
그래서 민지가 토니하고 같이 앉았어요/앉기 시작했어요.
민지가 한국으로 이사올 때 미국에서 플레이밍 핫 치토스를 많이 가지고 왔어요.
플레이밍 핫 치토스는 오리지날 치토스보다 (더) 매워요.
민지가 그날 토니한테 치토스를 좀 줬어요.
토니가 너무 좋아했어요.
그 날 민지가 체육 시간에 발목을 다쳤어요.
그래서 토니가 민지를 집에/집까지 데려다 줬어요.

[그림]

그날부터 민지하고 토니가 친구가 됐어요.
“너 중학교 1학년 때 우리 둘이 댄스 대회에서 3등 할 때/ 했을 때(가) 기억 나?”
민지가 물었어요.
“어 기억 나. 갑자기 왜 (물어/ 물어봐?)”
“그 때 진짜 재미있었어. 그치 (그렇지?)?”
“그치. 재미있었지”
“중학교 2학년 때 한강에서 캠핑할 때/했을 때(가) 기억 나?”
“어 기억 나지. 너 근데 오늘 조금 이상하다. 왜 자꾸 옛날 이야기 해?”
민지가 조금 슬퍼 보였어요.
“나 이민 가”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #24 (513–514) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「시험 끝난 날」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 오늘 축구를 하거나 골프를 칠 거예요", level: "Beginner 2", episode: 1, title: "",
    en: "Today Minji Will Play Soccer or Golf",
    date: "2026-12-06",
    images: ["g2b-24-1.jpg"],
    audioSoon: true,
    target: {
      title: "A-거나 B",
      banmal: "A-거나 B",
      note: "A-거나 B joins two actions with \"or\": do A or do B.",
      examples: [
        ["민지가 오늘 축구를 하거나 골프를 칠 거예요.", "Today Minji is going to play soccer or golf."],
      ],
    },
    text: `
민지가 2주(일) 전부터 ‘영어 시험 공부’를 했어요.
민지가 오늘 영어 시험을 봤어요/쳤어요.
오늘 1시에 시험이 끝났어요.
그래서 민지네 학교 학생들이 이번 주에 시간이 많아요.
민지가 오늘 축구를 하거나 골프를 칠 거예요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #25 (516–519) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「심심한 민수」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민수가 민지하고 같이 놀고 싶어 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minsu Wanted to Hang Out with Minji",
    date: "2026-12-06",
    images: ["g2b-25-1.jpg", "g2b-25-2.jpg"],
    audioSoon: true,
    target: {
      title: "-고 싶어 하다 / -(으)ㄹ 수 없었어요",
      banmal: "-고 싶어 해 / -(으)ㄹ 수 없었어",
      note: "Use -고 싶어 하다 to say what someone else (he/she) wants to do. -(으)ㄹ 수 없었어요 means \"could not\".",
      examples: [
        ["(민수가) 민지하고 같이 놀고 싶어 했어요.", "Minsu wanted to hang out with Minji."],
        ["바빠서 민지가 민수하고 놀 수 없었어요.", "Minji was busy, so she couldn't hang out with Minsu."],
      ],
    },
    text: `
어제는 일요일이었어요.
민수가 심심해 했어요.
(민수가) 민지하고 같이 놀고 싶어 했어요.
민지하고 같이 놀고 싶어서 민지한테 전화했어요.
그런데 민지가 세 달 전부터 “TOPIK 공부”를 시작했어요.
3주(일) 뒤에 TOPIK시험이 있어요.
그래서 어제 바빴어요.
바빠서 민지가 민수하고 놀 수 없었어요.

[그림]

민지가 바빠서 민수하고 놀 수 없었어요.
그래서 민수가 토니한테 전화했어요.
토니가 한 달 전부터 축구 연습을 시작했어요.
2주 (일) 뒤에 다른 학교하고 시합이 있었어요.
그래서 바빴어요.
바빠서 민수하고 놀 수 없었어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #28 (531–534) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 피자 네 조각」, 옛 주소는 app.js BOOK_ALIAS).
    book: "내일 먹으려고 네 조각 남겼어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Saved Four Slices to Eat Tomorrow",
    date: "2026-12-06",
    images: ["g2b-28-1.jpg", "g2b-28-2.jpg"],
    audioSoon: true,
    target: {
      title: "남기다 / 남다",
      banmal: "남겼어 / 남았어",
      note: "남기다 means someone leaves (saves) some food: 민지가 피자를 남겼어요. 남다 means something is left over: 피자가 남았어요.",
      examples: [
        ["그렇지만 오늘은 내일 먹으려고 네 조각(을) 남겼어요.", "But today she saved four slices to eat tomorrow."],
        ["“아, 나 오늘 피자 먹었는데, 네 조각 남았어. 니가 먹어.”", "Minji: Oh, I had pizza today, and there are four slices left. You eat them."],
      ],
    },
    text: `
민지가 오늘 피자를 주문했어요.
민지가 피자를 진짜 좋아해서 여덟 조각 다 먹을 수 있어요.
그렇지만 오늘은 내일 먹으려고 네 조각(을) 남겼어요.

[그림]

그 때 토니가 집에 놀러 왔어요.
“아, 배고파. 야, 먹을 거 (좀) 있냐?”
“아, 나 오늘 피자 먹었는데, 네 조각 남았어. 니가 먹어.”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #29 (535–536) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「남은 라면」, 옛 주소는 app.js BOOK_ALIAS).
    book: "라면이 반 정도 남았어요", level: "Beginner 2", episode: 1, title: "",
    en: "About Half of the Ramyeon Was Left",
    date: "2026-12-06",
    images: ["g2b-29-1.jpg", "g2b-29-2.jpg"],
    audioSoon: true,
    target: {
      title: "남다 / 남은 N",
      banmal: "남았어 / 남은 N",
      note: "남다 means something is left over. 남은 N means \"the leftover N\".",
      examples: [
        ["라면이 반 정도 남았어요.", "About half of the ramyeon was left."],
        ["민지가 남은 라면을 싱크대에 버렸어요.", "Minji threw the leftover ramyeon into the sink."],
      ],
    },
    text: `
“엄마, 라면 먹고 싶어요”
민지가 엄마한테 라면이 먹고 싶다고 했어요.
그래서 엄마가 (민지한테) 라면을 두 개 끓여 줬어요.

[그림]

민지가 보통 라면을 두 개 먹어요.
그런데 아까 과자를 먹어서 라면을 다 못 먹었어요.
라면이 반 정도 남았어요.
민지가 남은 라면을 싱크대에 버렸어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #30 (537–544) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「게임 벌칙」, 옛 주소는 app.js BOOK_ALIAS).
    book: "복수하려고 자기가 이길 때까지 기다렸어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Waited Until She Won to Get Revenge",
    date: "2026-12-06",
    images: ["g2b-30-1.jpg", "g2b-30-2.jpg", "g2b-30-3.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/af7Br7K_2aY", "https://youtu.be/sF1LR_4dgbw", "https://youtu.be/iKiMIzUc2hE", "https://youtu.be/dLfdER4Ci78", "https://youtu.be/ohWY36RqaLc", "https://youtu.be/ngPb-fhCbQ0"],
    target: {
      title: "-(으)려고 / -(으)ㄹ 때까지",
      banmal: "-(으)려고 / -(으)ㄹ 때까지",
      note: "-(으)려고 means \"in order to\". -(으)ㄹ 때까지 means \"until\". Also see 때리다 (to hit): 한 대 (one hit), 살살 (softly), 세게 (hard).",
      examples: [
        ["그래서 (티나가) 복수하려고 자기가 이길 때까지 기다렸어요.", "So, to get revenge, Tina waited until she won."],
        ["그래서 티나가 벌칙으로 제리(의) 손목을 한 대 때렸어요.", "So, as the penalty, Tina hit Jerry's wrist once."],
      ],
    },
    text: `
티나가 제리하고 게임을 했어요.
처음에 티나가 이겼어요.
그래서 티나가 벌칙으로 제리(의) 손목을 한 대 때렸어요.
살살 때렸어요.

[그림]

그 다음에는 제리가 이겼어요.
제리가 티나(의) 이마를 한 대 때렸어요.
근데 세게 때렸어요.

[그림]

티나가 화가 났어요.
그래서 (티나가) 복수하려고 자기가 이길 때까지 기다렸어요.
마침내 이겨서 티나가 제리의 뺨을 때렸어요.
진짜 세게 때렸어요.
제리가 많이 아파했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #31 (545–549) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「엄마의 쿠키」, 옛 주소는 app.js BOOK_ALIAS).
    book: "엄마한테 쿠키 만들어 달라고 졸랐거든요", level: "Beginner 2", episode: 1, title: "",
    en: "I Begged Mom to Make Cookies",
    date: "2026-12-06",
    images: ["g2b-31-1.jpg", "g2b-31-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/AZQy3P7cj8s", "https://youtu.be/LrBfm3ji3ks"],
    target: {
      title: "-아/어 달라고 하다 / -당",
      banmal: "-아/어 달라고 해 / -당",
      note: "-아/어 달라고 하다 reports a request: \"asked (someone) to do ... for me\". -당 means \"per\": 한 사람당 두 개 = two per person.",
      examples: [
        ["어제 저하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든요.", "Yesterday my younger siblings and I begged Mom to make cookies."],
        ["쿠키를 한 사람당 두 개(씩) 줬는데 너무 적어서 더 먹고 싶었어요.", "She gave us two cookies each, but it was too few, so I wanted to eat more."],
      ],
    },
    text: `
어제 저하고 동생들이 엄마한테 쿠키 만들어 달라고 졸랐거든요.
그래서 엄마가 쿠키를 6 개 만들어서 우리한테 똑같이 나눠 줬어요.

[그림]

쿠키를 한 사람당 두 개(씩) 줬는데 너무 적어서 더 먹고 싶었어요.
그래서 엄마한테 더 만들어 달라고 하니까 엄마가 오늘은 안 된다고 했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2b #32 (550–555) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「티나의 강아지 쿠키」, 옛 주소는 app.js BOOK_ALIAS).
    book: "만들 줄 몰라서 엄마한테 도와달라고 했어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Didn't Know How to Make Them, So She Asked Mom for Help",
    date: "2026-12-06",
    images: ["g2b-32-1.jpg", "g2b-32-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/5f4tz92RdzQ", "https://youtu.be/yCi-S_xixqc", "https://youtu.be/9yz-8ANkN_k", "https://youtu.be/I6X8mI4jDVY"],
    target: {
      title: "-(으)ㄹ 줄 모르다 / -아/어 달라고 하다",
      banmal: "-(으)ㄹ 줄 몰라 / -아/어 달라고 해",
      note: "-(으)ㄹ 줄 모르다 means \"to not know how to\". -아/어 달라고 하다 reports a request: \"asked for ... / asked someone to do ...\".",
      examples: [
        ["근데 만들 줄 몰라서 엄마한테 (쿠키를) 만드는 거(를) 도와달라고 했어요.", "But she didn't know how to make them, so she asked her mom to help her."],
        ["한 강아지당 두 개(씩) 줬는데 더 달라고 했어요.", "She gave each dog two, but they wanted more."],
      ],
    },
    text: `
티나한테 강아지가 다섯 마리 있는데 생일이 다 똑같아요.
어제가 생일이어서 티나가 강아지들한테 ‘강아지 쿠키’를 만들어 주고 싶었어요.
근데 만들 줄 몰라서 엄마한테 (쿠키를) 만드는 거(를) 도와달라고 했어요.
그래서 엄마가 (쿠키를) 만드는 거 도와줬어요.

[그림]

쿠키를 열 개 만들어서 강아지들한테 쿠키를 똑같이 나눠 줬어요.
한 강아지당 두 개(씩) 줬는데 더 달라고 했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #34 (561–583) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「햄버거가 땡기는 날」, 옛 주소는 app.js BOOK_ALIAS).
    book: "햄버거 당기는데, 롯데리아 갈래?", level: "Beginner 2", episode: 1, title: "",
    en: "I'm Craving a Burger. Wanna Go to Lotteria?",
    date: "2026-12-06",
    images: ["g2b-34-1.jpg", "g2b-34-2.jpg", "g2b-34-3.jpg", "g2b-34-4.jpg", "g2b-34-5.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/WVjU24paufA"],
    target: {
      title: "-(으)ㄹ래요? / -(으)ㄹ까요?",
      banmal: "-(으)ㄹ래? / -(으)ㄹ까?",
      note: "-(으)ㄹ래? asks what the other person wants to do (\"Do you want to...?\"). -(으)ㄹ까? suggests doing something together (\"Shall we...?\").",
      examples: [
        ["“난 불고기 버거 먹을 건데 넌 뭐 먹을래?”", "I'm going to have a bulgogi burger. What do you want to eat?"],
        ["“너겟 하나 시켜서 나눠 먹을까?”", "Shall we order some nuggets and share them?"],
      ],
    },
    text: `
“야, 햄버거(가) 당기는데, 롯데리아 갈래?”
제리가 토니한테 롯데리아에 가자고 했어요.
“콜”
오늘따라 롯데리아에 사람이 많았어요.
“아~ 오늘따라 왜 이렇게 사람이 많아? 자리가 없네”
10분 정도 기다리니까 자리가 났어요.
“야, 저기 자리 났다. 얼른 앉자”
“난 불고기 버거 먹을 건데 넌 뭐 먹을래?”
제리가 토니한테 물었어요.
“난 빅맥 (먹을래/먹을게)”
“너겟 하나 시켜서 나눠 먹을까?”
“좋지”

[그림]

“내가 주문할 테니까 너는 자리 지켜”
제리가 자기가 주문할 테니까 토니한테 (토니는) 자리를 지키라고 했어요.
“그래. 알았어”
제리가 가서 주문하고 토니가 자리를 지키기로 했어요.
1분 뒤에 음식이 나왔어요.
너겟이 총 여섯 개였어요.
두 사람이 세 개씩 나눠서/나누어서/나누어/나눠 먹었어요.
두 사람이 오랜만에 만나서 할 이야기가 많았어요.
그래서 많은 대화를 나누었어요/나눴어요.

[그림]

제리가 배가 불러서 불고기 버거를 반밖에 못 먹었어요.
“아, 배불러. 내 거 좀 먹어 줘.”
제리가 배가 부르다고 하면서 자기 거 좀 먹어 달라고 했어요.
그래서 토니가 제리 버거를 먹어줬어요.
“너 미술 숙제 다 했어?”
제리가 토니한테 물었어요.
“어, 다 했어. 너는 (다 했어)?”
“아니, 아직. 너무 어렵더라구. 니가 좀 도와줄래?”
“공짜로는 안 되고 빙수 사주면 도와주지”
“좋아. 사줄게”
“진짜지? 약속했다”
“아, 알았어”

[그림]

제리가 토니하고 한 시간 정도 더 대화/이야기를 나누었어요.
내일 숙제하러 다시 만나기로 하고 4시에 헤어졌어요.
“안녕, 내일 보자”
“어, 가라~”
4시 반에 집에 도착했어요.
집에 가족들이 다 있었어요.
아버지가 케이크를 사(서)왔어요/사오셨어요.
“얘들아! 케이크 먹자~”
아버지가 케이크를 아이들한테 한 조각씩 나눠 줬어요/나눠 주셨어요.

[그림]

케이크를 다 먹고 (집) 대청소를 하기로 했어요.
“자, 이제 청소하자”
아버지가 아이들한테 일을 나누어 줬어요.
“제리 너는 거실 청소해. 대니는 부엌 (청소)하고. 엘리스는… 어디 보자… 너는 화장실 청소해라”
제리한테는 거실을 청소하라고 했어요.
대니는 부엌을 청소하라고 했어요.
엘리스는 화장실을 청소하라고 했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #35 (591–592) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지 아버지의 젊은 시절」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지 아버지가 어렸을 때 강남에 살았었어요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji's Dad Used to Live in Gangnam When He Was Young",
    date: "2026-12-06",
    images: ["g2b-35-1.jpg", "g2b-35-2.jpg"],
    audioSoon: true,
    target: {
      title: "-았었어요 / -었었어요",
      banmal: "-았었어 / -었었어",
      note: "Use -았었어요/-었었어요 for something that was true in the past but is not true anymore. Plain -았어요/-었어요 often works too, but -았었어요 stresses that things have changed.",
      examples: [
        ["민지 아버지가 어렸을 때 강남에 살았었어요.", "When Minji's father was young, he lived in Gangnam."],
        ["민지 아버지가 고등학교 때 기타를 자주 쳤었어요.", "In high school, Minji's father often played the guitar."],
      ],
    },
    text: `
민지 아버지가 어렸을 때 강남에 살았었어요.
그때는 강남에 논이 많았었어요.
땅 가격이 쌌었어요.
그런데 갑자기 땅 가격이 올랐어요.
그때 민지 아버지네가 땅이 많았었어요.
그 땅을 다 팔아서 부자가 됐어요.

[그림]

민지 아버지가 고등학교 때 기타를 자주 쳤었어요.
친구들하고 같이 공연도 했었어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #37 (595–598) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아빠, 스케이트 탈 줄 알아요?", level: "Beginner 2", episode: 1, title: "",
    en: "Dad, Can You Skate?",
    date: "2026-12-06",
    images: ["g2b-37-1.jpg", "g2b-37-2.jpg", "g2b-37-3.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ 줄 알아요 / 몰라요",
      banmal: "-(으)ㄹ 줄 알아 / 몰라",
      note: "Use -(으)ㄹ 줄 알아요 to say you know how to do something, and -(으)ㄹ 줄 몰라요 to say you don't know how.",
      examples: [
        ["“아빠, 스케이트(를) 탈 줄 알아요?”", "Dad, do you know how to skate?"],
        ["“네, 풀 줄 몰라요. 너무 어려워요”", "No, I don't know how to solve it. It's too hard."],
      ],
    },
    text: `
오늘 수학선생님이 수학 숙제를 많이 내줬어요.
(민지가) 그 숙제를 내일까지 다 해야 돼요.
그래서 집에 오자마자 숙제를 하기 시작했어요.
그런데 문제가 너무 어려웠어요.
“아빠, 이 문제(를) 푸는 거(를) 좀 도와주세요”
“너 이거 풀 줄 몰라?”
“네, 풀 줄 몰라요. 너무 어려워요”
“어디 보자… 음… 어렵네. 아빠가 옛날에는 이거 풀 줄 알았는데 이제는 다 잊어버렸네.”

[그림]

아버지하고 민지가 3시간 만에 숙제를 끝냈어요.
“아빠, 스케이트(를) 탈 줄 알아요?”
“응, 탈 줄 알아. 왜?”
“저(한테) 스케이트 좀 가르쳐 주세요. 제 친구들은 다 스케이트 탈 줄 아는데 저만 탈 줄 몰라요”

[그림]

“그래, 알았어. 너 구두 닦을 줄 알아? 아빠 구두를 닦아주면 스케이트 가르쳐 줄게.”
“닦을 줄 몰라요. 그것도 좀 가르쳐 주세요.”
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #38 (600–603) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「엄마의 크리스마스 선물 작전」, 옛 주소는 app.js BOOK_ALIAS).
    book: "노트북을 넣어야 하기 때문에 큰 걸로 샀어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Bought Big Ones Because She Had to Fit Laptops in Them",
    date: "2026-12-06",
    images: ["g2b-38-1.jpg", "g2b-38-2.jpg", "g2b-38-3.jpg", "g2b-38-4.jpg"],
    audioSoon: true,
    target: {
      title: "-기 때문에 / -(으)ㄴ 채로",
      banmal: "-기 때문에 / -(으)ㄴ 채로",
      note: "-기 때문에 gives a reason (\"because\"). -(으)ㄴ 채로 means you do something while staying in a state, like still wearing pajamas.",
      examples: [
        ["노트북을 넣어야 하기 때문에 큰 걸로 샀어요.", "Because she had to fit laptops in them, she bought big ones."],
        ["가족들이 오전 9시에 일어나서 잠옷을 입은 채로 다 같이 크리스마스 선물을 열어 봤어요.", "The family got up at 9 a.m. and, still in their pajamas, opened the Christmas presents together."],
      ],
    },
    text: `
12월 15일
민지는 크리스마스 선물로 노트북을 가지고 싶어하고 엘리스는 키즈 노트북을 가지고 싶어했어요.
그래서 민지 어머니가 아이들한테 주려고 쇼핑몰에 크리스마스 선물을 사러 갔어요.
그런데 쇼핑몰에서 노트북을 세일 안 하고 있었어요.
그래서 그냥 집에 돌아와서 아마존에서 가격을 체크했어요.
아마존에서 파는 가격이 더 쌌어요.
그래서 아마존으로 주문(을) 했어요.

[그림]

12월 23일
오전에 택배가 왔어요.
민지하고 엘리스 크리스마스 선물이었어요.
어머니가 아이들 몰래 경비실 앞에 가서 택배를 가지고 왔어요.
택배상자를 방 (안)에 숨기고 아이들하고 같이 크리스마스 트리를 장식했어요.

[그림]

12월 24일
어머니가 크리스마스 양말을 사는 걸 잊어버렸어요.
급하게 마트에 가서 크리스마스 양말을 사왔어요.
노트북을 넣어야 하기 때문에 큰 걸로 샀어요.
아이들 몰래 선물(들)을 포장하고 크리스마스 양말에 넣었어요.
그리고 안 보이는 곳에 숨겼어요.
민지 아버지는 오늘 연말 모임 때문에 집에 늦게 와서 엄마가 혼자 다 했어요.

[그림]

12월 25일
가족들이 오전 9시에 일어나서 잠옷을 입은 채로 다 같이 크리스마스 선물을 열어 봤어요.
민지는 산타 할아버지가 없는 걸 알아요.
그런데 아직 엘리스는 산타 할아버지가 있다고 생각해요.
그래서 ‘산타 할아버지 감사합니다’ 라고 말했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #40 (611–612) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「해도 지고 사랑도 지고」, 옛 주소는 app.js BOOK_ALIAS).
    book: "고개를 숙이고 걷다가 고개를 드니까 앞에 노을이 보였어요", level: "Beginner 2", episode: 1, title: "",
    en: "Walking with Her Head Down, She Looked Up and Saw the Sunset",
    date: "2026-12-06",
    images: ["g2b-40-1.jpg", "g2b-40-2.jpg"],
    audioSoon: true,
    target: {
      title: "-다가 / -는구나",
      banmal: "-다가 / -는구나",
      note: "-다가 means you were doing one thing when something else happened. -는구나 shows that you just noticed or realized something (\"Oh, I see...\").",
      examples: [
        ["고개를 숙이고 걷다가 고개를 드니까 앞에 노을이 보였어요.", "She was walking with her head down, and when she looked up, she saw the sunset in front of her."],
        ["“아… 해도 지고, 사랑도 지는구나”", "Ah... the sun is setting, and so is my love."],
      ],
    },
    text: `
“우리 이제 그만하자”
티나가 심각한 목소리로 말했어요.
“무슨 말이야?”
“헤어지자고 (말했잖아)”
30분 전에 민지가 티나하고 헤어졌어요.
고개를 숙이고 걷다가 고개를 드니까 앞에 노을이 보였어요.
해가 지고 있었어요.
“아… 해도 지고, 사랑도 지는구나”

[그림]

티나와의 지난 추억들이 생각났어요.
특히 작년 새해 첫날에 바다에 해돋이를 보러 간 날이 생각났어요.
그때 해가 뜨는 모습을 보면서 영원히 헤어지지 말자고 맹세했던 기억도 났어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #41 (613–614) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 모자 모으기」, 옛 주소는 app.js BOOK_ALIAS).
    book: "돈이 없어서 싼 모자밖에 안 사요", level: "Beginner 2", episode: 1, title: "",
    en: "She Only Buys Cheap Hats Because She Has No Money",
    date: "2026-12-06",
    images: ["g2b-41-1.jpg"],
    audioSoon: true,
    target: {
      title: "N밖에 없어요 / 안 사요",
      banmal: "N밖에 없어 / 안 사",
      note: "밖에 means \"only,\" but it always goes with a negative word like 없어요, 안, or 못.",
      examples: [
        ["돈이 없어서 싼 모자밖에 안 사요.", "She doesn't have money, so she only buys cheap hats."],
        ["그런데 파란 모자는 한 개밖에 없어요.", "But she only has one blue hat."],
      ],
    },
    text: `
민지가 예쁜 모자를 모아요.
그래서 모자를 많이 사요.
그렇지만 비싼 모자는 안 사요.
돈이 없어서 싼 모자밖에 안 사요.
민지가 빨간 모자가 10개 있어요.
검은 모자도 10개 있어요.
그런데 파란 모자는 한 개밖에 없어요.
노란 모자도 한 개밖에 없어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #42 (615–617) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「민지의 토요일 등산」, 옛 주소는 app.js BOOK_ALIAS).
    book: "민지가 맑은 날에만 등산 가요", level: "Beginner 2", episode: 1, title: "",
    en: "Minji Only Goes Hiking on Clear Days",
    date: "2026-12-06",
    images: ["g2b-42-1.jpg"],
    audioSoon: true,
    target: {
      title: "A-(으)ㄴ + N",
      banmal: "A-(으)ㄴ + N",
      note: "To put a describing word in front of a noun, add -ㄴ or -은: 낮다 → 낮은 산 (a low mountain), 크다 → 큰 가방 (a big bag).",
      examples: [
        ["보통 낮은 산에 가요.", "She usually goes to low mountains."],
        ["큰 가방을 멨어요.", "She carried a big backpack."],
      ],
    },
    text: `
민지가 등산을 좋아해요.
그래서 매주 토요일에 등산을 가요.
보통 낮은 산에 가요.
높은 산에는 힘들어서 안 가요.
남산은 낮은 산이에요.
한라산은 높은 산이에요.
민지가 맑은 날에만 등산 가요.
흐린 날에는 등산 안 가요.
오늘 날씨가 맑았어요.
그래서 등산을 갔어요.
큰 가방을 멨어요.
그리고 편의점에서 작은 생수를 세 병 샀어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #43 (618–634) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「경포대 여행」, 옛 주소는 app.js BOOK_ALIAS).
    book: "탄 삼겹살을 먹었어요", level: "Beginner 2", episode: 1, title: "",
    en: "They Ate Burnt Samgyeopsal",
    date: "2026-12-06",
    images: ["g2b-43-1.jpg", "g2b-43-2.jpg", "g2b-43-3.jpg"],
    audioSoon: true,
    target: {
      title: "V-(으)ㄴ + N",
      banmal: "V-(으)ㄴ + N",
      note: "Add -(으)ㄴ to an action verb to describe a noun with something that already happened: 사다 → 산 소주 (the soju she bought), 먹다 → 먹은 삼겹살 (the pork belly she ate).",
      examples: [
        ["편의점에서 산 소주를 한 잔 마셨어요.", "She drank a glass of the soju she had bought at the convenience store."],
        ["아까 먹은 삼겹살을 다 토했어요.", "She threw up all the pork belly she had eaten earlier."],
      ],
    },
    text: `
민지가 친구들하고 경포대에 놀러 갔어요.
민지가 수영을 못 해서 얕은 물에서 놀았어요.
티나하고 토니는 수영을 잘 해서 깊은 물에서 수영을 했어요.
민지가 친구들하고 따로 놀았어요.
친구들이 민지한테 “야, 거기 너무 얕아. 여기로 와” 라고 했어요.
민지가 “안 돼, 거기 너무 깊어. 나 수영 잘 못해” 라고 했어요.

[그림]

저녁에 삼겹살을 구웠어요.
그런데 (삼겹살을) 너무 오래 구웠어요.
그래서 (삼겹살이) 다 탔어요.
민지가 “아… 다 탔다.” 라고 말했어요.
어쩔 수 없이 탄 삼겹살을 먹었어요.
맛이 없었어요.
편의점에서 산 소주를 한 잔 마셨어요.
“아~ 시원하다”
소주 때문에 기분이 좋았어요.

[그림]

저녁을 다 먹고 민지가 기타를 치면서 노래를 불렀어요.
December의 “깊은 밤 슬픈 노래”를 불렀어요.
노래가 끝났어요.
그런데 민지 앞에 어떤 여자들이 두 명 있었어요.
한 여자는 머리가 길고 다른 여자는 머리가 짧았어요.
짧은 머리 여자가 박수를 쳤어요.
긴 머리 여자가 물었어요.
“방금 부른 노래 이름이 뭐예요?”
긴 머리 여자가 민지한테 민지가 부른 노래 이름을 물었어요.
민지가 “December의 ‘깊은 밤 슬픈 노래’예요.”라고 대답했어요.
민지가 그 여자들하고 10분 정도 한국말로 이야기했어요.
그런데 갑자기 속이 안 좋았어요.
그래서 화장실에 갔어요.
그리고 토했어요.
아까 먹은 삼겹살을 다 토했어요.
아까 마신 소주를 다 토했어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #44 (635–636) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「(학생 이름)의 등산」, 2026-12-10 이름 이만→라나, 옛 주소는 app.js BOOK_ALIAS).
    book: "30분만 더 가면 돼요", level: "Beginner 2", episode: 1, title: "",
    en: "Just 30 More Minutes",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-(으)면 돼요",
      banmal: "-(으)면 돼",
      note: "Use -(으)면 돼요 to say \"you just need to ~\" or \"all you have to do is ~\". -(으)면 alone means \"if you ~\".",
      examples: [
        ["윤주: 30분만 더 가면 돼요.", "Yunju: You just need to go 30 more minutes."],
        ["윤주: 10분 정도만 더 가면 있어요.", "Yunju: It's only about 10 more minutes from here."],
      ],
    },
    text: `
라나: 안녕하세요. 수고하십니다.
윤주: 네, 수고하십니다.
라나: 정상까지 얼마나 걸려요?
윤주: 30분만 더 가면 돼요.
라나: 약수터가 어디에 있어요?
윤주: 10분 정도만 더 가면 있어요.
한국말 잘 하시네요. 어디서 오셨어요?
라나: 아랍에미리트에서 왔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #45 (637–638) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「(학생 이름)의 시장 쇼핑」, 2026-12-10 이름 이만→라나, 옛 주소는 app.js BOOK_ALIAS).
    book: "2개는 여기서 먹을게요", level: "Beginner 2", episode: 1, title: "",
    en: "I'll Eat Two Here",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ게요",
      banmal: "-(으)ㄹ게",
      note: "-(으)ㄹ게요 means \"I'll ~\". Use it when you decide or promise to do something, often as a reply to the other person.",
      examples: [
        ["2개는 여기서 먹을게요.", "I'll eat two here."],
        ["라나: 현금 드릴게요.", "Rana: I'll pay in cash."],
      ],
    },
    text: `
라나: 안녕하세요. 이거 어떻게 팔아요?
상인: 2개 5천원이에요.
라나: 혹시 여기 돼지고기 들어가요?
상인: 아니요. 안 들어가요.
라나: 그럼 4개 주세요. 2개는 포장 주시고요. 2개는 여기서 먹을게요.
상인: 네, 여기 있습니다.
라나: 여기 카드 돼요?
상인: 카드는 안 되고, 현금만 돼요. 계좌 이체도 돼요.
라나: 현금 드릴게요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #47 (642–666) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 제목 「하늘이가 울어요」, 옛 주소는 app.js BOOK_ALIAS).
    book: "수진이가 하늘이한테 분유를 먹여요", level: "Beginner 2", episode: 1, title: "",
    en: "Sujin Feeds Haneul Formula",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "먹어요 → 먹여요 / 자요 → 재워요",
      banmal: "먹여 / 재워",
      note: "먹어요 = eats, 먹여요 = feeds (makes someone eat). 자요 = sleeps, 재워요 = puts someone to sleep.",
      examples: [
        ["수진이가 하늘이한테 분유를 먹여요.", "Sujin feeds Haneul formula."],
        ["제이크가 하늘이를 재웠어요.", "Jake put Haneul to sleep."],
      ],
    },
    text: `
하늘이가 울어요.
수진이가 하늘이한테 분유를 먹여요.
하늘이가 분유를 먹어요.

저녁에 제이크가 집에 와요.
제이크: “하늘이 분유 먹였어?”
수진: “응, 먹였어.”
제이크: “기저귀는 갈았어?”
수진: “아니, 아직.”
제이크가 기저귀를 갈아요.
하늘이가 분유를 먹었어요.
기저귀도 갈았어요.
그런데 하늘이가 또 울어요!

새벽 세 시예요.
하늘이가 울어요.
제이크: “왜 울어?”
수진: “배고픈 것 같아.”
제이크가 분유를 먹여요.
수진: “하늘이가 똥 싼 것 같아.”
제이크가 기저귀를 갈아요.
그런데 하늘이가 또 울어요!
제이크: “졸린 것 같아.”
제이크가 하늘이를 안아요.
하늘이가 자요.
제이크가 하늘이를 재웠어요.
아침 여섯 시예요.
하늘이가 일어나요.
제이크가 울어요.
제이크: “나도 졸려요…”

장모님: “제이크 씨, 하늘이 잘 먹어요?”
제이크: “네, 잘 먹어요.”
장모님: “하루에 몇 번 먹어요?”
제이크: “여덟 번 먹어요.”
장모님: “밤에 잘 자요?”
제이크: “아니요, 잘 못 자요.”
“밤에 많이 울어요.”
장모님: “제이크 씨는요? 잤어요?”
제이크: “아니요… 못 잤어요.”
장모님: “내일 내가 갈게요.”
“제이크 씨는 자요.”
제이크: “감사합니다!”

제이크랑 수진이가 병원에 갔어요.
하늘이가 주사를 맞으러 갔어요.
의사: “하늘이 몸무게가 4킬로예요.”
“잘 크고 있어요.”
의사: “분유 하루에 몇 번 먹여요?”
제이크: “여덟 번 먹여요.”
하늘이가 주사를 맞았어요.
하늘이가 울어요.
수진이도 제이크도 울어요.
`,
  },
  {
    // 아기 있는 학생.pptx 1~7장 — 슬라이드에서 옮김(2026-12-10, 모리 지시서). 제목은 주오 결정(덧붙임). 그림은 슬라이드 그림 그대로. 오디오는 나중에. 연습 영상 = 학생용 아기 돌보기 6편.
    book: "아기 좀 잠깐 봐 주실래요?", level: "Beginner 2", episode: 1, title: "",
    en: "Could You Watch the Baby for a Moment?",
    date: "2026-12-10",
    images: ["agi-jake-1.jpg", "agi-jake-2.jpg", "agi-jake-3.jpg", "agi-jake-4.jpg", "agi-jake-5.jpg", "agi-jake-6.jpg", "agi-jake-7.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/cyY6hAlqpM8", "https://youtu.be/Y-7K6kCBctQ", "https://youtu.be/GXWZAixfEfE", "https://youtu.be/LtprBX7ypbs", "https://youtu.be/7QBDxKXfXLI", "https://youtu.be/vpWXYeB_dbo"],
    target: {
      title: "-(으)ㄹ게요",
      banmal: "-(으)ㄹ게",
      note: "-(으)ㄹ게요 = \"I'll ~\": a promise or offer to the listener. Only for what I (저/제가) will do. 받침 O → -을게요 (안다 → 안을게요), 받침 X → -ㄹ게요 (재우다 → 재울게요).",
      examples: [
        ["제이크: \"어머님, 제가 안을게요.\"", "Jake: \"Mother, I'll hold him.\""],
        ["제이크: \"어머님도 이제 쉬세요. 제가 하늘이 재울게요.\"", "Jake: \"You should rest now too, Mother. I'll put Haneul to sleep.\""],
      ],
    },
    text: `
저녁 여덟 시였어요.
제이크가 일 끝나고 집에 왔어요.
수진이가 방에서 자고 있었어요.
장모님이 거실에서 하늘이를 (돌)보고 있었어요.
하늘이가 울고 있었어요.

[그림]

제이크: "어머님, 저 왔어요."
장모님: "왔어? 오늘도 늦었네. 힘들겠다."
제이크: "네, 오늘도 일이 늦게 끝났어요."
제이크: "어머님, 제가 안을게요."
제이크가 하늘이를 안았어요.
그런데 하늘이가 계속 울었어요.

[그림]

제이크: "하늘이가 배(가) 고픈 것 같아요."
장모님: "아니야, 방금 분유 먹였어."
제이크: "그럼… 졸린 것 같아요."
장모님: "아니야, 아까 잤어."

[그림]

그때 냄새가 났어요.
제이크: "어? 하늘이가 똥(을) 싼 것 같아요. 제가 씻기고 기저귀 갈아 줄게요."

[그림]

제이크가 하늘이를 씻기고 기저귀를 갈았어요.
그리고 새 옷을 입혔어요.
하늘이가 웃었어요.
제이크: "이제 기분이 좋은 것 같아요."

[그림]

장모님: "우리 사위, 잘하네!"
제이크: "어머님도 이제 쉬세요. 제가 하늘이 재울게요."
장모님이 소파에 앉았어요.

[그림]

제이크가 하늘이를 재웠어요.
하늘이가 잠이 들었어요.
그런데 제이크도 하늘이 옆에서 잠이 들었어요.
장모님: "아이고, 둘 다 자네."
장모님이 웃었어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #47 안 (643–644) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아기가 배가 고픈 것 같아요", level: "Beginner 2", episode: 1, title: "",
    en: "The Baby Seems Hungry",
    date: "2026-12-06",
    images: ["g2b-47b-1.jpg", "g2b-47b-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/NefAkDv8NCk", "https://youtu.be/xQyJdUVTqDw"],
    target: {
      title: "-(으)ㄴ 것 같아요",
      banmal: "-(으)ㄴ 것 같아",
      note: "Put -(으)ㄴ 것 같아요 after a describing word to say \"it seems ~\" or \"I think ~\". No final consonant: -ㄴ (고픈). Final consonant: -은 (좋은).",
      examples: [
        ["아기가 배가 고픈 것 같아요.", "The baby seems hungry."],
        ["이제 아기가 기분이 좋은 것 같아요.", "Now the baby seems happy."],
      ],
    },
    text: `
아기가 울어요.
아기가 배가 고픈 것 같아요.
그래서 엄마가 아기한테 분유를 먹였어요.
이제 아기가 안 울어요.

[그림]

그런데 아기가 다시 울어요.
이번에는 아기가 똥(을) 싼 것 같아요.
그래서 엄마가 아기 기저귀를 갈았어요.
이제 아기가 기분이 좋은 것 같아요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #49 (679–687) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 에피소드 제목 「비 오는 밤의 손님」).
    book: "귀신", level: "Beginner 2", episode: 1, title: "화장을 하지 않았는데 얼굴이 아주 하얬어요",
    en: "The Ghost",
    date: "2026-12-06",
    images: ["g2b-49-1-1.jpg", "g2b-49-1-2.jpg", "g2b-49-1-3.jpg", "g2b-49-1-4.jpg", "g2b-49-1-5.jpg", "g2b-49-1-6.jpg", "g2b-49-1-7.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/3XLFfgzyYEM", "https://youtu.be/Af8cE64LRh8"],
    target: {
      title: "-지 않았는데",
      banmal: "-지 않았는데",
      note: "-지 않았는데 means \"didn't ~, but ...\". Here it sets up something strange: she didn't do A, but B happened anyway.",
      examples: [
        ["화장을 하지 않았는데 얼굴이 아주 하얬어요.", "She wasn't wearing makeup, but her face was very white."],
        ["립스틱을 바르지 않았는데 입술이 빨갰어요.", "She wasn't wearing lipstick, but her lips were red."],
      ],
    },
    text: `
작년 여름에 비 오는 날이었어요.
민우가 택시 기사인데, 그날은 손님이 너무 없었어요.

[그림]

그런데 새벽 한 시쯤에 망우리 공원 근처에서 어떤 여자가 손을 흔들었어요.

[그림]

비가 오는데 그 여자가 우산을 안 들고 있었어요.

[그림]

그 여자가 택시에 탔어요.
그리고 뒷좌석에 앉았어요.
민우가 백미러로 여자를 봤어요.
여름인데 여자가 빨간 목도리를 하고 있었어요.

[그림]

화장을 하지 않았는데 얼굴이 아주 하얬어요.

[그림]

립스틱을 바르지 않았는데 입술이 빨갰어요.
우산을 들고 있지 않았는데 머리카락이 젖지 않았어요.

[그림]

“어디로 갈까요?”
여자가 대답하지 않았어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #49 (687–695) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 에피소드 제목 「성수동 행복 아파트로」).
    book: "귀신", level: "Beginner 2", episode: 2, title: "백미러에 여자가 보이지 않았어요",
    en: "The Ghost",
    date: "2026-12-06",
    images: ["g2b-49-2-1.jpg", "g2b-49-2-2.jpg", "g2b-49-2-3.jpg", "g2b-49-2-4.jpg", "g2b-49-2-5.jpg", "g2b-49-2-6.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/seQingsuKKc", "https://youtu.be/wERstAnv2s0"],
    target: {
      title: "-지 않았어요 / -지 않고",
      banmal: "-지 않았어 / -지 않고",
      note: "-지 않았어요 = didn't ~ (like 안 -았/었어요). -지 않고 = without ~ing.",
      examples: [
        ["여자가 눈도 깜빡이지 않았어요.", "The woman didn't even blink."],
        ["민우가 더 이상 아무 말도 하지 않고 성수동까지 달렸어요.", "Without saying another word, Minwoo drove all the way to Seongsu-dong."],
      ],
    },
    text: `
여자가 눈도 깜빡이지 않았어요.
이상했어요.
“손님? 어디로 갈까요?”
민우가 다시 물었어요.

[그림]

여자가 아주 작은 목소리로 주소를 말했어요.
목소리가 잘 들리지 않았어요.

[그림]

민우가 또 물었어요.
“손님, 다시 한 번 말해 주세요.”

[그림]

여자가 말했어요.
“성수동 행복 아파트로 가 주세요.”

[그림]

그런데 갑자기 백미러에 여자가 보이지 않았어요.
민우가 뒤를 돌아보니까 그 여자가 있었어요.

[그림]

심장이 쿵쿵 빨리 뛰었어요.
손이 떨렸어요.
소름이 돋았어요.
민우가 더 이상 (뒤를) 돌아보지 않았어요.
‘뭐지? 귀신인가?’ 하고 속으로 생각했어요.
민우가 더 이상 아무 말도 하지 않고 성수동까지 달렸어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #49 (695–700) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 에피소드 제목 「101호」).
    book: "귀신", level: "Beginner 2", episode: 3, title: "여자가 집에 가서 가지고 오겠다고 했어요",
    en: "The Ghost",
    date: "2026-12-06",
    images: ["g2b-49-3-1.jpg", "g2b-49-3-2.jpg", "g2b-49-3-3.jpg", "g2b-49-3-4.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/M0q4pf8qH0E", "https://youtu.be/lFWq-q9x5TI"],
    target: {
      title: "-다고 하다 / -겠다고 하다",
      banmal: "-다고 했어 / -겠다고 했어",
      note: "Use -다고 하다 to report what someone said, and -겠다고 하다 when they said they would do something.",
      examples: [
        ["여자가 자기가 101호에 사는데 지금 돈이 없으니까 집에 가서 가지고 오겠다고 했어요.", "The woman said she lived in Unit 101 and had no money right now, so she would go home and get it."],
        ["민우가 무서워서 뒤를 돌아보지 않고 알겠다고 했어요.", "Minwoo was scared, so without looking back, he said okay."],
      ],
    },
    text: `
그리고 아파트 앞에 도착했어요.

[그림]

여자가 말했어요.
“아저씨, 제가 지금 돈이 없어요. 101호에 사는데 가서 (돈을) 가지고 올게요.”
여자가 자기가 101호에 사는데 지금 돈이 없으니까 집에 가서 가지고 오겠다고 했어요.

[그림]

민우가 무서워서 뒤를 돌아보지 않고 “네, 알겠어요.”라고 했어요.
민우가 무서워서 뒤를 돌아보지 않고 알겠다고 했어요.
10분이나 기다렸는데 여자가 돌아오지 않아서 민우가 101호로 갔어요.

[그림]

문을 두드리니까 어떤 아주머니가 나왔어요.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 #49 (701–705) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-10 제목 바꿈(옛 에피소드 제목 「빨간 목도리」).
    book: "귀신", level: "Beginner 2", episode: 4, title: "손님이 여기가 자기 집이라고 했어요",
    en: "The Ghost",
    date: "2026-12-06",
    images: ["g2b-49-4-1.jpg", "g2b-49-4-2.jpg", "g2b-49-4-3.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/_1hrLq5mygk", "https://youtu.be/BO1kS1nceV0"],
    target: {
      title: "-(이)라고 하다 / -(으)면서",
      banmal: "-(이)라고 했어 / -(으)면서",
      note: "N(이)라고 했어요 = said (that it is) N. -(으)면서 = while ~ing: two things happen at the same time.",
      examples: [
        ["여기가 자기 집이라고 했어요.", "She said this was her home."],
        ["그러니까 갑자기 아주머니가 눈물을 흘리면서 말했어요.", "Then suddenly, the woman spoke with tears running down her face."],
      ],
    },
    text: `
“제 택시를 탄 손님이 여기가 자기 집이라고 했어요. 근데 돈을 가지러 들어갔는데 안 나와서요…”

[그림]

“네? 여기는 저 혼자 살아요.”
“네?” 민우가 좀 혼란스러웠어요.
‘여기가 아닌가?’ 하고 돌아가려고 했어요.
그때 그 아주머니가 물었어요.
“혹시 그 여자가 빨간 목도리를 하고 있었어요?”
“네, 맞아요.”

[그림]

그러니까 갑자기 아주머니가 눈물을 흘리면서 말했어요.
“제 딸이에요.”
“그 목도리는 제가 만들어 줬어요. 딸아이가 작년 겨울에 죽었어요.”
`,
  },

  {
    // 뉴스타일 기초 1.pptx 기초 1 #17 (166–172) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에. 2026-12-09 Beginner 1 → Beginner 2, 본문 고침(모리 지시). 2026-12-09 제목 바꿈(옛 제목 「티나의 로봇 청소기」, 옛 주소는 app.js BOOK_ALIAS).
    book: "청소를 하려고 하는데 슬리퍼가 안 보였어요", level: "Beginner 2", episode: 1, title: "",
    en: "She Was About to Clean, but She Couldn't Find Her Slippers",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-(으)려고 하는데 / -아/어야겠다",
      banmal: "-(으)려고 하는데 / -아/어야겠어",
      note: "-(으)려고 하는데 means \"was about to ~, but …\" (something got in the way). -아/어야겠다 means \"I should ~ / I'd better ~\": a decision made on the spot.",
      examples: [
        ["티나가 청소를 하려고 하는데 슬리퍼가 안 보였어요.", "Tina was about to clean, but she couldn't find her slippers."],
        ["그래서 로봇 청소기를 사야겠다고 생각했어요.", "So she thought she should buy a robot vacuum."],
      ],
    },
    text: `
티나가 청소를 하려고 하는데 슬리퍼가 안 보였어요.
그래서 그냥 맨발로 했어요.
(진공)청소기로 구석구석 청소를 했어요.
40분 정도 걸렸어요.
허리가 아팠어요.
그래서 로봇 청소기를 사야겠다고 생각했어요.
친구가 로봇 청소기를 샀는데 너무 편하다고 했어요.
그래서 다음 주에 남편하고 같이 로봇 청소기를 사러 가기로 했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #1 (1) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "토니, 여자 친구 부모님을 뵈러 가요", level: "Beginner 3", episode: 1, title: "",
    en: "Tony Meets His Girlfriend's Parents",
    date: "2026-12-06",
    images: ["g3-01-1.jpg"],
    audioSoon: true,
    target: {
      title: "-는 편이에요 / N 정도면",
      banmal: "-는 편이야 / N 정도면",
      note: "-는 편이에요 means 'tend to' or 'is on the … side'; it softens what you say. N 정도면 means 'at N's level' or 'for someone like N'.",
      examples: [
        ["토니가 한국말을 꽤 잘하는 편인데, 존댓말이 아직 서툴러요.", "Tony speaks Korean pretty well, but he's still not good at polite speech."],
        ["너 정도면 한국말 진짜 잘하는 거야.", "For someone at your level, that's really good Korean."],
      ],
    },
    text: `
토니가 영국 사람인데, 여자친구가 한국 사람이에요.
오늘 여자 친구 집에 부모님을 뵈러 가기로 했어요.
토니가 한국말을 꽤 잘하는 편인데, 존댓말이 아직 서툴러요.
“야, 나 긴장돼. 실수하면 어떡하지?”
“괜찮아. 다 이해하실 거야. 너 정도면 한국말 진짜 잘하는 거야.”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #2 (2–11) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "백화점 쇼핑", level: "Beginner 3", episode: 1, title: "",
    en: "Shopping at the Department Store",
    date: "2026-12-06",
    images: ["g3-02-1.jpg", "g3-02-2.jpg", "g3-02-3.jpg", "g3-02-4.jpg"],
    audioSoon: true,
    target: {
      title: "A-어/아 보이다",
      banmal: "A-어/아 보여",
      note: "Use A-어/아 보이다 to say how something looks to someone: 멋있어 보였어요 = 'it looked cool'. The person who sees it often takes -는 or -한테.",
      examples: [
        ["(제리는) 그 옷이 멋있어 보였어요.", "The clothes looked cool to Jerry."],
        ["그렇지만 비싸 보였어요.", "But it looked expensive."],
      ],
    },
    text: `
제리하고 티나가 백화점에 쇼핑(을) 하러 갔어요
제리가 3층에서 어떤 옷을 봤어요.
(제리는) 그 옷이 멋있어 보였어요.
그런데 티나는 그 옷이 이상해 보였어요.

[그림]

티나가 제리한테 “이 옷(이) 이상해. 사지 마.”라고 했어요.
그렇지만 제리가 티나 말을 안 듣고 (옷을) 샀어요.
제리가 신나했어요.
티나가 여전히 그 옷이 이상해 보였어요.

[그림]

두 사람이 4층으로 올라갔어요.
티나가 4층에서 어떤 가방을 봤어요.
(티나가) 그 가방이 예뻐 보였어요.
그렇지만 비싸 보였어요.
제리한테도 그 가방이 예뻐 보였어요.
“예쁘다. 이거 사.”
“어, 근데 비싸 보여”
티나가 가방 가격을 체크했어요.
그런데 가방 가격이 생각보다 쌌어요.

[그림]

제리하고 티나가 8층으로 올라갔어요.
8층에는 푸드코트가 있어요.
두 사람이 음식을 주문하고 자리에 앉아서 기다렸어요.
그런데 티나가 아파 보였어요.
“괜찮아? 너 조금 아파 보여”
“어, 조금 피곤해. 너도 피곤해 보여＂
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #3 (30–33) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "콘서트에 간 날", level: "Beginner 3", episode: 1, title: "",
    en: "The Concert",
    date: "2026-12-06",
    images: ["g3-03-1.jpg", "g3-03-2.jpg"],
    audioSoon: true,
    target: {
      title: "화가 나다 · 신이 나다 · 짜증이 나다",
      banmal: "화가 나 · 신이 나 · 짜증이 나",
      note: "Feelings like anger, excitement and annoyance use 나다: 화가 나요 = 'gets angry'. With -(으)면 it tells what usually makes someone feel that way.",
      examples: [
        ["티나가 사람들이 약속 시간에 늦으면 화가 나요.", "Tina gets angry when people are late."],
        ["티나가 배가 고프면 짜증이 나요.", "Tina gets cranky when she's hungry."],
      ],
    },
    text: `
제리하고 티나가 오늘 콘서트를 보러 가기로 했어요.
그런데 제리가 약속 시간에 한 시간 늦어서 티나가 화가 많이 났어요.
티나가 사람들이 약속 시간에 늦으면 화가 나요.

[그림]

콘서트(장)에서 신나는 음악이 흘러나왔어요.
두 사람이 콘서트장에 들어갔어요.
제리가 신나는 음악을 들으면 신이 나요.
그래서 오늘 많이 신이 났어요.
다른 사람들도 신(이)나 보였어요.

제리하고 티나가 2 시간 동안 콘서트장에 있었어요.
그런데 콘서트가 아직 안 끝났어요.
티나가 배가 고파서 콘서트를 그만 보고 싶어했어요.
제리는 콘서트를 더 보고 싶어했어요.
티나가 배가 고프면 짜증이 나요.
티나가 배가 고파서 짜증이 났어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #4 (35–41) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "서준이와 상한 떡", level: "Beginner 3", episode: 1, title: "",
    en: "Seojun and the Spoiled Rice Cake",
    date: "2026-12-06",
    images: ["g3-04-1.jpg", "g3-04-2.jpg", "g3-04-3.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/sh3igBK8PUc", "https://youtu.be/FNbKMGDWTgQ"],
    target: {
      title: "-(으)려고 / -(으)려고 했어요",
      banmal: "-(으)려고 했어",
      note: "-(으)려고 means 'in order to'. -(으)려고 했어요 means 'was going to' or 'tried to' — often the plan didn't happen.",
      examples: [
        ["서준이가 오늘 국가대표 축구경기를 보려고 집에 일찍 왔어요.", "Seojun came home early today to watch the national team's soccer match."],
        ["식탁 위에 떡이 있어서 서준이가 그 떡을 먹으려고 했어요.", "There was rice cake on the table, so Seojun was going to eat it."],
      ],
    },
    text: `
서준이가 오늘 국가대표 축구경기를 보려고 집에 일찍 왔어요.
식탁 위에 떡이 있어서 서준이가 그 떡을 먹으려고 했어요.
그 때 민지가 “먹지 마. 그거 상했어＂라고 했어요.
서준이가 텔레비전으로 축구 경기를 보려고 했어요.
그런데 민지가 “거실에서 텔레비전 보지 마. 나 거실에서 숙제 해야 돼.”라고 했어요.
그래서 서준이가 방에 들어가서 축구를 봤어요.

[그림]

잠시 후에 아버지가 집에 왔어요.
아버지도 식탁에 있는 떡을 먹으려고 했어요.
서준이가 “그 떡 먹지 마세요. 상했어요＂라고 했어요.
서준이는 냉장고에서 다른 떡을 꺼냈어요.
“이거 드세요”

[그림]

서준이가 거실에서 숙제를 했어요.
그런데 너무 졸려서 졸았어요.
아버지가 서준이한테 “여기서 자지 마. 방에 들어가서 자”라고 했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #5 (43) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "축구 하고 중국집 가자", level: "Beginner 3", episode: 1, title: "",
    en: "Soccer, Then Chinese Food",
    date: "2026-12-06",
    images: ["g3-05-1.jpg", "g3-05-2.jpg"],
    audioSoon: true,
    target: {
      title: "-자 / -지 말자",
      banmal: "-자 / -지 말자",
      note: "-자 is the casual way to say 'let's …'. -지 말자 means 'let's not …'.",
      examples: [
        ["토니가 제리한테 “내일 축구 하자”라고 했어요.", "Tony said to Jerry, \"Let's play soccer tomorrow.\""],
        ["“나 돈 없어. 탕수육은 먹지 말자”", "Tony: \"I don't have money. Let's not get the sweet and sour pork.\""],
      ],
    },
    text: `
토니가 제리한테 전화했어요.
토니가 제리한테 “내일 축구 하자”라고 했어요.
제리가 “그래, 하자”
“축구 끝나고 중국집에 가자”

[그림]

“그래. 짜장면하고 탕수육(을) 먹자”
“나 돈 없어. 탕수육은 먹지 말자”
“괜찮아. 나 돈 있어”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #6 (44–64) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "롯데월드", level: "Beginner 3", episode: 1, title: "롯데월드에 가자",
    en: "Let's Go to Lotte World!",
    date: "2026-12-06",
    images: ["g3-06-1.jpg", "g3-06-2.jpg", "g3-06-3.jpg", "g3-06-4.jpg", "g3-06-5.jpg", "g3-06-6.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/xpm_HzDTTQE", "https://youtu.be/9HvmxUk51-w", "https://youtu.be/sR-jg_UdeE0", "https://youtu.be/Jue7_90Ygf8"],
    target: {
      title: "-자고 / -ㄴ다고 / -냐고 / -(으)라고 했어요",
      banmal: "-자고 / -ㄴ다고 / -냐고 / -(으)라고 했어",
      note: "Indirect speech: 'let's' becomes -자고, a statement becomes -ㄴ/는다고, a question becomes -냐고, and a command becomes -(으)라고, followed by 했어요 or 물었어요.",
      examples: [
        ["= 제리가 티나한테 내일 롯데월드(에) 가자고 (말)했어요.", "= Jerry suggested to Tina that they go to Lotte World tomorrow."],
        ["티나가 월요일에 돌아온다고 대답했어요.", "Tina answered that she'd be back on Monday."],
      ],
    },
    text: `
제리가 티나한테 전화(를) 했어요.
제리가 “내일 롯데월드(에) 가자”라고 (말)했어요.
= 제리가 티나한테 내일 롯데월드(에) 가자고 (말)했어요.

[그림]

티나가 “롯데월드? 아, 재미있겠다. 근데 나 내일 할머니 집에 가”라고 했어요.
= 티나가 내일 할머니 집에 간다고 (말) 했어요.

[그림]

제리가 “아, 그래? 그러면 언제 돌아와?”라고 물었어요.
제리가 (티나한테) 언제 돌아오냐고 물었어요/했어요.

[그림]

티나가 “월요일에 돌아와”라고 대답했어요.
티나가 월요일에 돌아온다고 대답했어요.

[그림]

제리가 “그래? 아… 아쉽다.”
제리가 아쉽다고 했어요.
“그러면 다음에 가자.”
그러면 다음에 가자고 했어요.

[그림]

제리가 “빨리 와~”라고 했어요.
제리가 빨리 오라고 했어요.
티나가 “알았어~”라고 했어요
티나가 알았다고 했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #7 (65–78) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "롯데월드", level: "Beginner 3", episode: 2, title: "롯데월드에 못 가",
    en: "Tina Can't Go to Lotte World",
    date: "2026-12-06",
    images: ["g3-07-1.jpg"],
    audioSoon: true,
    target: {
      title: "-냐고 물었어요 / -다고 했어요",
      banmal: "-냐고 물었어 / -다고 했어",
      note: "Report a question with -냐고 물었어요 and a statement with -다고 했어요. Past: 일했냐고, 일했다고. Can: 갈 수 있다고. Will: 일어날 거라고. Want: 타고 싶다고.",
      examples: [
        ["제리가 티나한테 몇 시까지 일했냐고 물었어요.", "Jerry asked Tina what time she worked until."],
        ["티나가 밤 12시까지 일했다고 말했어요.", "Tina said she worked until midnight."],
      ],
    },
    text: `
제리하고 티나가 오늘 롯데월드에 가기로 했어요.
그런데 아침에 티나한테서 전화(가) 왔어요.
제리가 전화를 받았어요.
티나가 “미안, 나 오늘 롯데월드(에) 못 가”라고 했어요.
티나가 오늘 롯데월드에 못 간다고 했어요.
= 티나가 오늘 롯데월드에 갈 수 없다고 했어요.

제리가 티나한테 “왜 (못 가)?”라고 물었어요.
제리가 티나한테 왜 못 가냐고 물었어요.
티나가 “나 아파”라고 했어요.
티나가 (자기가) 아프다고 했어요.
티나가 “나 아파서 못 가”라고 했어요.
티나가 제리한테 아파서 못 간다고 했어요.

제리가 티나한테 “왜 (아파)?”라고 물었어요.
제리가 티나한테 왜 아프냐고 물었어요.
티나가 제리한테 “어제 일을 너무 많이 했어＂라고 했어요.
티나가 제리한테 어제 일을 너무 많이 했다고 했어요.

제리가 티나한테 “몇 시까지 일했어?”라고 물었어요.
제리가 티나한테 몇 시까지 일했냐고 물었어요.
티나가 “밤 12시까지 일했어”라고 말했어요.
티나가 밤 12시까지 일했다고 말했어요.

제리가 티나한테 “내일은 갈 수 있어?”라고 물었어요.
제리가 티나한테 내일은 (롯데월드에) 갈 수 있냐고 물었어요.
티나가 제리한테 “응, 내일은 갈 수 있어”라고 (말)했어요.
티나가 제리한테 내일은 갈 수 있다고 (말)했어요.

제리가 티나한테 “내일 몇 시에 일어날 거야?”라고 물었어요.
제리가 티나한테 내일 몇 시에 일어날 거냐고 물었어요.
티나가 제리한테 “내일 8시에 일어날 거야”라고 말했어요.
티나가 제리한테 내일 8시에 일어날 거라고 (말)했어요.

제리가 티나한테 “내일 롯데월드에서 뭐 하고 싶어?＂라고 물었어요.
제리가 티나한테 내일 롯데월드에서 뭐 하고 싶냐고 물었어요.
티나가 제리한테 “롤러코스터(를) 타고 싶어＂라고 했어요.
티나가 제리한테 롤러코스터를 타고 싶다고 했어요
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #10 (101–104) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "요코의 소개팅", level: "Beginner 3", episode: 1, title: "",
    en: "Yoko's Blind Date",
    date: "2026-12-06",
    images: ["g3-10-1.jpg", "g3-10-2.jpg", "g3-10-3.jpg"],
    audioSoon: true,
    target: {
      title: "N을/를 좋아해요 vs N이/가 좋아요",
      banmal: "N을/를 좋아해 / N이/가 좋아",
      note: "좋아해요 is an action verb ('like') and takes 을/를. 좋아요 is a descriptive verb ('is good to me') and takes 이/가; use it for your own feelings, not for a third person. 무서워요 and 귀여워요 work like 좋아요.",
      examples: [
        ["“저는 BTS(를) 좋아해요.”", "Yoko: \"I like BTS.\""],
        ["= “저는 BTS(가) 좋아요.”", "= Yoko: \"I like BTS.\""],
      ],
    },
    text: `
요코가 소개팅을 했어요.
(요코가) 커피숍에서 그 남자를 만났어요.
요코가 그 남자하고 이야기를 많이 했어요.
남자가 물었어요. “가수 누구 좋아해요?”
요코가 대답했어요.
“저는 BTS(를) 좋아해요.”
= “저는 BTS(가) 좋아요.”
남자가 또 물었어요. “과일 뭐 좋아해요?”
요코가 대답했어요.
“저는 딸기(를) 좋아해요”
= “저는 딸기(가) 좋아요＂

[그림]

요코가 그 남자하고 고깃집에 갔어요.
그 남자가 물었어요.
“삼겹살 (이) 좋아요?”
“네, 좋아요”
요코가 대답했어요.
남자가 또 물었어요.
“맥주가 (더) 좋아요? 소주가 (더) 좋아요?”
“맥주가 (더) 좋아요＂

[그림]

요코하고 그 남자가 식당에서 이야기를 많이 했어요.
그 남자가 물었어요.
“무슨 영화 좋아해요?”
“저는 한국 공포영화를 좋아해요. (저는) 서양 공포영화는 안 좋아해요.
저는 한국 귀신이 무서워요. 저는 서양 귀신은 안 무서워요.”
“그래요? 저는 서양 귀신도 무서워요＂
“무슨 동물 좋아해요?”
저는 햄스터를 좋아해요. 저는 햄스터가 귀여워요.
“아, 그래요? 저는 햄스터가 별로 안 귀여워요”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #12 (111–113) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "어렸을 때 제리와 우유", level: "Beginner 3", episode: 1, title: "",
    en: "Little Jerry and His Milk",
    date: "2026-12-06",
    images: ["g3-12-1.jpg"],
    audioSoon: true,
    target: {
      title: "-던 / -았/었던",
      banmal: "-던 / -았/었던",
      note: "-던 and -았/었던 describe a noun with something that used to be true in the past: 가던 마트 = 'the store he used to go to'. -(으)ㄴ simply says it happened.",
      examples: [
        ["그 때 제리가 매일 가던/갔던/간 마트가 있는데 이름이 하나 마트였어요.", "Back then there was a store Jerry went to every day, and it was called Hana Mart."],
        ["제리가 어렸을 때 귀여웠는데 이제는 그 귀엽던/귀여웠던/귀여운 얼굴이 안 남아있어요.", "Jerry was cute when he was little, but that cute face is gone now."],
      ],
    },
    text: `
제리가 지금은 반에서 제일 키가 큰 학생이지만 초등학교 때는 반에서 키가 제일 작던/작았던/작은 학생이었어요.
그래서 키가 크려고 매일 우유를 사(서) 마셨어요.
그 때 제리가 매일 가던/갔던/간 마트가 있는데 이름이 하나 마트였어요.
거기서 매일 사던/샀던/산 우유가 있는데 이름이 “부산 우유”였어요.
지금은 부산에 안 사니까 살 수가 없어요.
제리가 어렸을 때 귀여웠는데 이제는 그 귀엽던/귀여웠던/귀여운 얼굴이 안 남아있어요.
지금은 (제리 얼굴이) 상남자 얼굴이에요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #13 (114–115) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아버지의 옛날 동네", level: "Beginner 3", episode: 1, title: "",
    en: "Dad's Old Neighborhood",
    date: "2026-12-06",
    images: ["g3-13-1.jpg", "g3-13-2.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ + noun / -던 + noun",
      banmal: "살 집 / 다니던 학교",
      note: "-(으)ㄹ before a noun points to the future (살 집 = the house we will live in). -던 (or -았/었던) looks back at the past (다니던 학교 = the school I used to go to).",
      examples: [
        ["“여기가 다음 달부터 우리가 살 집이야“", "\"This is the house we'll live in starting next month.\""],
        ["“사실 이 학교는 옛날에 내가 다니던/다녔던/다닌 학교야.”", "\"Actually, this is the school I went to a long time ago.\""],
      ],
    },
    text: `
제리네 가족이 아버지 회사 때문에 곧 이사가요.
최근 두달 동안 아버지가 이사갈 집을 찾아 다녔어요.
드디어 마음에 드는 집을 찾아서 오늘 계약하기로 했어요.
“저도 따라가도 돼요?”
“그래, 같이 가자“
아버지 차를 타고 30분 정도 가다가 어떤 예쁜 집에 도착했는데, 아버지가 그 집을 가리키면서 “여기가 다음 달부터 우리가 살 집이야“ 라고 했어요.
집 구경이 끝나고 그 집 근처에 있는 어떤 학교에 갔어요 .
아버지가 그 학교를 가리키면서 “여기가 앞으로 너희들이 다닐 학교야” 라고 말했어요.
“사실 이 학교는 옛날에 내가 다니던/다녔던/다닌 학교야.”

[그림]

‘학교 구경’을 다 하고 중국집에 갔어요.
“여기는 아빠가 옛날에 자주 짜장면(을) 먹던/먹었던/먹은 식당인데 주인이 바뀌어서 그런지 맛이 좀 다르네“
사실 이 동네는 아버지가 옛날에 살던/살았던 동네였어요.
그래서 아버지가 이 동네에 대한 추억이 많았어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #14 (116–117) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "없어진 수박", level: "Beginner 3", episode: 1, title: "",
    en: "The Missing Watermelon",
    date: "2026-12-06",
    images: ["g3-14-1.jpg", "g3-14-2.jpg"],
    audioSoon: true,
    target: {
      title: "-던 + noun",
      banmal: "먹던 수박 / 하던 거",
      note: "-던 before a noun means something was in the middle of happening and got stopped. 먹던 수박 = the watermelon I was eating (and didn't finish).",
      examples: [
        ["그래서 (제리가) 먹던 수박을 식탁 위에 두고 방에 들어가서 전화를 받았어요.", "So Jerry left the watermelon he was eating on the table and went into his room to take the call."],
        ["“야, 내가 아까 먹던 수박 (못) 봤냐?“", "\"Hey, did you see the watermelon I was eating earlier?\""],
      ],
    },
    text: `
제리가 부엌에서 수박을 먹고 있었어요.
그 때 티나한테(서) 전화가 왔어요.
그래서 (제리가) 먹던 수박을 식탁 위에 두고 방에 들어가서 전화를 받았어요.
그 때 누가 제리 방(문)을 노크했어요.
“똑똑” 엘리스였어요.
“왜?” 제리가 문을 열었어요.
“아니야, 하던 거 해.” 엘리스가 묘한 표정을 지으면서 문을 닫았어요.
제리가 전화를 다 하고 다시 부엌으로 왔어요.
그런데 아까 먹던 수박이 안 보였어요.
“야, 내가 아까 먹던 수박 (못) 봤냐?“

[그림]

엘리스가 다시 알 수 없는 표정을 지었어요.
엘리스가 제일 좋아하는 과일은 수박이에요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #15 (118–121) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "강남 데이트", level: "Beginner 3", episode: 1, title: "",
    en: "A Date in Gangnam",
    date: "2026-12-06",
    images: ["g3-15-1.jpg", "g3-15-2.jpg", "g3-15-3.jpg"],
    audioSoon: true,
    target: {
      title: "-았/었던 + noun / -는 동안",
      banmal: "지난 번에 갔던 중국집 / 가 있는 동안",
      note: "-았/었던 (or -(으)ㄴ) before a noun recalls one time in the past: 지난 번에 갔던 중국집 = the Chinese restaurant we went to last time. -는 동안 means 'while'.",
      examples: [
        ["두 사람이 타로 점 보고 나서 지난 번에 갔던/간 중국 식당에 갔어요.", "After getting their tarot reading, the two of them went to the Chinese restaurant they had been to last time."],
        ["제리가 화장실에 가 있는 동안 티나가 제리가 지난 번에 먹은/먹었던/먹던 탕수육하고 자기가 먹은/먹었던/먹던 쟁반짜장을 주문했어요.", "While Jerry was in the bathroom, Tina ordered the sweet and sour pork Jerry had last time and the tray jajangmyeon she had."],
      ],
    },
    text: `
제리가 오늘 티나하고 강남에서 데이트를 하기로 했어요.
그래서 오전 11시에 강남역 2번 출구 앞에 있는 (한) 커피숍에서 티나를 만났어요.
“오늘 먹고 싶은 거 있어?”
“어, 짜장면 먹고 싶어. 아, 그리고 나 오늘 하고 싶은 거 있어.“
“뭔데?”
“타로 카페에서 타로 점 보고 싶어.”
“그래, 알았어. 타로점 보고 지난 번에 갔던/간 중국집에 갈래? “
“어, 그래. 그 때 먹었던/먹던(?)/ 먹은 탕수육(이) 진짜 맛있었어.”

[그림]

두 사람이 타로 점 보고 나서 지난 번에 갔던/간 중국 식당에 갔어요.
식당에 사람들이 많았어요.
지난 번에 서빙했던/서빙한/서빙하던(?) 직원도 있었어요.
(그)직원이 하던 일을 멈추고 제리네 테이블로 주문을 받으러 왔어요.
그런데 제리가 화장실이 너무 급해서 주문을 하지 않고 화장실에 갔어요.

[그림]

“나는 지난 번에 먹었던 거/먹던 거/먹은 거 주문해 줘.”
제리가 화장실에 가면서 티나한테 부탁했어요.
제리가 화장실에 가 있는 동안 티나가 제리가 지난 번에 먹은/먹었던/먹던 탕수육하고 자기가 먹은/먹었던/먹던 쟁반짜장을 주문했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #17 (124–135) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "플레이스테이션 약속", level: "Beginner 3", episode: 1, title: "",
    en: "The PlayStation Plan",
    date: "2026-12-06",
    images: ["g3-17-1.jpg", "g3-17-2.jpg", "g3-17-3.jpg", "g3-17-4.jpg", "g3-17-5.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ게요 vs -(으)ㄹ 거예요",
      banmal: "-(으)ㄹ게 / -(으)ㄹ 거야",
      note: "-(으)ㄹ게요 is a promise you make to the listener right now (I'll do it). -(으)ㄹ 거예요 tells a plan you already had.",
      examples: [
        ["제리: 그래,(그러면 내일 니네 집에) 갈게.", "Jerry: Okay, I'll come (to your place tomorrow)."],
        ["제리: 그냥 집에서 넷플릭스 볼 거야.", "Jerry: I'm just going to watch Netflix at home."],
      ],
    },
    text: `
요코가 제리한테 전화를 했어요.
요코: 내일 뭐 할 거야?
제리: 그냥 집에서 넷플릭스 볼 거야.
요코: 그래? 그러면 우리 집에서 놀자. 나 어제 플레이스테이션 5 (를) 샀어.
제리: 그래,(그러면 내일 니네 집에) 갈게.
요코: 근데 나 오전에는 태권도 학원에 가. 오후에 보자.
제리: 그래, 그럼(=그러면) 오후 2시까지 갈게.
요코: 알았어. 내일 보자.
제리: 어, 내일 보자~
제리가 전화를 끊었어요.
제리가 전화를 끊자마자 토니한테(서) 전화가 왔어요.
토니: 내일 뭐 해?
제리: 나 내일 요코 집에 가서 플레이스테이션 할 거야. 너도 (나랑) 같이 가자.
토니: 그래, 갈게

[그림]

-다음 날-
제리하고 요코하고 토니가 요코 집에서 플레이스테이션을 했어요.
게임을 하고 나서 식당에 갔어요.

[그림]

금요일이라서 식당에 사람들이 많았어요.
“여기요, 주문할게요“.
제리가 주문을 하려고 식당 직원을 불렀어요.
“네~”
“여기(는) 뭐가 맛있어요?”
“ 다 맛있어요.＂
“추천 좀 해주세요.”
“저희 가게는 피자가 맛있어요”
“그래요? 그러면, 피자로 (주문)할게요”
- 한 시간 뒤-
제리하고 친구들이 저녁을 다 먹었어요.
그리고 제리가 계산을 하려고 카운터로 갔어요.
카운터에 사람이 없었어요.
“여기요~, 계산할게요”

[그림]

제리가 친구들하고 저녁을 먹고 나서 집에 왔어요.
제리가 현관문을 닫자마자 엄마가 화난 목소리로 말했어요.
“야, 너 오늘 왜 ‘방청소’ 안 했어?”
“아, 지금 청소할게요.”
“지금 청소할 거예요. 아까 청소기 배터리가 없었어요“
제리가 한 시간 동안 방청소를 했어요.
방청소를 하고 나서 샤워를 했어요.

[그림]

제리가 샤워를 하고 나서 넷플릭스를 보려고 침대에 누웠어요.
침대에 눕자마자 토니한테(서) 전화가 왔어요.
사실 토니가 요코를 좋아해요.
그런데 좋아한다고 아직 말을 못 했어요.
“(요코한테) 좋아한다고 말 해. (니가) 말 안 하면 요코가 몰라“
“알았어… 말할게.”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #18 (144–146) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "대니랑 엘리스는 뭐 해?", level: "Beginner 3", episode: 1, title: "",
    en: "What Are Danny and Alice Doing?",
    date: "2026-12-06",
    images: ["g3-18-1.jpg", "g3-18-2.jpg"],
    audioSoon: true,
    target: {
      title: "-는 것 같아요",
      banmal: "-는 것 같아",
      note: "Use -는 것 같아요 with action verbs to guess what is happening now: 'I think ... / It seems ...'.",
      examples: [
        ["“지금 (대니는) 방에서 공부하는 것 같아요“ 라고 제리가 말했어요.", "\"I think (Danny's) studying in his room right now,\" Jerry said."],
        ["“엘리스는 마당에서 강아지하고 노는 것 같아요.” 라고 제리가 말했어요.", "\"I think Alice is playing with the dog in the yard,\" Jerry said."],
      ],
    },
    text: `
어머니가 일이 끝나고 집에 왔어요.
“지금 대니 뭐 하고 있어?” 어머니가 제리한테 물었어요.
“지금 (대니는) 방에서 공부하는 것 같아요“ 라고 제리가 말했어요.

[그림]

“엘리스는 뭐해?” 라고 어머니가 물었어요.
“엘리스는 마당에서 강아지하고 노는 것 같아요.” 라고 제리가 말했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #19 (147–149) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "어머니의 물김치", level: "Beginner 3", episode: 1, title: "",
    en: "Mom's Water Kimchi",
    date: "2026-12-06",
    images: ["g3-19-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄴ 것 같아요",
      banmal: "-(으)ㄴ 것 같아",
      note: "With descriptive verbs (adjectives), use -(으)ㄴ 것 같아요 to say what you think or feel softly: 짠 것 같아요 = I think it's salty.",
      examples: [
        ["대니는 “조금 짠 것 같아요“ 라고 말했어요.", "Danny said, \"I think it's a little salty.\""],
        ["어머니가 제리하고 대니한테 “맛이 어때?” 라고 물었어요.", "Mom asked Jerry and Danny, \"How does it taste?\""],
      ],
    },
    text: `
오늘 어머니가 물김치를 만들었어요.
어머니가 제리하고 대니한테 “맛이 어때?” 라고 물었어요.
제리가 “맛있어요” 라고 대답했어요.
대니는 “조금 짠 것 같아요“ 라고 말했어요.
그래서 어머니가 물김치에 물을 조금 더 넣었어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #20 (157–159) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "어디 있는지 몰라요", level: "Beginner 3", episode: 1, title: "",
    en: "I Don't Know Where It Is",
    date: "2026-12-06",
    images: ["g3-20-1.jpg", "g3-20-2.jpg"],
    audioSoon: true,
    target: {
      title: "-는지 (간접 의문)",
      banmal: "어디에 있는지 모르겠어",
      note: "-는지 turns a question into part of a sentence: 대니가 어디에 있는지 = where Danny is. It often goes with 모르다, 묻다 and 알려 주다.",
      examples: [
        ["어머니가 (제리한테) 대니가 지금 어디에 있는지 물었어요.", "Mom asked (Jerry) where Danny was."],
        ["제리가 (자기도) 대니가 어디에 있는지 모르겠다고 했어요.", "Jerry said he didn't know where Danny was (either)."],
      ],
    },
    text: `
제리가 거실에서 텔레비전을 보고 있었어요.
그 때 어머니가 집에 돌아왔어요.
“대니(는) 지금 어디에 있어?“
어머니가 (제리한테) 대니가 지금 어디에 있는지 물었어요.
“저도 (대니가 어디에 있는지) 잘 모르겠어요“
제리가 (자기도) 대니가 어디에 있는지 모르겠다고 했어요.

[그림]

“너 혹시 엄마 핸드폰 봤어? (내가) 핸드폰을 어디에 두었는지 잊어버렸어.“
엄마가 제리한테 자기 핸드폰이 어디에 있는지 물었어요.
“저도 못 봤어요. (제가 핸드폰을 ) 보면 (핸드폰이 어디에 있는지) 알려 줄게요”
제리가 핸드폰을 보면 (엄마한테) (핸드폰이) 어디에 있는지 알려 주겠다고 했어요.
제리가 텔레비전을 다 보고 자기 방에 들어갔어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #21 (160–161) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "요코 집에 어떻게 가요?", level: "Beginner 3", episode: 1, title: "",
    en: "How Do I Get to Yoko's House?",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-는지 + 모르다 / 알려 주다",
      banmal: "어떻게 가는지 몰라 / 알려 줘",
      note: "어떻게 가는지 = how to get there. Put -는지 before 모르다 (not know) or 알려 주다 (tell, let someone know).",
      examples: [
        ["“나 요코 집에 어떻게 가는지 몰라.“", "Tony: \"I don't know how to get to Yoko's house.\""],
        ["그래서 제리가 토니한테 요코 집에 어떻게 가는지 알려줬어요.", "So Jerry told Tony how to get to Yoko's house."],
      ],
    },
    text: `
제리가 내일 토니하고 요코 집에 놀러 가기로 했어요.
그런데 토니가 요코 집이 어디에 있는지 몰라요.
“나 요코 집에 어떻게 가는지 몰라.“
토니가 제리한테 요코 집에 어떻게 가는지 모른다고 말했어요.
“어떻게 가는지 (좀) 알려 줘“ 토니가 말했어요.
그래서 제리가 토니한테 요코 집에 어떻게 가는지 알려줬어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #22 (162–163) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "데이트 준비", level: "Beginner 3", episode: 1, title: "",
    en: "Getting Ready for a Date",
    date: "2026-12-06",
    images: ["g3-22-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ지",
      banmal: "어디서 먹을지 / 뭘 입을지",
      note: "-(으)ㄹ지 is used for something not decided yet: 어디서 먹을지 = where to eat. It often comes before 정하다 (decide), 고민하다 (think hard about) and 물어보다 (ask).",
      examples: [
        ["그런데 (제리가) 오늘 어디서 저녁을 먹을지 아직 못 정했어요.", "But Jerry still hadn't decided where to have dinner tonight."],
        ["그리고 제리가 오늘 무슨 옷을 입을지 고민 했어요.", "Jerry also thought hard about what to wear today."],
      ],
    },
    text: `
제리가 오늘 티나하고 저녁 6시에 데이트를 하기로 했어요.
그런데 (제리가) 오늘 어디서 저녁을 먹을지 아직 못 정했어요.
그래서 토니한테 전화해서 어디가 좋을지/좋은지 물어봤어요.
토니가 강남에 있는 한 스테이크집을 추천해 줬어요.
그리고 제리가 오늘 무슨 옷을 입을지 고민 했어요.
레스토랑에 가니까 정장을 입고 가기로 했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #23 (164–171) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "망설이는 제리", level: "Beginner 3", episode: 1, title: "",
    en: "Jerry Can't Decide",
    date: "2026-12-06",
    images: ["g3-23-1.jpg", "g3-23-2.jpg", "g3-23-3.jpg", "g3-23-4.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ지 (말지) 망설이다 / 결국 -기로 했어요",
      banmal: "갈지 말지 망설였어 / 결국 가기로 했어",
      note: "-(으)ㄹ지 (말지) 망설이다 means to hesitate over whether to do something (or not). 결국 -기로 했어요 tells what you finally decided.",
      examples: [
        ["그래서 조깅을 갈지 (말지) 잠시 망설였어요.", "So he hesitated for a moment about whether to go jogging (or not)."],
        ["결국 화해하기로 했어요.", "In the end, he decided to make up with Minsu."],
      ],
    },
    text: `
제리가 아침에 일어나니까 비가 조금 오고 있었어요.
그래서 조깅을 갈지 (말지) 잠시 망설였어요.
결국 조깅을 가기로 했어요.
조깅을 하고 있는데 비가 더 많이 오기 시작했어요.
그래서 조깅을 계속할지 그만할지 망설였어요.
결국 그만하기로 했어요.

[그림]

집에 오니까 엄마가 팬케이크를 만들고 있었어요.
그래서 팬케이크에 시럽을 발라(서) 한 개 먹었어요.
너무 맛이 있어서 한 개 더 먹을지 고민했어요.
그런데 요즘에 단 거(를) 너무 많이 먹는 것 같아서 그만 먹기로 했어요.

[그림]

그 때 전화가 왔어요.
민수였어요.
어제 싸운 것 때문에 (민수가) 전화한 것 같았어요.
제리가 전화를 받을지 (말지) 잠시 망설였어요.
받기 싫었지만 받았어요.

[그림]

“어”
“우리 동네에 냉면집(이) 새로 생겼는데 갈래?“
“… “
제리가 대답을 할지 망설였어요.
“그래, 가자“
결국 가기로 했어요.
결국 화해하기로 했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #24 (173–175) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "편의점 알바 첫날", level: "Beginner 3", episode: 1, title: "",
    en: "First Day at the Convenience Store",
    date: "2026-12-06",
    images: ["g3-24-1.jpg", "g3-24-2.jpg"],
    audioSoon: true,
    target: {
      title: "-는지 물었어요 / -(으)라고 했어요",
      banmal: "있는지 물었어 / 하라고 했어",
      note: "To report a question, use -는지 물었어요 (asked whether/where ...). To report an order, use -(으)라고 했어요 (told someone to ...).",
      examples: [
        ["그 손님이 (제리한테) 편의점에 타이레놀이 있는지 물었어요.", "The customer asked (Jerry) if the store had Tylenol."],
        ["사장님이 제리한테 청소를 하라고 했어요.", "The boss told Jerry to clean."],
      ],
    },
    text: `
제리가 오늘부터 편의점에서 일을 시작했어요.
한 손님이 편의점에 들어왔어요.
“(여기) 타이레놀 있어요?”
그 손님이 (제리한테) 편의점에 타이레놀이 있는지 물었어요.
“사장님, 우리 타이레놀 있어요?”
제리가 사장님한테 전화해서 편의점에 타이레놀이 있는지 물었어요.
사장님이 타이레놀이 있다고 말했어요.
“어디에 있어요?”
제리가 사장님한테 타이레놀이 어디에 있는지 물었어요.
사장님이 타이레놀이 계산대 옆에 있다고 했어요.

[그림]

8시 반이 됐어요.
사장님한테(서) 전화가 왔어요.
“이제 슬슬 마무리 해. 청소도 하고”
사장님이 제리한테 청소를 하라고 했어요.
그런데 제리가 어디서부터 청소할지 몰랐어요.
“아, 가르쳐 주지도 않고 어떻게 청소하라는 거야?”
그래서 청소를 제대로 안 했어요.
9시에 사장님이 왔어요.
“야, 이게 뭐야? 일 똑바로 안 해?”
사장님이 화가 나서 제리한테 똑바로 일을 하라고 했어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #25 (178–191) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "고등학생 같은 손님", level: "Beginner 3", episode: 1, title: "",
    en: "The Customer Who Looked Like a High School Student",
    date: "2026-12-06",
    images: ["g3-25-1.jpg", "g3-25-2.jpg", "g3-25-3.jpg", "g3-25-4.jpg", "g3-25-5.jpg", "g3-25-6.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄴ/는 줄 알았어요 / -(으)ㄹ 줄 알았어요",
      banmal: "-(으)ㄴ/는 줄 알았어 / -(으)ㄹ 줄 알았어",
      note: "Use -(으)ㄴ/는 줄 알았어요 for something you believed, but it turned out to be wrong. Use -(으)ㄹ 줄 알았어요 for something you expected to happen.",
      examples: [
        ["“한국말을 너무 잘해서 한국 사람인 줄 알았어요.”", "Jerry: You speak Korean so well that I thought you were Korean."],
        ["“사실 다시 안 올 줄 알았어요. 고등학생이 형 신분증으로 담배 사려고 하는 줄 알았어요.”", "Jerry: Honestly, I thought you wouldn't come back. I thought you were a high school student trying to buy cigarettes with your older brother's ID."],
      ],
    },
    text: `
한 손님이 편의점에 들어왔어요.
그 남자가 어려 보였어요.
고등학생 같이 보였어요.
“말보로 레드 한 갑 주세요”
그 남자가 말보로 레드를 한 갑 달라고 했어요.
“신분증 좀 보여 주세요”
제리가 남자한테 신분증을 보여 달라고 했어요.
“신분증 안 가지고 왔어요”
그 남자가 신분증을 안 가지고 왔다고 했어요.
“신분증 가지고 오세요. 안 그러면 담배 못 사요”
제리가 (그 손님한테) 신분증을 가지고 오라고 했어요.
“알았어요, 신분증 가지고 올게요”
남자가 신분증을 가지고 오겠다고 (말)하고 갔어요.

[그림]

십 분 정도(가) 지났어요.
그 남자가 다시 편의점 안으로 들어왔어요.
“여기요, 신분증(이)요”
남자가 신분증을 보여줬어요.
그런데 신분증에 있는 사진이 남자 얼굴하고 조금 달랐어요.
“어…얼굴이 조금 다른데요?...”
“어… 내 신분증이 아니네? 아, 죄송해요. 제 신분증인 줄 알았어요. 그거 룸메이트 거예요. 다시 가져 올게요.”
그 남자가 조금 당황해 했어요. 그리고 다시 편의점 밖으로 나갔어요.
‘크크크’ 제리가 속으로 웃었어요.
(제리가) 고등학생이 형 신분증으로 담배를 사려고 한 거라고 생각했어요.
그런데 잠시 후에 그 학생이 다시 나타났어요.
“어? 또 오셨네요?”

[그림]

“아, 네. 신분증 가지고 왔어요. 여기요”
그 남자가 여권을 가지고 왔어요.
그 여권은 진짜 그 남자 여권이었어요.
남자(의) 나이는 스물 두 살이었어요.
그리고 한국 사람이 아니라 일본 사람이었어요.
제리가 조금 놀라서 말했어요.
“사실 다시 안 올 줄 알았어요. 고등학생이 형 신분증으로 담배 사려고 하는 줄 알았어요.”
“괜찮아요. 고등학생 같이 보인다는 소리 많이 들어요.”
“한국말을 너무 잘해서 한국 사람인 줄 알았어요.”
“정말요? 감사합니다.”

[그림]

“한국에 언제 왔어요?”
“2년 전에 왔어요. 금방 일본에 돌아갈 줄 알았는데 벌써 2년이 지났네요. 근데 서울은 원래 겨울에 이렇게 추워요? 저는 도쿄하고 비슷한 줄/비슷할 줄 알았어요.”
그 남자가 추위에 몸을 떨면서 말했어요.

[그림]

제리가 6시에 알바를 마치고 집에 왔어요.
그런데 집에 아무도 없었어요.
집에 엄마가 있을 줄 알았는데 없었어요.
제리가 방에서 플레이스테이션을 했어요.
30분 뒤에 엄마가 돌아왔어요.

[그림]

“엄마, 밥 주세요. 배고파요.”
“밥 안 먹고 왔어? 밥 먹고 올 줄 알고 저녁 준비 안 했는데?”
“그럼, 피자 주문해도 돼요?”
“아버지 금방 올 거야. 그때 주문하자”
“어? 아버지(가) 오늘 출장 간 줄 알았는데 안 갔어요?”
“어, 내일 출장 가. 대니 방에 가서 대니 깨울래?”
“어? 집에 아무도 없는 줄 알았는데, 대니(가) 집에 있었어요?”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #26 (192–205) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "토니의 소개팅", level: "Beginner 3", episode: 1, title: "",
    en: "Tony's Blind Date",
    date: "2026-12-06",
    images: ["g3-26-1.jpg", "g3-26-2.jpg", "g3-26-3.jpg", "g3-26-4.jpg", "g3-26-5.jpg", "g3-26-6.jpg", "g3-26-7.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/yL0xlupXIAg", "https://youtu.be/DG0VDVmcP7E"],
    target: {
      title: "아무나 / 아무도 (+ 안/못)",
      banmal: "아무나 / 아무도 (+ 안/못)",
      note: "아무 + 나 means 'anyone (it doesn't matter who)'. 아무 + 도 with a negative verb means 'no one'. The same works with 거나/것도 (anything/nothing), 데서나/데도 (anywhere/nowhere) and 때나 (anytime).",
      examples: [
        ["“아니야, 아무나 소개해 줘도 돼.”", "Tony: No, you can introduce me to anyone."],
        ["“너 작년에 소개팅 많이 했잖아. 그런데 아무도 마음에 안 들었어?”", "Jerry: You went on lots of blind dates last year. And you didn't like any of them?"],
      ],
    },
    text: `
“나 (한테/를) 여자 소개해 줘”
토니가 제리한테 (자기한테) 여자를 소개해 달라고 했어요.
“너 아무나 안 만나잖아.”
“아니야, 아무나 소개해 줘도 돼.”
“너 작년에 소개팅 많이 했잖아. 그런데 아무도 마음에 안 들었어?”

[그림]

“…” 토니가 아무 대답도 안 했어요.
“너는 눈이 너무 높아”
“아니야, 이제 많이 낮아졌어”
“진짜 아무나 소개해 줘도 돼?”
“에이… 그래도 사진은 보여줘야지”
제리가 잠시 생각했어요.

[그림]

그리고 (토니한테) 여동생 친구 사진을 보여줬어요.
“얘(가) 최근에 남자 친구랑 헤어졌어. 어때? 마음에 들어?”
“야, ‘아무나’가 아니잖아! 완전 마음에 들어”

[그림]

토니가 일주일 뒤에 홍대에 있는 커피숍에서 그 여자를 만났어요.
토니가 소개팅녀하고 많은 이야기를 했어요.
“무슨 음식 좋아해요?” 토니가 물었어요.
“아무거나 (다) 잘 먹어요.”

[그림]

“취미가 뭐예요?”
“여행가는 거하고 노래하는 거 좋아해요. 저는 아무데서나 노래해요.” 소개팅녀가 대답했어요.

[그림]

“아, 온라인 게임도 좋아해요. 그런데 학교에서는 아무도 제가 게임을 좋아하는지 몰라요. 아직(제가) 아무한테도 말 안 했어요.” 여자가 계속(해서) 말했어요.
“그런데 요즘에는 시험 때문에 바빠서 게임을 많이 못 해요. 요즘에 주말에 아무데도 못 가고 집에서 공부만 해요. 다음 주에 시험이 끝나면 게임도 하고 여행도 갈 수 있을 것 같아요”
두 사람이 계속해서 많은 이야기를 했어요.
소개팅녀가 토니가 마음에 든 것 같았어요.

[그림]

“핸드폰 좀 주세요.” 여자가 말했어요.
토니가 여자한테 자기 핸드폰을 줬어요.
“이거 제 번호예요. 같이 게임하고 싶으면 아무 때나 연락해요.”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #27 (207) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 꼬이는 하루", level: "Beginner 3", episode: 1, title: "",
    en: "Jerry's Day of Bad Luck",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "그런데 / 그래서",
      banmal: "그런데 / 그래서",
      note: "그런데 can show that something unexpected happens or the story changes direction ('but then'). 그래서 gives the result ('so').",
      examples: [
        ["그런데 오늘은 늦게 일어났어요.", "But today he woke up late."],
        ["그래서 학교에 늦었어요.", "So he was late for school."],
      ],
    },
    text: `
제리가 매일 일찍 일어나서 학교에 가요.
그런데 오늘은 늦게 일어났어요.
제리가 밥을 안 먹고 집을 나왔어요.
버스 정류장에서 3000번 버스를 타려고 했어요.
그런데 버스가 오지 않았어요.
그래서 지하철 역에 갔어요.
그런데 지갑을 안 가지고 왔어요.
그래서 다시 집에 갔어요.
시간이 없어서 택시를 탔어요.
그런데 차가 많이 막혔어요.
그래서 학교에 늦었어요.
제리가 점심 시간에 맥도날드에 갔어요.
그런데 불고기 버거가 없었어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #28 (211–215) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리가 대신 받은 전화", level: "Beginner 3", episode: 1, title: "",
    en: "Jerry Answers the Phone",
    date: "2026-12-06",
    images: ["g3-28-1.jpg", "g3-28-2.jpg", "g3-28-3.jpg"],
    audioSoon: true,
    target: {
      title: "-냬요 / -대요 / -래요 / -재요",
      banmal: "-냬 / -대 / -래 / -재",
      note: "Short forms for passing on what someone said: -냬요 = -냐고 했어요 (asked), -대요 = -다고 했어요 (said), -래요 = -라고 했어요 (told to), -재요 = -자고 했어요 (suggested).",
      examples: [
        ["“엄마~ (대니가) 출발할 때 전화하래요~”", "Jerry: Mom~ (Danny) says to call him when you leave~"],
        ["“엄마~ 아빠가 오늘 외식하재요~”", "Jerry: Mom~ Dad says let's eat out tonight~"],
      ],
    },
    text: `
대니가 밖에서 집에 있는 엄마한테 전화했어요.
엄마가 설거지를 하고 있어서 제리가 대신 받았어요.

[그림]

“여보세요” 제리가 전화를 받아서 말했어요.
“엄마 바빠?” 대니가 물었어요.
“어, 지금 설거지 해. 왜?” 제리가 대답했어요.
“엄마한테 언제 (엄마가) 나 데리러 오는지 좀 물어봐죠”
“엄마~ 대니가 언제 자기 데리러 오냬요.” 제리가 엄마한테 물었어요.
“지금 간다고 (말)해~” 라고 엄마가 대답했어요.
“엄마가 지금 간대”
“엄마한테 출발할 때 전화하라고 말해줘” 대니가 제리한테 말했어요.
“엄마~ (대니가) 출발할 때 전화하래요~”
“알았다고 (말)해~” 엄마가 제리한테 말했어요.
“엄마가 알았대” 제리가 그렇게 말하고 전화를 끊었어요.

[그림]

제리가 대니 전화를 끊자마자 아버지한테서 전화가 왔어요.
“엄마 뭐 해?”
“지금 설거지 해요”
“엄마한테 오늘 밖에서 외식하자고 (말)해 줄래?”
“네~잠깐만요”
“엄마~ 아빠가 오늘 외식하재요~”
“갑자기? 어디서?”
“아빠, 엄마가 어디서 먹냬요.”
“회사 앞에 있는 일식 집에서 스시 먹자고 (말)해”
“엄마~ 아빠가 회사 앞에 있는 일식 집에서 스시 먹재요~”
“몇 시에 만날지 물어 봐”
“아빠, 엄마가 몇 시에 만날 거냬요”
“7시까지 회사 앞으로 오라고 (말)해죠”
“엄마~ 아빠가 7시까지 회사 앞으로 오래요~”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #29 (216–217) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "할머니가 갑자기 오셨어요", level: "Beginner 3", episode: 1, title: "",
    en: "Grandma's Surprise Visit",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "들르다 (들러요 / 들렀어요 / 들를게요)",
      banmal: "들러 / 들렀어 / 들를게",
      note: "들르다 means to stop by a place for a short time on the way. Careful with the forms: 들러요, 들렀어요, 들를게요 (not 들려요).",
      examples: [
        ["“어, 오늘 친구들하고 서울에 놀러 왔다가 잠깐 들렀어.”", "Grandma: Oh, I came to Seoul with my friends today, so I stopped by for a minute."],
        ["“네, 꼭 들를게요”", "Jerry: Yes, I'll definitely stop by."],
      ],
    },
    text: `
제리가 오늘 아침에 밥 먹고 나서 방에서 음악을 들었어요.
9시쯤에 할머니가 오셨어요.
할머니가 부산에 사시는데 갑자기 예고 없이 오셨어요.
“어쩐 일이세요?” 제리가 물었어요.
“어, 오늘 친구들하고 서울에 놀러 왔다가 잠깐 들렀어.”
할머니가 제리 어머니한테 김치를 주셨어요.
“할머니, 저 다음 주에 부산에 출장 가요”
“그래? 부산 오면 들러”
“네, 꼭 들를게요”
할머니가 다시 친구분들이 기다리고 있는 식당으로 가셨어요.
제리가 방으로 가서 다시 음악을 들었어요.
1시까지 학원에 가야 돼서 12시까지만 음악을 들었어요.
제리가 학원에 가기 전에 편의점에 잠깐 들렀어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #30 (219–232, 231 빼고) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리 생일과 파전집", level: "Beginner 3", episode: 1, title: "",
    en: "Jerry's Birthday at the Pajeon Place",
    date: "2026-12-06",
    images: ["g3-30-1.jpg", "g3-30-2.jpg", "g3-30-3.jpg", "g3-30-4.jpg", "g3-30-5.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/My0sj9RZ5g4", "https://youtu.be/y1BBV_Y5ZUY", "https://youtu.be/kBM6jubkgys", "https://youtu.be/_WGhGcOhUEI", "https://youtu.be/hoAuivIm5Jk", "https://youtu.be/7ATCg2jnxRY", "https://youtu.be/qtZ_XT8PRCk", "https://youtu.be/MCAeHIEjtgY", "https://youtu.be/ygTOeFbCDb8"],
    target: {
      title: "-아/어서 그런지 / -기는 한데",
      banmal: "-아/어서 그런지 / -긴 해. 근데",
      note: "-아/어서 그런지 gives a possible reason: 'maybe because...'. -기는 한데 admits one thing and then adds another: 'it is ..., but ...'.",
      examples: [
        ["비가 와서 그런지 파전이 더 맛있었어요.", "Maybe because it was raining, the pajeon tasted even better."],
        ["“이 집 파전은 좀 비싸기는 한데 맛있어.” 제리가 파전을 한 입 먹고 말했어요.", "\"The pajeon here is a bit pricey, but it's tasty,\" Jerry said after taking a bite."],
      ],
    },
    text: `
제리가 오늘 생일이라서 오랜만에 토니하고 민수, 그리고 희철이를 만났어요.
1차는 갈비집에서 하고, 2차로 파전집에 갔어요.
비 오는 날에는 역시 파전이니까요.

[그림]

먼저 파전 세 장하고 막걸리를 두 병 시켰어요.
비가 와서 그런지 파전이 더 맛있었어요.
“이 집 파전은 좀 비싸기는 한데 맛있어.” 제리가 파전을 한 입 먹고 말했어요.
“나는 그저 그런데… 내가 더 잘 만들 것 같아” 민수가 막걸리를 한 모금 마시고 말했어요.
민수가 요리 학원에 다녀서 요리를 잘해요.

[그림]

“니 파전은 맛있기는 한데, 바삭하지(가) 않아.”
“아니거든. 바삭하거든.”
제리하고 민수는 만나기만 하면 티격태격해요.
제리가 민수랑 신나게 티격태격하고 있는데 (제리가) 파전을 너무 빨리 먹어서 그런지, (속이) 조금씩 메슥거리기 시작했어요.
“야, 나 속이 좀 메슥거려. 화장실 좀 갔다 올게.”

[그림]

제리가 화장실에 가서 먹은 걸 다 토해냈어요.
토를 하고 나니까 속이 좀 시원해졌어요.

[그림]

총 8만 7천원(이) 나왔는데 오늘은 제리 생일이라서 제리는 안 내고 토니하고 민수, 그리고 희철이가 한 명당 2만 9천원씩 냈어요.
희철이가 귓속말로 (작게) 토니한테 말했어요.
“야, 왜 이렇게 많이 나왔어? 파전 한 장당 얼만데?(= 얼마인데)”
토니도 귓속말로 대답했어요.
“파전은 한 장당 2만 5천원이고, 막걸리는 한 병당 6천원이야.”
“엄청 비싸네”
“맞아, 그래도 여기가 맛있긴 해”
“아이씨… 이번 주 용돈 다 썼네. 편의점이든(지) 카페든(지) 빨리 알바 시작해야겠다.” 희철이가 한숨을 내쉬었어요.
“3차 갈 사람?” 민수가 물었어요.
“3차? 어디 갈 건데?” 제리가 지친 목소리로 물었어요.
“노래방”
“야, 노래방 말고 그냥 술 더 마시자” 토니는 노래 부르는 걸 별로 안 좋아해서 별로 안 가고 싶어했어요.
“노래방이든 술집이든 빨리 가자. 앉고 싶다.” 제리가 서 있는 게 힘이 들었어요.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #32 (233–239, 235·236·238·239 빼고) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "같이 런닝할래?", level: "Beginner 3", episode: 1, title: "",
    en: "Want to Go Running?",
    date: "2026-12-06",
    images: ["g3-32-1.jpg", "g3-32-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/47vHnJ25CTQ", "https://youtu.be/3LkCSpr0cls"],
    target: {
      title: "-(으)면 -(으)ㄹ수록",
      banmal: "-(으)면 -(으)ㄹ수록",
      note: "'The more A, the more B.' Repeat the same verb or adjective: 하면 할수록, 많으면 많을수록. The -(으)면 part can be left out (할수록).",
      examples: [
        ["유진: 많으면 많을수록 좋아.", "Yujin: The more, the better."],
        ["유진: 빠르면 빠를수록 좋아.", "Yujin: The sooner, the better."],
      ],
    },
    text: `
유진: 너 요즘에 런닝한다고 들었는데 진짜야?
수현: 어, 그냥 회사 끝나고 심심해서 회사 사람들하고 같이 시작했는데, (하면) 할수록 (더) 재미있어.
너도 할래? 사람이 (많으면) 많을수록 (더) 재미있을 것 같은데.
유진: 그래? 어디서 하는데?
수현: 항상 다른 데서 하는데, 너 편한 데로 맞출 수도 있어.
유진: 나는 회사에서 가까우면 가까울수록 (더) 좋지.
유진: 너 돈 좀 있냐?
수현: 갑자기 돈은 왜? 얼마나 필요한데?
유진: 많으면 많을수록 좋아.
수현: 음… 다음 달에 나 적금(이) 만기라서 목돈이 좀 생기기는 한데... 언제까지 필요한데?
유진: 빠르면 빠를수록 좋아.

[그림]

유진은 결국 수현을 따라 나갔어요.
첫날은 너무 힘들었어요.
“야, 너 왜 이렇게 빨리 뛰는 거야?” 유진이 헥헥거리면서 물었어요.
“미안, 미안”
“아니 대체 어떻게 5km를 뛰는 거야?”
“두 달 정도 하면, 너도 뛸 수 있을 거야”
“야, 근데 너무 숨이 차. 숨 쉬는 거 어떻게 하는 거야?”
“발걸음에 맞춰서 두 번 들이쉬고 두 번 내쉬는 거야. / 내쉬면 돼”
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #34 (241–245, 242·245 빼고) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "헤어지자는 말", level: "Beginner 3", episode: 1, title: "",
    en: "Let's Break Up",
    date: "2026-12-06",
    images: ["g3-34-1.jpg", "g3-34-2.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/qQyOSsu02p8", "https://youtu.be/d0l64Wy4r-4", "https://youtu.be/mGaQQQSx5lw"],
    target: {
      title: "-자는 / -다는 / -라는 / -냐는 + 명사",
      banmal: "-자는 / -다는 / -라는 / -냐는 + 명사",
      note: "These endings put what someone said in front of a noun: 헤어지자는 말 = 'the words \"let's break up\"'. -자는 = suggestion, -(ㄴ/는)다는 = statement, -(으)라는 = order, -냐는 = question.",
      examples: [
        ["민서의 헤어지자는 말에 지훈은 한참 동안 아무 말도 못 했다.", "At Minseo's words, \"Let's break up,\" Jihun couldn't say anything for a long time."],
        ["그런데 민서는 (지훈이의) 잘 지내냐는 문자에 답장을 하지 않았다.", "But Minseo didn't reply to (Jihun's) text asking how she was."],
      ],
    },
    text: `
“우리 이제 그만 할까?”
민서가 커피 잔을 내려놓으면서 말했다.
지훈은 잘못 들은 줄 알았다.
“무슨 말이야?”
“(“이제 그만 할까”는) 헤어지자는 말이야.”
민서의 헤어지자는 말에 지훈은 한참 동안 아무 말도 못 했다.
지난주까지만 해도 여름에 같이 제주도에 가자는 이야기를 하던 사람은 민서였다.
“농담이지? 갑자기 왜 그래?”
(지훈의) 갑자기 왜 그러냐는 말에 민서는 바로 대답을 하지 않고 창밖을 봤다.
비가 온다는 뉴스는 없었는데, 빗방울이 떨어지기 시작했다.
“나 부산 지사(로) 가라는 통보(를) 받았어.”
지훈은 더 이상 아무 말도 할 수 없었다.
지난번 여자친구와도 장거리 연애를 하다가 헤어졌기 때문에 민서를 붙잡을 수 없었다.

[그림]

-8개월 후-
지훈은 가끔 친구들에게(서) 민서가 부산에서 잘 지낸다는 이야기를 들었다.
몇 달 전에 승진했다는 소식도 들었다.
그리고 다음 달에 서울로 다시 돌아온다는 이야기를 들었다.
사실 지훈은 그동안 민서에게 딱 한 번 연락을 했다.
“잘 지내?”
그런데 민서는 (지훈이의) 잘 지내냐는 문자에 답장을 하지 않았다.
`,
  },

  {
    // 뉴스타일 기초 3.pptx 기초 3 #35 (246–248) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "설악산 캠핑", level: "Beginner 3", episode: 1, title: "",
    en: "Camping at Seoraksan",
    date: "2026-12-06",
    images: ["g3-35-1.jpg", "g3-35-2.jpg", "g3-35-3.jpg"],
    audioSoon: true,
    target: {
      title: "-자는 말에 / -ㄴ다는 말에 / -냐는 질문에",
      banmal: "-자는 말에 / -ㄴ다는 말에 / -냐는 질문에",
      note: "N + 에 here means 'at / in reaction to' something someone said. -자는 말에 = when someone said 'let's ...'; -냐는 질문에 = to the question '...?'.",
      examples: [
        ["캠핑 가자는 말에 민수가 너무 신이 났어요.", "When his dad said, \"Let's go camping,\" Minsu got really excited."],
        ["아버지가 등산을 꼭 해야 되냐는 질문에 당연하다고 말했어요.", "To the question of whether they really had to hike, Dad said, \"Of course.\""],
      ],
    },
    text: `
“일요일에 캠핑 가자” 아버지가 가족들한테 말했어요.
캠핑 가자는 말에 민수가 너무 신이 났어요.
“설악산에서 캠핑할 거야.” 아버지가 계속해서 말했어요.
설악산에서 캠핑할 거라는 말에 울상이 됐어요.

[그림]

설악산에서 캠핑을 한다는 건 등산을 한다는 말이에요.
“아빠, 등산 꼭 해야 돼요?”
“당연하지”
아버지가 등산을 꼭 해야 되냐는 질문에 당연하다고 말했어요.

[그림]

“설악산에 가면 저는 캠핑 안 갈 거예요”
아버지가 민수가 캠핑을 안 간다는 말에 화가 났어요.
`,
  },

  {
    // 새 이야기(2026-12-08 주오 확정, 모리 지시서) — 슬라이드는 따로 새 pptx(기존 교재에 안 넣음). 그림 제미나이(2~6 커피숍으로 다시). 오디오 12-08 주오 녹음(Recording.mp3, 엔지 잘라냄).
    book: "아픈 지 얼마나 됐어?", level: "Beginner 3", episode: 1, title: "",
    en: "How Long Have You Been Sick?",
    date: "2026-12-08",
    images: ["apeunji-1.jpg", "apeunji-2.jpg", "apeunji-3.jpg", "apeunji-4.jpg", "apeunji-5.jpg", "apeunji-6.jpg"],
    audio: "https://drive.google.com/file/d/1bycc-2GtM95EN-T8-ddkU4DzqW6sSqiY/view?usp=drivesdk",
    repeatVideos: ["https://youtu.be/jns1izVQNxQ"],
    target: {
      title: "-(으)ㄴ 지 + time + 됐어요",
      banmal: "-(으)ㄴ 지 + time + 됐어",
      note: "V-(으)ㄴ 지 + [time] + 됐어요 means \"it's been [time] since ~\" or \"I've been ~ing for [time].\" To ask, use 얼마나: -(으)ㄴ 지 얼마나 됐어요? = \"How long has it been since ~?\"",
      examples: [
        ["토니: 아픈 지 얼마나 됐어?", "Tony: \"How long have you been sick?\""],
        ["토니: 음... 1년 됐어. 한국어 공부한 지 1년 됐어.", "Tony: \"Hmm... it's been a year. I've been studying Korean for a year.\""],
      ],
    },
    text: `
민지가 감기에 걸렸어요.
그래서 요즘에 많이 아파요.
기침도 하고 콧물도 나요.

[그림]

민지가 오늘 커피숍에서 오랜만에 토니를 만났어요.

[그림]

민지가 많이 아파 보여서 토니가 물었어요.
토니: 아픈 지 얼마나 됐어?
민지: 음... (아픈 지) 2주일 정도 됐어.

[그림]

토니가 한국어 공부 책을 가지고 있었어요.
그래서 민지가 물었어요.
민지: 너 한국어 공부한 지 얼마나 됐어?
토니: 음... 1년 됐어. 한국어 공부한 지 1년 됐어.

[그림]

민지: 이야, 1년 치고는 한국말 진짜 잘하네.
토니: 그래? 고마워. 아, 배고파.

[그림]

민지: 너 점심 안 먹었어?
토니: 아니, 오늘 점심 일찍 먹었어. 밥 먹은 지 벌써 3시간 됐어.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #1 (1) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "지호의 온라인 쇼핑", level: "Intermediate 1", episode: 1, title: "",
    en: "Jiho's Online Shopping",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "N밖에 안 해요 / N(이)나 해요",
      banmal: "N밖에 안 해 / N(이)나 해",
      note: "N밖에 + negative = only N (it feels like a small amount). N(이)나 = as much as N (it feels like a lot). With prices, 하다 means 'to cost'.",
      examples: [
        ["핸드폰 케이스는 천오백 원밖에 안 했어요.", "The phone case cost only 1,500 won."],
        ["최신 노트북은 이백오십만 원이나 해요.", "The newest laptop costs as much as 2.5 million won."],
      ],
    },
    text: `
지호는 온라인 쇼핑몰 구경하는 게 취미예요.
사고 싶은 물건을 장바구니에 담아둬요.
알리익스프레스에는 별의별 게 다 있어요.
핸드폰 케이스는 천오백 원밖에 안 했어요.
이어폰은 5천원이었어요.
티셔츠도 샀어요.
한 장에 삼천 원이었어요.
“여기 진짜 싸다.”
지호가 신이 났어요.

그런데 세상에는 비싼 것도 많아요.
좋은 운동화는 십오만 원이에요.
최신 노트북은 이백오십만 원이나 해요.
소형 전기차는 삼천만 원이에요.
서울에 있는 아파트는 보통 12억 원이에요.
강남에 있는 큰 아파트는 사십억 원이에요.
지호가 깜짝 놀랐어요.
뉴스에서는 어떤 회사가 빌딩을 샀다고 했어요.
그 빌딩은 삼백억 원이었어요.
또 어떤 회사는 다른 회사를 오천억 원에 샀어요.
지호가 한숨을 쉬었어요.
"나는 그냥 알리에서 천오백 원짜리 핸드폰 케이스나 사야겠다."
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #2 (3–7) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 힘든 하루", level: "Intermediate 1", episode: 1, title: "",
    en: "Jerry's Hard Day",
    date: "2026-12-06",
    images: ["m1-02-1.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/6C2cyqF93mY", "https://youtu.be/tPYKTtj2vcM"],
    target: {
      title: "-다가",
      banmal: "-다가",
      note: "-다가 = while doing A, B happens (and A stops). Often B is something you didn't plan.",
      examples: [
        ["아침을 먹다가 졸았어요.", "He dozed off while eating breakfast."],
        ["학교에 가다가 토니를 만났어요.", "On his way to school, he ran into Tony."],
      ],
    },
    text: `
제리가 어제 새벽 3시까지 공부를 하다가 잤어요.
그래서 아침에 너무 졸렸어요.
아침을 먹다가 졸았어요.
아침을 먹고 나서 학교에 갔어요.
학교에 가다가 토니를 만났어요.
“아 배고파. 우리 빵집(에) 가자”
토니가 배가 고프다고 (말)해서 빵집에 갔어요.

두 사람이 (빵집에서) 빵을 먹다가 학교에 늦어서 선생님한테 혼났어요.
제리가 어제 잠을 많이 못 자서 수업 시간에 너무 졸렸어요.
수업 시간에 졸다가 선생님한테 또 혼났어요.

오늘 계속 선생님한테 혼나서 기분이 안 좋았어요.
그런데 점심 시간에 밥을 먹다가 토니하고 싸웠어요.
토니하고 싸워서 기분이 더 안 좋아졌어요.

제리가 4시에 집에 왔어요.
오늘 하루가 너무 힘들어서 집에 오자마자 잤어요.
자다가 방 밖에서 소리가 나서 깼어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #3-1 (8–11) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 일본 여행", level: "Intermediate 1", episode: 1, title: "공항에서 지갑을 잃어버렸어요",
    en: "Jerry's Trip to Japan",
    date: "2026-12-06",
    images: ["m1-03-1-1.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어 본 적이 있어요/없어요",
      banmal: "-아/어 본 적이 있어/없어",
      note: "Use -아/어 본 적이 있다/없다 to say you have or have never tried something. -(으)ㄴ 적이 없다 = have never (had it happen).",
      examples: [
        ["제리가 일본 라면을 먹어 본 적이 없어요.", "Jerry has never tried Japanese ramen."],
        ["제리가 료칸에서 자 본 적이 없어요.", "Jerry has never stayed at a ryokan."],
      ],
    },
    text: `
제리가 일본에 가 본 적(이) 없어요.
그래서 주말에 일본에 여행을 가기로 했어요.
토요일 아침에 제리가 김포 공항에 가서 비행기를 타고 ‘간사이’ 공항에 도착했어요.
그런데 제리가 공항에서 지갑을 잃어버렸어요.
제리가 전에 지갑을 잃어버린 적이 없어요.
오늘 처음(으로) 지갑을 잃어버렸어요.
그래서 많이 당황했어요.
그런데 다행히 환전한 엔(화)를 지갑에 넣지 않고 가방에 넣었어요.
그래서 돈이 있었어요.
제리가 배가 너무 고팠어요.
제리가 일본 라면을 먹어 본 적이 없어요.
그래서 공항에 있는 라면 집에서 라면을 먹었어요.
(일본라면이) 한국 라면하고 맛이 달랐어요.
그렇지만 맛있었어요.
제리가 료칸에서 자 본 적이 없어요.
그래서 료칸을 예약했어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #3-2 (13–16) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 일본 여행", level: "Intermediate 1", episode: 2, title: "료칸에 도착했어요",
    en: "Jerry's Trip to Japan",
    date: "2026-12-06",
    images: ["m1-03-2-1.jpg"],
    audioSoon: true,
    target: {
      title: "-는데 / -(으)ㄴ데",
      banmal: "-는데 / -(으)ㄴ데",
      note: "-는데 sets up the situation (background) for what comes next. Sometimes it feels a little like 'but'.",
      examples: [
        ["료칸 카운터에서 체크인을 하려고 했는데 직원이 예약 리스트에 제리 이름이 없다고 했어요.", "He tried to check in at the ryokan counter, but the staff member said Jerry's name wasn't on the reservation list."],
        ["제리가 2인실을 예약했는데 방이 꽤 컸어요.", "Jerry had booked a room for two, and it was pretty big."],
      ],
    },
    text: `
1시간쯤 걸려서 예약한 료칸에 도착했어요.
제리가 항상 료칸에 와 보고 싶어했는데 오늘 드디어 료칸에 왔어요.
료칸 카운터에서 체크인을 하려고 했는데 직원이 예약 리스트에 제리 이름이 없다고 했어요.
제리가 직원한테 예약을 했는데 왜 자기 이름이 리스트에 없냐고 물었어요.
직원이 제리한테 잠시만 기다려 달라고 (말)하고 이층으로 올라갔어요.
잠시 후에 매니저가 내려와서 죄송하다고 (말)하면서 방으로 안내해 줬어요.
제리가 처음에는 짜증이 났지만 매니저가 친절해서 다시 기분이 좋아졌어요.
제리가 2인실을 예약했는데 방이 꽤 컸어요.
잠시 후에 직원이 과자를 가지고 왔는데 (과자가) 너무 맛있었어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #3-3 (17–20) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 일본 여행", level: "Intermediate 1", episode: 3, title: "화과자 가게",
    en: "Jerry's Trip to Japan",
    date: "2026-12-06",
    images: ["m1-03-3-1.jpg", "m1-03-3-2.jpg"],
    audioSoon: true,
    target: {
      title: "-고 싶었지만",
      banmal: "-고 싶었지만",
      note: "-고 싶었지만 = (I) wanted to ~, but... Use it when you wanted something but couldn't do it.",
      examples: [
        ["과자를 어떻게 만드는지 묻고 싶었지만 일본어가 서툴러서 못 물어 봤어요.", "He wanted to ask how the sweets were made, but his Japanese wasn't good enough, so he couldn't ask."],
        ["티나 것도 사고 싶었지만 돈이 없어서 못 샀어요.", "He wanted to buy some for Tina too, but he had no money, so he couldn't."],
      ],
    },
    text: `
제리가 짐을 정리하고 나서 1층으로 내려갔어요.
그리고 카운터에 가서 매니저한테 물었어요.
“저기… 궁금한 게 있는데 아까 그 과자 어디서 살 수 있나요?”
“나가서 왼쪽으로 50미터 정도 가면 왼쪽에 가게가 있어요.“
오늘은 날씨가 별로 안 좋았어요.
비는 안 오는데 흐렸어요.
2분 정도 걸으니까 왼쪽에 과자 가게 간판이 보였어요.
제리가 가게로 들어갔어요.
가게 문은 열려 있는데 사람이 아무도 없었어요.
그래서 천천히 구경(을) 하고 있는데 누가 가게로 들어왔어요.
(제리가 그 사람이) 손님이라고 생각했는데 사장님이었어요.
“이랏샤이마세”
사장님이 일본어로 “어서 오세요”라고 했어요.
제리는 일본어를 잘 못하지만 기본 회화 정도는 할 수 있어요.
“곤니찌와”
제리도 서툴지만 일본어로 인사했어요.

[그림]

과자들이 전부 맛있어 보였어요.
그리고 너무 예뻤어요.
과자를 어떻게 만드는지 묻고 싶었지만 일본어가 서툴러서 못 물어 봤어요.
제리가 과자들을 많이 사고 싶었지만 돈이 별로 없어서 두 상자밖에 못 샀어요.
한 상자는 부모님한테 드리려고 사고 다른 한 상자는 자기가 먹으려고 샀어요.
티나 것도 사고 싶었지만 돈이 없어서 못 샀어요.
과자가 너무 맛있어 보여서 당장 먹고 싶었지만 한국에 가서 먹기로 했어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #3-4 (21–28) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 일본 여행", level: "Intermediate 1", episode: 4, title: "금각사에 가는 길",
    en: "Jerry's Trip to Japan",
    date: "2026-12-06",
    images: ["m1-03-4-1.jpg", "m1-03-4-2.jpg", "m1-03-4-3.jpg", "m1-03-4-4.jpg", "m1-03-4-5.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ지(도) 몰라요",
      banmal: "-(으)ㄹ지(도) 몰라",
      note: "-(으)ㄹ지도 모르다 = something might happen (I'm not sure). -(으)ㄹ지도 몰라서 = because it might happen.",
      examples: [
        ["일요일에 가족 여행 갈지도 몰라.", "We might go on a family trip on Sunday."],
        ["비행기표가 없을지도 몰라.", "There might not be any plane tickets."],
      ],
    },
    text: `
제리가 화과자를 사서 료칸으로 돌아왔어요.
“금각사”에 가는 버스를 타려고 밖에 나가려다가 시간이 조금 있어서 나가기 전에 잠깐 티나한테 전화했어요.
“여보세요?”
티나가 밝은 목소리로 전화를 받았어요.
“나 방금 료칸에 도착했어. 나 너 주려고 화과자 샀어. 근데 너무 맛있어 보여서 내가 다 먹을지(도) 몰라.“
“언제 올 거야?”
티나가 제리가 보고 싶어서 물었어요.
“ 일요일에 돌아가. 일요일에 니네 집에 갈게.”
“일요일? 어? 일요일에 가족 여행 갈지도 몰라. 토요일에는 못 와?“
“토요일에도 갈 수는 있는데, 비행기표가 없을지도 몰라. 내가 한 번 체크해 볼게“
“알았어~ 나중에 또 전화해~”
“응, 이따(가) 전화할게~”

[그림]

제리가 전화를 끊고 바로 비행기표를 체크하려다가 너무 늦게 가면 절이 문을 닫을지도 몰라서 이따가 체크하기로 했어요.
제리가 아래층으로 내려가다가 료칸 매니저를 만났어요.
“ 이따가 비(가) 올지 몰라요. 우산(을) 가지고 가세요.”
매니저가 제리한테 손님용 우산을 한 개 빌려줬어요.
“오늘은 버스 타지 말고 지하철 타고 가세요. 아까 사고가 나서 차가 많이 막힐지도 모르거든요.“

[그림]

“아 그래요? 근데 지하철 역은 너무 머니까 그냥 버스 탈게요. “
“네, 근데 11번 버스는 돌아(서) 가니까 13번 버스 타세요.”
“네, 감사합니다. 원래 13번 타려고 했어요. 저녁은 밖에서 먹고 올 거니까 저녁 준비하지 마세요.”
제리가 버스 시간이 (거의) 다 되어서/돼서 버스 정류장으로 뛰어갔어요.
다행히 제 시간에 도착해서 버스에 탈 수 있었어요.
버스 안에 사람이 별로 없어서 자리에 앉아서 갔어요.
제리가 일본에서 버스를 타는 게 처음이어서 설레었어요.

[그림]

날씨가 흐렸지만 교토 시내는 정말 아름다웠어요.
사진을 많이 찍고 싶었지만 핸드폰 배터리가 별로 없어서 조금밖에 안 찍었어요.
이따가 금각사에서 사진을 많이 찍으려고 버스 안에서는 사진을 많이 안 찍었어요.
차가 많이 안 막혀서 금방 금각사에 도착했어요.

[그림]

버스에서 내려서 금각사 입구로 가고 있는데 토니한테 전화가 왔어요.
“여보세요”
“일본 잘 도착했냐?”
“어, 지금 금각사에 와 있어. 지금 어디야?“
“집이야. 니가 없으니까 심심하다. 언제 오냐?“
“토요일에 갈 것 같아.”
“나 화과자 좋아하니까 화과자 좀 많이 사 와라.”
“나 돈 없어서 내 거밖에 못 샀어“
“그래? 그럼 그거 가지고 와“
“알았다. 나 지금 표 사야 되니까 나중에 전화할게”
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #4 (29–32) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 BTS 콘서트", level: "Intermediate 1", episode: 1, title: "",
    en: "Jerry and the BTS Concert",
    date: "2026-12-06",
    images: ["m1-04-1.jpg", "m1-04-2.jpg", "m1-04-3.jpg", "m1-04-4.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)려면 -아/어야 돼요 / -느라고",
      banmal: "-(으)려면 -아/어야 돼 / -느라고",
      note: "-(으)려면 = if you want to ~. -아/어야 돼요 = have to ~. -느라고 = because (I was busy) doing ~, so (something bad happened).",
      examples: [
        ["그런데 BTS 콘서트에 가려면 돈이 많이 있어야 돼요.", "But if you want to go to a BTS concert, you need a lot of money."],
        ["매주 일요일마다 늦게까지 일을 하느라고 다음 날 항상 늦게 일어났어요.", "Because he worked late every Sunday, he always got up late the next day."],
      ],
    },
    text: `
제리가 오래 전부터 BTS 콘서트에 가고 싶어했어요.

[그림]

그런데 BTS 콘서트에 가려면 돈이 많이 있어야 돼요.

[그림]

그래서 제리가 매주 일요일마다 밤 늦게까지 일을 했어요.

[그림]

매주 일요일마다 늦게까지 일을 하느라고 다음 날 항상 늦게 일어났어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #6 (37–38, 40–51) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아버지의 아이패드", level: "Intermediate 1", episode: 1, title: "",
    en: "Dad's iPad",
    date: "2026-12-06",
    images: ["m1-06-1.jpg", "m1-06-2.jpg", "m1-06-3.jpg", "m1-06-4.jpg", "m1-06-5.jpg", "m1-06-6.jpg", "m1-06-7.jpg"],
    audioSoon: true,
    target: {
      title: "-는데도 / -(으)ㄴ데도",
      banmal: "-는데도 / -(으)ㄴ데도",
      note: "-는데도 = even though ~. The second part is the opposite of what you would expect.",
      examples: [
        ["다섯 번이나 전화를 했는데도 아무도 받지 않았어요.", "Even though he called five times, nobody answered."],
        ["아버지가 일주일 전에 새로 산 아이폰을 잃어버렸는데도 기분이 좋아 보였어요.", "Even though Dad had lost the iPhone he bought just a week ago, he looked happy."],
      ],
    },
    text: `
오늘은 기말 시험을 보는 날이에요.
제리가 아이패드를 가지고 싶었는데, 아버지가 이번 시험을 잘 쳐야 사준다고 했어요.
제리가 아이패드를 받으려고 이번 시험을 열심히 준비했어요.
오후 3시에 시험이 다 끝났어요.
시험을 잘 친 것 같아서 기분이 좋았어요.
시험 결과가 다음 주가 되어야 나오지만 벌써 아이패드가 생긴 기분이었어요.

[그림]

일주일이 지난 후에 시험 결과가 나왔어요.
예상대로 시험 결과가 좋았어요.
아버지가 제리한테 아이패드를 사주려고 인터넷에서 가격을 체크했어요.
가격이 생각보다 (더) 비쌌어요.
아버지가 가격이 비싸도 아이패드를 사주기로 했어요.
온라인 쇼핑몰은 가격이 더 싸도 믿을 수 없어서 애플 매장에서 사기로 했어요.
금요일에 일 끝나고 집에 올 때 사오기로 했어요.

[그림]

금요일이 됐어요.
제리가 학교가 끝나고 집에 일찍 와서 아버지를 기다렸어요.
그런데 밤 9시가 지나도 아버지가 집에 돌아오지 않았어요.
아버지 핸드폰으로 전화를 해도 받지 않았어요.
회사에 전화를 해도 아무도 전화를 받지 않았어요.

[그림]

다섯 번이나 전화를 했는데도 아무도 받지 않았어요.
제리가 아버지가 너무 걱정이 됐어요.
밖에 눈이 많이 오기 때문에 어머니가 집에서 기다리라고 했는데도 버스정류장으로 갔어요.
오늘은 올 겨울 중에(서) 가장 추운 날이었어요.
기온이 마이너스 10도까지나 내려갔어요.

[그림]

제리가 버스 정류장(쪽)을 향해서 천천히 걸었어요.
5분쯤 걸었을 때 10미터 앞에 휘청거리면서 제리 쪽으로 걸어오는 남자가 보였어요.
아버지였어요!
눈이 많이 와서 앞이 잘 안 보이는데도 제리가 한눈에 아버지를 알아봤어요.
아버지가 왼손에 흰색 박스를 들고 있었어요.
아이패드였어요!

[그림]

“아빠!”
제리가 아버지를 큰 소리로 불렀어요.
큰 소리로 세 번이나 불렀는데도 아버지가 제리를 쳐다보지 않았어요.
제리 목소리를 못 들은 것 같았어요.
제리가 아버지한테 달려갔어요.
그리고 아버지 팔을 잡으면서 다시 말했어요.
“아버지, 저예요“
“어? 우리 아들이네?”

[그림]

실외였는데도 술냄새가 강하게 났어요.
아버지가 술을 많이 마신 것 같았어요.
“아버지, 괜찮아요? 왜 전화 안 받았어요?”
“아… 술 마시다가 핸드폰을 잃어버렸어. 하하!”
아버지가 일주일 전에 새로 산 아이폰을 잃어버렸는데도 기분이 좋아 보였어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #7-1 (54–62) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리네 가족", level: "Intermediate 1", episode: 1, title: "내일은 축구하는 날",
    en: "Jerry's Family",
    date: "2026-12-06",
    images: ["m1-07-1-1.jpg", "m1-07-1-2.jpg", "m1-07-1-3.jpg", "m1-07-1-4.jpg", "m1-07-1-5.jpg", "m1-07-1-6.jpg", "m1-07-1-7.jpg", "m1-07-1-8.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ 수도 있어요 / -(으)ㄹ 줄 알아요·몰라요",
      banmal: "-(으)ㄹ 수도 있어 / -(으)ㄹ 줄 알아·몰라",
      note: "-(으)ㄹ 수도 있다 = something might happen. -(으)ㄹ 줄 알다/모르다 = to know / not know how to do something.",
      examples: [
        ["그런데 오늘 “7시 일기 예보”에서 내일 비가 올 수도 있다고 (말)했어요.", "But the 7 o'clock weather forecast today said it might rain tomorrow."],
        ["제리가 팬케이크를 만들 줄 모르지만 안다고 했어요.", "Jerry doesn't know how to make pancakes, but he said he did."],
      ],
    },
    text: `
내일 제리가 친구들하고 같이 축구를 하기로 했어요.
그런데 오늘 “7시 일기 예보”에서 내일 비가 올 수도 있다고 (말)했어요.
그래도 제리하고 친구들이 축구를 하고 싶었어요.
그래서 비가 오면 비를 맞고 축구를 하기로 했어요.

[그림]

그날 밤에 토니한테 전화가 왔어요.
토니가 내일 부모님을 도와야 돼서 축구하러 못 올 수도 있다고 했어요.
제리가 토니한테 늦어도 괜찮으니까 끝나면 축구장에 오라고 했어요.
그러니까 토니가 많이 늦을 수도 있다고 했어요.
제리가 그래도 괜찮다고 했어요.

[그림]

어머니가 갑자기 노크도 안 하고 제리 방 문을 열었어요.
그리고 내일 할머니가 집에 올 수도 있으니까 방 청소를 하라고 했어요.
제리가 어머니한테 알았다고 했어요.
그리고 앞으로는 노크를 하고 들어와 달라고 했어요.
어머니가 미안하다고 했어요.
제리가 자려고 하는데 요코한테 전화가 왔어요.
요코가 내일 집에 손님이 와서 축구가 끝나기 전에 집에 가야 될 수도 있다고 했어요.
제리가 실망했지만 알았다고 했어요.
내일 축구를 못 할 수도 있다는 생각이 들어서 걱정이 됐어요.

[그림]

그때 갑자기 좋은 생각이 났어요.
제리가 대니 방에 가서 문을 두드렸어요.
“너 내일 축구하러 갈래?”
대니가 좋다고 했어요.

[그림]

이번에 엘리스 방에 갔어요.
“너 내일 같이 축구할래?”
“나 축구 못 하는데...”
“괜찮아. 괜찮아. 할 줄 몰라도 괜찮아.”
“나 내일 숙제 해야 되는데....”
“숙제? 걱정하지마. 오빠가 도와 줄게”

[그림]

“그림 그리는 숙제인데...”
“괜찮아, 괜찮아, 오빠가 해줄게“
제리가 그림을 그릴 줄 모르지만 일단 (숙제를) 해주겠다고 했어요.
“내일 날씨 너무 더울지도 모르는데…”
“내일 아이스크림 사 줄게. 빙수도 먹을래? 설빙 갈래?”
제리가 짜증이 났지만 웃는 얼굴로 대답했어요.

[그림]

“나 내일 아침에 팬케이크 먹고 싶은데…”
“팬케이크? 걱정하지 마. 오빠가 만들어 줄게“
“오빠(가) 팬케이크 만들 줄 알아?”
“알아, 알아“
제리가 팬케이크를 만들 줄 모르지만 안다고 했어요.
“그래, 그럼 생각해 볼게”
“오케이, 내일 9시 출발이야“
“아니~ 생각해 본다고~”

[그림]

제리가 엘리스의 마지막 말을 무시하고 자기 방으로 왔어요.
내일 축구를 할 수 있다는 생각에 기분이 좋아서 금방 잠에 들었어요.

제리가 아침에 일어나자마자 창문을 열고 밖을 봤어요.
다행히 비가 오지 않았어요.
어머니가 축구장까지 아이들을 태워다 줬어요.
제리가 친구들이랑 동생들과 함께 즐겁게 축구를 했어요.
집에 돌아올 때는 버스를 타고 왔어요.
제리가 버스 안에서 대니한테 물었어요.
“너 아까 왜 내 패스 못 받았어?”
“아~ 형이 직접 슛 할 줄 알았어. 그래서 패스 못 받았어”
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #7-2 (64–83, 85) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리네 가족", level: "Intermediate 1", episode: 2, title: "치킨 배달",
    en: "Jerry's Family",
    date: "2026-12-06",
    images: ["m1-07-2-1.jpg", "m1-07-2-2.jpg", "m1-07-2-3.jpg", "m1-07-2-4.jpg", "m1-07-2-5.jpg", "m1-07-2-6.jpg", "m1-07-2-7.jpg", "m1-07-2-8.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ까 봐 / -기는 하지만",
      banmal: "-(으)ㄹ까 봐 / -기는 하지만",
      note: "-(으)ㄹ까 봐 = worried that ~ might happen, (so I did something). -기는 하지만 = it is true that ~, but...",
      examples: [
        ["아버지가 배달을 시키면 (시간이) 더 오래 걸릴까 봐 ‘픽업 주문’을 했어요.", "Dad was worried delivery would take longer, so he placed a pickup order."],
        ["아이들이 배가 부르기는 하지만 더 먹을 수 있다고 했어요.", "The kids said they were full, but they could eat more."],
      ],
    },
    text: `
“다녀왔습니다~”
아이들이 어머니한테 인사를 했어요.
“어, 왔어?”
“아, 배고파 죽을 것 같아요, 빨리 밥 주세요”
“어? (나는 너희들이) 밖에서 밥을 먹고 올 줄 알고 밥을 안 했는데 (어떡하지?).”
“그럼 우리 (배달) 시켜(서) 먹어요”.
제리가 ‘배달’이라는 말을 꺼내자마자 다른 아이들도 배달 음식을 시키자고 했어요.

[그림]

“그래, 오늘은 시켜 먹자“.
엄마의 말이 끝나기도 전에 제리가 번개처럼 빨리 소파에 있는 엄마 휴대폰을 가지고 왔어요.
“난 치킨”
제리가 먼저 말했어요.
“나도”
대니도 치킨을 시키자고 했어요.
“난 짜장면에 탕수육 먹고 싶은데…”
엘리스는 중국 음식을 먹고 싶다고 했어요.
“하나로 통일해. 따로 시키면 배달비(를) 두 배로 줘야 돼”
“그럼, 저도 치킨 먹을게요”
“‘배달의 민족’으로 시켜요? ‘쿠팡잇츠’로 시켜요?”
“엄마(가) 배달의 민족 쿠폰 있어. 배달의 민족으로 시켜“

[그림]

제리가 배달의 민족에서 치킨을 두 마리 주문했어요.
엘리스가 양념 치킨을 좋아하기 때문에 프라이드/후라이드 (치킨)하고 양념(치킨)을 한 마리씩 시켰어요.
주문을 한 지 5분도 되기 전에 배달(음식)이 왔어요.
“이야~ 총알같이 오네/왔네”
제리가 놀라서 말했어요.
치킨이 맛있어 보였어요.
그런데 비닐 봉지 안에 나무 젓가락이 세 쌍밖에 없었어요.
사람은 네 명인데 나무 젓가락은 세 쌍밖에 안 들어 있었어요.
그래서 수저통에서 쇠 젓가락을 한 쌍 꺼냈어요.
“엄마~ 치킨 왔어요. 빨리 와서 드세요. 얘들아~ 치킨 먹어~”
제리가 식탁 위에 치킨을 준비하면서 말했어요.
치킨 한 마리에는 닭다리가 두 개씩 있어요.
그래서 한 사람에 하나씩 먹으면 돼요.
그런데 욕심이 많은 대니가 닭다리를 두 개째 먹으려고 했어요.
“오빠는 벌써 닭다리 한 개 먹었잖아. 이거 엄마 거야.”
“엄마는 괜찮아. 니네 먹어“
대니가 여우 같은 웃음을 지으면서 그 닭다리를 먹었어요.

[그림]

아이들이 눈 깜짝할 사이에 치킨을 거의 다 먹었어요.
치킨이 두 조각밖에 남지 않았어요.
남은 두 조각은 목뼈였어요.
“니가 먹어.”
대니가 엘리스한테 목뼈를 가리키면서 말했어요.
“살이 하나도 없잖아.“
엘리스가 먹기 싫다고 했어요.
목뼈에는 살이 조금밖에 없어서 아이들이 별로 안 좋아해요.
그래서 (아이들이 목뼈를) 그냥 버리려고 했는데 엄마가 버리지 말라고 했어요.

아이들이 치킨을 다 먹은 후에 냉장고에서 아이스크림을 꺼내(서) 먹었어요.
치킨에 아이스크림까지 먹었는데도 아이들이 여전히 배가 고팠어요.
그래서 어머니가 김치전을 만들어줬어요.
아이들이 김치전까지 먹은 후에야 배가 불렀어요.

[그림]

오후 8시쯤에 아버지가 일을 마치고 집에 돌아왔어요.
“아 배고파 죽겠네. 빨리 밥 줘”
제리 아버지가 집에 오자마자 배고프다고 (말을 하면서) 어머니한테 밥을 달라고 했어요.
“아직 밥이 덜 됐는데 (어떡하지)?”
“그래? 그럼 치킨 시키자”
“아까 아이들하고 시켜 먹었어“
“그래? 남은 거 있어?”
“목뼈만 두 개 남았는데?”
“그거라도 줘봐”
아버지가 너무 배가 고파서 눈 깜짝할 사이에 목뼈에 있는 살을 발라 먹었어요.
“아, 치킨 땡긴다. 한 마리 더 시키자.”
아버지가 목뼈를 뜯으면서 말했어요.
“그래? 그럼 아이들한테도 더 먹고 싶은지 물어볼게“
어머니가 방에 있는 아이들한테 치킨을 더 먹고 싶냐고 물으니까 아이들은 이제 배부르다고 했어요.
한 마리만 시키려다가 혹시 아이들이 이따가 더 먹고 싶다고 (말)할까 봐 두 마리를 주문했어요.

[그림]

아버지가 배달을 시키면 (시간이) 더 오래 걸릴까 봐 ‘픽업 주문’을 했어요.
25분 정도 뒤에 픽업하러 오라고 써있었어요.
집에서 치킨 집까지 걸어서 10분 정도 걸리기 때문에 아버지가 15분 후에 집에서 출발했어요.
아버지가 밖에 나갈 때는 비가 안 와서 우산을 안 가지고 갔어요.
그런데 치킨을 픽업하러 가는 도중에 갑자기 비가 왔어요.
“아… 갑자기 왜 비야…”.
아버지가 비를 안 맞으려고 치킨집으로 달려갔어요.
치킨 집에 너무 일찍 도착하는 바람에 치킨이 나올 때까지 조금 기다려야 했어요.
밖에 비가 점점 더 많이 오기 시작했어요.

[그림]

우산이 없으면 이따가 옷이 완전히 다 젖을까 봐 치킨집 옆에 있는 편의점에서 우산을 샀어요.
치킨 집으로 다시 돌아오니까 이미 주문한 치킨이 준비되어 있었어요.
비닐 봉지 안에 치킨하고 치킨 무, 그리고 쿠폰이 2개 들어 있었어요.
집에 쿠폰이 7개 있으니까 하나만 더 모으면 치킨을 한 마리 공짜로 먹을 수 있어요.

아버지가 계산을 하려고 가격을 물어 봤어요.
총 4만원이라고 했어요.
한 마리에 2만원이었어요.
얼마 전까지 치킨 한 마리에 만 오천원이었는데 요즘에 가격이 많이 올랐어요.
요즘에 음식 가격이 다 올랐어요.
그래서 치킨이 전에 비해서(는) 비싸기는 하지만 다른 음식들보다는 여전히 싸요.

[그림]

아버지가 우산을 쓰고 집에 돌아오기는 했지만 비가 너무 많이 와서 치킨 박스가 조금 젖었어요.
어머니가 아이들한테 치킨을 먹을 거냐고 물었어요.
아이들이 배가 부르기는 하지만 더 먹을 수 있다고 했어요.
“오늘 축구 재미있었어?”
아버지가 닭가슴을 먹으면서 물었어요.
“지기는 했지만 재미있었어요“.
제리가 닭다리를 뜯으면서 대답했어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #7-3 (86–91) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리네 가족", level: "Intermediate 1", episode: 3, title: "저녁 식탁에서",
    en: "Jerry's Family",
    date: "2026-12-06",
    images: ["m1-07-3-1.jpg", "m1-07-3-2.jpg", "m1-07-3-3.jpg", "m1-07-3-4.jpg", "m1-07-3-5.jpg", "m1-07-3-6.jpg", "m1-07-3-7.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ 텐데 / -는 반면에",
      banmal: "-(으)ㄹ 텐데 / -는 반면에",
      note: "-(으)ㄹ 텐데 = (I expect) ~ will probably be the case, so... It is often used for worry or advice. -는 반면에 = while, on the other hand (to compare two things).",
      examples: [
        ["“기숙사에 살 텐데 뭐가 걱정이야?”", "Dad: \"He'll live in a dorm, so what are you worried about?\""],
        ["대니는 말을 많이 하는 반면에 엘리스는 말을 별로 안 해요.", "Danny talks a lot, while Alice doesn't talk much."],
      ],
    },
    text: `
“요즘 학교는 어때?”
아버지가 올해 고등학생이 된 대니한테 물었어요.
“학교가 집에서 조금 멀기는 하지만 괜찮아요. 그래도 버스에서 앉아서 가니까 좋아요.”
“공부는 잘 돼?”
“네. 잘 돼요. 조금 어렵기는 하지만 선생님들이 잘 가르쳐줘서 괜찮아요”.
제리네가 최근에 강남에서 종로로 이사 왔어요.
강남은 아이들 학교하고 아버지 회사가 가까운 반면에 집값이 비싸요.
종로는 아이들 학교하고 아버지 회사가 먼 반면에 집값이 싸요.
“엘리스, 너는 어때?”
아버지가 조용히 치킨을 먹고 있는 엘리스한테 물었어요.
“저도 괜찮아요“.
대니는 말을 많이 하는 반면에 엘리스는 말을 별로 안 해요.
대니는 항상 덤벙거리는 반면에 엘리스는 항상 차분해요.

[그림]

아이들은 치킨을 다 먹고 자기들 방으로 돌아갔어요.
어머니와 아버지는 제리의 대학 진학 문제에 대해서 이야기했어요.
제리는 미국에서 대학교를 다니고 싶어하는데 아버지는 회사 일 때문에 당분간 한국에 몇 년 더 있어야 돼요.
제리가 혼자 미국으로 돌아가서 대학을 다니고 싶어했어요.
“혼자 밥도 잘 못 챙겨 먹을 텐데 걱정이야 “
어머니가 걱정스러운 목소리로 말했어요.
“기숙사에 살 텐데 뭐가 걱정이야?”
아버지가 괜찮을 거라고 말했어요.
“혼자 있으면 안 좋은 아이들하고 어울릴 수도 있을 텐데 괜찮을까?”
“우리 아들은 괜찮을 거야. 나는 확신해“
“우리 제리가 많이 보고 싶을 텐데 어떡하지?“
“방학 때마다 볼 텐데 뭐가 걱정이야.”

[그림]

그날 밤 어머니는 심란해서 잠을 잘 못 잤어요.

[그림]

-다음 날 아침-
제리가 어제 늦게까지 유튜브를 보느라고 늦게 일어났어요.
늦게 일어나는 바람에 아침도 못 먹고 헐레벌떡 집을 나섰어요.
제리가 복도에서 엘리베이터를 기다리고 있는데 어머니가 현관문을 열고 외쳤어요.
“오후에 비가 올 텐데 우산 가지고 가“
제리가 헐레벌떡 문 앞으로 와서 우산을 받아 갔어요.

[그림]

‘(제리가) 혼자 미국에 가도 정말 괜찮을까?...’
어머니가 항상 덤벙거리는 제리가 혼자 사는 거에 적응을 못 할까 봐 몹시 걱정됐어요.

[그림]

제리가 오후 5시쯤에 집에 돌아왔어요.
“다녀왔습니다. 엄마, 이 꽃 받으세요.“
“어머, 예뻐라~ 웬일이니? 오늘 무슨 날이야?”
“아니요, 집에 오다가 꽃집에 (있는) 꽃이 너무 예쁘길래 그냥 샀어요. 마음에 들어요?”
“그럼, 우리 아들이 사준 건데 당연히 마음에 들지. 배고프지? 밥 먹어”
식탁 위에 벌써 저녁이 차려져 있었어요.

[그림]

제리가 가방을 방에 내려놓고 식탁으로 가서 앉았어요.
접시에 호박전이 가득 있었어요.
“우와~ 호박전이네요”
“어, 마트에서 세일하길래 많이 샀어. 많이 먹어.“
“네~ 아, 참, 저 내일 한강에 자전거 타러 가요.”
“너 자전거 없잖아”
“토니가 자기 동생 자전거 빌려 준다고 하길래 같이 가려고요
근데, 저 혼자 저녁 먹어도 돼요?”
“어, 대니하고 엘리스는 친구 집에서 먹고 온다고 하길래 니 저녁만 차렸어“
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #7-4 (96–103) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리네 가족", level: "Intermediate 1", episode: 4, title: "호박전과 역사 시험",
    en: "Jerry's Family",
    date: "2026-12-06",
    images: ["m1-07-4-1.jpg", "m1-07-4-2.jpg", "m1-07-4-3.jpg", "m1-07-4-4.jpg", "m1-07-4-5.jpg"],
    audioSoon: true,
    target: {
      title: "N 만에 / -(으)ㄴ 지 N 만에",
      banmal: "N 만에 / -(으)ㄴ 지 N 만에",
      note: "N 만에 = after N (of time), often meaning 'that fast'. -(으)ㄴ 지 N 만에 = N after doing ~.",
      examples: [
        ["제리가 공부를 시작한 지 10분 만에 졸기 시작했어요.", "Ten minutes after he started studying, Jerry began to doze off."],
        ["침대에 누운 지 5분 만에 잠들었어요.", "He fell asleep five minutes after lying down in bed."],
      ],
    },
    text: `
제리가 호박전이 너무 맛이 있어서 밥을 많이 먹었어요.
1시간 만에 저녁을 다 먹었어요.
내일 역사 시험이 있어서 방에 들어가서 책을 폈어요.
그런데 밥을 너무 많이 먹어서 너무 졸렸어요.
제리가 공부를 시작한 지 10분 만에 졸기 시작했어요.
책상에서 20분 정도 졸다가 깼어요.
너무 졸려서 샤워를 하고 다시 방으로 돌아왔어요.
샤워를 하니까 머리가 맑아졌어요.
역사는 제리가 잘하는 과목이기 때문에 제리가 2시간 만에 공부를 끝냈어요.
일찍 자야 내일 시험 칠 때 컨디션이 좋기 때문에 침대에 누웠어요.
침대에 누운 지 5분 만에 잠들었어요.

[그림]

제리가 잠든 지 1시간 만에 배가 아파서 눈을 떴어요.
호박전을 너무 많이 먹어서 배탈이 난 것 같았어요.
제리가 그날 밤에 다섯 번이나 설사를 했어요.
다행히 다음 날 아침에는 괜찮아졌어요.
그렇지만 잠을 잘 못 자서 시험 칠 때 집중을 잘 못했어요.

[그림]

제리가 시험을 잘 못 쳤을까 봐 우울해 했어요.
제리가 너무 우울해 하니까 어머니가 너무 걱정하지 말라고 했어요.
“(시험을) 잘 봤을 테니까 너무 걱정하지 마. 피곤할 테니까 오늘은 일찍 자. “
“네. 알았어요”
제리가 엄마의 위로 덕분에 기분이 조금 나아졌어요.
“너 우리 내일 캠핑 가는 거 안 잊어버렸지?”
“그럼요“
“내일 늦게 출발하면 차가 막힐 테니까 아침 7시에 출발하자.”
“네, 안녕히 주무세요”

[그림]

제리가 침대에 누워서도 시험 생각을 했어요.
시험이 생각보다 너무 어려워서 잘 못 쳤을까 봐 걱정을 했어요.
‘에이, 다른 아이들한테도 어려웠을 테니까 너무 걱정하지 말자.’

[그림]

제리가 걱정을 그만하고 자려고 했어요.
그런데 밖에서 갑자기 시끄러운 소리가 들렸어요.
경찰이 도둑을 쫓고 있었어요.
도둑이 100미터 정도 경찰한테 쫓기다가 결국 잡혔어요.
경찰이 도둑을 잡아서 경찰서로 데려갔어요.
제리가 창문으로 이 장면을 다 봤어요.
그래서 제리가 새벽 3시에 잤어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #7-5 (104–106, 109–112, 123–124) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리네 가족", level: "Intermediate 1", episode: 5, title: "캠핑 가는 날",
    en: "Jerry's Family",
    date: "2026-12-06",
    images: ["m1-07-5-1.jpg", "m1-07-5-2.jpg", "m1-07-5-3.jpg", "m1-07-5-4.jpg", "m1-07-5-5.jpg", "m1-07-5-6.jpg", "m1-07-5-7.jpg", "m1-07-5-8.jpg"],
    audioSoon: true,
    target: {
      title: "-아/어 있다",
      banmal: "-아/어 있다",
      note: "-아/어 있다 shows a state that continues after an action is finished: 피어 있다 (is in bloom), 켜져 있다 (is on), 붙어 있다 (is stuck on).",
      examples: [
        ["길가에 꽃들이 많이 피어 있었어요.", "Lots of flowers were in bloom along the roadside."],
        ["불은 켜져 있는데 안에 아무도 없었어요.", "The lights were on, but nobody was inside."],
      ],
    },
    text: `
제리가 핸드폰 소리에 잠을 깼어요.
“오늘 뭐 해?”
요코였어요.
“오늘 가족들이랑 캠핑 가. 왜?”
“아, 심심해서 탁구나 같이 칠까 했지.”
“오늘은 안 되고 모레(는) 어때? “
“그래, 그러면 모레(에) 만나서 비디오 게임이나 할까?”
“그래, 그럼 모레 보자“

[그림]

제리가 전화를 끊고 거실로 갔어요.
아버지가 축구공을 가방에 넣고 있었어요.
“축구공은 왜요?”
“내일 아침에 축구나 하려고“

제리네 가족이 7시에 다 같이 아침을 먹고 7시 반에 캠핑장으로 출발하기로 했어요.
제리가 조수석에 앉고 싶어했어요.
그래서 밥을 다 먹자마자 가방을 들고 차로 달려갔어요.
조수석 문을 열려고 했는데 문이 안 열렸어요.
문이 잠겨 있었어요.
어쩔 수 없이 아버지가 올 때까지 기다렸어요.
다른 가족들이 밥을 다 먹고 차 쪽으로 왔어요.
그런데 대니하고 엘리스도 조수석에 앉고 싶어했어요.
가위바위보를 해서 이기는 사람이 조수석에 앉기로 했어요.
제리가 이겼어요.

[그림]

아버지는 운전석에 (앉고), 제리는 조수석에 앉았어요.
어머니하고 동생들은 뒷좌석에 앉았어요.
집에서 캠핑장까지는 50분 정도 걸려요.
날씨가 너무 좋았어요.
바람도 적당히 불고 하늘이 너무 맑았어요.
제리가 창문을 열고 밖으로 손을 내밀었어요.
바람이 너무 시원했어요.
“제리야 위험해. 밖에 손 내밀지 마.”
제리가 손을 넣고 창문을 닫았어요.
“창문은 열어도 돼. 손만 내밀지 않으면 돼”

[그림]

제리가 다시 창문을 열었어요.
길가에 꽃들이 많이 피어 있었어요.
노란 꽃하고 분홍 꽃이 많이 피어 있었어요.
봄에는 예쁜 꽃이 많이 피어요.

[그림]

어느새 차가 캠핑장에 도착했어요.
캠핑장에는 이미 텐트들이 많이 쳐 있었어요.
제리네 가족들이 주차장에 (차를) 주차하고 다 같이 텐트를 쳤어요.
제리가 작년에 아버지한테 텐트 치는 방법을 배워서 텐트를 잘 쳐요.
제리가 텐트를 치면서 대니하고 엘리스한테 텐트 치는 방법을 가르쳐 줬어요.
날씨가 너무 더워서 다들 땀을 많이 흘렸어요.
어머니가 제리한테 편의점에 가서 물을 사오라고 시켰어요.
“캠핑장에도 편의점이 있어요?”
제리가 캠핑장에도 편의점이 있는지 몰랐어요.

[그림]

제리가 편의점으로 갔어요.
간판에 ‘마트’라고 쓰여 있었어요.
그런데 편의점 문이 닫혀 있었어요.
불은 켜져 있는데 안에 아무도 없었어요.
문에 쪽지가 붙어 있었어요.
쪽지에 ‘잠시 기다려 주세요’ 라고 쓰여 있었어요.
문 앞에 어떤 여자가 서 있었어요.
“직원이 화장실에 간 것 같아요.“
그 여자가 직원을 기다리고 있었어요.
잠시 후에 직원이 돌아와서 문을 열어줬어요.
제리가 편의점 안으로 들어갔어요.
편의점 안에 생각보다 물건이 많았어요.
제리가 물을 사서 텐트로 돌아갔어요.
다들 텐트에 누워 있었어요.

[그림]

대니가 목이 너무 말라서 제리가 오자마자 물병에 입을 대고 물을 벌컥벌컥 마셨어요.
대니가 땀이 많은 편이에요.
그래서 오늘 가족들 중에서 땀을 제일 많이 흘렸어요.
“엄마, 여기 잔돈이요“
제리가 어머니께 잔돈을 드리려고 했어요.
그런데 주머니에 동전만 있고 지폐가 안 보였어요.
“어? 지폐가 어디 갔지?”
제리가 당황했어요.
“오다가 돈을 흘린 것 같아요. 빨리 가서 찾아볼게요”.

[그림]

제리가 편의점 쪽으로 다시 달려갔어요.
제리가 생각한 대로 돈이 편의점 앞에 떨어져 있었어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #8 (95) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 철권 연습", level: "Intermediate 1", episode: 1, title: "",
    en: "Jerry's Tekken Practice",
    date: "2026-12-06",
    images: ["m1-08-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)려고",
      banmal: "-(으)려고",
      note: "-(으)려고 shows purpose: you do B in order to do A. At the end of a question (가려고?) it asks about someone's plan: \"Are you going to ~?\"",
      examples: [
        ["제리가 오늘 게임을 하려고 숙제를 빨리 했어요.", "Jerry did his homework quickly today so he could play games."],
        ["그래서 토니를 이기려고 연습을 많이 했어요.", "So Jerry practiced a lot to beat Tony."],
      ],
    },
    text: `
제리가 어제 플레이스테이션을 샀어요.
제리가 오늘 게임을 하려고 숙제를 빨리 했어요.
그리고 ‘철권’을 하려고 토니를 집으로 불렀어요.
토니가 철권을 잘해요.
그래서 토니를 이기려고 연습을 많이 했어요.
제리하고 토니가 20번 게임을 했어요.
제리가 20번 중에(서) 17번을 이겼어요.

제리하고 토니가 게임이 끝나고 케이크를 먹었어요.
두 사람이 케이크를 먹으면서 철권 게임에 대해서 이야기했어요.
케이크를 다 먹고 토니가 일어났어요.
“왜? 가려고?”
“어. 가서 철권 연습하려고, 내일 보자~”
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #9 (93–94) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "김 대리의 회사 생활", level: "Intermediate 1", episode: 1, title: "",
    en: "Assistant Manager Kim's Work Life",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-기로 되어 있다",
      banmal: "-기로 되어 있어",
      note: "-기로 되어 있다 means something is already planned or arranged: \"be supposed to ~\". 되어 있어서 gives that plan as a reason.",
      examples: [
        ["오늘 5시에 학교에 아이를 픽업하러 가기로 되어 있어서 4시 반에 퇴근을 하려고 했다.", "She was supposed to pick up her child from school at 5 today, so she planned to leave work at 4:30."],
        ["사실 올해 서윤은 대리에서 과장으로 승진하기로 되어 있었다.", "Actually, Seoyun was supposed to be promoted from assistant manager to manager this year."],
      ],
    },
    text: `
“김대리, 이번달에 새로 가입한 고객들 정보 좀 정리해서 보내줄래요?”
“팀장님, 죄송한데 오늘 4시에 거래처 사장님이 회사에 오시는데, 제가 프레젠테이션을 하기로 되어 있어서 준비를 해야 돼서요“
“아직 시간 남았네. 얼른 이거 좀 해주고 준비해요”
“알겠습니다.”
서윤이 프레젠테이션 준비 때문에 바빠 죽겠는데 다른 일을 시키는 박팀장이 너무 짜증났지만, 내색을 하지 않았다.
서윤이 박팀장이 시킨 일과 프레젠테이션 준비 때문에 오늘 미친 듯이 바빴다.
오늘 5시에 학교에 아이를 픽업하러 가기로 되어 있어서 4시 반에 퇴근을 하려고 했다.
그런데 갑자기 팀장이 서윤을 불렀다.

“김대리, 본사에서 갑자기 지난 달 실적 자료를 좀 보내달라고 연락이 왔어요. 자료 좀 정리해서 나한테 보내 줄래요? “
“팀장님, 죄송한데 제가 오늘 5시에 아이를 픽업하러 가기로 되어 있어서요…”
“에이… 남편한테 좀 해달라고 해요. 우리 이거 급해 지금“
“네, 알겠습니다.”

서윤이 화가 났지만 이번에도 참았다.
서윤이 해주는 것 없이 일만 시키는 이 회사가 점점 싫어지고 있었다.
사실 올해 서윤은 대리에서 과장으로 승진하기로 되어 있었다.
그런데 갑자기 회사에서 서윤이 아닌 민수를 과장으로 승진시켰다.
서윤이 회사에 배신감을 느꼈다.
그리고 요즘에는 회사에서 일을 너무 많이 시켜서, 원래 이번 달에 가기로 되어 있던 가족여행도 취소했다.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #10 (115–118) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리네 슈퍼마켓", level: "Intermediate 1", episode: 1, title: "",
    en: "Jerry's Family Supermarket",
    date: "2026-12-06",
    images: ["m1-10-1.jpg", "m1-10-2.jpg"],
    audioSoon: true,
    target: {
      title: "팔리다 · 바뀌다 (passive)",
      banmal: "팔려 · 바뀌어",
      note: "Some verbs become passive with -이/히/리/기-: 팔다 (to sell) → 팔리다 (to be sold), 바꾸다 (to change something) → 바뀌다 (to get changed). The thing becomes the subject.",
      examples: [
        ["그런데 지난 주부터 두부가 팔리지 않았어요.", "But since last week, the tofu hasn't been selling."],
        ["간판이 바뀌고 나서 손님이 더 많아졌어요.", "After the sign was changed, they got more customers."],
      ],
    },
    text: `
제리네가 슈퍼마켓을 해요.
제리네가 두부를 한 모에 2000원에 팔아요.
그런데 지난 주부터 두부가 팔리지 않았어요.
제리가 이상해서 옆집에 가 봤어요.
옆집에서 두부가 1500원에 팔리고 있었어요.
그래서 제리네도 두부를 1500원에 팔기 시작했어요.

[그림]

전에 제리네 슈퍼마켓 간판은 옛날 스타일 간판이었어요.
이번 달에(간판을) 요즘 스타일 간판으로 바꾸었어요/바꿨어요.
간판이 바뀌고 나서 손님이 더 많아졌어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #11 (125–127) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아버지와 블랙핑크 콘서트", level: "Intermediate 1", episode: 1, title: "",
    en: "A Blackpink Concert with Dad",
    date: "2026-12-06",
    images: ["m1-11-1.jpg", "m1-11-2.jpg", "m1-11-3.jpg", "m1-11-4.jpg", "m1-11-5.jpg", "m1-11-6.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/xZN67cYyIQs"],
    target: {
      title: "A-게 B (so that)",
      banmal: "-게",
      note: "-게 after a verb means \"so that ~\": you do B so that A can happen. -지 않게 = so that ~ won't happen; -(으)ㄹ 수 있게 = so that ~ can.",
      examples: [
        ["그래서 아버지가 차가 미끄러지지 않게 천천히 운전했어요.", "So Dad drove slowly so the car wouldn't slip."],
        ["그래서 제리가 아버지랑 떨어지지 않게 아버지 손을 꼭 잡았어요.", "So Jerry held his dad's hand tightly so they wouldn't get separated."],
      ],
    },
    text: `
제리가 오늘 아버지하고 블랙핑크 서울 콘서트에 갔어요.
콘서트가 6시에 시작하지만 오늘 눈이 와서 차가 막힐 수도 있으니까 콘서트 시간에 늦지 않게 (두 사람이) 3시에 집에서 나왔어요.
제리가 조수석에 앉으려고 하는데 거기에 아버지 운동 가방이 있었어요.
제리가 앉을 수 있게 (아버지가) 가방을 뒷좌석으로 옮겼어요.

[그림]

어젯밤에 눈이 많이 와서 도로가 미끄러웠어요.
그래서 아버지가 차가 미끄러지지 않게 천천히 운전했어요.

[그림]

콘서트장에 사람들이 정말 많았어요.
그래서 제리가 아버지랑 떨어지지 않게 아버지 손을 꼭 잡았어요.

[그림]

두 사람이 스탠딩석에서 콘서트를 봤는데 제리가 키가 너무 작아서 블랙핑크 멤버들이 잘 안 보였어요.
그래서 아버지가 제리가 블랙핑크 멤버들 얼굴을 잘 볼 수 있게 (제리한테) 목말을 태워줬어요.

[그림]

콘서트를 다 보고 스테이크를 먹으러 갔어요.
제리가 어려서 칼질을 잘 못 하기 때문에 제리가 쉽게 먹을 수 있게 아버지가 스테이크를 잘라 줬어요.

[그림]

집에 돌아올 때 차가 많이 막혔어요.
그래서 아버지가 제리가 심심하지 않게 블랙핑크 노래를 틀어줬어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #12-1 (128–143) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 바쁜 주말", level: "Intermediate 1", episode: 1, title: "토니네 집에서 하룻밤",
    en: "Jerry's Busy Weekend",
    date: "2026-12-06",
    images: ["m1-12-1-1.jpg", "m1-12-1-2.jpg", "m1-12-1-3.jpg", "m1-12-1-4.jpg", "m1-12-1-5.jpg", "m1-12-1-6.jpg", "m1-12-1-7.jpg"],
    audioSoon: true,
    target: {
      title: "A-게 B (so that) / -게 하다",
      banmal: "-게 / -게 했어",
      note: "A-게 B means \"do B so that A\". N-을/를 V-게 하다 means \"make or let someone do V\".",
      examples: [
        ["“가스렌지 위에 두부찌개 있어. 다 먹으면 상하지 않게 냉장고 안에 넣어.”", "Mom: \"There's tofu stew on the stove. When you're done, put it in the fridge so it doesn't go bad.\""],
        ["토니가 제리를 기다리게 하고 전화를 받았어요.", "Tony made Jerry wait and answered the phone."],
      ],
    },
    text: `
“띠리링”
전화 벨소리가 울렸어요.
“야, 오늘 우리 집에 놀러 와라.“
토니가 자기 집에 놀러 오라고 했어요.
토니 부모님이 여행을 가셔서 오늘 제리가 토니 집에서 자기로 했어요.
제리가 오후 7시에 집 앞에서 택시를 타고 7시 반에 토니 집 앞에 도착했어요.
제리가 토니 집 벨을 눌렀어요.
그런데 아무도 대답하지 않았어요.
제리가 조심히 대문을 열어봤어요.
문이 열려 있었어요.
문이 안 잠겨 있었어요.
마당으로 들어가서 토니 집 현관문을 두드렸어요.
여전히 아무도 대답하지 않았어요.
제리가 현관문을 밀어봤어요.
현관문도 대문처럼 열려 있었어요.
“토니야”
안에서 아무도 대답하지 않았어요.
거실에 불이 꺼져 있었어요.
신발장 위에 핸드폰이 놓여 있었어요.
제리가 신발을 벗고 토니 방으로 가서 문을 열었어요.
그런데 거기에 토니가 쓰러져 있었어요.

[그림]

제리가 너무 놀랐어요.
“토니야!”
제리가 재빨리 토니를 일으켜 세웠어요.
(토니가) 아직 숨을 쉬고 있었어요.
제리가 토니가 심각한 상태인 것 같아서 급히 119에 전화하려고 했어요.
그때 토니가 갑자기 “워!”하고 제리를 놀래켰어요.
제리가 깜짝 놀라서 뒤로 넘어졌어요.
“야! 놀랐잖아!”
“많이 놀랬냐? 크크크”
토니가 장난치는 걸 좋아해요.
그래서 제리한테 자주 장난을 쳐요.
“아, 짜증나. 너 두고 봐”

[그림]

“띠리링”
그 때 신발장 위에 있던 토니 핸드폰이 울렸어요.
“여보세요“
토니가 전화를 받았어요.
“저녁 먹었어?”
토니 어머니였어요.
“아니요, 아직 안 먹었어요“
“가스렌지 위에 두부찌개 있어. 다 먹으면 상하지 않게 냉장고 안에 넣어.”
“네, 알겠어요”
“그리고 춥지 않게 보일러 (온도) 올려”
“네, 그럴게요”
“아버지한테 혼나지 않게 집 어지럽히지 마.”
“아, 네~, 알았어요“
“그리고.. 음… 어디 보자
내일 친구(가) 배고프지 않게 배달 시켜 먹어”
“네네. 알겠어요. 뭐 더 할 거 있어요?”
“아니야. 없어. 친구하고 재미있게 놀아~”
토니가 전화를 끊고 자기 방에 가니(까) 제리가 벌써 신나게 게임을 하고 있었어요.
“게임 하고 있어. 나 저녁 준비할게”
토니가 제리(를) 혼자 게임을 하게 했어요.

[그림]

싱크대 위에는 어머니가 이미 만든 두부찌개하고 해물 파전 반죽이 있었어요.
토니네 식구는 음식을 싱겁게 먹어요.
그런데 제리는 음식을 짜게 먹어요.
토니가 제리를 위해서 두부찌개에 소금을 조금 더 넣었어요.
“밥(이) 다 됐어. 나와서 밥 먹어.”
“우와, 맛있겠다.”
제리가 빠르게 식탁 의자에 앉았어요.
“두부찌개하고 같이 먼저 먹어. 파전 구워 줄게.”
토니가 파전을 굽느라고 제리 먼저 먹게 했어요.

[그림]

“콜라 있냐?”
“어. 있어. 냉장고에서 꺼내(서) 먹어.”
냉장고에는 콜라가 한 캔밖에 없었어요.
토니도 콜라를 좋아하지만 한 캔밖에 없어서 제리가 (콜라를) 마시게 했어요.
토니가 파전을 다 굽고 나서 제리한테 먹어보라고 했어요.
“오, 맛있는데? 너 파전 맛있게 굽네?”
제리가 저녁을 맛있게 먹었어요.
“아이스크림 먹을래?”
“좋지”
“그럼 나는 아이스크림 사 올 테니까, 너는 설거지 해”
토니가 자기가 아이스크림을 사러 가는 동안 제리가 설거지를 하게 했어요.

[그림]

토니는 편의점에 달려가서 아이스크림을 사 왔어요.
제리는 그 사이에 설거지를 끝냈어요.
두 사람이 아이스크림을 다 먹고 게임을 시작했어요.
게임을 시작한 지 10분 정도 지났을 때 토니 어머니한테서 전화가 왔어요.
“잠깐만 기다려 봐“
토니가 제리를 기다리게 하고 전화를 받았어요.
“ 네, 엄마”
“우리 내일 저녁에 집에 돌아갈 거야. 그 때까지 집 청소해 놔.”
“네, 알았어요”
“내일 분리수거 하는 날이니까 분리수거도 해 놔.”
“…”
“거실 깨끗하게 치워 놔. 대충 치우지 말고”
어머니가 끝도 없이 토니한테 일을 시켰어요.
그렇지만 어머니가 철권 최신 버전을 사준다고 했기 때문에 토니는 묵묵히 듣고만 있었어요.
“ 아, 참! 냉장고에 식혜 만들어 놨어. 친구하고 같이 먹어”
“네 알겠어요~”
토니하고 제리가 그 날 밤 늦게까지 ‘철권’을 했어요.
총 32번 게임을 했는데 토니가 32번 중에서 23번 이겼어요.

[그림]

-다음 날-
“야, 일어나!”
토니가 자고 있는 제리를 깨웠어요.
“몇 시야?”
제리가 눈을 비비면서 일어났어요.
“아홉시야, 짜장면하고 탕수육 시켜 놨어”
거실에서 맛있는 냄새가 났어요.
“빨리 먹자. 나 부모님 오시기 전까지 집청소 해 놔야 돼”
“그래, 근데 나도 도와 주고 싶은데, 오늘 이모 집에 가야 돼. 사촌동생 돌봐야 하거든“
“괜찮아. 혼자 해도 돼”
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #12-2 (144–153) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "제리의 바쁜 주말", level: "Intermediate 1", episode: 2, title: "사촌 동생 민수 돌보기",
    en: "Jerry's Busy Weekend",
    date: "2026-12-06",
    images: ["m1-12-2-1.jpg", "m1-12-2-2.jpg", "m1-12-2-3.jpg", "m1-12-2-4.jpg", "m1-12-2-5.jpg", "m1-12-2-6.jpg"],
    audioSoon: true,
    target: {
      title: "먹이다 · 앉히다 · 재우다 (causative verbs)",
      banmal: "먹여 · 앉혀 · 재워",
      note: "These verbs mean doing something to someone else, often a child: 먹다 → 먹이다 (to feed), 앉다 → 앉히다 (to seat), 자다 → 재우다 (to put to bed), 입다 → 입히다 (to dress).",
      examples: [
        ["그리고 거실로 데리고 나와서 하이체어에 앉혔어요.", "Then he brought him out to the living room and sat him in the high chair."],
        ["그리고 8시에 아이를 재웠어요.", "And at 8, he put the child to bed."],
      ],
    },
    text: `
제리가 밥을 다 먹고 토니 집을 나섰어요.
오늘 제리가 이모 집에 가야 돼요.
이모하고 이모부가 오늘(이) 결혼 기념일이어서 제리가 사촌 동생을 돌봐주기로 했어요.
이모 집에 도착했을 때 이모하고 이모부가 이미 나갈 준비를 하고 있었어요.
“지금 민수(가) 자고 있으니까 깨우지 말고 깰 때까지 기다려.
낮잠시간이거든.
부엌에 밥 해 놨으니까 민수(가) 깨면 밥 먹여.
계란 후라이도 해서 먹여.
(계란후라이) 많이 좋아하거든.”
“밥 먹일 때 그냥 의자에 앉히지 말고 하이체어에 앉혀.
일반 의자는 너무 낮거든“
“네, 알았어요“
“그리고 5시에 목욕시켜.
목욕할 때 오리 인형 가지고 놀게 해.
그거 좋아하거든.”
“네, 저한테 다 맡기고 편하게 놀다 오세요“
“목욕시키고 나서 동화책도 읽혀야 돼, 알았지?”
“네, 알았어요”
두 사람이 나가자마자 제리가 거실에 있는 텔레비전을 틀었어요.
민수가 깰까 봐 볼륨을 낮추고 TV를 봤어요.
30분 정도 지났을 때 민수 방에서 우는 소리가 났어요.

[그림]

제리가 방에 들어가서 우는 아이를 달랬어요.
그리고 거실로 데리고 나와서 하이체어에 앉혔어요.
30분 동안 밥을 먹이고 나서 아이하고 놀아줬어요.
민수가 공원에 가고 싶다고 해서 민수를 태우고 공원에 갔어요.
공원에서 1시간쯤 놀다가 집에 돌아왔어요.

[그림]

시계를 보니까 5시였어요.
제리가 민수 옷을 벗기고 목욕을 시켰어요.
목욕을 끝내고 잠옷을 입혔어요.
그리고 책을 읽혔어요.
한 시간 정도 책을 읽히고 나서 같이 텔레비전을 봤어요.
그리고 8시에 아이를 재웠어요.

[그림]

9시쯤에 이모하고 이모부가 돌아왔어요.
“별 일 없었어?”
“네, (별 일)없었어요.”
“민수가 계란 후라이 다 안 먹었네?”
“고기를 너무 많이 먹었거든요“
“그래? 수고했어. 자, 오늘 일당”
“감사합니다. 어? 너무 많은데요?”
“민수(를)너무 잘 봐줘서 주는 거야.
아 그리고 어제 이모부 보너스 받았거든”
“우와, 이모부 감사합니다!”
제리가 화장실에 있는 이모부를 향해(서) 큰소리로 감사하다고 외쳤어요.
“사실 친구들하고 제주도에 여행가는데 돈이 모자랐거든요.”
“제주도(에) 가는 돈은 어떻게 모았어?”
“일해서 모았어요“
“무슨 일 했는데?”
“커피숍 알바도 하고 주방보조도 했어요.”
“너 전에 그런 일 해본 적 없잖아? 안 힘들었어?”
“처음에는 힘들었는데 점점 쉬워졌어요.”
“우리 제리 대견하네”
이모가 제리한테 오메기떡을 주면서 말했어요.

[그림]

“이거 정말 맛있네요. 이런 떡 처음 먹어봐요.”
“그거 오메기떡이야. 제주도(에) 가면 많이 있어“
“아, 그래요? 이번에 제주도에 가면 많이 먹어야지~
아, 근데 아직 9시밖에 안 됐는데 왜 이렇게 일찍 왔어요?”
“이모부가 술이 약해서 조금밖에 안 마셨는데 저렇게 힘들어 해서 빨리 왔어“

[그림]

이모가 화장실에서 오바이트를 하고 있는 이모부를 가리키면서 말했어요.
“뭐 마셨는데요?”
“그냥 맥주“
“많이 마셨어요?”
“그렇게 많이 마시지(도) 않았어. 이모부가 술이 좀 약해“
이모가 고개를 저으면서 말했어요.
“너 오늘 우리 집에서 자고 갈 거지?”
“네. 근데 여섯 시에 나가야 돼요“
“뭐 그렇게 빨리 가?”
“내일 아침에 독서 모임 있어요.”
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #13-1 (155–167) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "대니의 소개팅", level: "Intermediate 1", episode: 1, title: "소개팅 날",
    en: "Danny's Blind Date",
    date: "2026-12-06",
    images: ["m1-13-1-1.jpg", "m1-13-1-2.jpg", "m1-13-1-3.jpg", "m1-13-1-4.jpg", "m1-13-1-5.jpg", "m1-13-1-6.jpg", "m1-13-1-7.jpg", "m1-13-1-8.jpg"],
    audioSoon: true,
    target: {
      title: "-처럼 / -(ㄴ/은/는) 듯이",
      banmal: "-처럼 / -듯이",
      note: "N처럼 means \"like N\" (예전처럼 = like before). V-(ㄴ/은/는) 듯이 means \"as if ~\" (죽은 듯이 = as if dead), and -(ㄴ)다는 듯이 means \"as if to say ~\".",
      examples: [
        ["대니가 예전처럼 여자친구랑 같이 놀이공원에 가고 싶었어요.", "Danny wanted to go to an amusement park with a girlfriend, like before."],
        ["방문을 여니까 엘리스가 방바닥에 죽은 듯이 누워 있었어요.", "When they opened the door, Alice was lying on the floor as if she were dead."],
      ],
    },
    text: `
대니가 오전에 머리를 자르러 미용실에 갔어요.
오늘 소개팅을 하기 때문에 깔끔하게 머리를 자르고 쇼핑몰에 옷을 사러 갔어요.
오랜만에 하는 소개팅이라서 대니가 일주일 전부터 소개팅 준비 리스트를 만들었어요.
1. 머리 자르기 2. 새 옷 사기 3. 콘택트 렌즈 맞추기

[그림]

대니가 들뜬 마음으로 약속한 카페에 도착해서 카페 안을 둘러봤어요.
대니가 좋아하는 스타일의 여자가 한 명 보였어요.
대니가 그 여자가 소개팅녀이기를 바랐어요.
대니가 그 여자가 전화를 받기를 바라면서 소개팅녀한테 전화했어요.
그런데 그 여자는 전화를 받지 않았어요.
소개팅녀가 아직 도착하지 않은 것 같았어요.

[그림]

대니가 조금 아쉬웠지만 자리에 앉아서 기다리기로 했어요.
5분 정도가 지났을 때 카페 문을 열고 어떤 여자가 들어왔어요.
대니가 싫어하는 스타일의 여자였어요.
대니가 제발 그 여자가 소개팅 상대가 아니기를 바랐어요.
그 때 그 여자가 휴대폰을 꺼내서 어딘가로 전화를 했어요.
그리고 대니 휴대폰 전화벨이 울렸어요.
네, 그 여자가 소개팅녀였어요.

[그림]

대니와 여자가 커피를 시키고 대화를 시작했어요.
“취미가 뭐예요?” 대니가 물었어요.
“요리하기예요/ 요리 하는 거예요. 그 쪽은 취미가 뭐예요? “
“저는 책 읽기를 좋아해요/저는 책 읽는 거 좋아해요.”
“……”
더 이상 대화가 이어지지 않았어요.
상대방도 대니가 마음에 들지 않은 눈치였어요.
대니가 새해 목표 중의 하나인 ‘여자 친구 사귀기’를 다음 번으로 미뤄야 할 것 같다는 생각이 들었어요.
올해도 작년처럼 싱글로 지내야 할 것 같아서 조금 우울했어요.

[그림]

4년 전에는 대니도 여자친구가 있었어요.
대니가 예전처럼 여자친구랑 같이 놀이공원에 가고 싶었어요.
4년 전처럼 빼빼로 데이에 빼빼로를 받고 싶었어요.

[그림]

어색했던 소개팅이 끝나고 평소처럼 헬스장에 갔어요.
오늘은 평소보다 더 열심히 운동을 했어요.
미친 듯이 운동을 했어요.
땀을 흘리고 나니까 기분이 조금 나아졌어요.
집에 돌아오니까 형이 먼저 집에 와 있었어요.

[그림]

“소개팅 잘 됐어?”
제리가 유튜브를 보다가 고개를 들고 물었어요.
“에휴… 잘 안 된 것 같아. 나도 그 여자가 별로 마음에 안 들었고”
대니가 한숨을 쉬었어요.
“형처럼 말을 잘하려면 어떻게 해야 돼? 소개팅만 하면 바보처럼 말이 잘 안 나와.”
“형도 예전에는 너처럼 말을 잘 못했지.”
“근데, 어떻게 잘하게 됐어?”
“계속 연습을 많이 하니까 잘하게 됐어“
“어떻게 연습을 하면 잘하게 돼? 나 소개팅 밥 먹듯이 하는데 아직도 못하잖아”
“흠… 맨입으로? “
“말만 해. 다 사다 줄게”
그 때 엘리스가 집에 돌아왔어요.
집에 들어오자마자 냉장고에서 맥주를 꺼내서 벌컥벌컥 마시기 시작했어요.
화가 난 것처럼 보였어요.
맥주 한 캔을 다 먹고 나서 대니가 그랬던 것처럼 엘리스도 크게 한숨을 쉬었어요.
“너도 오늘 소개팅 했냐?”
“어? 오빠가 그거 어떻게 알았어?”
엘리스가 깜짝 놀라서 물었어요.
“대니처럼 한숨을 크게 쉬니까 알았지 크크”
“아~ 오늘 소개팅에 이상한 남자 나왔어.
나한테 인터뷰하는 것처럼 별 걸 다 물어보더라고.
그리고 자기가 엄청 잘생긴 것처럼 행동하는 거야.
아, 완전 짜증났어.”
엘리스가 그 남자가 지금 자기 바로 앞에 있는 것처럼 인상을 썼어요.

[그림]

엘리스가 말이 끝나자마자 방으로 들어갔어요.
대니하고 제리가 말 잘하는 방법에 대해서 이야기 하다가 엘리스가 걱정이 돼서 엘리스 방에 갔어요.
방문을 여니까 엘리스가 방바닥에 죽은 듯이 누워 있었어요.
“괜찮냐?“
“아니, 안 괜찮아”
엘리스가 명상을 하듯이 숨을 깊게 들이마셨어요.
“내 방에서 나가 줄래?”
엘리스가 더 이상 말을 하고 싶지 않다는 듯이 눈을 감았어요.
“야, 인생 다 끝난 것처럼 왜 그래?”
제리가 엘리스가 너무 오바한다는 듯이 말했어요.
“니가 왜 소개팅이 잘 안 되는지 알아?
소개팅에서도 오빠나 동생한테 하듯이 하니까 안 되는 거야“.
제리가 답답하다는 듯이 충고를 했어요.
“아, 알았어~ 빨리 나가라고!“
엘리스가 귀찮다는 듯이 소리를 질렀어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #15 (183–186) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "뉴저지에서 만난 제임스", level: "Intermediate 1", episode: 1, title: "",
    en: "Meeting James in New Jersey",
    date: "2026-12-06",
    images: ["m1-15-1.jpg", "m1-15-2.jpg", "m1-15-3.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ 때 / -았/었을 때",
      banmal: "-(으)ㄹ 때 / -았/었을 때",
      note: "-(으)ㄹ 때 = while doing it or on the way (not finished yet). -았/었을 때 = after it's done (for example, after you arrived).",
      examples: [
        ["“올 때 비행기에 사람 많았어?”", "Were there a lot of people on the plane on your way here?"],
        ["“아! 나 지난주에 일본 갔을 때 화과자 샀는데, 그거 가지고 왔어.”", "Oh! I bought some Japanese sweets when I was in Japan last week, and I brought them."],
      ],
    },
    text: `
제리가 방금 뉴저지에 있는 뉴왁 공항에 도착했어요.
제임스가 공항까지 (제리를) 마중(을) 나왔어요.
두 사람이 작년에도 만났지만 몇 년 동안 서로를 본 적이 없는 듯(이) 쉴 새 없이 수다를 떨었어요.
“올 때 비행기에 사람 많았어?”
“작년에 올 때보다는 사람이 적었어. 근데 작년에 왔을 때보다 공항이 많이 좋아졌네?”
“어, 요즘 (공항에) 리모델링하고 있어. 근데 왜 이렇게 짐이 많아?”
“어, 엄마가 니네 식구 주라고 (하면서) 이것저것 많이 싸 줬어. 불고기도 있어”

[그림]

“그래? 그럼 내일 캠핑 갈 때 가지고 가자. 너 작년에도 캠핑 갈 때 니네 어머니가 만들어 주신 불고기 가지고 갔잖아.”
“맞아. 그때 너무 많이 먹어서 배탈 났었지. 크크”
제리가 그때를 기억하며/하면서 웃었어요.
“아! 나 지난주에 일본 갔을 때 화과자 샀는데, 그거 가지고 왔어.”
“그래? 아싸~, 다음 주에 학교 갈 때 가지고 가야지.”
제리가 제임스가 좋아하는 모습이 보기 좋았어요.

[그림]

“그런데 이 차 작년에 캠핑 갈 때 니네 아버지가 운전하시던 차(가) 아니야? 이제 이거 니 차야?”
“어, 아버지가 새 차(를) 사셔서 이거 나한테 주셨어.”
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #16-1 (187–192) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "어느 취준생의 밤", level: "Intermediate 1", episode: 1, title: "50번째 불합격",
    en: "A Job Seeker's Night",
    date: "2026-12-06",
    images: ["m1-16-1-1.jpg", "m1-16-1-2.jpg", "m1-16-1-3.jpg", "m1-16-1-4.jpg", "m1-16-1-5.jpg"],
    audioSoon: true,
    target: {
      title: "-느니 / -(으)ㄹ 바에야",
      banmal: "-느니 / -(으)ㄹ 바에야",
      note: "Both mean 'rather than A (which is bad), B is better.' Use them when neither choice is great, but you still pick B.",
      examples: [
        ["“대기업만 지원해서 계속 떨어지느니 작은 회사라도 들어가는 게 더 낫지 않을까?”", "Rather than applying only to big companies and failing again and again, wouldn't it be better to join even a small company?"],
        ["“아니에요, 작은 회사에 들어가서 몇 달 만에 관둘 바에야 처음부터 대기업(에) 들어가는 게 더 나아요, 엄마.”", "No, Mom. Rather than join a small company and quit after a few months, it's better to get into a big company from the start."],
      ],
    },
    text: `
“하…” 민수의 한숨 소리가 방 안을 가득 채웠다.
오늘 50번째 불합격 문자를 받았다.
이번만은 정말 합격할 줄 알았다.
이제는 더 이상 지원하고 싶은 회사도 없다.
지친 것이다.
민수가 절망하면서 담배만 피우던 그때, 전화벨이 울렸다.
여자친구인 연지였다.

[그림]

“오빠 어떻게 됐어? 합격했어?”
조심스럽게 연지가 물었다.
“미안…”
민수가 한숨을 쉬며 말했다.
“괜찮아. 또 도전하면 되지. 너무 걱정하지 마. 그래도 우리 이번 여행은 계획대로 가는 거지? 합격하건 안 하건 가기로 했잖아”
“어… 그래야지”
자신 없는 목소리로 민수가 대답을 했다.

[그림]

그때 어머니가 노크도 없이 방문을 열고 들어왔다.
민수가 연지한테 나중에 통화하자고 하면서 전화를 급하게 끊었다.
민수의 표정을 본 어머니가 불합격을 바로 예감했다.
“떨어졌냐?”
“네…”

[그림]

“학교도 좋고 성적도 괜찮은데 왜 취직을 못할까?”
속상한 마음에 한숨을 쉬며 어머니가 말했다.
“에이… 엄마, 취직을 못 한다기보다는 안 하는 거지. 대기업에 들어가려고.”
엄마의 마음을 풀어주려고 민수가 어색한 농담을 해 보았다.
“대기업만 지원해서 계속 떨어지느니 작은 회사라도 들어가는 게 더 낫지 않을까?”
“아니에요, 작은 회사에 들어가서 몇 달 만에 관둘 바에야 처음부터 대기업(에) 들어가는 게 더 나아요, 엄마.”
“알았다. 작은 회사건 큰 회사건 일단 계속 지원해 봐. 너무 속상해하지 말고.”
아들이 상처받을까 봐 걱정이 된 어머니가 애타는 마음을 억지로 감추며 상냥히 말했다.

[그림]

어머니가 나간 후 민수가 깊은 절망에 빠졌다.
중소기업에 들어가느니 차라리 백수로 지내는 게 낫다는 것이 민수의 생각이었다.
연지는 민수가 중소기업에 다니건 대기업에 다니건 상관없다고 했지만 민수의 자존심이 허락을 하지 않았다.
‘(도)대체 왜 합격이 안 되는 거지?’
몹시 화가 났다.
그 회사에 화가 났다기보다는 자기 자신에게 화가 났다.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #19-1 (218–221) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아기 나라", level: "Intermediate 1", episode: 1, title: "말과 걸음마",
    en: "Baby Nara",
    date: "2026-12-06",
    images: ["m1-19-1-1.jpg"],
    audioSoon: true,
    target: {
      title: "-기 시작하다 / -(으)ㄹ 때마다",
      banmal: "-기 시작해 / -(으)ㄹ 때마다",
      note: "-기 시작하다 = to start doing something. -(으)ㄹ 때마다 = every time ~.",
      examples: [
        ["요즘 나라가 말을 하기 시작했어요.", "These days, Nara has started to talk."],
        ["나라가 한 발짝 내디딜 때마다 두 사람이 박수를 쳤어요.", "Every time Nara took a step, the two of them clapped."],
      ],
    },
    text: `
민준 씨랑 제니 씨한테 나라라는 딸이 있어요.
나라는 이제 한 살이에요.
요즘 나라가 말을 하기 시작했어요.
“맘마”, “아빠” 이런 말들을 해요.
민준 씨가 너무 좋아서 영상을 찍었어요.
“자기야, 빨리 와봐! 나라가 또 말한다!”

나라가 걸음마를 뗐어요.
아직 좀 비틀비틀하지만 혼자 걸어요.
나라가 한 발짝 내디딜 때마다 두 사람이 박수를 쳤어요.
“잘한다, 잘한다! 그렇지! 우리 나라 최고!”
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #19-2 (222–225) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아기 나라", level: "Intermediate 1", episode: 2, title: "잠과 낮잠",
    en: "Baby Nara",
    date: "2026-12-06",
    images: ["m1-19-2-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)ㄹ 때도 있고 -(으)ㄹ 때도 있다",
      banmal: "-(으)ㄹ 때도 있고 -(으)ㄹ 때도 있어",
      note: "Use this to say 'sometimes A, sometimes B.' 어떨 때는 means 'sometimes / at times.'",
      examples: [
        ["나라가 원래(는) 잘 잤는데 요즘에는 잠을 잘 잘 때도 있고 못 잘 때도 있어요.", "Nara used to sleep well, but these days she sometimes sleeps well and sometimes doesn't."],
        ["어떨 때는 한 번도 안 깨고 어떨 때는 한 번만 깨고, 어떨 때는 여러 번 깨요.", "Sometimes she doesn't wake up at all, sometimes only once, and sometimes many times."],
      ],
    },
    text: `
나라가 원래(는) 잘 잤는데 요즘에는 잠을 잘 잘 때도 있고 못 잘 때도 있어요.
어떨 때는 한 번도 안 깨고 어떨 때는 한 번만 깨고, 어떨 때는 여러 번 깨요.
그리고 어떨 때는 수유하면 바로 자는데 어떨 때는 수유를 해도 바로 안 자요.
낮잠은 하루에 두 번 자요.
오전에 한 번, 오후에 한 번이에요.
나라가 낮잠 잘 때 쉬어야 되는데, 일이 많아서 못 쉬어요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #19-3 (226–228) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아기 나라", level: "Intermediate 1", episode: 3, title: "모유와 분유",
    en: "Baby Nara",
    date: "2026-12-06",
    images: ["m1-19-3-1.jpg"],
    audioSoon: true,
    target: {
      title: "먹다 → 먹이다",
      banmal: "먹여",
      note: "먹이다 = to feed (to make someone eat). It is the causative form of 먹다.",
      examples: [
        ["가끔 분유도 같이 먹여요.", "Sometimes she gives her formula, too."],
        ["전에는 한국산을 먹였는데 요즘은 엔파밀(미국산)을 먹여요.", "She used to feed her a Korean brand, but these days she feeds her Enfamil (made in the USA)."],
      ],
    },
    text: `
제니 씨가 아직 나라한테 모유 수유를 해요.
가끔 분유도 같이 먹여요.
전에는 한국산을 먹였는데 요즘은 엔파밀(미국산)을 먹여요.
분유는 베이비브레짜로 타요.
자동으로 타줘서 너무 편해요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #19-4 (229–231) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아기 나라", level: "Intermediate 1", episode: 4, title: "육아 도우미",
    en: "Baby Nara",
    date: "2026-12-06",
    images: ["m1-19-4-1.jpg"],
    audioSoon: true,
    target: {
      title: "먹여 주다 · 재워 주다 (-아/어 주다)",
      banmal: "먹여 줘 · 재워 줘",
      note: "-아/어 주다 = to do something for someone. It often goes with causative verbs: 먹이다 (to feed), 재우다 (to put to sleep), 태우다 (to put in, give a ride).",
      examples: [
        ["이유식도 먹여 주고, 기저귀도 갈아 줘요.", "She feeds Nara baby food and changes her diapers."],
        ["낮잠도 재워 줘요.", "She also puts her down for naps."],
      ],
    },
    text: `
나라는 지금 12개월이에요.
나라 엄마하고 아빠가 일할 때 돌봐줄 사람이 필요해서 육아 도우미를 쓰고 있어요.
육아 도우미가 매일 10시에 와요.
이유식도 먹여 주고, 기저귀도 갈아 줘요.
낮에는 나라하고 놀아 줘요.
낮잠도 재워 줘요.
나라 바람 쐬러 나갈 때는 엄마 아빠가 직접 유모차에 태워서 나가요.
나라가 도우미 이모를 많이 좋아해요.
내년에는 어린이집에 보낼 거예요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #19-5 (232–234) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아기 나라", level: "Intermediate 1", episode: 5, title: "그림책",
    en: "Baby Nara",
    date: "2026-12-06",
    images: ["m1-19-5-1.jpg"],
    audioSoon: true,
    target: {
      title: "-(으)면서 / 신기한 건",
      banmal: "-(으)면서 / 신기한 건",
      note: "-(으)면서 = while doing ~ (two things at the same time). 신기한 건 = 'What's amazing is…' Use it to start a surprising fact.",
      examples: [
        ["책을 읽어 주면 눈을 반짝이면서 집중해요.", "When someone reads to her, her eyes light up and she focuses."],
        ["신기한 건, 책장에서 직접 책을 꺼내서 가져와요.", "What's amazing is that she takes books off the shelf and brings them herself."],
      ],
    },
    text: `
나라가 책 읽어 주는 걸 아주 좋아해요.
책을 읽어 주면 눈을 반짝이면서 집중해요.
신기한 건, 책장에서 직접 책을 꺼내서 가져와요.
요즘은 동물에 관심이 많아요.
그래서 동물 그림책을 제일 좋아해요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #19-6 (235–237) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "아기 나라", level: "Intermediate 1", episode: 6, title: "나라의 하루",
    en: "Baby Nara",
    date: "2026-12-06",
    images: ["m1-19-6-1.jpg"],
    audioSoon: true,
    target: {
      title: "-기도 하다 / -고 나면",
      banmal: "-기도 해 / -고 나면",
      note: "-기도 하다 = also / sometimes do ~. -고 나면 = after (finishing) ~.",
      examples: [
        ["날씨가 좋으면 밖에 나가기도 해요.", "If the weather is nice, they sometimes go outside."],
        ["나라가 아침을 먹고 나면 놀아요.", "After Nara eats breakfast, she plays."],
      ],
    },
    text: `
나라가 보통 일곱 시쯤 일어나요.
아침 먹이기 전에 옷을 갈아입혀요.
여덟 시쯤에는 아침을 먹여요.
나라가 아침을 먹고 나면 놀아요.
날씨가 좋으면 밖에 나가기도 해요.
열 시 반쯤 되면 졸려하기 시작해요.
열두 시까지 낮잠을 자요.
낮잠에서 깨면 점심을 먹여요.
점심 먹고 나서 또 놀아요.
오후 세 시에서 네 시 사이에 두 번째 낮잠을 자요.
낮잠에서 깨면 또 놀아요.
날씨가 좋으면 밖에 나가기도 해요.
다섯 시 반쯤에 저녁을 준비해서 먹여요.
여섯 시 반에서 일곱 시 사이에 목욕시키고 책을 읽어 줘요.
그리고 일곱 시 반에서 여덟 시 사이에 재워요.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #21 (257–263) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "태호의 운전면허 시험", level: "Intermediate 1", episode: 1, title: "",
    en: "Taeho's Driving Test",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-는데도 / -더라도",
      banmal: "-는데도 / -더라도",
      note: "-는데도 = even though (it already happened). -더라도 = even if (it hasn't happened yet).",
      examples: [
        ["연습을 정말 많이 했는데도 시험장에만 가면 손이 떨렸어요.", "Even though he practiced a lot, his hands shook every time he got to the test site."],
        ["이번에 또 떨어지더라도 한 번 더 볼 거야.", "Even if I fail again this time, I'm taking it one more time."],
      ],
    },
    text: `
태호가 운전면허 시험에서 벌써 세 번이나 떨어졌어요.
연습을 정말 많이 했는데도 시험장에만 가면 손이 떨렸어요.

준기: 야, 그냥 포기해. 서울에서는 차 없어도 돼.
태호: 싫어. 이번에 또 떨어지더라도 한 번 더 볼 거야.
준기: 또 떨어지더라도 본다고? 야, 그렇게 연습했는데도 떨어졌잖아. 이제 그만하는 게 좋을 것 같은데.
태호: 그래도 하면 할수록 조금씩 나아지는 게 느껴져.
준기: 하면 할수록 더 긴장되는 거 아니고?
태호: 이렇게 계속 하다 보면 될 거야.
태호: 세 번 떨어졌다고 해서 내가 운전을 못 하는 건 아니야.
그냥 긴장을 많이 하는 거지.
준기: 알았어. 니 선택이니까 존중할게. 근데 또 떨어지면 나한테 와서 울지 마.

네 번째 시험 날, 태호가 또 손이 떨렸어요.
그래도 포기하지 않고 끝까지 해냈어요.
태호: 나 붙었어. 거봐. 나 결국 해냈잖아. 하다 보면 된다고 했잖아.
준기: 축하해. 근데 사실 나도 다섯 번 떨어졌었다.
태호: 뭐? 근데 왜 포기하라고 했어?
준기: 니가 나처럼 고생할까 봐 그랬지.
`,
  },

  {
    // 뉴스타일 중급 1.pptx 중급 1 #22 (264–272) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "딸기 우유 대신 케이크", level: "Intermediate 1", episode: 1, title: "",
    en: "Cake Instead of Strawberry Milk",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-는 김에",
      banmal: "-는 김에",
      note: "-는 김에 = while you're doing A anyway, also do B (since you have the chance).",
      examples: [
        ["나가는 김에 딸기 우유 하나만 사 와 줘.", "While you're out, can you grab me a strawberry milk?"],
        ["가는 김에 그 카페에도 들렀는데, 사람이 너무 많이 몰리는 바람에 늦은 거였어요.", "While she was out, she dropped by that café too, but it got so crowded that she ended up late."],
      ],
    },
    text: `
하은: 나 잠깐 편의점에 갔다 올게.
서연: 나가는 김에 딸기 우유 하나만 사 와 줘.
하은: 또? 니가 좀 나가. 하루 종일 누워만 있잖아.
서연: 나 오늘은 그냥 집에서 쉴까 싶어. 어제 너무 피곤했거든.
하은: 그럼 저녁에 역 앞에 새로 생긴 카페 가자.
거기 진짜 가 볼 만하대. 케이크가 그렇게 맛있대.
서연: 음… 생각해 볼게. 일단 딸기 우유.

그런데 하은이가 한 시간이 지나도 안 왔어요.
가는 김에 그 카페에도 들렀는데, 사람이 너무 많이 몰리는 바람에 늦은 거였어요.
하은이가 문을 열고 들어왔어요.
손에는 딸기 우유 대신 케이크 상자가 있었어요.
서연: 딸기 우유는?
하은: 아, 맞다. 까먹었어.
서연이가 마음이 좀 상했어요.
서연: 나 하나만 부탁했잖아. 딱 그거 하나만.
하은: 미안, 미안. 대신 이거 먹어 봐. 줄 서서 산 거야.
서연이가 한 입 먹었어요.
그리고 아무 말도 안 했어요.
하은: 왜? 맛없어?
서연: …아니. 오히려 잘됐어. 딸기 우유보다 이게 훨씬 낫네.
하은: 그치? 오히려 나한테 고마워해야 돼. 줄 설 만했지?
서연: 응. 근데 이제 나 이거 없으면 못 살 것 같아. 니가 책임져.
하은: 뭘 책임져?
서연: 다음 주에도 사 와. 나가는 김에.
`,
  },

  {
    // 뉴스타일 중급 2.pptx 중급 2 #37 (1–3) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "웬 호박전이에요?", level: "Intermediate 2", episode: 1, title: "",
    en: "What's with the Zucchini Pancakes?",
    date: "2026-12-06",
    images: ["m2-37-1.jpg"],
    audioSoon: true,
    target: {
      title: "-더라고요 (-더라구요)",
      banmal: "-더라고 (-더라구)",
      note: "-더라구 (= -더라고) tells something you saw or found out yourself in the past, like \"I noticed that ~.\" With -다고 하더라구 you pass on what someone said.",
      examples: [
        ["마트에 갔는데 호박이 세일 하더라구.", "I went to the supermarket, and zucchini was on sale."],
        ["엘리스가 갑자기 친구 만나야 된다(고) 하더라구.", "Alice said she suddenly had to meet a friend."],
      ],
    },
    text: `
제리: 웬 호박전이에요?
엄마: 마트에 갔는데 호박이 세일 하더라구. (그래서 좀 샀지).
제리: 아, 그래요? 엘리스하고 같이 갔어요?
엄마: 아니, 엘리스가 갑자기 친구 만나야 된다(고) 하더라구. 그래서 혼자 갔지.
`,
  },

  {
    // 뉴스타일 중급 2.pptx 중급 2 #38 (4–5, 9–10) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "소개팅녀랑 잘 돼 가냐?", level: "Intermediate 2", episode: 1, title: "",
    en: "How's It Going with Your Blind Date?",
    date: "2026-12-06",
    images: ["m2-38-1.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/momhd8AzhW0", "https://youtu.be/GUfca0jK-cA", "https://youtu.be/QICEWy4UsRI", "https://youtu.be/nx4_rf1gp4g"],
    target: {
      title: "-다면서요? / -(이)라면서요?",
      banmal: "-다며? / -(이)라며?",
      note: "-다며? / -(이)라며? is short for -다면서? / -(이)라면서?. You use it to bring up what the other person said before: \"But you said ~, didn't you?\"",
      examples: [
        ["왜? 완전 니 스타일이라며?", "Why? I thought you said she was totally your type."],
        ["근데 너 이미 알고 있었잖아. 괜찮다며?", "But you already knew that. You said it was fine, didn't you?"],
      ],
    },
    text: `
제리: 너 요즘에 소개팅녀랑 잘 돼 가냐?
토니: 아니. 더 이상 안 만나려고 (해).
제리: 왜? 완전 니 스타일이라며?
토니: 아니, 걔가 술을 너무 좋아하더라구. 이 때까지 세 번 만났는데 세 번 다 꽐라될 때까지 마셨다니까?
제리: 근데 너 이미 알고 있었잖아. 괜찮다며?
토니: 아니, 나는 맥주만 마시는 줄 알았지. 알고 보니까 완전 소주광이더라구.

토니: 그게 다가 아냐(=아니야). 이 때까지 세 번 만났잖아. 세 번 다 1차로 저녁 먹고 2차로 호프집에 갔거든.
근데 (이 여자가) 한 번도 돈을 안 내는 거야.
그래서 세번째 만났을 때, 내가 밥 값을 내면서 2차는 얻어 먹을 수 있냐고 농담으로 이야기했더니, 아니… 자기는 데이트 할 때 한 번도 돈을 내 본 적이 없다(고 말하)는 거야.
완전 어이 없지 않냐?
제리: 어, 진짜 어이 없네.
토니: 그치? 그래서 나도 n분의 1 안 한거 이번이 처음이라고 했더니 막 똥 씹은 표정 짓는 거 있지.

“2차는 얻어 먹을 수 있는 거죠?ㅋ”
“어… 저는 데이트할 때 한번도 돈을 내본 적이 없는데요?”
“그래요? 저도 n분의 1 안 한 거 처음인데요”
(여자가 똥 씹은 표정을 지으면서 아무 말도 안 한다)
“......”
`,
  },

  {
    // 뉴스타일 중급 2.pptx 중급 2 #39 (11–19, 22–27) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "장화홍련 보러 간 날", level: "Intermediate 2", episode: 1, title: "",
    en: "The Day We Saw A Tale of Two Sisters",
    date: "2026-12-06",
    images: ["m2-39-1.jpg", "m2-39-2.jpg", "m2-39-3.jpg", "m2-39-4.jpg", "m2-39-5.jpg", "m2-39-6.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/IZda9ebomtQ", "https://youtu.be/rsnrmAJMlP0", "https://youtu.be/7oJZvWrJYyo", "https://youtu.be/AZgd5G3YNLg", "https://youtu.be/MOG9bBdz4Ik", "https://youtu.be/A2YDpJ89nNw"],
    target: {
      title: "-더라고요 (-더라구요)",
      banmal: "-더라 / -더라구",
      note: "-더라(구) tells about something you saw, heard, or felt yourself in the past. It's very common when you tell a friend about your day.",
      examples: [
        ["아 삼성역 꽤 복잡하더라.", "Man, Samseong Station was pretty confusing."],
        ["좋은 자리는 이미 다 팔렸더라구.", "The good seats were already all sold out."],
      ],
    },
    text: `
A: 나 목요일에 민수랑 모모코랑 영화 보러 다녀왔거든? 뭐 봤는 줄 알아?
B: 뭐 봤는데?
A: 장화홍련.
B: 어? 그거 옛날 영화 아냐?
A: 맞아. 20년도 넘은 영환데 재개봉 한다는 소리 듣고 깜짝 놀랐잖아.

[그림]

A: 쨌든 영화 보기 전에 민수랑 코엑스에서 만나기로 해서, 삼성역에서 내려서 코엑스(로) 가는데, 아 삼성역 꽤 복잡하더라.
나 가는 데 좀 헤맸잖아.
B: 아, 거기 요즘에 공사해서 좀 헷갈려.
A: 어, 그렇더라구. 겨우 민수 만나서 영화관으로 올라갔어.
(그 영화관을) 겉에서 볼 땐 영화관(이) 아닌 줄 알았는데, 들어가니까 와.. 팝콘 냄새 죽이더라.
다이어트만 아니었어도 폭풍흡입 하는 건데. 아..

[그림]

B: 야, 니가 무슨 다이어트야. 엄청 날씬한데.
A: 아니야. 니가 몰라서 그래. 나 요즘에 살 많이 쪘어.
어쨌든 키오스크에서 표 사려고 하는데, 좋은 자리는 이미 다 팔렸더라구.
그래서 그나마 괜찮은 자리(를) 사서 자리에 앉아서 모모코를 기다렸어.
근데 모모코가 아무리 기다려도 안 오는 거야!!
제임스가 모모코(가) 길치라고 (말했어).. 그래서 좀 걱정이 됐어.
B: 맞아. 걔 좀 길치야.

[그림]

A: 결국엔 영화 시작이 6시인데 6시 넘어서 도착했어.
B: 근데 보통 영화하기 전에 광고 하지 않아?
A: 어, 맞아. 광고 시간이 꽤 길더라. 그래서 영화 시작하기 전에 왔어.

[그림]

A: (영화가) 재개봉한 옛날 영화라(서) 크게 기대가 없었는데 민수가 젤 좋아하는 영화라고도 (말)하고 염정아랑 문근영 같은 유명한 배우들도 나온다고(도) (말)해서 좀 기대감이 생겼어.
영화 시작 전에 민수가 이 영화 OST 좋아한다고 했는데, 시작할 때 나오는 노래 듣고 ‘아 이 노래~’ 했지.
B: 아, 나도 그 영화 OST 좋다고 들은 것 같아.

[그림]

A: 처음 시작 부분은 ‘이게 공포영화라고?’ 싶을 정도로 약간 지브리 영화 도입부랑 비슷하다 싶었는데 (계속 보니까) 아니더라?….. 완전 반전의 반전…
‘어? 살아 있는 게 아니라구? 어? 진짜 사람이 아니었다구? 에? 왜 그렇게 된 건데? 왜? 왜? 왜?’ 싶은 영화였어.
영화가 너무 좋아서 깜짝 놀래키는 부분을 왜 넣었나 싶을 정도였다니까?
좀 더 찾아보고 싶어지는 영화였고 너무 만족스러운 영화였어.
역시 유명한 건 그냥 유명한 게 아니구나 싶은(영화였어)?
`,
  },

  {
    // 뉴스타일 중급 2.pptx 중급 2 #40 (29) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "나라의 돌잔치", level: "Intermediate 2", episode: 1, title: "",
    en: "Nara's First Birthday Party",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-(이)래요 / -느라(고) 고생하다",
      banmal: "-(이)래 / -느라(고) 고생했어",
      note: "-(이)래요 is short for -(이)라고 해요: \"people say it's ~.\" -느라 고생 많았어 thanks someone for the hard work of doing something.",
      examples: [
        ["네, 다들 붕어빵이래요.", "Yes, everyone says she's my spitting image."],
        ["그동안 키우느라 고생 많았어.", "You've worked so hard raising her all this time."],
      ],
    },
    text: `
고모: 어머, 티나 더 예뻐졌네~ 잘 지냈어?
나: 고모님도 잘 지내셨어요? 바쁘신데 와주셔서 감사합니다.
고모: 아이고, 우리 나라 좀 봐! 어쩜 이렇게 엄마를 쏙 빼닮았니? 눈매가 아주 아빠 어릴 때랑 똑같다!
나: 네, 다들 붕어빵이래요. 그래도 웃을 때 아빠 모습도 있는 것 같아요. (웃음)
고모: 그래, 그래, 엄마 닮아서 피부도 뽀얗고 예쁘네. 벌써 돌이라니 시간 참 빠르다. 그동안 키우느라 고생 많았어.
아기 엄마: 아니에요. 어머님, 아버님께서 많이 도와주셔서 잘 키울 수 있었어요. 바쁘신데 이렇게 와주셔서 정말 감사합니다.
`,
  },

  {
    // 뉴스타일 중급 2.pptx 중급 2 #43 (37–39) — 슬라이드에서 옮김(2026-12-06). 오디오는 나중에.
    book: "민수의 후회", level: "Intermediate 2", episode: 1, title: "",
    en: "Minsu's Regret",
    date: "2026-12-06",
    images: [],
    audioSoon: true,
    target: {
      title: "-지 말 걸 그랬어요 / -(으)ㄹ 뻔했어요",
      banmal: "-지 말 걸 그랬어 / -(으)ㄹ 뻔했어",
      note: "-(으)ㄹ 걸 그랬어 / -지 말 걸 그랬어 means \"I should have / shouldn't have ~\" (regret). -(으)ㄹ 뻔했어 means \"almost did ~\" (but didn't).",
      examples: [
        ["“그 말을 하지 말 걸 그랬어.”", "\"I shouldn't have said that.\""],
        ["민수가 약속에 늦을 뻔했어.", "Minsu was almost late for the appointment."],
      ],
    },
    text: `
민수가 민지한테 화를 냈어.
그런데 지금 민수가 후회해.
“그 말을 하지 말 걸 그랬어.”

민수가 약속에 늦을 뻔했어.
급하게 뛰어가다가 넘어질 뻔했어.
민지 얼굴을 보고 울 뻔했어.

민수가 화가 나서 다 말해 버렸어.
민지가 울면서 가 버렸어.
그래서 민수가 후회했어.
`,
  },

  {
    // 뉴스타일 기초 2.pptx 기초 2 (663–674) — 슬라이드에서 옮김(2026-12-15). 오디오는 나중에.
    book: "민수가 그 킬러를 죽이려고 킬러가 됐어요", level: "Beginner 3", episode: 1, title: "",
    en: "Minsu Became a Killer to Kill That Killer",
    date: "2026-12-15",
    images: ["g2b-48-1.jpg", "g2b-48-2.jpg", "g2b-48-3.jpg", "g2b-48-4.jpg", "g2b-48-5.jpg", "g2b-48-6.jpg", "g2b-48-7.jpg", "g2b-48-8.jpg"],
    audioSoon: true,
    repeatVideos: ["https://youtu.be/F7KtHWaxHGU", "https://youtu.be/pWHtFJ4xiBo", "https://youtu.be/ywdoBDugBBA"],
    target: {
      title: "-(으)려고 / -(으)러",
      note: "-(으)려고 = in order to, intending to (works with any verb). -(으)러 = (go/come) to do something; use it only before movement verbs like 가다 and 오다.",
      examples: [
        ["그래서 민수가 부모님을 죽인 킬러를 죽이려고 킬러가 됐어요.", "So Minsu became a killer to kill the killer who killed his parents."],
        ["‘이 남자를 죽이러 가라.’", "\"Go kill this man.\""],
      ],
    },
    text: `
민수의 부모님이 킬러한테 죽었어요.

[그림]

그래서 민수가 부모님을 죽인 킬러를 죽이려고 킬러가 됐어요.

[그림]

어느 날 보스한테(서) 문자가 왔어요.
‘이 남자를 죽이러 가라.’
그런데 그 남자가 타겟이었어요.

[그림]

민수가 그 남자를 죽이러 / 죽이려고 부산에 갔어요.
들키지 않으려고 모자하고 선글라스를 썼어요.

[그림]

밤 10시에 그 남자(의) 집 앞에 도착했어요.
밤 11시에 그 남자가 일(을) 끝내고 집에 왔어요.

[그림]

민수가 (총을 꺼내려고) 가방을 열었는데, 그 남자가 민수를 보고 도망갔어요.

[그림]

민수가 그 남자를 죽이러 / 죽이려고 쫓아갔어요.
그리고 그 남자를 죽였어요.

[그림]

민수가 보스한테 그 남자를 죽였다고 말하려고 핸드폰을 꺼냈어요.
`,
  },

  {
    // 이야기 슬라이드/1_아직 안 넣은 것/고3 때 수학쌤한테 고백받은 썰/고3 때 수학쌤한테 고백받은 썰.pptx 이야기 슬라이드 (본문 2–5, 14–17, 27–30, 39–42, 52–53, 61–66, 77–80, 90–92) — 슬라이드에서 옮김(2026-12-15). 오디오는 나중에.
    book: "수학을 잘 가르친다고 해서 인성까지 좋은 건 아니야", level: "Intermediate 2", episode: 1, title: "고3 때 수학쌤한테 고백받은 썰",
    en: "Teaching Math Well Doesn't Make Him a Good Person",
    date: "2026-12-15",
    images: ["math-ssam-1.jpg", "math-ssam-2.jpg", "math-ssam-3.jpg", "math-ssam-4.jpg", "math-ssam-5.jpg", "math-ssam-6.jpg", "math-ssam-7.jpg", "math-ssam-8.jpg"],
    audio: "https://drive.google.com/file/d/18--72m6TxVIUyxuaEm6QLLT6sREioA83/view?usp=drivesdk",   // 2026-12-25 전체음성 7:10판(다시 녹음 두 곳) → 드라이브 I2 (모노 96k 사본)
    target: {
      title: "-다고 해서 -는 건 아니다",
      banmal: "-다고 해서 -는 건 아니야",
      note: "Just because A (is true) doesn't mean B. Use it to say one fact doesn't automatically lead to another.",
      examples: [
        ["근데 호감이 있다고 해서 진짜 사귀고 싶었던 건 아니야.", "But just because I liked him doesn't mean I actually wanted to date him."],
        ["생각해 보면 이상한 선생님 한 명 만났다고 해서 모든 선생님이 이상한 건 아니잖아.", "If you think about it, just because I met one weird teacher doesn't mean all teachers are weird."],
      ],
    },
    text: `
## 01 그때는 진짜 존경했거든

야, 나 고등학교 3학년 때 진짜 개미친 일 하나 있었어.
그때 나 18살이었고, 학교 끝나면 바로 수학 학원에 갔거든.
수업이 가끔 새벽 2시까지 이어질 정도로 빡셌어.

몸도 피곤한 데다가 수능 때문에 초조하기도 했는데, 그래도 쌤 믿고 열심히 따라갔지.
수학쌤이 그때 34살이었는데 서울대 출신이었어.
여자친구도 있었고 다음 해에 결혼할 예정이었거든.

나는 그 사람이 진짜 개멋있고 대단하다고 생각했어.
처음에는 그냥 존경하는 마음이었는데, 자꾸 보다 보니까 은근히 호감도 생기더라고.

근데 호감이 있다고 해서 진짜 사귀고 싶었던 건 아니야.
그냥 선생님으로서 멋있다고 생각했던 거지.
그때까지만 해도 그 사람이 나한테 그런 말을 할 거라는 건 진짜 상상도 못 했어.

[그림]

## 02 내가 쌤을 그렇게 믿었던 이유

사실 내가 그 쌤을 그렇게 좋아했던 이유가 있긴 해.
그때 내가 수학을 진짜 못했거든.
다른 애들에 비해 진도도 느리고 자꾸 뒤처지는 느낌이었어.
어려운 문제는 아예 풀 엄두도 안 났고.

근데 쌤이 의외로 설명을 엄청 잘해주는 거야.
내가 이해 못 하면 이해할 때까지 몇 번이고 설명해 줬어.
“지금 못한다고 너무 걱정하지 마. 계속 하다 보면 늘어.”
이런 말도 자주 해줬거든.

그러다 보니까 나도 점점 자신감이 생기더라.
혼자서는 절대 못 풀 것 같았던 문제도 결국 풀어냈어.
와, 그때 진짜 개뿌듯했음ㅋㅋㅋ.
나를 잘 이끌어주는 사람이라고 생각했지.

쌤이 좀 무뚝뚝해 보이는 데다가 첫인상도 살짝 무서웠는데, 막상 알고 보니까 잘 챙겨주더라고.
그래서 더 믿었던 것 같아.
내가 그렇게 믿었던 사람이 나중에 그런 말을 할 줄 누가 알았겠냐고.

[그림]

## 03 갑자기 훅 들어온 고백

어느 날 밤이었어.
수업이 끝나고 나는 다른 방에 남아서 혼자 공부하고 있었거든.
근데 쌤이 나한테 다가오더니 뜬금없이 따로 부르더라.
“잠깐 나 좀 볼래?”

그래서 별생각 없이 따라갔지.
근데 갑자기 쌤이 나한테 이렇게 말하는 거야.
“나 너 진짜 좋아해.”
너무 갑자기 훅 들어와서 순간 머리가 하얘졌어.

무슨 뜻인지도 모르겠고, 어떻게 반응해야 될지 감도 안 왔어.
그래서 내가 물어봤지.
“네? 뭐라고요? 저 잘한다고 좋아하신다는 거예요?”
내가 혹시 혼자 넘겨짚은 건가 싶었거든.

근데 쌤이 고개를 저으면서 그러더라.
“아니, 그런 거 아니고. 나 너 진짜 진심으로 좋아해.”
와, 그 말 듣자마자 진짜 뇌 정지 옴.
순간 몸이 굳어 버렸어.

[그림]

## 04 진짜 레전드였던 발언

그래서 내가 바로 그 자리에서 물어봤어.
“선생님, 내년에 결혼하신다면서요?”
근데 결혼할 사람이 있는데도 아무렇지도 않게 웃으면서 진심이라고 하는 거야.

그리고 뭐라고 했는지 알아?
“결혼은 꼭 사랑해서만 하는 게 아니야. 나이가 되면 그냥 하게 되는 경우도 있어.”
와… 그 말 듣는 순간 완전 현타 옴.
처음에는 내가 뭔가 잘못 이해했나 싶었는데, 들으면 들을수록 어이가 없는 거야.

아니, 아무리 나이가 차서 결혼한다고 해도 그렇지.
결혼할 사람까지 있는 사람이 고등학생한테 그런 말을 하는 게 맞아?
진짜 소름 돋더라.

내가 존경했던 사람이 대놓고 그런 말을 하니까 너무 충격적이었어.
그동안 쌓였던 존경심이랑 호감이 한꺼번에 와르르 무너졌지.
심지어 그 사람이 싫어지기까지 하더라.
진짜 개에바였음.

[그림]

## 05 그날 바로 학원 때려치움

솔직히 아무리 존경했던 사람이라도 그건 너무 지나쳤잖아.
그 사람이 나한테 잘해줬다고 해서 그런 행동까지 봐줄 수 있는 건 아니니까.
그래서 확실하게 선을 그어야겠다 싶었어.

더 이상 얘기 듣기도 싫어서 그날 바로 학원 때려치우고 연락도 끊었어.
엄마한테도 무슨 일이 있었는지 다 말했는데, 엄마가 이유를 듣고 완전 난리 났지.
엄마가 쌤한테 다시는 나한테 연락하지 말라고 경고했고, 또 연락하면 신고할 거라고 했어.
그렇게 끝났어.

[그림]

## 06 친구한테 말했더니 난리 남

며칠 뒤에 친한 친구한테도 그 얘기를 다 했거든.
혼자 계속 곱씹는 것보다 누군가한테 마음을 터놓는 게 나을 것 같았어.
근데 친구 반응이 진짜 개웃겼음.

친구: “야, 미친 거 아니야? 잠깐만. 그 쌤 결혼한다며?”
나: “그러니까 내 말이ㅋㅋㅋ.”
친구: “혹시 예전부터 너한테 간 보고 있었던 거 아니야?”

나: “몰라. 근데 그런 건 딱히 못 느꼈는데?”
친구: “아니, 걔가 너를 너무 만만하게 본 거 아니냐고.”
친구가 나보다 더 빡쳐 가지고 당장 쌤한테 따지고 싶다고 하는 거야.

내가 괜히 혼자 넘겨짚는 걸 수도 있으니까 예전에 있었던 일까지 하나하나 의미 부여하고 싶지는 않았어.
근데 친구랑 얘기하다 보니까 좀 걸리는 게 있긴 하더라.

내가 그 사람을 너무 믿는 바람에 이상한 행동을 했어도 그냥 넘어갔을 수도 있겠다는 생각이 들었어.
친구가 마지막에 그러더라고.

친구: “아무리 좋아하는 사람이라도 선 넘으면 바로 손절해야 돼. 상대방이 기분 나빠하더라도 니가 참을 필요는 없어.”
듣고 보니까 맞는 말이더라.

[그림]

## 07 학원 그만두고 나서

근데 학원을 갑자기 그만둔 바람에 수학 공부가 좀 애매해졌어.
수능도 얼마 안 남았는데 새로운 학원 알아보려니까 너무 번거로운 거야.
그렇다고 공부에 아예 손을 놓을 수도 없잖아.

그래서 일단 다른 학원을 알아보기로 했지.
처음에는 새로운 쌤한테 적응하는 것도 좀 힘들었어.
괜히 또 이상한 사람일까 봐 은근히 경계하게 되더라고.

근데 몇 번 수업을 들어 보고 나서야 좀 마음이 놓였어.
생각해 보면 이상한 선생님 한 명 만났다고 해서 모든 선생님이 이상한 건 아니잖아.
그 일 때문에 다른 사람한테까지 선입견을 갖고 싶지는 않았어.

시간이 지나면서 그때 일도 조금씩 털어낼 수 있었고, 공부에 다시 집중하게 됐지.
물론 완전히 잊어버린 건 아니야.
근데 뭐, 내가 잘못한 것도 아닌데 그 일 때문에 계속 스트레스받으면 나만 손해 보는 거잖아.

[그림]

## 08 지금 생각해 보면

가끔 SNS에 그 사람이 뜨는데, 지금은 결혼해서 애도 있고 평범하게 잘 사는 것처럼 보이더라고.
근데 그날 밤에 했던 말은 아직도 기억나.
지금 와서 그때를 되돌아보면, 내가 그 사람을 너무 좋게만 봤던 것 같아.

서울대 출신이고 수학을 잘 가르친다고 해서 인성까지 좋은 건 아닌데 말이야.
그 일을 계기로 사람을 보는 시각도 좀 달라진 것 같아.

아무리 대단한 사람이라도 무조건 믿기보다는 어떤 사람인지 알아가면서 판단해야겠다는 생각이 들더라고.
지금도 가끔 그때 일을 곱씹어 보면 좀 씁쓸해.
내가 그렇게 대단하다고 믿었던 사람이 한순간에 완전히 다르게 보인 날이었으니까.
`,
  },
];

/* ---------- 화면에서 뺀 예전 자료 (지우지 않고 기록만 해 둠) ----------
   게임 "나라 엄마의 하루": games/nara-mom-in-law/  (주소로 따로 열 수 있어요)
   웹소설 PDF "우리 사이, 괜찮지 않아요": https://drive.google.com/drive/folders/1eUwuxVoUNl5gUFaVCn-5IqinXiaXorbH?usp=drive_link
   오디오북 "우리 사이, 괜찮지 않아요" 1-4장: https://youtu.be/Hqq2thiCE38 / 5-7장: https://youtu.be/zE4ozICWFpk  (지금은 책 에피소드 오디오로 씀)
   레슨 리뷰 오디오 기초 1: https://drive.google.com/drive/folders/1rQNVgdOKLVMe5pOksyTLEEgtmIG7-XON
   레슨 리뷰 오디오 기초 2: https://drive.google.com/drive/folders/12UYoJGjggJyKbAPMrz4PCRcWZrNqsPqV
   레슨 리뷰 오디오 기초 3: https://drive.google.com/drive/folders/1mDTCa9TtBxeBsAvivEKrPmmCCwRETL9c
   레슨 리뷰 오디오 중급 1: https://drive.google.com/drive/folders/1PmCNCc4K0_6IFxRznyMuSqqlYgjpxdXX
   레슨 리뷰 오디오 중급 2: https://drive.google.com/drive/folders/17VhGEVK3hzBdrzqfLyuGZSkqekOJ7F6k
*/
