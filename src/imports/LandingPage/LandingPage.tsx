import svgPaths from "./svg-ffbrl2bltw";
import imgContainer from "./0a8f79c84997cf850aa9510551b94127b6e03f1e.png";
import imgFrame427320810 from "./987f06a0156c64ea6de5c262df8c9131a32ca2f3.png";

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center leading-[0] not-italic relative shrink-0 text-center whitespace-nowrap">
      <div className="font-['Inter:Bold','Noto_Sans_Georgian:Bold',sans-serif] font-bold relative shrink-0 text-[48px] text-white">
        <p className="leading-[1.4] mb-0 whitespace-pre">{`სერთიფიცირების `}</p>
        <p className="leading-[1.4] whitespace-pre">პლატფორმა</p>
      </div>
      <div className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium relative shrink-0 text-[#e7e9e7] text-[16px]">
        <p className="leading-[24px] mb-0 whitespace-pre">{`პლატფორმა, სადაც კვალიფიციური გიდები `}</p>
        <p className="leading-[24px] whitespace-pre">ხვდებიან მოგზაურებს</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#171717] text-[14px] whitespace-nowrap">რეგისტრაცია</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#fafafa] text-[14px] whitespace-nowrap">ავტორიზაცია</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="bg-[#f5f5f5] content-stretch flex flex-col h-[36px] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="Buttons">
        <Text1 />
      </div>
      <div className="bg-[#171717] content-stretch flex flex-col h-[36px] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="Buttons">
        <Text2 />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center justify-center max-w-[800px] relative shrink-0" data-name="Text">
      <Frame27 />
      <Frame23 />
    </div>
  );
}

function Content() {
  return (
    <div className="flex-[1_0_0] h-full min-w-px relative" data-name="Content">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[16px] relative size-full">
          <Text />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-center max-w-[1280px] min-h-px relative rounded-[8px] w-full" data-name="Container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
        <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgContainer} />
        <div className="absolute bg-[rgba(0,0,0,0.2)] inset-0 rounded-[8px]" />
      </div>
      <Content />
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col h-[524px] items-center justify-center relative shrink-0 w-full" data-name="Section">
      <Container />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#f4f4f0] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px overflow-clip py-[24px] relative rounded-[8px] text-[#009689]">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[48px] relative shrink-0 text-[48px]">123</p>
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[16px]">სამთო</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#f4f4f0] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px overflow-clip py-[24px] relative rounded-[8px] text-[#1a1a1a]">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[48px] relative shrink-0 text-[48px]">23</p>
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[16px]">ალპური</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#f4f4f0] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center justify-center min-w-px py-[24px] relative rounded-[8px] text-[#1a1a1a]">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[48px] relative shrink-0 text-[48px]">12</p>
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[16px]">{`სათხილამურო `}</p>
    </div>
  );
}

function Numbers() {
  return (
    <div className="content-stretch flex gap-[8px] items-start justify-center relative shrink-0 text-center w-full whitespace-nowrap" data-name="Numbers">
      <Frame3 />
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[48px] items-center justify-center justify-self-stretch not-italic overflow-clip relative row-1 self-start shrink-0">
      <p className="font-['Inter:Regular','Noto_Sans_Georgian:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#696969] text-[16px] w-full">სსიპ საქართველოს ტურიზმის ეროვნული ადმინისტრაცია შეიქმნა იმისთვის, რომ გააერთიანოს ყველა სერტიფიცირებული გიდი ერთ სივრცეში. ჩვენთან თქვენ შეძლებთ იპოვოთ თქვენთვის სასურველი.</p>
      <Numbers />
    </div>
  );
}

function Frame22() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-center justify-self-start overflow-clip relative row-1 self-start shrink-0">
      <div className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#202020] text-[30px] whitespace-nowrap">
        <p className="leading-[1.4] mb-0 whitespace-pre">{`სერთიფიცირების `}</p>
        <p className="leading-[1.4] whitespace-pre">პლატფორმა</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="flex-[1_0_0] gap-x-[16px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] min-w-px relative" data-name="Content">
      <Frame2 />
      <Frame22 />
    </div>
  );
}

function Container1() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[24px] py-[64px] relative size-full">
          <Content1 />
        </div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Section">
      <Container1 />
    </div>
  );
}

