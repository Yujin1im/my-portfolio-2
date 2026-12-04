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
   
5. 적용한 객체 지향 개념 및 주요 설계 설정
   [1] 캡슐화를 통한 데이터 및 상태 관리
   
