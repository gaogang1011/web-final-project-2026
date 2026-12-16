# 기획서

## 1. 주제 · 브랜드명 · 타깃

- 주제: 브랜드 소개
- 브랜드명: Catch&Cook (가상 브랜드)
- 타깃: 낚시와 캠핑을 처음 시작하는 입문자

Catch&Cook은 물가에서 물고기를 잡고(Catch) 그 자리에서 요리하는(Cook) 캠핑을 위한 입문 장비 브랜드이다. 입문자에게 꼭 필요한 장비를 네 가지로 나누어 소개하며, 가격과 구매 기능은 포함하지 않는다.

## 2. 페이지 구성 (섹션 4개 이상)

### 메인 페이지 (index.html)

1. 히어로: 물가에 장비를 펼친 배경 영상, 대표 문구, 준비물 보기 버튼
2. 준비물: 방수포 위에 장비를 펼친 사진과 네 가지 준비물 목록
3. 새 장비: 2026년 신제품 6종 슬라이더와 장비 안내 모달
4. 추천 장비: 입문 미노우 110의 상세 정보와 함께 쓰는 장비 2종
5. 마무리: 밤 캠핑 사진 위의 상담 신청 버튼과 맨 위로 링크

### 문의하기 페이지 (contact.html)

1. 안내: 문의 안내 문구, 고객센터 전화번호와 운영 시간
2. 상담 신청서: 이름, 이메일, 문의 종류, 문의 내용 입력 (모두 필수)
3. 접수 완료 모달: 입력 검사를 통과하면 표시

두 페이지는 같은 헤더(로고, 메뉴, 다크모드 버튼, 햄버거 버튼)와 푸터(고객센터 정보)를 사용한다. 로고를 클릭하면 메인 페이지로, 메뉴의 문의하기를 클릭하면 문의하기 페이지로 이동한다.

## 3. 사용할 라이브러리와 이유

- Swiper: 메인 페이지의 새 장비 슬라이더에 사용한다. 장비 사진을 화면 너비에 맞게 크게 보여 주면서 6종의 장비를 한 섹션에 배치할 수 있다. 옵션은 `loop`(마지막 슬라이드 다음에 첫 슬라이드로 이어짐)와 `pagination`(하단 점 표시, 점을 클릭하면 해당 슬라이드로 이동) 두 가지만 사용한다.

## 4. 필수 요건 배치 계획

1. 반응형: 1439px, 767px 두 단계의 미디어쿼리를 적용한다. 767px 이하에서는 메뉴를 햄버거 버튼으로 여닫는다.
2. 다크모드: 헤더의 다크모드 버튼으로 전환하며, 두 페이지에 모두 적용한다. 색상은 CSS 변수로 관리한다.
3. 모달: 메인 페이지에서는 새 장비 이름을 클릭하면 장비 안내 모달이, 문의하기 페이지에서는 접수 완료 모달이 열린다. 닫기 버튼이나 바깥의 어두운 영역을 클릭하면 닫힌다.
4. 폼 에러 확인: 필수 입력 4개가 비어 있는지 검사하고, 이메일은 `@`와 `.`의 포함 여부로 형식을 검사한다. 조건을 만족하지 않으면 해당 입력칸 아래에 에러 메시지를 표시한다.
5. 라이브러리: 메인 페이지의 새 장비 슬라이더에 Swiper를 사용한다.

# 코드 설명

## 문항 1. 다크모드 토글 흐름

다크모드는 `js/main.js`와 `css/style.css`가 함께 처리한다. `main.js`는 `index.html`과 `contact.html`에서 모두 불러오므로 두 페이지에 같은 방식으로 적용된다.

### 1. 이벤트 연결

```js
const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');

themeBtn.addEventListener('click', toggleTheme);
```

`document.querySelector()`로 `body` 요소와 헤더의 다크모드 버튼(`.theme-btn`)을 선택하여 각각 상수 `body`, `themeBtn`에 저장한다. 이어서 `themeBtn`에 `addEventListener()`로 `click` 이벤트를 등록하여, 버튼을 클릭하면 `toggleTheme` 함수가 호출되도록 한다.

### 2. 함수의 동작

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

`toggleTheme` 함수는 `body`의 `dark-mode` 클래스를 전환한 뒤, `classList.contains('dark-mode')`로 클래스가 있는지 확인한다. 클래스가 있으면 버튼의 `textContent`를 `'라이트모드'`로, 없으면 `'다크모드'`로 바꾼다. 버튼 문구는 다음 클릭으로 바뀔 모드를 나타낸다.

### 3. 클래스의 추가와 제거

`classList.toggle('dark-mode')`는 요소에 `dark-mode` 클래스가 없으면 추가하고, 있으면 제거한다. 따라서 버튼을 클릭할 때마다 `<body>`는 `<body class="dark-mode">` 상태와 `<body>` 상태를 번갈아 가진다.

### 4. CSS와의 연결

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