function ProductInformation() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Product Information">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[20px] min-w-px not-italic relative text-[#0a0a0a] text-[14px]">როგორ გავხდე სერტიფიცირებული გიდი?</p>
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <ProductInformation />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Chevron icon">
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

function ShippingDetails() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Shipping Details">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[20px] min-w-px not-italic relative text-[#0a0a0a] text-[14px]">რა მოთხოვნებია გიდების მიმართ?</p>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex items-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <ShippingDetails />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Chevron icon">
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

function ReturnPolicy() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Return Policy">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[20px] min-w-px not-italic relative text-[#0a0a0a] text-[14px]">რა ღირს სერტიფიცირება</p>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <ReturnPolicy />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Chevron icon">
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

function ReturnPolicy1() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Return Policy">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[20px] min-w-px not-italic relative text-[#0a0a0a] text-[14px]">
            როგორ ხდება საკონტაქტო ინფორმაციის
            <br aria-hidden="true" />
            განახლება?
          </p>
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex items-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <ReturnPolicy1 />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Chevron icon">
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

function ReturnPolicy2() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Return Policy">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[20px] min-w-px not-italic relative text-[#0a0a0a] text-[14px]">რა ტიპის ტურები შემიძლია ჩავატარო?</p>
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <ReturnPolicy2 />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Chevron icon">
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

function ReturnPolicy3() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Return Policy">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center pr-[10px] relative size-full">
          <p className="flex-[1_0_0] font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[20px] min-w-px not-italic relative text-[#0a0a0a] text-[14px]">როგორ დავრეგისტრირდე პლატფორმაზე?</p>
        </div>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex items-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <ReturnPolicy3 />
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Chevron icon">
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

function Accordion() {
  return (
    <div className="col-2 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Accordion">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-center justify-self-start overflow-clip relative row-1 self-start shrink-0">
      <div className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#202020] text-[30px] whitespace-nowrap">
        <p className="leading-[1.4] mb-0 whitespace-pre">{`ხშირად დასმული `}</p>
        <p className="leading-[1.4] whitespace-pre">კითხვები</p>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div className="flex-[1_0_0] gap-x-[16px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] min-w-px overflow-clip relative" data-name="Content">
      <Accordion />
      <Frame24 />
    </div>
  );
}

function Container2() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[24px] py-[64px] relative size-full">
          <Content2 />
        </div>
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Section">
      <Container2 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full">
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[1.4] relative shrink-0 text-[#202020] text-[30px] w-full">სერტიფიცირებული გამყოლების რეესტრი</p>
      <p className="font-['Inter:Regular','Noto_Sans_Georgian:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#696969] text-[16px] w-full">{`სსიპ საქართველოს ტურიზმის ეროვნული ადმინისტრაცია შეიქმნა იმისთვის, რომ გააერთიანოს ყველა სერტიფიცირებული გიდი ერთ სივრცეში. `}</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#fafafa] text-[14px] whitespace-nowrap">გამყოლების სრული სია</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[64px] items-start justify-center justify-self-stretch overflow-clip relative row-1 self-stretch shrink-0">
      <Frame26 />
      <div className="bg-[#171717] content-stretch flex flex-col h-[36px] items-center justify-center px-[16px] py-[8px] relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0" data-name="Buttons">
        <Text3 />
      </div>
    </div>
  );
}

function Frame20() {
  return (
    <div className="aspect-[319/403] col-1 justify-self-stretch max-h-[640px] relative rounded-[8px] row-1 shrink-0">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgFrame427320810} />
    </div>
  );
}

function Content3() {
  return (
    <div className="flex-[1_0_0] gap-x-[48px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] min-w-px overflow-clip relative" data-name="Content">
      <Frame6 />
      <Frame20 />
    </div>
  );
}

function Container3() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[24px] py-[64px] relative size-full">
          <Content3 />
        </div>
      </div>
    </div>
  );
}

