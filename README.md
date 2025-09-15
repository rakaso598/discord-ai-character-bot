# AI Character Companion Discord Bot

AI 기반 캐릭터 동반자 디스코드 확장 앱입니다. 사용자가 직접 설정한 성격과 외형을 가진 AI 캐릭터가 디스코드 채널에서 대화에 참여합니다.

## 🌟 주요 기능

- **AI 캐릭터 생성**: 개성 있는 AI 캐릭터를 만들고 커스터마이징
- **실시간 대화**: 캐릭터가 사용자와 자연스럽게 대화
- **메모리 시스템**: 대화 기록을 기억하여 연속성 있는 상호작용
- **디지털 피규어**: AI 이미지 생성으로 캐릭터 아트워크 생성
- **Discord UI**: 버튼, 모달, 드롭다운 등 리치 인터페이스

## 🛠️ 기술 스택

- **Node.js** + **TypeScript**
- **discord.js v14** - Discord API
- **MongoDB** + **Mongoose** - 데이터베이스
- **OpenAI API** - AI 채팅 및 이미지 생성
- **Zod** - 스키마 검증
- **Winston** - 로깅

## 📦 설치 및 설정

### 1. 저장소 클론
```bash
git clone <repository-url>
cd my-discord-app
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
`.env.example`을 복사하여 `.env` 파일을 만들고 필요한 값들을 설정하세요:

```bash
cp .env.example .env
```

`.env` 파일에서 다음 값들을 설정하세요:
```env
DISCORD_TOKEN=your_discord_bot_token_here
AI_API_KEY=your_openai_api_key_here
DB_URL=mongodb://localhost:27017/discordapp
NODE_ENV=development
```

### 4. Discord Bot 설정

1. [Discord Developer Portal](https://discord.com/developers/applications)에서 새 애플리케이션 생성
2. Bot 탭에서 봇 생성 및 토큰 복사
3. Bot 권한 설정:
   - Send Messages
   - Use Slash Commands
   - Read Message History
   - Embed Links
   - Attach Files
4. 서버에 봇 초대

### 5. OpenAI API 설정

1. [OpenAI Platform](https://platform.openai.com/)에서 API 키 발급
2. `.env` 파일에 API 키 추가

### 6. MongoDB 설정

로컬 MongoDB를 사용하거나 MongoDB Atlas 등 클라우드 서비스 사용:
```bash
# 로컬 MongoDB 설치 (Ubuntu/Debian)
sudo apt-get install mongodb

# 또는 Docker로 실행
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## 🚀 실행

### 개발 모드
```bash
npm run dev
```

### 프로덕션 빌드
```bash
npm run build
npm start
```

## 📋 사용법

### 슬래시 커맨드

- `/create-character` - 새 AI 캐릭터 생성
- `/customize-character` - 캐릭터 관리 및 선택
- `/show-figure` - 캐릭터 아트워크 생성

### 기본 사용 흐름

1. `/create-character` 명령어로 캐릭터 생성
2. 모달에서 캐릭터의 이름, 성격, 외형 설정
3. `/customize-character`로 생성한 캐릭터 활성화
4. 활성화된 캐릭터와 일반 메시지로 대화 시작
5. `/show-figure`로 캐릭터 아트워크 생성

## 🏗️ 프로젝트 구조

```
src/
├── ai/                 # AI 관련 모듈
│   └── character.ts    # AI 캐릭터 클래스
├── bot/                # Discord 봇 관련
│   ├── client.ts       # 메인 봇 클라이언트
│   ├── commands.ts     # 슬래시 커맨드 등록
│   ├── interactions.ts # 인터랙션 핸들러
│   └── messages.ts     # 메시지 핸들러
├── db/                 # 데이터베이스 관련
│   ├── connection.ts   # DB 연결
│   └── models.ts       # 스키마 및 모델
├── ui/                 # Discord UI 컴포넌트
│   └── components.ts   # 임베드, 버튼 등
├── utils/              # 유틸리티
│   ├── env.ts          # 환경변수 검증
│   └── logger.ts       # 로깅
└── index.ts            # 메인 진입점
```

## 🔧 개발 가이드

### 새 기능 추가

1. **새 슬래시 커맨드**: `src/bot/commands.ts`에 커맨드 정의 추가
2. **인터랙션 핸들링**: `src/bot/interactions.ts`에 핸들러 추가
3. **UI 컴포넌트**: `src/ui/components.ts`에 새 임베드/버튼 추가
4. **데이터 모델**: `src/db/models.ts`에 스키마 정의

### 환경별 설정

- **개발환경**: `.env`에서 `NODE_ENV=development`
- **프로덕션**: 환경변수로 직접 설정하거나 `.env`에서 `NODE_ENV=production`

## 🚨 중요 사항

1. **API 키 보안**: 환경변수를 통해서만 API 키 관리
2. **에러 핸들링**: 모든 비동기 작업에 try-catch 적용
3. **데이터 검증**: Zod 스키마로 모든 입력 데이터 검증
4. **로깅**: 중요한 동작과 에러는 모두 로그 기록

## 📝 라이센스

MIT License

## 🤝 기여

이슈나 풀 리퀘스트를 통해 기여해주세요!
