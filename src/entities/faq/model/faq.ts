/** 자주 묻는 질문. 답은 서비스 소개(entities/service)·급수 데이터(entities/hanja)·방침(entities/privacy-policy)에 있는 사실만 쓴다. 바뀌면 여기만 고친다. */
import { COMPANY } from '@entities/company';
import { DAEHAN_KIDS_HANJA_PRICING as P, findService } from '@entities/service';

const APP_URL = findService('daehan-kids-hanja')!.url!;

export interface FaqItem {
  question: string;
  /** 본문. 구조화 데이터(FAQPage)에도 이 글자 그대로 들어간다. */
  answer: string;
  /** 답 아래에 붙는 링크. 사이트 안 경로(to) 또는 바깥 주소(href). */
  link?: { label: string; to: string } | { label: string; href: string };
}

export const FAQ: FaqItem[] = [
  {
    question: '한자 급수 시험 8급은 몇 문제를 몇 분 안에 푸나요? 합격 점수는요?',
    answer:
      '8급과 7급은 25문항을 15분 안에 풀고, 6급·준5급·5급은 50문항을 25분 안에 풉니다. 모두 객관식이고 100점 만점에 70점 이상이면 합격입니다. 8급·7급은 문항당 4점이라 18문항, 6급·준5급·5급은 문항당 2점이라 35문항을 맞히면 됩니다. 대한 어린이 한자 앱의 모의고사는 이 문항 수와 제한 시간을 그대로 따릅니다.',
    link: { label: '급수별 시험 형식 보기', to: '/hanja/' },
  },
  {
    question: '한자 8급은 몇 글자를 외우나요? 7급·6급·준5급·5급은요?',
    answer:
      '8급은 30자, 7급은 50자(8급 30자에 새로 20자), 6급은 70자(새로 20자), 준5급은 100자(새로 30자), 5급은 250자(새로 150자)입니다. 급수가 오르면 아래 급수 한자가 그대로 시험 범위에 들어갑니다. 급수별 배정 한자의 훈·음, 획수, 뜻, 낱말은 이 사이트의 급수별 한자 페이지에서 볼 수 있습니다.',
    link: { label: '8급 배정 한자 30자 보기', to: '/hanja/8/' },
  },
  {
    question: '대한 어린이 한자는 무료인가요? 가격은 얼마인가요?',
    answer: `${P.freeLevel}은 전부 무료입니다. 7급·6급·준5급·5급은 ${P.freeInPaidLevels}가 무료이고, 나머지 플래시카드·유형별 연습·모의고사 2~10회는 "${P.unlockName}" 한 번 결제(${P.unlockPriceKrw.toLocaleString('ko-KR')}원)로 모두 열립니다. 구독이 아니라 한 번만 내면 됩니다. 결제 전에 보호자 확인(${P.parentalGate})이 있습니다.`,
    link: { label: '앱 소개 보기', to: '/#app' },
  },
  {
    question: '"대한 어린이 한자" 앱은 어디에서 설치하나요?',
    answer:
      '구글 플레이에서 설치할 수 있습니다. 안드로이드 휴대전화와 태블릿에서 구글 플레이를 열고 "대한 어린이 한자"를 검색하거나 아래 링크를 누르세요. 아이폰·아이패드용 앱은 아직 없습니다. 광고와 회원 가입이 없고 인터넷 없이 동작합니다.',
    link: { label: '구글 플레이에서 설치', href: APP_URL },
  },
  {
    question: '대한검정회 공식 앱인가요?',
    answer:
      '아니요. 대한 어린이 한자는 대한검정회 한자급수자격검정을 준비하기 위한 비공식 학습 앱이며, 대한검정회와 관련이 없습니다. 문항은 모두 자체 제작했습니다. 시험 접수, 일정, 최신 시험 시간은 대한검정회 공식 안내에서 확인하세요.',
  },
  {
    question: '광고나 회원 가입이 있나요? 개인정보는 어떻게 되나요?',
    answer:
      '회원 가입이 없습니다. 대한 어린이 한자 앱은 광고도 없고 개인정보를 수집하지 않으며, 유료 기능은 스토어 결제로 한 번만 삽니다. 이 웹사이트는 방문 통계 외에 방문자가 입력하는 개인정보를 받지 않습니다.',
    link: { label: '개인정보처리방침 목록', to: '/privacy/' },
  },
  {
    question: '지누리컴퍼니는 무엇을 하는 회사인가요?',
    answer:
      '회원 가입 없이 바로 쓰는 앱과 웹 서비스를 직접 만들고 운영하는 작은 회사입니다. 지금은 초등학생이 대한검정회 한자급수 시험을 준비하는 학습 앱 "대한 어린이 한자"를 만들어 운영합니다.',
    link: { label: '회사 정보 보기', to: '/#company' },
  },
  {
    question: '어디로 문의하나요?',
    answer: `회사, 앱, 개인정보에 관한 문의는 ${COMPANY.email}으로 보내 주세요. 영업일 기준 3일 안에 답장합니다.`,
    link: { label: '문의하기', to: '/#contact' },
  },
];