function Section3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Section">
      <Container3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold gap-[24px] items-center leading-[24px] not-italic relative shrink-0 text-[#1d211c] text-[16px] text-right whitespace-nowrap">
      <p className="relative shrink-0">სერტიფიცირებული გამყოლები</p>
      <p className="relative shrink-0">კონტაქტი</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
      <Frame />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between max-w-[1280px] min-w-px relative">
      <div className="h-[48px] overflow-clip relative shrink-0 w-[76px]" data-name="Logo">
        <div className="absolute inset-[65.72%_34.68%_29.89%_62.53%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.12252 2.10728">
            <path d={svgPaths.p7a69500} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[71.95%_58.25%_14.17%_32.44%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.07279 6.66171">
            <path d={svgPaths.p3c396200} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[71.98%_50.12%_14.86%_42.29%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.77018 6.31691">
            <path d={svgPaths.p1f105780} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[72.26%_39.33%_9.5%_50.47%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.75405 8.75487">
            <path d={svgPaths.p3446c300} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[72.35%_33.36%_14.87%_61.52%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.8873 6.13319">
            <path d={svgPaths.p16a0a00} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[72.03%_23.84%_14.37%_67.16%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.84 6.53104">
            <path d={svgPaths.p1a39fe00} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[71.96%_68.8%_14.3%_22.42%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.67739 6.59543">
            <path d={svgPaths.pe0a10c0} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[66.89%_78.86%_14.29%_10.11%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.38739 9.03368">
            <path d={svgPaths.p266a4b56} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[22.87%_9.48%_53.87%_76.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.975 11.1672">
            <path d={svgPaths.p3def7d00} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[28.6%_23.85%_53.87%_63.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.92939 8.41104">
            <path d={svgPaths.p15ff5c00} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[42.38%_5.17%_47.24%_76.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.2455 4.97993">
            <path d={svgPaths.p1f6f8500} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[46.04%_23.86%_32%_67.2%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.79364 10.5401">
            <path d={svgPaths.p8e884c0} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[46.02%_12.24%_27.68%_76.08%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.87669 12.6283">
            <path d={svgPaths.p244af980} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[11.17%_21.84%_53.87%_71.58%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99736 16.7823">
            <path d={svgPaths.p2a2a1280} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[46.01%_23.86%_43.65%_55.63%]" data-name="Vector">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.5903 4.96573">
            <path d={svgPaths.p21088c00} fill="var(--fill-0, #EE2C3C)" id="Vector" />
          </svg>
        </div>
      </div>
      <Frame25 />
    </div>
  );
}

function UimFacebookF() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[12.5px]" data-name="uim:facebook-f">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="uim:facebook-f">
          <path d={svgPaths.p9dcee00} fill="var(--fill-0, #1D211C)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-[#e7e9e7] overflow-clip relative rounded-[8px] shrink-0 size-[40px]">
      <UimFacebookF />
    </div>
  );
}

function AkarIconsTwitterFill() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[12.5px]" data-name="akar-icons:twitter-fill">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="akar-icons:twitter-fill">
          <path d={svgPaths.p25562c00} fill="var(--fill-0, #1D211C)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#e7e9e7] overflow-clip relative rounded-[8px] shrink-0 size-[40px]">
      <AkarIconsTwitterFill />
    </div>
  );
}

function RiYoutubeLine() {
  return (
    <div className="absolute left-[12px] size-[16px] top-[12px]" data-name="ri:youtube-line">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ri:youtube-line">
          <path d={svgPaths.pdd61e00} fill="var(--fill-0, #1D211C)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-[#e7e9e7] overflow-clip relative rounded-[8px] shrink-0 size-[40px]">
      <RiYoutubeLine />
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#e7e9e7] overflow-clip relative rounded-[8px] shrink-0 size-[40px]">
      <div className="absolute left-[12px] overflow-clip size-[16px] top-[12px]" data-name="icon-instagram">
        <div className="absolute inset-[4.17%]" data-name="Shape">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6667 14.6667">
            <g id="Shape">
              <path clipRule="evenodd" d={svgPaths.p26b06b80} fill="var(--fill-0, #1D211C)" fillRule="evenodd" />
              <path d={svgPaths.p319a4e00} fill="var(--fill-0, #1D211C)" />
              <path clipRule="evenodd" d={svgPaths.pfbc1c80} fill="var(--fill-0, #1D211C)" fillRule="evenodd" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <Frame16 />
      <Frame15 />
      <Frame14 />
      <Frame18 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <Frame17 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="col-3 content-stretch flex flex-col gap-[16px] items-start justify-self-stretch relative row-1 self-stretch shrink-0">
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[24px] min-w-full not-italic relative shrink-0 text-[#898e87] text-[16px] w-[min-content]">გამოგვყევი</p>
      <Frame19 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[24px] items-start justify-center justify-self-start relative row-1 self-start shrink-0">
      <div className="overflow-clip relative shrink-0 size-[48px]" data-name="Logo">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47.9998 48.0001">
          <g id="Group 18">
            <path d={svgPaths.p14ac1800} fill="var(--fill-0, #ED1A38)" id="Vector" />
            <path d={svgPaths.p22a7880} fill="var(--fill-0, #ED1A38)" id="Vector_2" />
            <path d={svgPaths.p2b5b3300} fill="var(--fill-0, #ED1A38)" id="Vector_3" />
            <path d={svgPaths.p16db9280} fill="var(--fill-0, #ED1A38)" id="Vector_4" />
            <path d={svgPaths.p4f7f0c8} fill="var(--fill-0, #ED1A38)" id="Vector_5" />
            <path d={svgPaths.p19b68600} fill="var(--fill-0, #ED1A38)" id="Vector_6" />
            <path d={svgPaths.p113e4500} fill="var(--fill-0, #ED1A38)" id="Vector_7" />
          </g>
        </svg>
      </div>
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[28px] not-italic relative shrink-0 text-[#1d211c] text-[20px] w-[360px]">სსიპ საქართველოს ტურიზმის ეროვნული ადმინისრეაცია</p>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0">
      <div className="h-[19.928px] relative shrink-0 w-[19.889px]" data-name="Vector">
        <div className="absolute inset-[-5.02%_-5.03%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.8887 21.9282">
            <path d={svgPaths.p2a3bcc60} id="Vector" stroke="var(--stroke-0, #ED1A38)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#0f131a] text-[16px] whitespace-nowrap">+995 333 333 333</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0">
      <div className="h-[18px] relative shrink-0 w-[22px]" data-name="Shape">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.0002 18">
          <path clipRule="evenodd" d={svgPaths.p171dfa00} fill="var(--fill-0, #ED1A38)" fillRule="evenodd" id="Shape" />
        </svg>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#0f131a] text-[16px] whitespace-nowrap">contact@gga.ge</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-start shrink-0">
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[24px] min-w-full not-italic relative shrink-0 text-[#898e87] text-[16px] w-[min-content]">კონტაქტი</p>
      <Frame12 />
      <Frame13 />
    </div>
  );
}

function Content4() {
  return (
    <div className="gap-x-[48px] gap-y-[32px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] relative shrink-0 w-full" data-name="Content">
      <Frame9 />
      <Frame10 />
      <Frame8 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0">
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#7f847d] text-[12px] whitespace-nowrap">© 2026 სსიპ ყველა უფლება დაცულიარ</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
      <p className="decoration-solid font-['Helvetica_Neue_LT_GEO:55_Roman',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#1d211c] text-[13px] underline whitespace-nowrap">Cookie პოლიტიკა</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="col-2 content-stretch flex flex-col font-['Helvetica_Neue_LT_GEO:55_Roman',sans-serif] gap-[12px] items-start justify-center justify-self-start leading-[1.3] not-italic overflow-clip relative row-1 self-start shrink-0 text-[#1d211c] text-[13px] whitespace-nowrap">
      <p className="decoration-solid relative shrink-0 underline">კონფიდენციალობის პოლიტიკა</p>
      <p className="decoration-solid relative shrink-0 underline">წესები და პირობები</p>
    </div>
  );
}

function LowerText() {
  return (
    <div className="gap-x-[48px] gap-y-[32px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] relative shrink-0 w-full" data-name="Lower Text">
      <Frame7 />
      <Frame11 />
      <Frame21 />
    </div>
  );
}

function Container4() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center max-w-[inherit] px-[24px] py-[64px] relative size-full">
          <Content4 />
          <div className="bg-[#e7e9e7] h-px shrink-0 w-full" data-name="Divider" />
          <LowerText />
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pt-[80px] relative size-full" data-name="Landing Page">
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <div className="absolute bg-white left-0 right-0 top-0" data-name="Header">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[24px] py-[16px] relative rounded-[inherit] size-full">
          <Frame1 />
        </div>
        <div aria-hidden="true" className="absolute border-[#f5f5f5] border-b border-solid inset-0 pointer-events-none" />
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Footer">
        <div aria-hidden="true" className="absolute border-[#f5f5f5] border-solid border-t inset-0 pointer-events-none" />
        <Container4 />
      </div>
    </div>
  );
}