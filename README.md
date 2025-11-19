## CSS Gradient Viewer

Next.js (Pages Router, JavaScript) 기반으로 만든 **CSS 컬러 그라데이션 미리보기용** 작은 툴입니다.

- **개발 서버 실행**
  - `yarn dev`
  - 브라우저에서 `http://localhost:3000` 접속

- **구조**
  - `pages/index.js` : 그라데이션 미리보기 메인 페이지
  - `pages/_app.js` : 전역 스타일(`styles/globals.css`) 연결
  - `styles/globals.css` : 전체 레이아웃 및 카드 UI 스타일

`pages/index.js` 안의 `sampleGradients` 배열을, 나중에 전달해 주실 CSS 그라데이션 리스트로 교체해서 사용하면 됩니다.



# color-code
