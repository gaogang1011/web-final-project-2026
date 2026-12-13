# 기획서

## 1. 주제 · 브랜드명 · 타깃

- 주제: 브랜드 소개
- 브랜드명: Catch&Cook (가상 브랜드)
- 타깃: 낚시와 캠핑을 처음 해 보려는 입문자
- 소개: 물가에서 잡고(Catch) 그 자리에서 요리하는(Cook) 하루를 위한 입문 장비 브랜드입니다. 처음 가는 사람이 실제로 쓰는 장비만 네 가지로 나눠 소개합니다. 가격과 구매 기능은 넣지 않았습니다.

## 2. 페이지 구성 (섹션 4개 이상)

### 메인 페이지 (index.html)

1. 히어로: 물가에 장비를 펼쳐 놓은 영상과 대표 문구, 준비물 보기 버튼
2. 준비물: 방수포 위에 펼친 장비 사진과 네 가지 준비물 체크리스트
3. 새 장비: 2026년 새 장비 6종 슬라이더, 장비 이름을 누르면 모달
4. 추천 장비: 입문 미노우 110 상세 정보와 함께 쓰는 장비 2개
5. 마무리: 밤 캠핑 사진 위에 상담 신청 버튼과 맨 위로 링크

### 문의하기 페이지 (contact.html)

- 상담 신청서: 이름, 이메일, 문의 종류, 문의 내용 (4개 모두 필수)
- 고객센터 번호와 운영 시간
- 입력 검사를 통과하면 접수 완료 모달 표시

두 페이지는 헤더(로고, 메뉴, 다크모드 버튼, 햄버거 버튼)와 푸터(고객센터 정보)를 똑같이 씁니다. 로고를 누르면 메인으로, 메뉴의 문의하기를 누르면 문의하기 페이지로 갑니다.

## 3. 사용할 라이브러리와 이유

- Swiper: 새 장비 6종을 한 장씩 넘겨 보는 슬라이더에 씁니다. 장비 사진을 화면 가득 크게 보여 주면서 여러 장비를 한 섹션에 담을 수 있습니다. `loop`(끝에서 처음으로 이어짐)와 `pagination`(아래 점 표시) 두 옵션만 사용했습니다.

## 4. 필수 요건 배치 계획

1. 반응형: 1439px, 767px 두 단계 미디어쿼리. 767px 이하에서 메뉴가 햄버거 버튼으로 바뀝니다.
2. 다크모드: 헤더의 다크모드 버튼. 두 페이지 모두 적용되고, 색은 CSS 변수로 바꿉니다.
3. 모달: 메인의 새 장비 이름을 누르면 열리는 장비 모달, 문의하기의 접수 완료 모달. 닫기 버튼과 바깥 어두운 영역을 누르면 닫힙니다.
4. 폼 에러 확인: 문의 폼 필수 입력 4개, 이메일 형식(@와 . 포함) 검사, 칸 아래 빨간 에러 메시지.
5. 라이브러리: Swiper (메인 새 장비 슬라이더).

# 코드 설명

## 문항 1. 다크모드 토글 흐름

관련 파일은 `js/main.js`와 `css/style.css`입니다. `main.js`는 두 페이지 모두 불러오기 때문에 메인과 문의하기에서 똑같이 동작합니다.

**1) 이벤트 연결**

```js
const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');

themeBtn.addEventListener('click', toggleTheme);
```

헤더 오른쪽의 `<button class="theme-btn">다크모드</button>`을 `querySelector('.theme-btn')`로 찾아 `themeBtn`에 담습니다. 이 버튼에 `click` 이벤트를 걸고, 클릭할 때마다 `toggleTheme` 함수가 실행되게 했습니다.

**2) 함수 동작과 클래스 변화**

```js
function toggleTheme() {
  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    themeBtn.textContent = '라이트모드';
  } else {
    themeBtn.textContent = '다크모드';
  }
}
```

