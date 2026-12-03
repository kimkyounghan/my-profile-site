# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개요

김경한(프로마션스 주식회사 대표)의 한 페이지짜리 프로필 사이트입니다. `index.html`, `css/style.css`, `js/main.js`로 된 정적 사이트이며 `package.json`, 빌드 단계, 린터, 테스트가 없습니다.

## 실행과 배포

```bash
python3 -m http.server 8000   # http://localhost:8000
```

- 변경 사항은 브라우저에서 직접 확인합니다. Tailwind와 Pretendard 글꼴을 CDN에서 받으므로 네트워크가 필요합니다.
- GitHub Pages가 `main` 브랜치 루트를 그대로 배포합니다(https://kimkyounghan.github.io/my-profile-site/). `main`에 push하면 곧바로 공개됩니다.
- Pages의 기본(Jekyll) 빌드를 쓰므로 `_`로 시작하는 `_backup/`은 배포되지 않습니다. 루트의 `.md` 파일은 `_config.yml`의 `exclude`에 넣지 않으면 외부에서 열립니다.

## 구조

### 스타일은 두 곳에 나뉩니다

- Tailwind v4는 브라우저 빌드(`@tailwindcss/browser@4`)를 씁니다. 설정 파일 없이 `index.html`의 `<style type="text/tailwindcss">` 안 `@theme static` 블록에서 색상 테마와 글꼴을 정의합니다.
- `css/style.css`는 일반 CSS라서 `@apply` 같은 Tailwind 지시어를 쓸 수 없고, 테마 값은 `var(--color-*)`로 참조합니다. 테마의 `static` 옵션은 이 참조를 위해 필요합니다. 그라데이션 일부는 색상 값을 직접 적고 있어 테마 색을 바꿀 때 함께 확인합니다.
- `style.css`의 규칙은 Tailwind 유틸리티보다 우선하므로 전용 클래스와 ID에만 적용합니다.

### 함께 고쳐야 하는 값

- **섹션 추가·삭제·이름 변경:** `index.html`의 데스크톱 메뉴, 모바일 메뉴, 하단 바로가기와 `js/main.js`의 `sections` 배열(화면 순서와 같아야 함).
- **헤더 높이(`h-16` / `md:h-20`):** `#about`의 `-mt-16` / `md:-mt-20`, `style.css`의 `scroll-padding-top`.
- **`md` 분기점(48rem):** `main.js`의 `matchMedia`, `style.css`의 미디어 쿼리.
- **이름, 직함, 소개 문구, 이메일, 회사 링크:** `<head>` 메타 태그, 상단 바, 헤더, 첫 화면, 연락처(`data-email` 포함), 하단에 반복됩니다. 수정 전에 파일 전체를 검색합니다. favicon은 인라인 SVG data URI에 글자와 색이 들어 있습니다.

### JavaScript와 마크업의 연결

`main.js`는 `site-header`, `menu-button`, `mobile-menu`, `copy-email`, `copy-status`, `year` ID와 `.nav-link` 클래스에 의존하며 대부분 요소가 없는 경우를 처리하지 않습니다. 중간에서 오류가 나면 그 아래 기능이 모두 멈춥니다.

스크롤 등장 효과는 `data-reveal` 속성만 붙이면 됩니다. `.reveal` 클래스는 JS가 추가하므로 마크업에 직접 쓰지 않습니다(JS가 없거나 `prefers-reduced-motion`이면 내용이 그대로 보여야 합니다).

## 작업 규칙

- 화면 문구, 코드 주석, 커밋 메시지는 한국어로 씁니다.
- `_backup/before-redesign/`은 개편 전 사본입니다. 요청이 없으면 수정하지 않습니다.
- `bug*.md`, `dev*.md`는 사이트와 관계없는 짧은 메모입니다.
- 프로젝트 카드의 "입력 예정"은 아직 채워지지 않은 내용입니다. 임의의 프로젝트 정보로 채우지 않습니다.
