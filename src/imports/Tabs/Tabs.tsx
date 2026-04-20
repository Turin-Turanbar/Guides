function Text() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">Account</p>
    </div>
  );
}

function Wrapper() {
  return (
    <div className="bg-white flex-[1_0_0] h-[29px] min-h-px min-w-px relative rounded-[8px]" data-name="Wrapper">
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)]" />
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[8px] py-[4px] relative size-full">
          <Text />
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#0a0a0a] text-[14px] whitespace-nowrap">Password</p>
    </div>
  );
}

function Wrapper1() {
  return (
    <div className="flex-[1_0_0] h-[29px] min-h-px min-w-px relative rounded-[8px]" data-name="Wrapper">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center px-[8px] py-[4px] relative size-full">
          <Text1 />
        </div>
      </div>
    </div>
  );
}

export default function Tabs() {
  return (
    <div className="bg-[#f5f5f5] content-stretch flex items-center justify-center p-[3px] relative rounded-[8px] size-full" data-name="Tabs">
      <Wrapper />
      <Wrapper1 />
    </div>
  );
}