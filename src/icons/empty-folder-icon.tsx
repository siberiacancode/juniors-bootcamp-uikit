import type { SVGProps } from 'react';

export const EmptyFolderIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden='true'
    fill='none'
    height={32}
    viewBox='0 0 32 32'
    width={32}
    xmlns='http://www.w3.org/2000/svg'
    {...props}
  >
    <path
      d='M0.4 5.4C0.4 3.9 1.6 2.6 3.1 2.6H13.1C13.9 2.6 14.6 2.9 15.1 3.5L16.1 4.7C16.6 5.3 17.3 5.6 18.1 5.6H27.6C29.1 5.6 30.4 6.9 30.4 8.4V24.6C30.4 26.1 29.1 27.4 27.6 27.4H3.1C1.6 27.4 0.4 26.1 0.4 24.6V5.4Z'
      fill='url(#uikit-empty-folder-icon-back)'
    />
    <path
      d='M8 9H29.3C30.9 9 32.1 10.5 31.8 12.1L29.1 26.9C28.8 28.3 27.6 29.4 26.2 29.4H2.7C1 29.4 -0.2 27.8 0.3 26.2L5.2 11.1C5.6 9.9 6.7 9 8 9Z'
      fill='url(#uikit-empty-folder-icon-front)'
    />
    <path
      d='M8 9.25H29.3C30.4 9.25 31.3 10 31.55 11'
      stroke='#FFFFFF'
      strokeLinecap='round'
      strokeOpacity={0.6}
      strokeWidth={0.5}
    />
    <defs>
      <linearGradient
        gradientUnits='userSpaceOnUse'
        id='uikit-empty-folder-icon-back'
        x1='15.4'
        x2='15.4'
        y1='2.6'
        y2='27.4'
      >
        <stop stopColor='#B8B8B8' />
        <stop offset='1' stopColor='#9C9C9C' />
      </linearGradient>
      <linearGradient
        gradientUnits='userSpaceOnUse'
        id='uikit-empty-folder-icon-front'
        x1='16'
        x2='16'
        y1='9'
        y2='29.4'
      >
        <stop stopColor='#D9D9D9' />
        <stop offset='1' stopColor='#BDBDBD' />
      </linearGradient>
    </defs>
  </svg>
);
