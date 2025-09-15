# 빠른 시작 가이드

## 1. 환경 설정

### Discord 봇 설정
1. https://discord.com/developers/applications 방문
2. "New Application" 클릭하여 새 앱 생성
3. "Bot" 탭으로 이동하여 봇 생성
4. "Token" 복사 (이것이 DISCORD_TOKEN입니다)
5. "OAuth2" > "URL Generator"에서 봇 권한 설정:
   - Scopes: `bot`, `applications.commands`
   - Bot Permissions: 
     - Send Messages
     - Use Slash Commands
     - Read Message History
     - Embed Links
     - Attach Files
6. 생성된 URL로 봇을 서버에 초대

### OpenAI API 설정
1. https://platform.openai.com/ 방문
2. API 키 생성 (이것이 AI_API_KEY입니다)

### MongoDB 설정 (로컬)
```bash
# MongoDB 설치 (Ubuntu/Debian)
sudo apt-get update
sudo apt-get install -y mongodb

# MongoDB 시작
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

## 2. 프로젝트 설정

```bash
# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env

# .env 파일 편집 - 실제 값으로 변경하세요!
nano .env
```

## 3. 실행

### 개발 모드
```bash
npm run dev
```

### 프로덕션 모드
```bash
npm run build
npm start
```

## 4. 사용법

1. Discord 서버에서 `/create-character` 명령어 사용
2. 모달에서 캐릭터 정보 입력
3. `/customize-character`로 캐릭터 활성화
4. 일반 메시지로 캐릭터와 대화 시작!

## 🐳 Docker로 실행

```bash
# Docker Compose로 실행 (MongoDB 포함)
docker-compose up -d
```

## ⚠️ 주의사항

- `.env` 파일에 실제 토큰과 API 키를 입력해야 합니다
- MongoDB가 실행 중이어야 합니다
- OpenAI API 키에는 크레딧이 있어야 합니다
- Discord 봇이 메시지를 읽을 수 있는 권한이 있어야 합니다
