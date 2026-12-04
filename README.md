1. 개선 목적
   기존 포트폴리오는 html에 경력과 프로젝트 정보를 직접 작성하는 방식이었다.
   이런 방식은 새로운 컨텐츠를 추가할 때마다 html 구조를 수정해야 하고, 컨텐츠를 검색하거나 분류할 수 없다는 한계가 있었다.
   이를 개선하기 위해 javascript의 객체 지향 프로그래밍을 활용하여 경력과 프로젝트 정보를 객체로 관리하고,
   검색 및 카테고리 필터 기능을 구현했다.
   기존 포트폴리오의 디자인과 컨텐츠는 최대한 유지하고 내부 구조와 사용자 편의성을 개선했다.
   
2. 개선 전후 비교
   - 컨텐츠 관리: html에 직접 작성 -> javascript 객체로 관리
   - 화면 표시: 정적 html -> 객체 데이터를 기반으로 동적 생성
   - 컨텐츠 탐색: 전체 목록 표시 -> 검색 및 카테고리 필터
   - 항목 추가: html 구조 수정 -> 객체 데이터 추가
   - 데이터 검증: 별도 검증 x -> 제목 및 카테고리 검증
     
   - [개선 전 포트폴리오](https://yujin1im.github.io/my-portfolio/)
   - [개선 전 Repository](https://github.com/Yujin1im/my-portfolio)
   - [개선 후 포트폴리오](https://yujin1im.github.io/my-portfolio-2/)
   - [개선 후 커밋 기록](https://github.com/Yujin1im/my-portfolio-2/commits/main/)

   * 작업 시작 전 기존 html 코드를 첫번째 커밋으로 보관하여 개선 전후 코드를 비교할 수 있도록 했다.

3. 주요 객체의 역할과 협력
   PortfolioItem
   개별 경력이나 프로젝트의 제목, 카테고리, 설명을 관리하는 클래스
   생성자에서 제목과 카테고리의 유효성을 검사하고, matches() 메서드를 통해 해당 항목이 검색 조건에 일치하는지 판단한다.
   PortfolioManager
   전체 컨텐츠 목록과 현재 검색 조건을 관리하는 클래스
   add()를 통해 새 항목을 추가하고, setFilter()와 filter()를 통해 검색 조건에 맞는 목록을 반환한다.
   reset()은 검색 조건을 초기화한다.
   PortfolioView
   사용자의 입력을 처리하고 화면을 갱신하는 클래스
   검색창, 카테고리 선택창, 초기화 버튼의 이벤트를 처리하고, render()을 통해 검색 결과를 화면에 표시한다.

   객체 간 협력 과정
   사용자가 검색어를 입력하면 PortfolioView가 PortfolioManager에 검색 조건 변경을 요청한다.
   PortfolioManager는 각 PortfolioItem의 matches()를 호출 -> 조건에 맞는 항목을 선별한다.
   이후 PortfolioView가 반환된 목록을 바탕으로 화면과 결과 개수를 갱신한다.
   
4. 적용한 객체 지향 개념 및 주요 설계 설정
   [1] 캡슐화를 통한 데이터 및 상태 관리
   PortfolioItem과 PortfolioManager의 주요 필드를 private 필드(#)로 선언하여 외부에서 직접 변경할 수 없도록 했다.
   PortfolioItem은 생성 과정에서 빈 제목이나 허용되지 않은 카테고리를 검사한다.
   유효하지 않은 객체의 등록은 예외를 발생시켜 거부하고, 기존 목록은 변경하지 않는다.
   검색 과정에서는 원본 배열을 직접 수정하는 것이 아니라 filter()를 통해 새로운 배열을 반환하도록 하여 검색 조건을 초기화하면 기존 컨텐츠를 다시 표시할 수 있게 설계했다.
   [2] 책임 분리와 객체 간 협력
   개별 컨텐츠의 관리, 전체 목록 및 검색 조건의 관리, 화면 표시를 각각 다른 클래스에 할당했다.
   이를 통해 데이터 관리 방식과 화면 표시 방식이 서로 지나치게 의존하지 않도록 하였다.

   *이 기능에서는 객체 간 상속 관계가 필요하지 않다고 판단하여 상속 대신 객체 간 협력을 활용하였다.

5. 실행 방법
   Github pages 주소: https://yujin1im.github.io/my-portfolio-2/
   Experience & Projects 섹션에서 검색어를 입력하거나 카테고리를 선택해 원하는 콘텐츠를 확인할 수 있다. Reset 버튼을 누르면 검색 조건이 초기화된다.

6. 동작 확인 테스트
   | 확인 항목 | 입력 및 요청 조건 | 예상 결과 | 실제 확인 결과 |
   | --- | --- | --- | --- |
   | 초기 화면 | 페이지 접속 | 전체 항목 3개 표시 | 전체 항목 3개 표시 확인 |
   | 카테고리 필터 | Projects 선택 | 프로젝트 2개 표시 | 프로젝트 2개 표시 확인 |
   | 검색 기능 | game 입력 | 게임 프로젝트 1개 표시 | 게임 프로젝트 1개 표시 확인 |
   | 검색 결과 없음 | abcdef 입력 | 결과 없음 안내 및 0개 표시 | 안내 문구 및 0 results 표시 확인 |
   | 상태 유지 | Reset 버튼 클릭 | 검색 조건 초기화 및 전체 3개 표시 | 기존 항목 3개 복원 확인 |
   | 잘못된 등록 요청 | 빈 제목의 프로젝트 등록 | 오류 발생 및 기존 목록 유지 | 예외 발생 및 기존 항목 3개 유지 확인 |
   | 확장성 | 새로운 프로젝트 객체 추가 | HTML 수정 없이 4개 표시 | 새로운 항목 추가 및 4개 표시 확인 |
   <img width="1412" height="970" alt="image" src="https://github.com/user-attachments/assets/1024bfe1-a733-4366-a512-d3a07f296958" />
   
   <img width="1398" height="992" alt="image" src="https://github.com/user-attachments/assets/5a78559a-162c-418c-8844-f1eb8b233854" />
   
   <img width="1376" height="534" alt="image" src="https://github.com/user-attachments/assets/52a0027d-ee91-48ea-98a7-082e93813e97" />
   
   [빈 제목 등록 테스트]
   <img width="2858" height="1556" alt="image" src="https://github.com/user-attachments/assets/2040547e-448d-4bdd-ab78-d843399b5ab8" />
   
   [새로운 항목 추가 테스트]
   <img width="2850" height="1494" alt="image" src="https://github.com/user-attachments/assets/4f382b02-bb0c-411f-a45a-40a8d495c06f" />
   
7. 개선 방식의 이점과 한계
   기존 html에 컨텐츠를 직접 작성하는 방식보다 새로운 항목을 추가하거나 검색 기능을 수정하기 쉽다.
   데이터 검증과 화면 표시를 분리했기 때문에 코드의 유지보수성과 재사용성이 높아졌다.

   하지만 클래스와 객체 간의 관계를 설계해야 하므로 단순한 정적 페이지에 비해 초기 코드의 양과 복잡도가 증가한다.
   별도의 데이터베이스나 저장 기능을 사용하지 않으므로 실행 중 추가한 데이터는 페이지를 새로고침하면 사라지게 된다는 한계가 있다. 
   
8. 참고 자료 및 AI 활용
   - ChatGPT 모델을 코드 구현에 활용함.
   - 별도의 외부 코드 및 템플릿은 사용하지 않음.
  
     
