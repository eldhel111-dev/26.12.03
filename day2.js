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

// ========================================
// 콜백 함수 (Callback Function)
// 함수를 파라메터로 전달
console.clear();

function repeat(time, action) {
    for (let i = 0; i < time; i++) {
        action(i);
    }
}
// repeat(5, 함수)
repeat(5, (n) => console.log(`${n}번째 실행`))

function actionFunc(n) {
    console.log(`${n}번째 실행`);
}

repeat(10, actionFunc);
// actionFunc(10);

//==========================================================================
// 배열
console.clear();

const fruits = ["사과", "바나나"];
console.log(fruits);

// const Array에 마지막에 추가
fruits.push("포도");
console.log(fruits);

// const Array 맨 앞에 추가
fruits.unshift("딸기");
console.log(fruits);

// 자주쓰는 메서드
console.log(fruits.length, fruits[2], fruits.at(-1));

// indexOf("검색할값) 없는 경우 -1 이 리턴
console.log(fruits.indexOf("사과"));
console.log(fruits.indexOf("망고"));
console.log(fruits.includes("망고"), fruits.indexOf("망고")); // false -1

// slice(from, to): 특정 영역을 잘라서 새로운 배열로 반환
const fruit_1_3 = fruits.slice(1, 3);
console.log(fruit_1_3);

// ===============================================
// 객체
console.clear();

const user = {
    name: "이재현",
    age: 30,
    skills: ["HTML", "Javascript", "DB"]
};

console.log(user.name, user.age, user.skills[0]);

// 없는 키 추가
// 추가
user.email = "myleje@aaa.com";

// 수정
user.age = 28;

// 제거
delete user.email;

// 객채의 배열 속성에 추가
user.skills.push("TS");

console.log(user.skills);

const products = [{
    name: "키보드", price: "3000", stock: 3
},
{ name: "마우스", price: "5000", stock: 0 },
{ name: "모니터", price: "10000", stock: 10 }
]

let total = 0;
const soldOut = [];

for (const p of products) {
    total += p.price * p.stock;
    // 솔드아웃이면 이름을 푸시한다
    if (p.stock === 0) soldOut.push(p.name);
};

console.log(`재고 금액 합계: ${total.toLocaleString()}원`);
console.log(`품절 상품 : ${soldOut}`);