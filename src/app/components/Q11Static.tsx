import svgPaths from "../../imports/svg-hp22mi6ugy";
import clsx from "clsx";
import { motion } from "motion/react";

type Wrapper5Props = {
  additionalClassNames?: string;
};

function Wrapper5({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper5Props>) {
  return (
    <div style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties} className={additionalClassNames}>
      {children}
    </div>
  );
}

type Wrapper4Props = {
  additionalClassNames?: string;
  additionalClassNames1?: string;
};

function Wrapper4({ children, additionalClassNames = "", additionalClassNames1 = "" }: React.PropsWithChildren<Wrapper4Props>) {
  return (
    <Wrapper5 additionalClassNames={clsx("absolute flex h-[47px] items-center justify-center w-0", additionalClassNames)}>
      <div className={clsx("flex-none", additionalClassNames)}>
        <div className="h-0 relative w-[47px]">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47 1">
              <line id="Line 34" stroke="var(--stroke-0, #30ACF6)" strokeLinecap="round" x1="0.5" x2="46.5" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </Wrapper5>
  );
}

type Wrapper3Props = {
  additionalClassNames?: string;
};

function Wrapper3({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper3Props>) {
  return <Wrapper5 additionalClassNames={clsx("absolute flex items-center justify-center size-px", additionalClassNames)}>{children}</Wrapper5>;
}

type Wrapper2Props = {
  additionalClassNames?: string;
};

function Wrapper2({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper2Props>) {
  return (
    <div className={clsx("size-px", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 1">
        {children}
      </svg>
    </div>
  );
}

type Wrapper1Props = {
  additionalClassNames?: string;
};

function Wrapper1({ children, additionalClassNames = "" }: React.PropsWithChildren<Wrapper1Props>) {
  return (
    <div className={clsx("flex-none", additionalClassNames)}>
      <Wrapper2 additionalClassNames="relative">{children}</Wrapper2>
    </div>
  );
}

function Wrapper({ children }: React.PropsWithChildren<{}>) {
  return (
    <div className="absolute flex items-center justify-center size-px top-[39px]">
      <Wrapper1 additionalClassNames="rotate-[180deg]">{children}</Wrapper1>
    </div>
  );
}

type Helper5Props = {
  additionalClassNames?: string;
};

function Helper5({ additionalClassNames = "" }: Helper5Props) {
  return (
    <div className={clsx("h-0 w-[20px]", additionalClassNames)}>
      <div className="absolute inset-[-1px_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 1">
          <line id="Line 35" stroke="var(--stroke-0, #30ACF6)" strokeLinecap="round" x1="0.5" x2="19.5" y1="0.5" y2="0.5" />
        </svg>
      </div>
    </div>
  );
}

type Helper4Props = {
  additionalClassNames?: string;
};

function Helper4({ additionalClassNames = "" }: Helper4Props) {
  return (
    <Wrapper1 additionalClassNames={additionalClassNames}>
      <ellipse cx="0.5" cy="0.5" fill="var(--fill-0, #30ACF6)" id="Ellipse 74" opacity="0.7" rx="0.5" ry="0.5" />
    </Wrapper1>
  );
}

type Helper3Props = {
  additionalClassNames?: string;
};

function Helper3({ additionalClassNames = "" }: Helper3Props) {
  return (
    <Wrapper1 additionalClassNames={additionalClassNames}>
      <ellipse cx="0.5" cy="0.5" fill="var(--fill-0, #30ACF6)" id="Ellipse 73" rx="0.5" ry="0.5" />
    </Wrapper1>
  );
}

type Helper2Props = {
  additionalClassNames?: string;
};

function Helper2({ additionalClassNames = "" }: Helper2Props) {
  return (
    <Wrapper2 additionalClassNames={additionalClassNames}>
      <ellipse cx="0.5" cy="0.5" fill="var(--fill-0, #30ACF6)" id="Ellipse 72" opacity="0.7" rx="0.5" ry="0.5" />
    </Wrapper2>
  );
}

type Helper1Props = {
  additionalClassNames?: string;
};

function Helper1({ additionalClassNames = "" }: Helper1Props) {
  return (
    <Wrapper2 additionalClassNames={additionalClassNames}>
      <ellipse cx="0.5" cy="0.5" fill="var(--fill-0, #30ACF6)" id="Ellipse 71" rx="0.5" ry="0.5" />
    </Wrapper2>
  );
}

type HelperProps = {
  additionalClassNames?: string;
};

function Helper({ additionalClassNames = "" }: HelperProps) {
  return (
    <div className={clsx("size-[2px]", additionalClassNames)}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 2">
        <ellipse cx="1" cy="1" fill="var(--fill-0, #30ACF6)" rx="1" ry="1" />
      </svg>
    </div>
  );
}

type Group176Helper1Props = {
  additionalClassNames?: string;
};

function Group176Helper1({ additionalClassNames = "" }: Group176Helper1Props) {
  return (
    <Wrapper additionalClassNames={additionalClassNames}>
      <ellipse cx="0.5" cy="0.5" fill="var(--fill-0, white)" id="Ellipse 73" opacity="0.5" rx="0.5" ry="0.5" />
    </Wrapper>
  );
}

type Group176HelperProps = {
  additionalClassNames?: string;
};

function Group176Helper({ additionalClassNames = "" }: Group176HelperProps) {
  return (
    <Wrapper additionalClassNames={additionalClassNames}>
      <ellipse cx="0.5" cy="0.5" fill="var(--fill-0, white)" id="Ellipse 71" rx="0.5" ry="0.5" />
    </Wrapper>
  );
}

function Bgm() {
  return (
    <div className="absolute h-[159px] right-0 top-0 w-[89px] opacity-0" data-name="BGM">
      <video autoPlay className="absolute max-w-none object-cover size-full" controlsList="nodownload" loop playsInline>
        <source src="/_videos/v1/ebf7d173d8531416f81a904daf6fac149a367b86" />
      </video>
      <div className="absolute bg-[#30acf6] inset-0" />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute h-[22px] left-[calc(50%+0.5px)] top-[calc(50%-71px)] translate-x-[-50%] translate-y-[-50%] w-[305px]">
      <div className="absolute inset-[-4.55%_-1.97%_-31.82%_-0.66%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 313 30">
          <g id="Frame 7">
            <g filter="url(#filter0_d_2_1856)" id="Rectangle 7">
              <path d={svgPaths.pae9dd00} fill="#64C5FF" />
            </g>
            <g filter="url(#filter1_d_2_1856)" id="Rectangle 8">
              <path d={svgPaths.p6018900} fill="#45B6FA" />
            </g>
            <g filter="url(#filter2_d_2_1856)" id="Rectangle 9">
              <path d={svgPaths.p5d29800} fill="#45B6FA" />
            </g>
            <g filter="url(#filter3_d_2_1856)" id="Rectangle 10">
              <path d={svgPaths.p8d8300} fill="#45B6FA" />
            </g>
            <g filter="url(#filter4_d_2_1856)" id="Rectangle 11">
              <path d={svgPaths.p2ae8c300} fill="#45B6FA" />
            </g>
            <g filter="url(#filter5_d_2_1856)" id="Rectangle 12">
              <path d={svgPaths.p3dd71100} fill="#45B6FA" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="30" id="filter0_d_2_1856" width="58" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="2" dy="3" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.187812 0 0 0 0 0.675503 0 0 0 0 0.962985 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_2_1856" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1856" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="26" id="filter1_d_2_1856" width="58" x="51" y="2">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="2" dy="3" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.187812 0 0 0 0 0.675503 0 0 0 0 0.962985 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_2_1856" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1856" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="26" id="filter2_d_2_1856" width="58" x="102" y="2">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="2" dy="3" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.187812 0 0 0 0 0.675503 0 0 0 0 0.962985 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_2_1856" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1856" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="26" id="filter3_d_2_1856" width="58" x="153" y="2">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="2" dy="3" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.187812 0 0 0 0 0.675503 0 0 0 0 0.962985 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_2_1856" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1856" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="26" id="filter4_d_2_1856" width="58" x="204" y="2">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="2" dy="3" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.187812 0 0 0 0 0.675503 0 0 0 0 0.962985 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_2_1856" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1856" mode="normal" result="shape" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="26" id="filter5_d_2_1856" width="58" x="255" y="2">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="2" dy="3" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.187812 0 0 0 0 0.675503 0 0 0 0 0.962985 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="multiply" result="effect1_dropShadow_2_1856" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1856" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center left-[100.5px] opacity-0 top-[10px] w-[120px]">
      <p className="font-['Gill_Sans',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#64c5ff] text-[0px] text-center w-[155px]">
        <span className="text-[24px]">Q</span>
        <span className="text-[20px]">uestion.</span>
        <span className="text-[32px]">1</span>
      </p>
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 2">
            <line id="Line 1" stroke="var(--stroke-0, #64C5FF)" strokeLinecap="round" strokeWidth="2" x1="1" x2="119" y1="1" y2="1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[24px] top-[10px]">
      <p className="absolute font-['Hiragino_Maru_Gothic_Pro',sans-serif] h-[66px] leading-[33px] left-[161px] not-italic opacity-0 text-[#284383] text-[24px] text-center top-[64px] translate-x-[-50%] w-[274px]">ここには質問タイトルが入ります。</p>
      <Frame1 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[89px] top-[39px]">
      <div className="absolute h-0 left-1/2 top-[40px] translate-x-[-50%] w-[130px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 130 1">
            <line id="Line 1" stroke="var(--stroke-0, white)" strokeLinecap="round" x1="0.5" x2="129.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      {/* 左側のドット（白線の左端から5px離す） */}
      <Group176Helper additionalClassNames="left-[25px]" />
      <Group176Helper1 additionalClassNames="left-[22px]" />
      {/* 右側のドット（白線の右端から5px離す） */}
      <Group176Helper additionalClassNames="left-[295px]" />
      <Group176Helper1 additionalClassNames="left-[298px]" />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[286px] top-[6px]">
      {/* 右上：横線 */}
      <div className="absolute flex h-0 items-center justify-center left-[290px] top-[6px] w-[20px]">
        <div className="flex-none rotate-[180deg]">
          <Helper5 additionalClassNames="relative" />
        </div>
      </div>
      {/* 右上：横線用ドット */}
      <div className="absolute flex items-center justify-center left-[311px] size-[2px] top-[7px]">
        <div className="flex-none rotate-[180deg]">
          <Helper additionalClassNames="relative" />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[288px] size-px top-[6px]">
        <div className="flex-none rotate-[180deg]">
          <Helper1 additionalClassNames="relative" />
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[286px] size-px top-[6px]">
        <div className="flex-none rotate-[180deg]">
          <Helper2 additionalClassNames="relative" />
        </div>
      </div>
      {/* 右上：縦線（90°回転） */}
      <Wrapper4 additionalClassNames="left-[313px] top-[33px]" additionalClassNames1="rotate-[90deg]" />
      {/* 右上：縦線用ドット */}
      <Wrapper3 additionalClassNames="left-[313px] top-[58px]">
        <Helper3 additionalClassNames="rotate-[90deg]" />
      </Wrapper3>
      <Wrapper3 additionalClassNames="left-[313px] top-[60px]">
        <Helper4 additionalClassNames="rotate-[90deg]" />
      </Wrapper3>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[6px] top-[89px]">
      {/* 左下：横線 */}
      <Helper5 additionalClassNames="absolute left-[10px] top-[144px]" />
      {/* 左下：横線用ドット */}
      <Helper additionalClassNames="absolute left-[7px] top-[141px]" />
      <Helper1 additionalClassNames="absolute left-[31px] top-[143px]" />
      <Helper2 additionalClassNames="absolute left-[33px] top-[143px]" />
      {/* 左下：縦線（90°回転） */}
      <Wrapper4 additionalClassNames="left-[7px] top-[117px]" additionalClassNames1="rotate-[270deg]" />
      {/* 左下：縦線用ドット */}
      <Wrapper3 additionalClassNames="left-[6px] top-[91px]">
        <Helper3 additionalClassNames="rotate-[270deg]" />
      </Wrapper3>
      <Wrapper3 additionalClassNames="left-[6px] top-[89px]">
        <Helper4 additionalClassNames="rotate-[270deg]" />
      </Wrapper3>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[6px] top-[6px]">
      <Group1 />
      <Group2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute bg-gradient-to-b from-[#64c5ff] inset-[6.25%_0_0_0] rounded-[10px] shadow-[2px_3px_4px_0px_rgba(48,172,246,0.5)] to-[#42b9ff]">
      <Group />
      <div className="absolute font-['Yu_Gothic_StdN',sans-serif] font-extrabold h-[66px] leading-[36px] left-[160px] not-italic text-[24px] text-center text-white top-[58px] translate-x-[-50%] w-[274px]">
        <p className="mb-0">この先一生暮らすなら</p>
        <p>どんな家がいい？</p>
      </div>
      <motion.p 
        className="absolute font-['Gill_Sans',sans-serif] font-bold leading-[normal] left-[160px] not-italic text-[0px] text-center text-nowrap text-white top-[10px] tracking-[0.48px] translate-x-[-50%]"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          repeatDelay: 0.3,
          ease: "easeOut"
        }}
      >
        <span className="text-[22px] tracking-[0.44px]">Q</span>
        <span className="text-[20px] tracking-[0.4px]">uestion.</span>
        <span className="text-[24px]">1</span>
      </motion.p>
      <Group4 />
      <Group3 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute h-[160px] left-[calc(50%+0.5px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[320px]">
      <Frame />
      <Frame2 />
    </div>
  );
}

function Tap() {
  return (
    <div className="absolute bottom-[50px] h-[23px] left-[calc(50%+107px)] translate-x-[-50%] w-[59px]" data-name="TAP">
      <p className="absolute font-['Gill_Sans',sans-serif] font-bold inset-[0_23.73%_0_0] leading-[normal] not-italic opacity-0 text-[20px] text-[rgba(255,255,255,0.5)] text-center text-nowrap">TAP</p>
      <div className="absolute aspect-[9/15] flex items-center justify-center left-[84.75%] right-0 top-[4px]">
        <div className="flex-none h-[9px] rotate-[90deg] w-[15px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
              <path d={svgPaths.p2fa8b400} fill="var(--fill-0, white)" fillOpacity="0.5" id="Polygon 6" opacity="0" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Q11Static() {
  return (
    <div className="bg-[#30acf6] relative size-full" data-name="Q1/1">
      <Bgm />
      <Group5 />
      <Tap />
    </div>
  );
}