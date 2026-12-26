/* 영상을 더 올리는 법
   1) 영상 html 파일을 videos 폴더에, 미리보기 그림(가로 800px쯤 jpg)을 thumbs 폴더에 넣는다.
   2) 아래 CONTENTS에 한 줄을 더한다.
   level: "el" 초등학교, "mid" 중학교, "high" 고등학교 / topic: 0 학생, 1 학부모, 2 교사 (TOPICS의 순서) */
/* 목소리가 든 판을 쓰려면 아래 VOICE를 true로 바꾼다 (videos-voice 폴더를 함께 올려야 한다).
   무료 음성 도구로 만든 목소리는 서비스마다 게시 조건이 다르니 올리기 전에 확인한다. */
window.VOICE=true;
window.TOPICS=[
 {n:"학생",t:"여섯 가지 약속",s:"학생 핵심 가이드",form:"주인공 여정",use:"수업 전에 함께 봅니다"},
 {n:"학부모",t:"함께 만드는 디지털 습관",s:"가정의 전·중·후 다짐",form:"세 칸 절차",use:"가정통신문 링크로 보냅니다"},
 {n:"교사",t:"도입 전 성찰 질문",s:"수업에 들이기 전 네 가지 질문",form:"점검표가 채워지는 카드",use:"교직원 회의에서 함께 봅니다"}];
window.LEVELS={el:"초등학교",mid:"중학교",high:"고등학교"};
window.CONTENTS=[
 {level:"el",  topic:0,status:"live",src:"videos/el-core.html",  thumb:"thumbs/el-core.jpg",  pages:"62~63쪽",len:"1분 3초"},
 {level:"mid", topic:0,status:"live",src:"videos/mid-core.html", thumb:"thumbs/mid-core.jpg", pages:"66쪽",len:"1분 3초"},
 {level:"high",topic:0,status:"live",src:"videos/high-core.html",thumb:"thumbs/high-core.jpg",pages:"69쪽",len:"1분 3초"},
 {level:"el",  topic:1,status:"live",src:"videos/el-parent.html",  thumb:"thumbs/el-parent.jpg",  pages:"44~45쪽",len:"39초"},
 {level:"mid", topic:1,status:"live",src:"videos/mid-parent.html", thumb:"thumbs/mid-parent.jpg", pages:"51~52쪽",len:"39초"},
 {level:"high",topic:1,status:"live",src:"videos/high-parent.html",thumb:"thumbs/high-parent.jpg",pages:"59~60쪽",len:"39초"},
 {level:"el",  topic:2,status:"live",src:"videos/el-teacher.html",  thumb:"thumbs/el-teacher.jpg",  pages:"35쪽",len:"59초"},
 {level:"mid", topic:2,status:"live",src:"videos/mid-teacher.html", thumb:"thumbs/mid-teacher.jpg", pages:"35쪽",len:"1분 7초"},
 {level:"high",topic:2,status:"live",src:"videos/high-teacher.html",thumb:"thumbs/high-teacher.jpg",pages:"36쪽",len:"1분 7초"}];
