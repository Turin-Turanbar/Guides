function Text() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[14px]">Date of Birth</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[24px] min-h-px min-w-px not-italic overflow-hidden relative text-[#0a0a0a] text-[16px] text-ellipsis whitespace-nowrap">Select a date</p>
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="lucide/chevron-down">
        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-12.5%_-6.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
              <path d="M0.5 0.5L4.5 4.5L8.5 0.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <Text1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[14px]">Date of Birth</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-h-px min-w-px relative" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[24px] min-h-px min-w-px not-italic overflow-hidden relative text-[#0a0a0a] text-[16px] text-ellipsis whitespace-nowrap">Select a date</p>
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="lucide/chevron-down">
        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-12.5%_-6.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 5">
              <path d="M0.5 0.5L4.5 4.5L8.5 0.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-[192px]" data-name="Input">
      <div className="content-stretch flex items-center justify-between overflow-clip px-[12px] py-[4px] relative rounded-[inherit] size-full">
        <Text3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function PreviousMonth() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] relative rounded-[8px] shrink-0 size-[32px]" data-name="Previous month">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="lucide/chevron-left">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-6.25%_-12.5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path d="M4.5 8.5L0.5 4.5L4.5 0.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Month() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px relative" data-name="Month">
      <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic overflow-hidden relative text-[#0a0a0a] text-[14px] text-ellipsis whitespace-nowrap">Jun</p>
    </div>
  );
}

function Dropdown() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center pl-[8px] pr-[4px] relative rounded-[8px] shrink-0 w-[53px]" data-name="Dropdown">
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <Month />
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lucide/chevron-down">
        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.67%_-8.33%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 4">
              <path d="M0.5 0.5L3.5 3.5L6.5 0.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Month1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-h-px min-w-px relative" data-name="Month">
      <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic overflow-hidden relative text-[#0a0a0a] text-[14px] text-ellipsis whitespace-nowrap">2025</p>
    </div>
  );
}

function Dropdown1() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] h-[32px] items-center pl-[8px] pr-[4px] relative rounded-[8px] shrink-0 w-[63px]" data-name="Dropdown">
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <Month1 />
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="lucide/chevron-down">
        <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Vector">
          <div className="absolute inset-[-16.67%_-8.33%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 4">
              <path d="M0.5 0.5L3.5 3.5L6.5 0.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Wrapper1() {
  return (
    <div className="content-stretch flex gap-[6px] items-center justify-center relative shrink-0 w-[160px]" data-name="Wrapper">
      <Dropdown />
      <Dropdown1 />
    </div>
  );
}

function PreviousMonth1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] relative rounded-[8px] shrink-0 size-[32px]" data-name="Previous month">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="lucide/chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Vector">
          <div className="absolute inset-[-6.25%_-12.5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5 9">
              <path d="M0.5 8.5L4.5 4.5L0.5 0.5" id="Vector" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Wrapper() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Wrapper">
      <PreviousMonth />
      <Wrapper1 />
      <PreviousMonth1 />
    </div>
  );
}

function Sunday() {
  return (
    <div className="content-stretch flex h-[21px] items-center justify-center relative rounded-[8px] shrink-0 w-[32px]" data-name="Sunday">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#737373] text-[12px] whitespace-nowrap">Su</p>
    </div>
  );
}

function Monday() {
  return (
    <div className="content-stretch flex h-[21px] items-center justify-center relative rounded-[8px] shrink-0 w-[32px]" data-name="Monday">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#737373] text-[12px] whitespace-nowrap">Mo</p>
    </div>
  );
}

function Tuesday() {
  return (
    <div className="content-stretch flex h-[21px] items-center justify-center relative rounded-[8px] shrink-0 w-[32px]" data-name="Tuesday">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#737373] text-[12px] whitespace-nowrap">Tu</p>
    </div>
  );
}

function Wednesday() {
  return (
    <div className="content-stretch flex h-[21px] items-center justify-center relative rounded-[8px] shrink-0 w-[32px]" data-name="Wednesday">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#737373] text-[12px] whitespace-nowrap">We</p>
    </div>
  );
}

function Thursday() {
  return (
    <div className="content-stretch flex h-[21px] items-center justify-center relative rounded-[8px] shrink-0 w-[32px]" data-name="Thursday">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#737373] text-[12px] whitespace-nowrap">Th</p>
    </div>
  );
}

function Friday() {
  return (
    <div className="content-stretch flex h-[21px] items-center justify-center relative rounded-[8px] shrink-0 w-[32px]" data-name="Friday">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#737373] text-[12px] whitespace-nowrap">Fr</p>
    </div>
  );
}

function Saturday() {
  return (
    <div className="content-stretch flex h-[21px] items-center justify-center relative rounded-[8px] shrink-0 w-[32px]" data-name="Saturday">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#737373] text-[12px] whitespace-nowrap">Sa</p>
    </div>
  );
}

function Days() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Days">
      <Sunday />
      <Monday />
      <Tuesday />
      <Wednesday />
      <Thursday />
      <Friday />
      <Saturday />
    </div>
  );
}

