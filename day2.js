// 호이스팅(Hoisting) 선언과 출력 순서가 바뀌어도 출력해주는것
// var: 호이스팅 undefinee
console.log(a);
var a = "전역 변수";

// 2. let / const
// console.log(bb);
// let bb = 20;

// 3. function :
getData();
function getData() {
  console.log("Data...");
}
// 4. Arrow Function : Hpsiting 불가
// login1();
const login1 = () => {
  console.log("로그인 성송");
};

// 함수 Function

/**  function 함수명 (파라메터명, ...){
    return 반환값;
}
*/
function getWeatherData() {
  const b = "오늘 날씨";
  if (true) {
    const c = "if문 내에서 선언된 변수";
    console.log(b);
    console.log(c);
  }
}

getWeatherData();

console.log(a);
// console.log(b);

console.clear();
// 함수 파라메터
function add(a, b) {
  let sum = a + b;
  return sum; // return a + b;
}

let result = add(10, 20);
console.log(result);

console.log(add(5, 2));

// =======================================================
// 함수 표현식
const sub = function (a, b) {
  return a - b;
};

console.log("뺄셈 연산: 함수표현식", sub(10, 5));

console.clear();

// 화살표함수
// 함수 축약
const mul = (a, b) => a * b;
console.log("화살표 함수", mul(5, 5));

// 기본값
console.clear();

function login(userid = "방문자") {
  console.log(userid, "로그인 성공했습니다");
}

login("zack");
login();

function divide(a, b) {
  if (b === 0) return null;
  return a / b;
}

// 널 병합 연산자 ??
// A ?? B A가 null이면 b를 반환함
console.log(divide(10, 0) ?? "0으로 나눌수 없습니다");
