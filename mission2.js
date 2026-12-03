// 어제 한 미니 과제 강사님과 같이 해보기
// https://app.notion.com/p/teamsparta/CH02-part-3-_JavaScript-42a2dc3ef514807ea0dbf495efbd1658?source=copy_link
const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(`회원 :${name} / 나이: ${ageText} / 강좌: ${course} ${day}요일`); // name이 왜 줄이 그어졋나요? 아직 모름

/** */

age = Number(ageText);
console.log(typeof age, typeof ageText); // 한줄로 나타내라고 해서 이게 맞음

let baseFee = 40000;
let ageGroup = "성인";

if (age >= 65) {
  ageGroup = "경로";
  baseFee = 30000;
} else if (age >= 20) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "청소년";
  baseFee = 40000;
}
// if 문법을 두개썻는데 하나로 줄어듬
console.log(`구분: ${ageGroup} / 기본요금: ${baseFee}`);

// 수영기초 주말반 · 회원 → 월 수강료 35500원
let fee = 0;
let isWeekend = "평일";

switch (day) {
  case "토":
  case "일":
    // 강사님은 할인율을 0.1로 표시했으나 내 방법이 더 좋아보임
    fee = baseFee + 5000 - (isMember ? (baseFee + 5000) * 0.1 : 0);
    isWeekend = "주말";
    break;
  default:
    fee = baseFee - (isMember ? baseFee * 0.1 : 0);
    isWeekend = "평일";
}
// 할인 쿠폰 적용

// -=이란? fee의 값이 =일땬 5000원인데 -=하니 35500원됨
fee -= fee - (isWeekend && hasCoupon) ? 5000 : 0;

console.log(
  `${course} ${isWeekend}반 · ${isMember ? "회원" : 비회원} → 월 수강료 ${fee}원`,
);

// 느낀점 -=의 발견과 age라는 공통주제로 묶은 게 더 보기 편했다 내 코드는 보기 어려운 방면 강사님이 한건 보기 쉬웠다
