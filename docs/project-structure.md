# AI 캐릭터 동반자 디스코드 확장 앱 프로젝트 기획

---

### 1. 프로젝트 개요

특정 니치 시장(서브컬처 커뮤니티)을 타겟으로 한 **AI 기반 디스코드 확장 앱**의 기획 및 개발 구조를 정의합니다. AI 기술을 활용하여 사용자에게 '결정 피로'를 줄이고, 기존에 없던 **캐릭터와의 유기적인 상호작용 경험**을 제공합니다.

---

### 2. 핵심 기능 및 가치 제안

* **문제 해결:** 수많은 선택지 속에서 오는 결정 피로, 캐릭터에 대한 애정 표현의 갈증 해소
* **핵심 기능:**
    1.  **AI 캐릭터 동반자:** 사용자가 직접 설정한 성격과 외형을 가진 AI 캐릭터가 디스코드 채널에 상주하며, 유저의 대화에 자율적으로 참여
    2.  **커스터마이징 UI:** Discord 내 버튼, 모달, 드롭다운 등 리치 UI를 활용한 캐릭터 생성/관리
    3.  **시각적 상호작용:** (선택) 웹 오버레이/Live2D/3D 등 외부 연동 가능
    4.  **디지털 피규어 진열장:** AI 이미지 생성 API 활용, 개인 컬렉션 저장/관리

---

### 3. 기술 스택 및 구조

* **주요 언어:** Node.js (TypeScript)
* **Discord API:** discord.js v14 이상, Interaction API 적극 활용
* **AI API:** OpenAI, Stability AI 등 (환경변수로 관리)
* **데이터베이스:** MongoDB (mongoose), PostgreSQL (typeorm/prisma) 등
* **환경 변수 관리:** dotenv, zod로 검증
* **모듈화 구조:**
    - src/bot/ : Discord 봇 및 이벤트
    - src/ai/ : AI 캐릭터 로직 및 API 연동
    - src/db/ : DB 모델 및 데이터 관리
    - src/ui/ : Discord 내 UI 컴포넌트 핸들러
    - src/utils/ : 공통 유틸리티, zod 스키마 등
* **에러/로그 관리:** winston, pino 등
* **테스트:** jest 등

---

### 4. 환경 변수 예시 (.env)

```
DISCORD_TOKEN=your_discord_token
AI_API_KEY=dummy_ai_api_key
DB_URL=mongodb://localhost:27017/discordapp
```

환경 변수는 zod로 검증하여 타입 안전성 확보

---

### 5. 데이터 예시 및 스키마

**AI 캐릭터 예시:**
```json
{
  "name": "Mika",
  "personality": "friendly",
  "appearance": "anime girl, blue hair",
  "memory": []
}
```

**DB 스키마 예시 (MongoDB):**
```json
{
  "userId": "123456789",
  "characters": [
    {
      "name": "Mika",
      "appearance": "blue hair",
      "figures": ["figure1.png", "figure2.png"]
    }
  ]
}
```

---

### 6. Discord 커맨드/이벤트 예시

- /create-character
- /show-figure
- /customize-character
- onMessage, onInteraction, onReady 등

---

### 7. UI 및 배포 전략

* **UI:** Discord 내장 컴포넌트(버튼, 모달, 드롭다운 등)만 사용
* **배포:** Docker, GitHub Actions 등 CI/CD 적용 가능
* **Discord 권한:** Send Messages, Manage Messages, Use Slash Commands 등

---

### 8. 개발 전략 및 구조적 특징

* **모듈화/독립성:** 각 기능별로 명확한 책임과 목표, 단일 책임 원칙(SRP) 적용
* **인터페이스/타입:** zod로 모든 데이터 구조 검증, 타입 안전성 강화
* **에러 핸들링:** try/catch, 모듈별 로깅
* **환경 변수만 교체하면 바로 운영 가능**
* **확장성:** 웹 대시보드 등 추가 기능은 별도 모듈로 확장 가능

---

### 9. 추가 고려사항

* AI API/DB 등 외부 서비스 연결 시 환경 변수만 교체
* 라이선스, 개인정보 보호, Discord 정책 등 법적/운영적 사항 검토
* 실제 배포 전, Discord 앱 권한 및 인증, 보안 정책 확인

---

### 10. 요약

보편적이고 견고한 구조, zod 기반 데이터 검증, 환경 변수 분리로 실제 값만 교체하면 바로 운영 가능한 Discord 확장 앱 프로젝트.

**추가 안내:**
- 본 문서의 구조와 예시, 그리고 Node.js/TypeScript, discord.js, dotenv, zod, mongoose 등 널리 쓰이는 보편적 설정만으로도 실제 실행 가능한 최소 기능의 앱 개발이 가능합니다.
- 특별한 커스텀 설정 없이, 문서에 제시된 폴더 구조와 환경 변수 예시, 데이터 스키마, 커맨드/이벤트 예시를 따라가면 바로 동작하는 Discord 봇을 만들 수 있습니다.
- 단, 실제 서비스 운영, 확장, 보안, 배포(Docker, CI/CD 등)는 프로젝트 상황에 따라 추가 설정이 필요할 수 있습니다.
- 협업자 및 외부 개발자는 본 문서만 참고해도 기본적인 개발 및 실행이 가능합니다.