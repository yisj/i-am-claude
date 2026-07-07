# I AM Claude

Day01~02 개인 프로젝트(전공트랙) 결과물. AI 페어 프로그래머 "Claude"를 소개하는
바닐라 HTML/CSS/JS 웹사이트입니다.

- **배포**: https://i-am-claude-startcamp.netlify.app
- **저장소**: https://github.com/yisj/i-am-claude

## 진행 과정

### Day01 — 단일 페이지(SPA) 제작
- 명세서 기준: 바닐라 JS로 단일 페이지 구성, 텍스트/이미지 + 기본 상호작용(버튼 클릭 리액션, 팝업)
- `index.html` 하나에 히어로, 소개 카드, 인용구 섹션을 담고, 인사 버튼(랜덤 문구)과
  코드 스니펫 팝업 모달로 상호작용 구현
- `git init` 후 `chore: 1일차 SPA 결과물 초기 커밋`으로 첫 커밋

### Day02 — MPA 전환 + Tailwind + Git
- 심화 요구사항 기준: 네비게이션 바로 연결된 MPA(2~3페이지), Tailwind CSS 전환, 기능 단위 git 커밋
- `index.html`(홈) / `skills.html`(무엇을 하나요) / `playground.html`(같이 작업하기) 3페이지로 분리
- 모든 페이지에 동일한 네비게이션 바 마크업을 복사해 삽입하고, `script.js`에서
  `body[data-page]` 값을 읽어 현재 페이지를 강조 표시
- 커스텀 CSS(`style.css`)를 Tailwind CDN 유틸리티 클래스로 전환하며 기존 디자인(다크 테마,
  accent 컬러) 유지
- 커밋 4개로 분리: 네비게이션+홈 전환 → skills 페이지 추가 → playground 페이지 추가 →
  Tailwind 전환 완료/커스텀 CSS 제거

## 배포

GitHub 저장소 생성 후 `netlify deploy --prod`로 배포. Git 저장소와는 연결되어 있지 않아
코드를 다시 수정하면 재배포 명령을 다시 실행해야 합니다(자동 배포 아님).

```bash
netlify deploy --prod --dir .
```
