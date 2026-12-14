# INARI — GitHub Pages 게시 파일

이 폴더 **안의 파일들**을 GitHub 저장소 최상위에 커밋하세요. index.html과 리소스팩 ZIP은 같은 폴더에 있어야 합니다. 전체 ZIP 파일 자체를 업로드하는 것이 아니라 압축을 풀어 내용을 올립니다.

1. GitHub 저장소 → Settings → Pages.
2. Source를 Deploy from a branch로 선택.
3. 업로드한 브랜치(보통 main), 폴더 /(root) → Save.
4. 배포 완료 후 Pages의 Visit site로 접속.
5. 페이지에서 「설정 복사」를 누르고 plugins/Inari/config.yml의 resource-pack 블록을 교체.
6. Inari 0.8.13으로 서버를 시작하고 /inari reload 실행.

`server.properties`의 `require-resource-pack=false`를 유지하세요. 플러그인이 선택형 팩을 안내합니다. 플레이어가 거부해도 접속이 유지됩니다.

리소스팩 URL은 ZIP을 직접 내려받아야 합니다. github.com의 파일 보기 화면 URL이나 index.html 주소를 넣지 마세요. 이 페이지가 실제 ZIP URL과 SHA-1을 만들어줍니다.

Pages는 공개 HTTPS로 제공되므로 서버에 접속한 사람은 다운로드할 수 있습니다. 이 폴더에는 서버 비밀번호·주소·설정 파일 원본을 넣지 마세요.

ZIP 내용이 바뀌면 새 ZIP의 SHA-1도 바뀝니다. 파일과 pack-info.json, 플러그인 설정을 함께 갱신하세요. 이번 ZIP은 Minecraft Java 26.3 (리소스 포맷 97.1) 전용입니다.

팩 외형은 사용자 제공 이미지를 참고해 재현한 비공식 팬 제작물입니다. 원본 게임 데이터 추출본이 아닙니다.
