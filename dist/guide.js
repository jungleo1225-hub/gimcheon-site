'use strict';
const topics={
change:['새 폰, 이렇게 비교해보세요',['현재 모델에서 아쉬운 점과 원하는 기능을 정리해요.','기기 할부금과 월 요금, 할인 조건을 나누어 비교해요.','관심 모델의 용량·색상은 방문 전 재고를 문의해요.'],'휴대폰 교체 상담을 원합니다. 현재 모델과 예산을 기준으로 기기값, 월 요금, 할인 조건을 함께 비교하고 싶습니다.'],
move:['쓰던 폰 그대로, 조건부터 확인해요',['현재 통신사와 약정 만료일을 확인해요.','지금 기기의 SKT 사용 가능 여부를 상담해요.','이동 혜택과 가족결합, 기존 통신사 해지 비용을 함께 비교해요.'],'쓰던 휴대폰을 유지하면서 SKT 번호이동을 상담하고 싶습니다. 기기 사용 가능 여부, 기존 약정, 이동 혜택과 가족결합 조건을 확인해 주세요.'],
family:['한 사람보다, 가족 전체를 봐요',['가족이 쓰는 통신사와 회선 수를 정리해요.','집 인터넷의 통신사와 현재 결합 여부를 확인해요.','결합 변경 전후 가족 전체 요금을 비교해요.'],'가족 통신비 점검을 원합니다. 가족 휴대폰과 인터넷의 결합 상태를 확인하고 변경 전후 요금을 비교하고 싶습니다.'],
parents:['부모님이 편하게 쓰시는 게 먼저예요',['전화·문자·영상통화 등 주로 쓰시는 기능을 알려주세요.','화면과 글자 크기, 무게와 조작 편의를 비교해요.','실제 사용량에 맞는 요금제와 데이터 이전을 상담해요.'],'부모님 휴대폰 구매 상담을 원합니다. 사용하기 편한 모델과 실제 사용량에 맞는 요금제, 데이터 이전 가능 범위를 안내받고 싶습니다.'],
internet:['설치부터 결합까지 한 번에 확인해요',['인터넷·TV 약정 만료일과 월 요금을 확인해요.','설치 가능 여부와 원하는 설치일을 매장에 문의해요.','휴대폰 결합 후 요금, 설치비와 혜택 조건을 비교해요.'],'인터넷·IPTV 가입 상담을 원합니다. 설치 가능 여부와 일정, 월 요금, 설치비, 휴대폰 결합 및 혜택 조건을 확인하고 싶습니다.'],
keep:['불편한 점부터 이야기해주세요',['배터리, 저장공간, 속도 등 불편한 점을 정리해요.','현재 요금제와 사용량도 같이 확인해요.','계속 사용할 때와 교체할 때의 비용을 비교해요. 수리 진단은 서비스센터 확인이 필요할 수 있어요.'],'현재 휴대폰을 더 사용할지 교체할지 상담하고 싶습니다. 사용 중 불편한 점, 요금제와 교체 비용을 함께 점검받고 싶습니다.']
};
function selectTopic(key){const t=topics[key];if(!t)return;
document.querySelectorAll('.choice').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===key)));
const area=document.getElementById('recommendation');area.replaceChildren();
const title=document.createElement('h3');title.textContent=t[0];const ul=document.createElement('ul');
t[1].forEach(text=>{const li=document.createElement('li');li.textContent=text;ul.append(li);});area.append(title,ul);
document.getElementById('memo').value=t[2];document.getElementById('copy-status').textContent='이 선택은 저장되거나 매장에 전송되지 않습니다';}
document.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>selectTopic(b.dataset.topic)));
document.getElementById('copy').addEventListener('click',async()=>{const memo=document.getElementById('memo');const status=document.getElementById('copy-status');
try{await navigator.clipboard.writeText(memo.value);status.textContent='복사했어요. 공식 예약 화면의 고객 메모에 붙여넣어 주세요.';}catch{memo.focus();memo.select();status.textContent='선택된 메모를 길게 눌러 직접 복사해 주세요.';}});
selectTopic('change');


// Only fixed action labels are sent to analytics.
function trackStoreAction(action){
  if(typeof window.gtag==='function')window.gtag('event','store_action',{action});
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a');
  if(!link)return;
  const href=link.getAttribute('href')||'';
  let action='';
  if(href==='#s26-sale')action='s26_details_open';
  else if(href==='#iphone-sale')action='iphone_details_open';
  else if(href.startsWith('tel:'))action='phone_click';
  else if(href==='http://pf.kakao.com/_xhCxcLG/chat')action='kakao_chat_click';
  else if(href.startsWith('https://talk.naver.com/'))action='naver_talk_click';
  else if(href.includes('tworldfriends.co.kr/')&&href.endsWith('/schedule'))action='consultation_booking_click';
  if(action)trackStoreAction(action);
});


// Animate each accent once on entry; all content stays visible without JavaScript.
(()=>{
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const accents=[];
  const register=(selector,className,stagger=0)=>{
    document.querySelectorAll(selector).forEach((element,index)=>{
      element.classList.add(className);
      element.style.setProperty('--arrival-delay',`${index*stagger}ms`);
      accents.push(element);
    });
  };
  register('.dec-offer, .dec-benefit','motion-photo',90);
  register('.dec-price','motion-price',110);
  register('.mobile-bar .kakao','motion-chat');
  const revealAll=()=>accents.forEach(element=>element.classList.add('in-view'));
  if(preference.matches||!('IntersectionObserver' in window)){revealAll();return;}
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  },{threshold:.15});
  accents.forEach(element=>observer.observe(element));
  preference.addEventListener('change',event=>{
    if(event.matches){observer.disconnect();revealAll();}
  });
})();
