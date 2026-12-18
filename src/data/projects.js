// 프로젝트 정보
export const projects = [
  {
    "id": "ai-sre",
    "videos": [
      {
        "title": "DR Failover (서울 → 도쿄)",
        "url": "https://www.youtube.com/watch?v=AlXaMUZ9_as"
      },
      {
        "title": "DR Failback (도쿄 → 서울)",
        "url": "https://youtu.be/3h2EhsX2h70"
      },
      {
        "title": "AI-SRE Console 시연",
        "url": "https://youtu.be/tkKEKcThOqg"
      },
      {
        "title": "Dashboard 시연",
        "url": "https://youtu.be/-wnL1JUMVEE"
      }
    ],
    "title": "AI-SRE Console",
    "subtitle": "클라우드 인프라 실시간 모니터링 및 운영 자동화 플랫폼",
    "period": "2026.04 — 2026.07",
    "team": "6명",
    "role": "Terraform 기반 AWS 멀티 리전 인프라 구축 및 DR 운영 자동화",
    "tags": [
      "AWS",
      "Terraform",
      "GitHub Actions",
      "EKS",
      "Cloudflare",
      "Prometheus",
      "Grafana",
      "Docker",
      "Python",
      "React"
    ],
    "image": "ai-sre-architecture.png",
    "intro": "서울·도쿄 AWS 멀티 리전 인프라를 Terraform으로 관리하고, 장애 발생 시 DNS 전환과 서비스 복구 검증을 자동화한 클라우드 운영 플랫폼입니다.",
    "tasks": [
      "Terraform으로 VPC, EKS, ALB, RDS 인프라 구성",
      "GitHub Actions 운영 및 DR Workflow 구현",
      "Terraform Output 기반 Cluster Name, IAM Role, ALB DNS, RDS Endpoint 자동 조회",
      "Cloudflare DNS Failover 및 DR Recovery Validation Workflow 구현",
      "인프라 미배포 환경에서 실행 건너뛰기 로직을 추가하여 불필요한 Workflow 실행 방지"
    ],
    "issues": [
      [
        "EKS 재생성 후 Kubernetes 리소스 유실",
        "도쿄 리전 EKS 클러스터를 재생성한 후 기존 애플리케이션의 Namespace, Deployment, Service, Ingress가 사라져 서비스가 중단되었습니다.",
        "기존에 사용하던 Kubernetes Manifest를 새 클러스터에 다시 적용해 애플리케이션을 재배포했습니다. AWS 인프라의 생성과 클러스터 내부 애플리케이션 배포는 별도로 관리해야 한다는 점을 운영 절차에 반영했습니다."
      ],
      [
        "EKS 재생성 후 kubeconfig 정보 불일치",
        "EKS 클러스터 재생성 이후 kubectl 명령으로 새 클러스터에 접근할 수 없었습니다.",
        "AWS CLI의 aws eks update-kubeconfig 명령으로 새 EKS 클러스터의 접속 정보를 갱신했습니다. 이후 재생성 작업에서는 kubeconfig 갱신을 먼저 확인하도록 절차를 정리했습니다."
      ],
      [
        "PostgreSQL Cross-Region Read Replica 생성 실패",
        "서울 Primary RDS를 바탕으로 도쿄 리전의 Read Replica를 생성하는 Terraform Apply 단계에서 오류가 발생했습니다.",
        "비밀번호 관리 방식을 직접 지정하는 방식으로 변경하고 충돌하는 설정을 제거했습니다. 또한 도쿄 리전에서 사용할 KMS Key를 명시해 Cross-Region 암호화 조건을 맞췄습니다."
      ],
      [
        "DR Health Check 요청에서 HTTP 403 발생",
        "DNS Failover 이후 복구 여부를 확인하는 Health Check 요청이 HTTP 403을 반환해 서비스 복구 검증과 RTO 측정이 어려웠습니다.",
        "Cloudflare부터 DNS, ALB, Ingress까지 요청 흐름을 순서대로 확인하고 /health 경로의 예외 규칙 및 로그를 추가해 원인 확인과 복구 검증이 가능하도록 개선했습니다."
      ]
    ],
    "results": [
      "Terraform 기반 AWS 멀티 리전(서울, 도쿄) 인프라 구축 및 IaC 기반 운영 환경 구성",
      "GitHub Actions 기반 Terraform Apply/Destroy, DR 검증, DNS Failover Workflow 자동화",
      "Terraform Output 기반 리소스 정보 자동 조회로 운영 Workflow의 수동 설정 및 하드코딩 의존성 감소",
      "Cloudflare DNS Failover 및 Health Check 기반 서비스 복구 검증과 RTO 측정 자동화",
      "사전 점검, DNS Failover, 서비스 복구 검증, Failback을 하나의 DR Test Workflow로 연결"
    ],
    "links": [
      [
        "Infrastructure Repository",
        "https://github.com/Final-Project-KT-cloud/ai-sre-infra"
      ],
      [
        "Console Repository",
        "https://github.com/Final-Project-KT-cloud/ai-sre-console"
      ]
    ]
  },
  {
    "id": "warm-standby",
    "videos": [
      {
        "title": "Warm Standby Hybrid Cloud 시연",
        "url": "https://www.youtube.com/watch?v=Bnn1jsPqxek"
      }
    ],
    "title": "Warm Standby 기반 Hybrid Cloud",
    "subtitle": "Terraform 기반 Hybrid Cloud Warm Standby DR 아키텍처 구축",
    "period": "2026.03 — 2026.04",
    "team": "6명",
    "role": "Terraform 기반 AWS 인프라 구성 및 관리, EKS Node Group 및 접근 권한 설정, ALB·Security Group 개선, GitHub Actions 및 Argo CD 배포 자동화, AWS DMS 연동 IAM 권한 설정",
    "tags": [
      "AWS",
      "Terraform",
      "EKS",
      "Route 53",
      "Argo CD",
      "GitHub Actions",
      "Ansible",
      "AWS DMS",
      "RDS",
      "Tailscale"
    ],
    "image": "architecture-normal.png",
    "images": [
      {
        "title": "정상 운영 (Active)",
        "src": "architecture-normal.png"
      },
      {
        "title": "장애 발생 (DR Failover)",
        "src": "architecture-dr.png"
      }
    ],
    "intro": "온프레미스와 AWS를 연계한 Hybrid Cloud Warm Standby DR 환경을 구축하고, Terraform 기반 인프라 관리 및 배포 자동화를 구현한 프로젝트입니다. 목표 RTO는 10분, RPO는 30초 이내로 설정했습니다.",
    "tasks": [
      "AWS S3 Backend 기반 Terraform State 관리",
      "온프레미스와 AWS 간 Warm Standby 환경 구축",
      "Route 53 및 Health Check 기반 Failover 구성",
      "AWS DMS 기반 데이터베이스 복제 구성",
      "Argo CD 기반 Kubernetes 애플리케이션 배포",
      "GitHub Actions 기반 인프라 구축 및 배포 자동화"
    ],
    "issues": [
      [
        "인프라 삭제 후 Target Group 잔존 문제",
        "Terraform Destroy 이후 일부 Target Group이 삭제되지 않고 남는 문제가 발생했습니다.",
        "잔존 Target Group 삭제 로직을 추가하고 Security Group 정리 범위를 개선했습니다."
      ],
      [
        "EKS Node Group 생성 오류",
        "EKS Node Group 생성 과정에서 오류가 발생했습니다.",
        "Terraform에서 AMI 유형을 명시하고 관련 인프라 설정을 수정했습니다."
      ],
      [
        "GitOps 기반 애플리케이션 배포 구조 개선",
        "GitHub Actions와 Argo CD에서 애플리케이션 배포를 중복 관리하고 있었습니다.",
        "GitHub Actions의 애플리케이션 직접 배포 로직을 제거하고 Argo CD 중심의 배포 구조로 정리했습니다."
      ]
    ],
    "results": [
      "AWS 인프라를 코드 기반으로 구성하고 관리하는 IaC 환경 구축",
      "온프레미스 장애 시 AWS로 서비스 트래픽을 전환하는 환경 구성",
      "GitOps 기반 Kubernetes 애플리케이션 자동 동기화 및 배포 환경 구현",
      "EKS, ALB, IAM 관련 설정 개선 및 인프라 운영 자동화 경험 확보",
      "목표 RTO/RPO를 고려한 재해 복구 환경 구축 참여"
    ],
    "links": [
      [
        "Infrastructure Repository",
        "https://github.com/Samsisekki/Infra_terraform"
      ]
    ]
  },
  {
    "id": "k3s",
    "videos": [
      {
        "title": "Terraform 기반 AWS 인프라 구축 및 환경 구성",
        "url": "https://youtu.be/Y09y9DsHU0Q"
      },
      {
        "title": "Docker 이미지 변경 및 K3s 자동 배포",
        "url": "https://youtu.be/r1qkYslJg9o"
      }
    ],
    "title": "AWS K3s Infrastructure Project",
    "subtitle": "Terraform · Ansible · GitHub Actions 자동화",
    "period": "2026.01 — 2026.03",
    "team": "5명",
    "role": "GitHub Actions 기반 CI/CD 파이프라인 구축 및 배포 자동화",
    "tags": [
      "AWS",
      "K3s",
      "Docker",
      "Terraform",
      "Ansible",
      "Git",
      "GitHub Actions"
    ],
    "image": "k3s-architecture.png",
    "intro": "AWS 기반 K3s 환경에서 Git Push부터 Docker 이미지 빌드, 이미지 등록 및 Private Subnet 배포까지 자동화한 프로젝트입니다.",
    "tasks": [
      "Git Push 이벤트 기반 CI/CD Workflow 구현",
      "Docker 이미지 빌드 및 Docker Hub 자동 업로드",
      "Self-hosted Runner를 통한 Private Subnet K3s 노드 배포",
      "GitHub Actions와 Ansible을 연계한 자동 프로비저닝",
      "Bastion Host를 통한 Private K3s Cluster 원격 배포"
    ],
    "issues": [
      [
        "GitHub Actions에서 Ansible Playbook 경로 오류",
        "Self-hosted Runner에서 CI/CD Workflow가 실행됐지만 Ansible Playbook 파일을 찾지 못해 배포가 실패했습니다.",
        "GitHub Actions의 working-directory와 Ansible Playbook 실행 경로를 저장소의 실제 파일 위치에 맞게 수정했습니다."
      ],
      [
        "Private Subnet K3s 서버 접근 제한",
        "GitHub Hosted Runner에서 Private Subnet의 K3s Master 및 Worker 노드에 직접 접근할 수 없어 자동 배포가 진행되지 않았습니다.",
        "Public Subnet의 Bastion Host에 Self-hosted Runner를 구성하고, 해당 Runner에서 Ansible을 실행해 Private Subnet의 K3s 노드로 배포하도록 경로를 변경했습니다."
      ]
    ],
    "results": [
      "GitHub Actions 기반 CI/CD Pipeline 구축 및 반복적인 빌드·배포 자동화",
      "Self-hosted Runner 기반 Private Subnet 자동 배포 구현",
      "Docker 이미지 빌드 및 Docker Hub 기반 배포 자동화",
      "GitHub Actions와 Ansible 연계 자동 프로비저닝",
      "K3s 기반 Kubernetes 운영 환경 구축 및 컨테이너 운영 경험 확보"
    ],
    "links": [
      [
        "Terraform Repository",
        "https://github.com/KT-Cloud-2nd-Team5/aws-k8s-terraform-4weeks"
      ],
      [
        "Ansible Repository",
        "https://github.com/KT-Cloud-2nd-Team5/aws-k8s-ansible-4weeks"
      ]
    ]
  },
  {
    "id": "dur",
    "title": "DUR API 기반 복약 관리 애플리케이션",
    "subtitle": "공공데이터 기반 복약 정보 애플리케이션",
    "period": "2025.06 — 2025.11",
    "team": "팀 프로젝트",
    "role": "DUR API 연동 및 React Native 기반 프론트엔드 개발, 복약 정보 조회 기능 개발 및 논문 작성 참여",
    "tags": [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express",
      "Python",
      "OpenCV",
      "Docker",
      "MySQL",
      "React Native",
      "DUR API"
    ],
    "image": "dur-architecture.png",
    "intro": "공공데이터 DUR API를 활용해 의약품 정보를 조회하고 사용자의 복약 이력을 관리할 수 있도록 구현한 애플리케이션입니다.",
    "tasks": [
      "DUR API 기반 의약품 정보 조회",
      "사용자 복약 이력 조회 기능 구현",
      "REST API 연동",
      "MySQL 데이터 저장 및 조회 구현",
      "React Native 기반 화면 구현"
    ],
    "issues": [],
    "results": [
      "한신대학교 AI/SW 캡스톤디자인 장려상 (2025.11)",
      "한국디지털콘텐츠학회 대학생 논문경진대회 동상 (2025.07)",
      "공공데이터 API와 사용자 화면, 백엔드 기능 연동"
    ],
    "videos": [
      {
        "title": "DUR 복약 관리 애플리케이션 시연",
        "url": "https://youtu.be/1nsi5mLB4s0"
      }
    ],
    "links": [
      [
        "GitHub Repository",
        "https://github.com/medi-talk/Medi_Talk_application.git"
      ]
    ]
  },
  {
    "id": "issueflow-ai",
    "category": "mini",
    "filters": [
      "app",
      "automation"
    ],
    "title": "IssueFlow AI",
    "subtitle": "AI 기반 GitHub 이슈 관리 및 업무 자동화 플랫폼",
    "period": "2026.11",
    "team": "1명 (개인 프로젝트)",
    "role": "서비스 기획, 시스템 아키텍처 설계, 프론트엔드 및 백엔드 개발, AI 기능 구현",
    "tags": [
      "Python",
      "Flask",
      "LangChain",
      "OpenAI API",
      "GitHub REST API",
      "HTML",
      "CSS",
      "JavaScript",
      "Pydantic",
      "SQLite",
      "Neon PostgreSQL",
      "Discord Webhook",
      "Vercel"
    ],
    "image": "issueflow-architecture.png",
    "intro": "GitHub 이슈의 반복적인 분류와 관리 작업을 개선하기 위해 개발한 서비스입니다. AI 분석과 GitHub 변경을 분리하고 사용자가 승인한 라벨과 댓글만 반영하도록 설계했습니다. Vercel과 Neon PostgreSQL을 활용한 배포 경험이 있으며, 현재 공개 배포는 종료하고 로컬 SQLite 환경에서 시연합니다.",
    "tasks": [
      "GitHub App OAuth 인증 및 설치·저장소 접근 권한 확인",
      "저장소 생성 및 이슈 생성, 수정, 닫기, 다시 열기, 댓글 관리",
      "검색·필터·정렬, 담당자·우선순위 관리, 칸반 및 일괄 작업",
      "LangChain과 Pydantic을 활용한 GPT 구조화 분석: 유형, 우선순위, 요약, 추정 원인 및 해결 방향",
      "사용자 승인 기반 라벨 및 AI 댓글 반영, 성공·부분 성공·실패 이력 관리",
      "GitHub 반영 성공 후 선택적 Discord Webhook 알림 및 실패 재시도",
      "Fernet 암호화 및 GitHub 사용자 ID 기반 설정·분석 이력 분리",
      "로컬 SQLite와 Vercel 배포용 Neon PostgreSQL 환경 분리"
    ],
    "results": [
      "GitHub 이슈 생성, 수정, 닫기, 다시 열기 및 칸반 보드를 통한 통합 관리 환경 구현",
      "LangChain 및 OpenAI API를 활용한 이슈 분석 자동화 구현",
      "사용자 승인 이후에만 라벨과 댓글을 반영하는 업무 자동화 환경 구축",
      "사용자별 데이터 분리 및 AI 분석 댓글 중복 등록 방지",
      "Discord 알림 및 실패 재시도 구현, Python unittest 및 Mock 기반 테스트 45건 통과",
      "Vercel·Neon PostgreSQL 배포 환경 구성 및 로컬 SQLite 시연 환경 검증"
    ],
    "videos": [
      {
        "title": "IssueFlow AI 전체 기능 시연 (5분 11초)",
        "url": "https://youtu.be/-7l6Vuy_u2w"
      }
    ],
    "videoIntro": "실제 GitHub 이슈 관리, AI 분석 결과 및 Discord 알림을 확인할 수 있는 시연 영상입니다.",
    "embedVideo": false,
    "repository": "https://github.com/Kim-Ki-yeol/IssueFlow-AI"
  }
];
