function Text() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[14px]">Email</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[24px] min-h-px min-w-px not-italic overflow-hidden relative text-[#737373] text-[16px] text-ellipsis whitespace-nowrap">Email</p>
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

function WithLabelDefault() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[65px] top-[55px] w-[320px]" data-name="With Label/default">
      <Text />
      <Input />
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[#0a0a0a] text-[14px]">Email</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Text">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[24px] min-h-px min-w-px not-italic overflow-hidden relative text-[#737373] text-[16px] text-ellipsis whitespace-nowrap">Email</p>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-white h-[36px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[12px] py-[4px] relative size-full">
          <Text3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#a1a1a1] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_0px_3px_rgba(161,161,161,0.5)]" />
    </div>
  );
}

function WithLabelActive() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[65px] top-[139px] w-[320px]" data-name="With Label/active">
      <Text2 />
      <Input1 />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="relative size-full">
      <WithLabelDefault />
      <WithLabelActive />
    </div>
  );
}