/* B 파트: 사진 콜라주 모션 그래픽. 영상 html은 collage 폴더에, 그림은 thumbs와 previews에 c- 를 붙여 넣는다 */
window.COLLAGE={note:{el:"스크랩북 콜라주",mid:"포스터 콜라주",high:"흑백 콜라주"},
 topics:[{n:"학생",t:"상황에 따라 이렇게 실천해요",use:"수업 전에 함께 봅니다"},{n:"학부모",t:"가정에서 이렇게",use:"가정통신문 링크로 보냅니다"},{n:"교사",t:"준비하기 · 지도하기 · 기록하기",use:"교직원 회의에서 함께 봅니다"}],
 items:[
 {level:"el",topic:0,src:"collage/el-student.html",thumb:"thumbs/c-el-student.jpg",pages:"64~65쪽",len:"48초",form:"스크랩북"},
 {level:"el",topic:1,src:"collage/el-parent.html", thumb:"thumbs/c-el-parent.jpg", pages:"77쪽",len:"46초",form:"스크랩북"},
 {level:"el",topic:2,src:"collage/el-teacher.html",thumb:"thumbs/c-el-teacher.jpg",pages:"42~43쪽",len:"44초",form:"스크랩북"},
 {level:"mid",topic:0,src:"collage/mid-student.html",thumb:"thumbs/c-mid-student.jpg",pages:"67~68쪽",len:"54초",form:"포스터 콜라주"},
 {level:"mid",topic:1,src:"collage/mid-parent.html", thumb:"thumbs/c-mid-parent.jpg", pages:"78쪽",len:"48초",form:"포스터 콜라주"},
 {level:"mid",topic:2,src:"collage/mid-teacher.html",thumb:"thumbs/c-mid-teacher.jpg",pages:"49~50쪽",len:"48초",form:"포스터 콜라주"},
 {level:"high",topic:0,src:"collage/high-student.html",thumb:"thumbs/c-high-student.jpg",pages:"70~71쪽",len:"56초",form:"흑백 콜라주"},
 {level:"high",topic:1,src:"collage/high-parent.html", thumb:"thumbs/c-high-parent.jpg", pages:"79쪽",len:"53초",form:"흑백 콜라주"},
 {level:"high",topic:2,src:"collage/high-teacher.html",thumb:"thumbs/c-high-teacher.jpg",pages:"56~58쪽",len:"52초",form:"흑백 콜라주"}]};
/* 학생 핵심 가이드 여섯 문장 (원문 그대로) */
window.GUIDE={cats:["활용 목적","주도적 학습","비판적 검증","사고의 확장","안전과 관계","투명성·윤리"],
 el:["생성형 AI를 쓰기 전, ‘왜’ 쓰는지 말할 수 있어야 해요.","생성형 AI에게 물어보기 전, 내 생각을 먼저 말해요.","생성형 AI가 틀릴 수 있다는 점을 알아요.","생성형 AI와 함께 상상하며 내 생각을 더 크게 키워요.","나의 정보와 비밀을 말하지 않아요.","생성형 AI의 도움을 받았다면 숨기지 않고 정직하게 이야기해요."],
 mid:["생성형 AI의 활용 이유와 범위를 스스로 설명할 수 있어야 해요.","생성형 AI를 사용하기 전, 내가 아는 것을 정리하고 질문을 설계해요.","생성형 AI의 답변 속 오류나 편향된 시각을 직접 찾아보고 비교해요.","단순한 질문을 넘어 좋은 질문을 설계하며 생각의 범위를 넓혀요.","개인정보를 스스로 지키고, 생성형 AI와 정서적 거리를 유지해요.","생성형 AI를 활용한 부분과 내 생각을 명확하게 구분해서 밝혀요."],
 high:["생성형 AI 활용의 목적과 범위를 스스로 설정하고 책임져요.","내가 먼저 시도하고, 생성형 AI의 결과물에 나만의 통찰을 담아 완성해요.","생성형 AI의 한계를 분석하고, 자료를 찾아 결과물을 비판적으로 검증해요.","생성형 AI를 보조 도구로 삼아 사고의 범위와 깊이를 확장해요.","데이터 보안과 정서적 자립을 통해 디지털 시민성을 완성해요.","생성형 AI 활용 사실을 투명하게 공개하며 학술적 정직성을 실천해요."],
 pages:{el:"63쪽",mid:"66쪽",high:"69쪽"}};