색상 값은 `:root`에 CSS 변수(`--bg`, `--ink`, `--header` 등)로 선언하고, 각 요소는 `var()` 함수로 변수를 참조한다. `body.dark-mode` 선택자는 `<body>`에 `dark-mode` 클래스가 있을 때만 적용되며, 같은 이름의 변수에 어두운 색상 값을 다시 선언한다. CSS 변수는 하위 요소로 상속되므로, JS가 클래스를 추가하면 변수를 참조하는 배경, 글자, 헤더, 구분선, 입력칸의 색이 함께 바뀐다. 히어로 영역 위의 막(`.hero::after`)도 `--hero-dim` 변수를 배경색으로 쓰므로, 기본 상태에서는 투명(`transparent`)하고 다크모드에서는 반투명한 남색(`rgba(5, 12, 35, 0.45)`)으로 바뀐다. 이와 함께 사진에는 `opacity: 0.75`를 적용하여 밝기를 낮춘다.

### 정리

`.theme-btn` 클릭 → `toggleTheme()` 호출 → `body`에 `dark-mode` 클래스 추가 또는 제거 → `body.dark-mode`의 변수 값 적용 → `var()`로 변수를 참조하는 요소의 색 변경

## 문항 2. 반응형 영역: 준비물 체크리스트

### HTML 구조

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

`section.list`는 제목 영역 `.list-head`, 사진 영역 `.list-photo`, 목록 `ul.check-list`로 구성된다. `.list-photo`에는 이미지와 사진 위 이름표(`.tags` 안의 `span.tag` 4개)가 있고, `ul.check-list`의 각 `li`는 체크 표시 `span.check`와 텍스트 영역 `div.item-text`(`h3`, `p`)를 가진다.

### 화면 너비별 속성 변화

| 선택자 | 속성 | 기본 (1440px 이상) | 1439px 이하 | 767px 이하 |
|---|---|---|---|---|
| `.check-list` | `grid-template-columns` | `1fr 1fr` | 변경 없음 | `1fr` |
| `.check-list` | `gap` | `0 80px` | `0 48px` | `0` |
| `.check-list` | `padding` | `56px 80px 0` | `48px 40px 0` | `24px 24px 0` |
| `.check-list li` | `gap` | `18px` | 변경 없음 | `14px` |
| `.check-list li` | `padding` | `28px 0` | 변경 없음 | `20px 0` |
| `.check` | `width`, `height` | `24px` | 변경 없음 | `22px` |
| `.check::after` | `left` | `6px` | 변경 없음 | `5px` |
| `.check::after` | `width`, `height` | `7px`, `12px` | 변경 없음 | `6px`, `11px` |
| `.item-text h3` | `font-size` | `20px` | 변경 없음 | `18px` |
| `.item-text p` | `font-size` | `15px` | 변경 없음 | `14px` |
| `.tags` | `display` | 표시 | 변경 없음 | `none` |

### 기본 상태 (1440px 이상)

```css
.check-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0 80px;
  padding: 56px 80px 0;
}
```

`ul.check-list`에 `display: grid`와 `grid-template-columns: 1fr 1fr`을 지정하여 같은 너비의 2열 격자를 만든다. 4개의 항목은 2행 2열로 배치되고, 열 사이에 80px 간격이 생긴다. 사진 위 `.tag`는 `position: absolute`로 각 장비 묶음 옆에 표시된다.

### `@media (max-width: 1439px)`

```css
.check-list {
  gap: 0 48px;
  padding: 48px 40px 0;
}
```

2열 구성은 유지하고, 열 간격을 80px에서 48px로, 좌우 안쪽 여백을 80px에서 40px로 줄인다. 화면 폭이 줄어든 만큼 여백을 줄여 항목이 차지하는 너비를 확보한다.

### `@media (max-width: 767px)`

```css
.tags {
  display: none;
}

.check-list {
  grid-template-columns: 1fr;
  gap: 0;
  padding: 24px 24px 0;
}

.check-list li {
  gap: 14px;
  padding: 20px 0;
}

.check {
  width: 22px;
  height: 22px;
}

.check::after {
  left: 5px;
  width: 6px;
  height: 11px;
}

.item-text h3 {
  font-size: 18px;
}

.item-text p {
  font-size: 14px;
}
```

`grid-template-columns`를 `1fr`로 바꾸어 1열 격자로 전환한다. 항목은 위에서 아래로 한 줄씩 쌓이며, 열이 하나이므로 `gap`은 `0`으로 지정한다. 좌우 여백은 24px로 줄이고, 항목 내부 간격과 위아래 여백, 체크 표시 크기, 글자 크기도 화면 크기에 맞게 줄인다. 체크 표시가 작아진 만큼 그 안의 체크 모양(`.check::after`)도 위치와 크기를 함께 줄인다. 사진의 높이는 767px에서 약 430px, 휴대폰(375px)에서 약 210px까지 작아져 이름표가 장비를 가리므로, `.tags`에 `display: none`을 지정하여 이름표를 숨기고 아래 목록만 보여 준다.