function Date() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">1</p>
    </div>
  );
}

function Date1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">2</p>
    </div>
  );
}

function Date2() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">3</p>
    </div>
  );
}

function Date3() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">4</p>
    </div>
  );
}

function Date4() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">5</p>
    </div>
  );
}

function Date5() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">6</p>
    </div>
  );
}

function Date6() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">7</p>
    </div>
  );
}

function Grid() {
  return (
    <div className="content-stretch flex items-start pt-[8px] relative shrink-0 w-full" data-name="Grid">
      <Date />
      <Date1 />
      <Date2 />
      <Date3 />
      <Date4 />
      <Date5 />
      <Date6 />
    </div>
  );
}

function Date7() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">8</p>
    </div>
  );
}

function Date8() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">9</p>
    </div>
  );
}

function Date9() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">10</p>
    </div>
  );
}

function Date10() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">11</p>
    </div>
  );
}

function Date11() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">12</p>
    </div>
  );
}

function Date12() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">13</p>
    </div>
  );
}

function Date13() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">14</p>
    </div>
  );
}

function Grid1() {
  return (
    <div className="content-stretch flex items-start pt-[8px] relative shrink-0 w-full" data-name="Grid">
      <Date7 />
      <Date8 />
      <Date9 />
      <Date10 />
      <Date11 />
      <Date12 />
      <Date13 />
    </div>
  );
}

function Date14() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">15</p>
    </div>
  );
}

function Date15() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">16</p>
    </div>
  );
}

function Date16() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">17</p>
    </div>
  );
}

function Date17() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">18</p>
    </div>
  );
}

function Date18() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">19</p>
    </div>
  );
}

function Date19() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">20</p>
    </div>
  );
}

function Date20() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">21</p>
    </div>
  );
}

function Grid2() {
  return (
    <div className="content-stretch flex items-start pt-[8px] relative shrink-0 w-full" data-name="Grid">
      <Date14 />
      <Date15 />
      <Date16 />
      <Date17 />
      <Date18 />
      <Date19 />
      <Date20 />
    </div>
  );
}

function Date21() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">22</p>
    </div>
  );
}

function Date22() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">23</p>
    </div>
  );
}

function Date23() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">24</p>
    </div>
  );
}

function Date24() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">25</p>
    </div>
  );
}

function Date25() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">26</p>
    </div>
  );
}

function Date26() {
  return (
    <div className="bg-[#171717] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#fafafa] text-[14px] whitespace-nowrap">25</p>
    </div>
  );
}

function Date27() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">28</p>
    </div>
  );
}

function Grid3() {
  return (
    <div className="content-stretch flex items-start pt-[8px] relative shrink-0 w-full" data-name="Grid">
      <Date21 />
      <Date22 />
      <Date23 />
      <Date24 />
      <Date25 />
      <Date26 />
      <Date27 />
    </div>
  );
}

function Date28() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">29</p>
    </div>
  );
}

function Date29() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">30</p>
    </div>
  );
}

function Date30() {
  return (
    <div className="content-stretch flex items-center justify-center opacity-50 relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#737373] text-[14px] whitespace-nowrap">1</p>
    </div>
  );
}

function Date31() {
  return (
    <div className="content-stretch flex items-center justify-center opacity-50 relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#737373] text-[14px] whitespace-nowrap">2</p>
    </div>
  );
}

function Date32() {
  return (
    <div className="content-stretch flex items-center justify-center opacity-50 relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#737373] text-[14px] whitespace-nowrap">3</p>
    </div>
  );
}

function Date33() {
  return (
    <div className="content-stretch flex items-center justify-center opacity-50 relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#737373] text-[14px] whitespace-nowrap">4</p>
    </div>
  );
}

function Date34() {
  return (
    <div className="content-stretch flex items-center justify-center opacity-50 relative rounded-[8px] shrink-0 size-[32px]" data-name="Date">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#737373] text-[14px] whitespace-nowrap">5</p>
    </div>
  );
}

function Grid4() {
  return (
    <div className="content-stretch flex items-start pt-[8px] relative shrink-0 w-full" data-name="Grid">
      <Date28 />
      <Date29 />
      <Date30 />
      <Date31 />
      <Date32 />
      <Date33 />
      <Date34 />
    </div>
  );
}

function Wrapper3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Wrapper">
      <Grid />
      <Grid1 />
      <Grid2 />
      <Grid3 />
      <Grid4 />
    </div>
  );
}

function Wrapper2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Wrapper">
      <Days />
      <Wrapper3 />
    </div>
  );
}

function Calendar() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[16px] items-start p-[12px] relative rounded-[8px] shrink-0 w-[250px]" data-name="Calendar">
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)]" />
      <Wrapper />
      <Wrapper2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full">
      <Input1 />
      <Calendar />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="relative size-full">
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[46px] top-[45px] w-[192px]" data-name="Date of Birth Picker">
        <Text />
        <Input />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[272px] top-[45px] w-[250px]" data-name="Date of Birth Picker">
        <Text2 />
        <Frame />
      </div>
    </div>
  );
}