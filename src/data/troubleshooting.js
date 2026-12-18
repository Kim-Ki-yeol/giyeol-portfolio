// 프로젝트의 문제, 원인, 해결 및 결과를 정리했습니다.
export const troubleshooting = {
  "issueflow-ai": [
    {
      "title": "GitHub App 저장소 접근 권한 오류 (HTTP 403)",
      "problem": "GitHub 로그인 이후 저장소 및 이슈 조회 과정에서 HTTP 403 오류가 발생했습니다.",
      "cause": "GitHub App 설치 상태 및 저장소 접근 권한이 올바르게 설정되지 않았습니다.",
      "solution": "GitHub App 설치 여부와 저장소 접근 권한을 확인하고 인증 및 API 요청 로직을 개선했습니다.",
      "result": "사용자에게 접근 권한이 부여된 저장소와 이슈를 정상적으로 조회할 수 있도록 개선했습니다.",
      "lesson": "사용자 인증과 리소스 접근 권한을 별도로 확인해야 합니다."
    },
    {
      "title": "GitHub OAuth Callback URI 불일치",
      "problem": "GitHub OAuth 로그인 과정에서 인증 요청이 정상적으로 완료되지 않았습니다.",
      "cause": "GitHub App에 등록된 Callback URI와 애플리케이션의 인증 요청 경로가 일치하지 않았습니다.",
      "solution": "로컬 및 Vercel 배포 환경의 Callback URI 설정을 확인하고 인증 경로를 일치시켰습니다.",
      "result": "GitHub OAuth 인증 및 사용자 로그인 기능을 정상화했습니다.",
      "lesson": "OAuth 인증 요청과 토큰 교환의 Redirect URI 일관성이 중요합니다."
    },
    {
      "title": "AI 분석 댓글 중복 등록 문제",
      "problem": "동일한 이슈에 AI 분석 결과를 반복 반영할 경우 분석 댓글이 중복 등록되는 문제가 발생했습니다.",
      "cause": "기존에 등록된 AI 분석 댓글을 구분하지 않고 새로운 댓글을 생성하는 구조였습니다.",
      "solution": "기존 관리 댓글을 식별하고, 댓글이 존재하면 수정하고 존재하지 않으면 생성하는 Upsert 로직을 구현했습니다.",
      "result": "AI 분석 댓글의 중복 등록을 방지하고 반복적인 분석 결과 반영이 가능하도록 개선했습니다.",
      "lesson": "반복적으로 실행되는 작업에서 중복 반영을 방지하는 로직이 중요합니다."
    }
  ],
  "ai-sre": [
    {
      "title": "EKS 재생성 후 Kubernetes 리소스 유실",
      "problem": "도쿄 리전 EKS 클러스터를 재생성한 후 기존 애플리케이션의 Namespace, Deployment, Service, Ingress가 사라져 서비스가 중단되었습니다.",
      "cause": "Terraform으로 관리하던 대상은 주로 AWS 인프라 리소스였고, Kubernetes 클러스터 내부의 애플리케이션 리소스는 별도의 배포 범위에 있었습니다. 클러스터를 교체하면서 내부 리소스가 함께 초기화되었습니다.",
      "solution": "기존에 사용하던 Kubernetes Manifest를 새 클러스터에 다시 적용해 애플리케이션을 재배포했습니다. AWS 인프라의 생성과 클러스터 내부 애플리케이션 배포는 별도로 관리해야 한다는 점을 운영 절차에 반영했습니다.",
      "result": "애플리케이션 서비스를 복구했으며, 인프라 재생성 시 Kubernetes 리소스를 다시 배포해야 한다는 복구 절차를 정리했습니다.",
      "lesson": "IaC가 관리하는 리소스 범위를 명확히 정의하고, 클러스터 재생성 후 애플리케이션 복구까지 고려해야 합니다."
    },
    {
      "title": "EKS 재생성 후 kubeconfig 정보 불일치",
      "problem": "EKS 클러스터 재생성 이후 kubectl 명령으로 새 클러스터에 접근할 수 없었습니다.",
      "cause": "로컬 kubeconfig에 삭제된 EKS 클러스터의 API Endpoint 정보가 남아 있어 새 클러스터 연결 정보와 일치하지 않았습니다.",
      "solution": "AWS CLI의 aws eks update-kubeconfig 명령으로 새 EKS 클러스터의 접속 정보를 갱신했습니다. 이후 재생성 작업에서는 kubeconfig 갱신을 먼저 확인하도록 절차를 정리했습니다.",
      "result": "kubectl을 통한 클러스터 접근을 정상화했습니다.",
      "lesson": "클러스터를 다시 만들면 인프라 리소스뿐 아니라 운영 도구의 연결 설정도 갱신해야 합니다.",
      "command": "aws eks update-kubeconfig --region <AWS_REGION> --name <CLUSTER_NAME>"
    },
    {
      "title": "PostgreSQL Cross-Region Read Replica 생성 실패",
      "problem": "서울 Primary RDS를 바탕으로 도쿄 리전의 Read Replica를 생성하는 Terraform Apply 단계에서 오류가 발생했습니다.",
      "cause": "Secrets Manager 자동 비밀번호 관리 방식의 제약, Terraform Provider 설정 간 충돌, 대상 리전의 KMS Key 미지정이 복합적으로 영향을 주었습니다.",
      "solution": "비밀번호 관리 방식을 직접 지정하는 방식으로 변경하고 충돌하는 설정을 제거했습니다. 또한 도쿄 리전에서 사용할 KMS Key를 명시해 Cross-Region 암호화 조건을 맞췄습니다.",
      "result": "Read Replica 생성에 필요한 인증·암호화 조건을 충족하는 인프라 구성을 완료했습니다.",
      "lesson": "멀티 리전 데이터베이스는 소스와 대상 리전의 Provider 및 KMS 설정을 함께 점검해야 합니다."
    },
    {
      "title": "DR Health Check 요청에서 HTTP 403 발생",
      "problem": "DNS Failover 이후 복구 여부를 확인하는 Health Check 요청이 HTTP 403을 반환해 서비스 복구 검증과 RTO 측정이 어려웠습니다.",
      "cause": "초기에는 Cloudflare WAF 차단을 의심했지만 Security Events에서 차단 기록이 확인되지 않았습니다. 따라서 Cloudflare, DNS, ALB, Ingress로 이어지는 요청 경로를 단계별로 점검해야 했습니다.",
      "solution": "Cloudflare부터 DNS, ALB, Ingress까지 요청 흐름을 순서대로 확인하고 /health 경로의 예외 규칙 및 로그를 추가해 원인 확인과 복구 검증이 가능하도록 개선했습니다.",
      "result": "DR 복구 검증 및 RTO 측정 로직을 개선하고, 로그를 통해 문제가 발생한 구간을 확인할 수 있도록 구성했습니다.",
      "lesson": "403 응답만으로 WAF를 원인으로 단정하지 않고, 실제 요청이 통과하는 계층을 나눠 확인해야 합니다."
    }
  ],
  "warm-standby": [
    {
      "title": "인프라 삭제 후 Target Group 잔존 문제",
      "problem": "Terraform Destroy 이후 일부 Target Group이 삭제되지 않고 남는 문제가 발생했습니다.",
      "cause": "Kubernetes 및 ALB 관련 리소스가 인프라 삭제 과정에서 함께 정리되지 않았습니다.",
      "solution": "잔존 Target Group 삭제 로직을 추가하고 Security Group 정리 범위를 개선했습니다.",
      "result": "인프라 삭제 과정에서 잔존 리소스를 정리할 수 있도록 개선했습니다.",
      "lesson": "인프라 삭제 시 외부 컨트롤러가 생성한 리소스와 의존 관계를 함께 확인해야 합니다."
    },
    {
      "title": "EKS Node Group 생성 오류",
      "problem": "EKS Node Group 생성 과정에서 오류가 발생했습니다.",
      "cause": "Node Group의 AMI 호환성 문제를 확인했습니다.",
      "solution": "Terraform에서 AMI 유형을 명시하고 관련 인프라 설정을 수정했습니다.",
      "result": "EKS Node Group 생성 오류에 대응하도록 인프라 구성을 개선했습니다.",
      "lesson": "노드 그룹의 AMI 유형과 관련 설정의 호환성을 확인해야 합니다."
    },
    {
      "title": "GitOps 기반 애플리케이션 배포 구조 개선",
      "problem": "GitHub Actions와 Argo CD에서 애플리케이션 배포를 중복 관리하고 있었습니다.",
      "cause": "직접 배포 방식과 GitOps 기반 배포 방식이 함께 구성되어 있었습니다.",
      "solution": "GitHub Actions의 애플리케이션 직접 배포 로직을 제거하고 Argo CD 중심의 배포 구조로 정리했습니다.",
      "result": "애플리케이션 배포 방식과 관리 주체를 일원화했습니다.",
      "lesson": "CI와 GitOps 배포의 책임 범위를 명확하게 분리하는 것이 중요합니다."
    }
  ],
  "k3s": [
    {
      "title": "GitHub Actions에서 Ansible Playbook 경로 오류",
      "problem": "Self-hosted Runner에서 CI/CD Workflow가 실행됐지만 Ansible Playbook 파일을 찾지 못해 배포가 실패했습니다.",
      "cause": "Runner의 기본 Working Directory와 Workflow에서 참조하는 Playbook 경로가 실제 저장소 디렉터리 구조와 일치하지 않았습니다.",
      "solution": "GitHub Actions의 working-directory와 Ansible Playbook 실행 경로를 저장소의 실제 파일 위치에 맞게 수정했습니다.",
      "result": "GitHub Actions와 Ansible을 연계한 K3s 자동 배포 Workflow가 정상 실행되도록 수정했습니다.",
      "lesson": "Self-hosted Runner에서는 실행 위치와 파일 경로를 명시적으로 확인해야 합니다."
    },
    {
      "title": "Private Subnet K3s 서버 접근 제한",
      "problem": "GitHub Hosted Runner에서 Private Subnet의 K3s Master 및 Worker 노드에 직접 접근할 수 없어 자동 배포가 진행되지 않았습니다.",
      "cause": "Private Subnet의 서버는 외부 인터넷에서 직접 접근할 수 없으므로 내부 네트워크에 접근할 수 있는 배포 실행 지점이 필요했습니다.",
      "solution": "Public Subnet의 Bastion Host에 Self-hosted Runner를 구성하고, 해당 Runner에서 Ansible을 실행해 Private Subnet의 K3s 노드로 배포하도록 경로를 변경했습니다.",
      "result": "Private 서버를 외부에 직접 노출하지 않으면서 GitHub Actions 기반 자동 배포를 구현했습니다.",
      "lesson": "배포 파이프라인을 설계할 때 네트워크 경계와 실행 주체의 위치를 함께 고려해야 합니다."
    }
  ]
};