/* 가이드라인이 아닌 자료로 만든 예시. 같은 틀에 내용만 바꾼 것 */
window.EXTRA=[
 {kind:"A 그림 · 사회 수업 자료",title:"조선 브이로그 만들기",sub:"캔바로 따라 하는 열두 걸음",who:"학생용 (5학년 사회)",use:"실습 전에 함께 봅니다",form:"절차 따라가기",same:"화면 목업 · 카드 넘김",src:"videos/x-canva.html",thumb:"thumbs/x-canva.jpg",len:"1분 28초"},
 {kind:"A 그림 · 실과 수업 자료",title:"스마트폰 습관 지킴이",sub:"생각을 블록으로 말해요",who:"학생용 (5학년 실과)",use:"블록을 조립하기 전에 함께 봅니다",form:"생각을 구조로 옮기기: 순서, 변수, 선택 구조",same:"마우스 포인터 · 블록 끼우기",src:"videos/x-coding.html",thumb:"thumbs/x-coding.jpg",len:"1분 57초"},
 {kind:"A 그림 · 중등 과학 수업 자료",title:"원소의 주기성",sub:"한 줄을 꺾으면 주기율표가 된다",who:"학생용 (중등 과학)",use:"원소와 주기율표를 처음 만날 때 함께 봅니다",form:"한 줄로 세우기, 전자를 하나씩 넣기, 값을 되감아 견주기, 거꾸로 찾기",same:"값 하나에서 그리는 원자 · 카메라가 따라가는 한 판",src:"collage/x-periodic.html",thumb:"thumbs/x-periodic.jpg",len:"1분 58초"},
 {kind:"A 그림 · 고등 수학(대수) 수업 자료",title:"지수함수와 로그함수",sub:"콜라병 속 박테리아 사고 실험",who:"학생용 (고등학교 대수)",use:"지수함수와 로그함수 단원을 열 때 함께 봅니다",form:"두 배씩 늘기, 시간을 앞뒤로 감기, 같은 표를 거꾸로 읽기, 그래프 뒤집기",same:"값 하나에서 그리는 병·시계·곡선",src:"collage/x-bottle.html",thumb:"thumbs/x-bottle.jpg",len:"2분 2초"},
 {kind:"B 사진 · 사회 수업 작품",title:"우리 반이 기억하는 스물세 분",sub:"학생들이 만든 독립운동가 카드뉴스 스물세 장",who:"학생 작품 (초등 사회)",use:"단원을 마치며 함께 봅니다",form:"한 분에 4초: 카드, 오린 사진, 이름, 한 줄",same:"학생 카드 · 사진 오려 붙이기",src:"collage/x-remember.html",thumb:"thumbs/x-remember.jpg",len:"2분 1초"},
 {kind:"B 사진 · 미술 수업 자료",title:"데페이즈망",sub:"초현실주의, 평범한 소재를 낯설게하기",who:"학생용 (5학년 미술)",use:"감상 수업을 열 때 함께 봅니다",form:"꿈 콜라주: 뜻, 화가, 대표작, 기법 넷",same:"실물 사진 · 낯선 자리에 붙이기",src:"collage/x-surreal.html",thumb:"thumbs/x-surreal.jpg",len:"58초"},
 {kind:"B 사진 · 중등 과학 수업 자료",title:"멘델의 유전 원리",sub:"완두 씨 모양으로 보는 분리의 법칙",who:"학생용 (중학교 3학년 과학)",use:"생식과 유전 단원에서 멘델의 실험을 다룰 때 함께 봅니다",form:"교배하기, 세어 보기, 네 칸 표, 거꾸로 묻기",same:"조합에서 계산한 완두 · 색 면이 바뀌는 포스터",src:"collage/x-mendel.html",thumb:"thumbs/x-mendel.jpg",len:"1분 56초"},
 {kind:"B 사진 · 고등 수학 수업 자료",title:"벡터, 크기와 방향",sub:"잔디 운동장 위를 나는 드론으로",who:"학생용 (고등 수학)",use:"벡터 단원을 열 때 함께 봅니다",form:"크기만으로는 못 정한다, 방향까지, 나눠서 가기, 순서 바꾸기, 거꾸로 묻기, 공간으로 넓히기",same:"드론 자리에서 읽는 계기판 · 운동장 둘레를 도는 카메라",src:"collage/x-vector.html",thumb:"thumbs/x-vector.jpg",len:"1분 42초"}];
