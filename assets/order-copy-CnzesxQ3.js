var e=typeof navigator>`u`?``:navigator.userAgent||``,t=[[`틱톡`,/musical_ly|Bytedance|TikTok|trill_/i],[`인스타그램`,/Instagram/i],[`스레드`,/Barcelona/i],[`페이스북`,/FBAN|FBAV|FB_IAB/i],[`카카오톡`,/KAKAOTALK/i],[`네이버`,/NAVER\(inapp/i],[`라인`,/ Line\//i]],n=/iPhone|iPad|iPod/i.test(e),r=/Android/i.test(e),i=(t.find(([,t])=>t.test(e))||[])[0]||null;function a(t=location.href){if(/KAKAOTALK/i.test(e))location.href=`kakaotalk://web/openExternal?url=${encodeURIComponent(t)}`;else if(/ Line\//i.test(e))location.href=t+(t.includes(`?`)?`&`:`?`)+`openExternalBrowser=1`;else if(r){let e=new URL(t);location.href=`intent://${e.host}${e.pathname}${e.search}${e.hash}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(t)};end`}else n?location.href=`x-safari-${t}`:window.open(t,`_blank`,`noopener`)}async function o(e){try{return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select(),t.setSelectionRange(0,e.length);let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}var s={title:`AI 직원 주문하기`,sub:`입금 후 주문 메일을 보내 주세요.
확인되면 메일로 파일을 보내 드려요.`,step1:`직원 고르기`,allLabel:`7명 전부 담기`,totalLabel:`결제할 금액`,pickHint:`한 명씩 눌러 담으세요. 여러 명도 돼요.`,emptyHint:`주문할 직원을 한 명 이상 골라 주세요.`,step2:`주문 정보 적기`,step3:`주문 전 확인하기`,nameLabel:`이름(입금자명)`,namePh:`홍길동`,nameHelp:`입금할 때도 같은 이름을 써 주세요.`,emailLabel:`파일 받을 이메일`,emailPh:`name@example.com`,emailHelp:`파일과 코스 페이지 링크를 이 주소로 보내 드려요.`,email2Label:`이메일 한 번 더 적기`,emailMismatch:`두 이메일 주소가 달라요. 다시 확인해 주세요.`,agree:{needs:`윈도우·맥 노트북이나 데스크톱이 필요해요.
휴대폰과 태블릿에선 쓸 수 없어요.
Claude Pro 이상 월 구독은 따로예요.
그림 직원은 유료 ChatGPT도 필요해요.`,refund:`파일을 보내기 전엔 전액 환불해 드려요.
디지털 상품이라 보낸 뒤엔 환불이 어려워요.`,age:`만 14세 이상이에요`,privacy:`개인정보 수집과 이용에 동의해요.`,privacyMore:`이름(입금자명)과 이메일을 받아요.
입금 확인, 파일 전달, 문의 답변에만 써요.
주문 메일을 보내면 제 메일함으로만 와요.
이 사이트에는 아무것도 저장하지 않아요.
거래 기록은 전자상거래법에 따라
5년간 보관해요.`},make:`주문 코드와 입금 계좌 보기`,missing:`고른 직원과 주문 정보, 동의 항목을 확인해 주세요.`,done:{title:`입금 후 메일 보내기`,sub:`아래 계좌로 입금한 뒤
주문 메일까지 보내 주세요.`,amount:`입금할 금액`,bank:`은행`,holder:`예금주`,number:`계좌번호`,copy:`계좌번호 복사`,copied:`복사했어요`,depositor:`입금자명은 「{name}」으로 적어 주세요.`,codeLabel:`주문 코드`,mailBtn:`주문 메일 열기`,mailHelp:`메일 앱에 주문 내용이 미리 적혀 있어요.
「보내기」를 눌러 주세요.
파일 받을 주소는 아래와 같아요.
{email}`,copyOrder:`주문 내용 복사`,after:`제가 직접 입금 내역을 확인해요.
고른 직원만 skill.zip에 담아 보내 드려요.`,lessonNote:`무료 코스 페이지 링크도 같은 메일에 담아 드려요.`},mail:{subject:`[딸깍 공장 주문] {code} {count}명`,body:`안녕하세요. 딸깍 공장 AI 직원을 주문해요.

주문 코드: {code}
고른 직원: {staff}
총 입금 금액: {price}원
입금자명: {name}
파일 받을 이메일: {email}
주문 시각: {time}

입금 확인 후 직원 파일과 설치 안내서, 무료 코스 페이지 링크를 보내 주세요.`},closed:{title:`결제 준비 중이에요`,sub:`지금은 틱톡 메시지로 사전 신청할 수 있어요.`,dm:`틱톡 메시지로 사전 신청하기`},legal:{title:`판매자 정보`,refundTitle:`환불과 주문 취소`,privacyTitle:`개인정보 수집과 이용`},back:`딸깍 공장으로 돌아가기`,terms:{title:`이용 조건`,items:[`파일을 보내기 전엔 전액 환불해 드려요. 디지털 상품이라 보낸 뒤엔 환불이 어려워요.`,`만 19세 미만이 보호자 동의 없이 결제했다면 받은 뒤에도 취소할 수 있어요.`]},inapp:{title:`{app} 안에선 주문 메일이 안 열려요`,sub:`먼저 브라우저에서 열고 주문해 주세요`,open:`Safari나 Chrome에서 열기`,manualIos:`오른쪽 위 ··· → 브라우저에서 열기`,manualAndroid:`오른쪽 위 ⋮ → 브라우저에서 열기`,copyLink:`이 페이지 주소 복사하기`,copied:`주소를 복사했어요`,doneTitle:`여기선 메일 앱이 안 열려요
직접 보내 주세요`,doneSteps:`주문 내용을 복사해 주세요
메일 앱에서 새 메일에 붙여넣고
아래 주소로 보내 주세요`,copyAddr:`받는 메일 주소 복사하기`},pay:{title:`입금 안내`,sub:`위에 표시된 금액을 아래 계좌로 보내 주세요.`,depositor:`입금자명은 주문서에 적은 이름 그대로 써 주세요.`,priceTitle:`직원별 금액`,allLabel:`7명 전부`,after:`입금을 확인한 날 안에 skill.zip 파일과 무료 코스 페이지 링크를 이메일로 보내 드려요.`,notYet:`아직 주문서를 안 냈다면`,formLink:`주문서 쓰기`,picked:`고르신 직원`,amount:`보내실 금액`,subNoPick:`주문서에서 고른 직원들의 합계 금액을 보내 주세요.`}};export{a,o as i,i as n,n as r,s as t};