`body.classList.toggle('dark-mode')`는 `<body>`에 `dark-mode` 클래스가 없으면 붙이고, 있으면 뗍니다. 그래서 버튼을 한 번 누르면 `<body class="dark-mode">`가 되고, 다시 누르면 클래스가 빠집니다. 그다음 `classList.contains('dark-mode')`로 지금 다크모드인지 확인해서, 다크모드면 버튼 글자를 `라이트모드`로, 아니면 `다크모드`로 `textContent`를 바꿉니다.

**3) CSS에서 색이 바뀌는 원리**

```css
:root {
  --bg: #FFFFFF;
  --ink: #15181D;
  --header: #1F55CF;
}

body.dark-mode {
  --bg: #0F1217;
  --ink: #E9EBEE;
  --header: #12306F;
}

body {
  color: var(--ink);
  background-color: var(--bg);
}

.header {
  background-color: var(--header);
}
```

색은 `:root`에 CSS 변수로 정해 두고, 각 요소는 `var(--bg)`, `var(--ink)`처럼 변수를 읽어서 씁니다. `body.dark-mode` 선택자는 `<body>`에 `dark-mode` 클래스가 있을 때만 적용되고, 같은 이름의 변수(`--bg`, `--ink`, `--header` 등)에 어두운 값을 다시 넣습니다. JS가 클래스를 붙이는 순간 변수 값이 바뀌고, 그 변수를 쓰는 배경, 글자, 헤더, 구분선, 입력칸 색이 한꺼번에 바뀝니다. 다크모드에서는 `body.dark-mode .hero::after`로 첫 화면 영상 위에 어두운 막을 한 겹 덮고, 사진들은 `opacity: 0.75`로 조금 어둡게 합니다.

## 문항 2. 반응형 영역: 준비물 체크리스트

메인의 준비물 섹션입니다. HTML 구조는 아래와 같습니다.

```html
<section class="list" id="list">
  <div class="list-head">
    <h2>준비물은 네 가지</h2>
    <p>...</p>
  </div>
  <div class="list-photo">
    <img src="images/checklist.webp" alt="...">
    <div class="tags" aria-hidden="true">
      <span class="tag tag-1">낚싯대와 릴</span>
      ...
    </div>
  </div>
  <ul class="check-list">
    <li>
      <span class="check"></span>
      <div class="item-text">
        <h3>낚싯대와 릴</h3>
        <p>...</p>
      </div>
    </li>
    ...
  </ul>
</section>
```

**PC (1440px 이상)**

```css
.check-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 80px;
  padding: 56px 80px 0;
}
```

`ul.check-list`를 grid로 만들고 `grid-template-columns: 1fr 1fr`로 같은 너비의 2열을 만듭니다. 준비물 4개가 2개씩 2줄로 놓입니다. 열 사이 간격은 80px입니다. 사진 위에는 `.tag` 이름표 4개가 `position: absolute`로 각 장비 묶음 옆에 붙어 있습니다.

**태블릿 (`@media (max-width: 1439px)`)**

```css
.check-list {
  gap: 0 48px;
  padding: 48px 40px 0;
}
```

2열은 그대로 두고, 화면이 좁아진 만큼 열 간격을 80px에서 48px로, 좌우 여백을 80px에서 40px로 줄입니다.

**모바일 (`@media (max-width: 767px)`)**

```css
.tags {
  display: none;
}

.check-list {
  grid-template-columns: 1fr;
  gap: 0;
  padding: 24px 24px 0;
}

.item-text h3 {
  font-size: 18px;
}

.item-text p {
  font-size: 14px;
}
```

`grid-template-columns`를 `1fr` 한 열로 바꿔서 준비물 4개가 위에서 아래로 한 줄씩 쌓입니다. 열이 하나뿐이라 `gap`은 0으로, 좌우 여백은 24px로 줄였습니다. 제목은 20px에서 18px로, 설명은 15px에서 14px로 작아집니다. 375px 화면에서는 사진 높이가 200px 정도로 작아져서 이름표가 장비를 가리기 때문에, `.tags`를 `display: none`으로 숨기고 사진 아래 목록으로만 보여 줍니다.
