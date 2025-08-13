# Wash App

React Native + Tamagui + NativeWind + TypeScript로 구성된 모바일 앱 프로젝트입니다.

## 기술 스택

- **React Native**: 모바일 앱 개발 프레임워크
- **Expo**: React Native 개발 도구
- **Tamagui**: UI 컴포넌트 라이브러리
- **NativeWind**: React Native용 Tailwind CSS
- **TypeScript**: 타입 안전성을 위한 JavaScript 확장

## 설치 및 실행

### 필수 요구사항

- Node.js (v16 이상)
- npm 또는 yarn
- Expo CLI

### 설치

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm start

# Android 에뮬레이터에서 실행
npm run android

# iOS 시뮬레이터에서 실행 (macOS 필요)
npm run ios

# 웹에서 실행
npm run web
```

## 프로젝트 구조

```
wash/
├── src/
│   └── components/
│       ├── NativeWindExample.tsx  # NativeWind 예제 컴포넌트
│       └── TamaguiExample.tsx     # Tamagui 예제 컴포넌트
├── App.tsx                        # 메인 앱 컴포넌트
├── tamagui.config.ts              # Tamagui 설정
├── tailwind.config.js             # Tailwind CSS 설정
├── babel.config.js                # Babel 설정
└── tsconfig.json                  # TypeScript 설정
```

## 사용법

앱에는 두 가지 UI 라이브러리 예제가 포함되어 있습니다:

1. **NativeWind**: Tailwind CSS 클래스를 사용한 스타일링
2. **Tamagui**: Tamagui 컴포넌트를 사용한 스타일링

탭을 전환하여 각각의 예제를 확인할 수 있습니다.

## 개발 팁

- NativeWind를 사용할 때는 `styled` 함수로 React Native 컴포넌트를 감싸야 합니다
- Tamagui를 사용할 때는 `TamaguiProvider`로 앱을 감싸야 합니다
- TypeScript를 사용하여 타입 안전성을 보장합니다

## 라이센스

MIT
