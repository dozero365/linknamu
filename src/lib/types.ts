export interface LinkItem {
  /** 클릭 수 집계 키. 영문·숫자·-·_ 만 사용. 바꾸면 집계가 새로 시작됩니다. */
  id: string;
  title: string;
  /** http:// 또는 https:// 주소만 허용 */
  url: string;
  /** 카드 왼쪽에 표시할 이모지 (선택) */
  icon?: string;
}

export interface Profile {
  name: string;
  bio: string;
  /** /public 아래 경로(예: /avatar.svg) 또는 https:// 주소 */
  avatar: string;
  links: LinkItem[];
}
