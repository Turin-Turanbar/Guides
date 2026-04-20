import svgPaths from "./svg-prz19vsyj6";
import imgSlot from "./987f06a0156c64ea6de5c262df8c9131a32ca2f3.png";
import imgSlot1 from "./f9862dca47166374040aa38e8b346d4eb9f82334.png";
import imgSlot2 from "./39f6ce38e2fcbf05a3dc28a989cfd91f209de30b.png";
import imgSlot3 from "./30efaa177f12ed96ca8791612489e622570e7e12.png";
import imgSlot4 from "./bbf5c8cc7902eb7774199c3ce9d294e29c278215.png";
import imgSlot5 from "./ea2b1116ab9ecb222bce4b7c033cbc53674f11ed.png";
import imgSlot6 from "./1e387ce7487e1f787db567f8baeb7d3134a03bd2.png";
import imgSlot7 from "./31baca99cad453234b49c3c71572da4fe71910e6.png";

function Frame2() {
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
      <Frame2 />
      <Frame4 />
      <Frame5 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[48px] items-center justify-center justify-self-stretch overflow-clip relative row-1 self-start shrink-0">
      <p className="font-['Inter:Regular','Noto_Sans_Georgian:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#696969] text-[16px] w-full">სსიპ საქართველოს ტურიზმის ეროვნული ადმინისტრაცია შეიქმნა იმისთვის, რომ გააერთიანოს ყველა სერტიფიცირებული გიდი ერთ სივრცეში. ჩვენთან თქვენ შეძლებთ იპოვოთ თქვენთვის სასურველი.</p>
      <Numbers />
    </div>
  );
}

function Content() {
  return (
    <div className="flex-[1_0_0] gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] min-w-px not-italic overflow-clip relative" data-name="Content">
      <Frame3 />
      <div className="col-1 font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold justify-self-stretch leading-[0] relative row-1 self-stretch shrink-0 text-[#202020] text-[30px] whitespace-pre-wrap">
        <p className="leading-[1.4] mb-0">{`ხშირად დასმული `}</p>
        <p className="leading-[1.4]">კითხვები</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center justify-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-w-[inherit] px-[24px] py-[124px] relative size-full">
          <Content />
        </div>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Section">
      <Container />
    </div>
  );
}

function Slot() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgSlot} />
    </div>
  );
}

function Slot2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#f0f9ff] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#026aa2] text-[13px] whitespace-nowrap">ალპური გამყოლი</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">ლუკა ბედია</p>
      <Slot2 />
    </div>
  );
}

function GuideCard() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[16px] row-1 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame6 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Slot1() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgSlot1} />
    </div>
  );
}

function Slot3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#f0f9ff] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#026aa2] text-[13px] whitespace-nowrap">სათხილამურო გამყოლი</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot1 />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">სალომე მეგრელიშვილი</p>
      <Slot3 />
    </div>
  );
}

function GuideCard1() {
  return (
    <div className="bg-white col-2 justify-self-stretch relative rounded-[16px] row-1 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame7 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Slot4() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgSlot2} />
    </div>
  );
}

function Slot5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#c01048] text-[13px] whitespace-nowrap">სამთო გამყოლი</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot4 />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">გიორგი მარგველაშვილი</p>
      <Slot5 />
    </div>
  );
}

function GuideCard2() {
  return (
    <div className="bg-white col-3 justify-self-stretch relative rounded-[16px] row-1 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame8 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Slot6() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgSlot3} />
    </div>
  );
}

function Slot7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#c01048] text-[13px] whitespace-nowrap">სამთო გამყოლი</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot6 />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">მამუკა ბახტაძე</p>
      <Slot7 />
    </div>
  );
}

function GuideCard3() {
  return (
    <div className="bg-white col-4 justify-self-stretch relative rounded-[16px] row-1 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame9 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Slot8() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgSlot4} />
    </div>
  );
}

function Slot9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#c01048] text-[13px] whitespace-nowrap">სამთო გამყოლი</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot8 />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">ვახტანგ გომელაური</p>
      <Slot9 />
    </div>
  );
}

function GuideCard4() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[16px] row-2 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame10 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Slot10() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgSlot5} />
    </div>
  );
}

function Slot11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#fff1f3] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#c01048] text-[13px] whitespace-nowrap">სამთო გამყოლი</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot10 />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">ლადო ტიკარაძე</p>
      <Slot11 />
    </div>
  );
}

function GuideCard5() {
  return (
    <div className="bg-white col-3 justify-self-stretch relative rounded-[16px] row-2 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame11 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Slot12() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
        <div className="absolute bg-[#bebebe] inset-0 rounded-[8px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgSlot6} />
      </div>
    </div>
  );
}

function Slot13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#f0f9ff] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#026aa2] text-[13px] whitespace-nowrap">სათხილამურო გამყოლი</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot12 />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">სანდრო ერისკაცი</p>
      <Slot13 />
    </div>
  );
}

function GuideCard6() {
  return (
    <div className="bg-white col-4 justify-self-stretch relative rounded-[16px] row-2 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame12 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Slot14() {
  return (
    <div className="h-[224px] relative rounded-[8px] shrink-0 w-full" data-name="Slot">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgSlot7} />
    </div>
  );
}

function Slot15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Slot 2">
      <div className="bg-[#f0f9ff] content-stretch flex items-center justify-center overflow-clip px-[8px] py-[6px] relative rounded-[4px] shrink-0" data-name="Chip">
        <p className="font-['Helvetica_Neue_LT_GEO:65_Medium',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#026aa2] text-[13px] whitespace-nowrap">ალპური გამყოლი</p>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Slot14 />
      <p className="font-['Inter:Semi_Bold','Noto_Sans_Georgian:SemiBold',sans-serif] font-semibold leading-[28px] min-w-full not-italic relative shrink-0 text-[#1a1a1a] text-[18px] w-[min-content]">დავით ზალკალიანი</p>
      <Slot15 />
    </div>
  );
}

function GuideCard7() {
  return (
    <div className="bg-white col-2 justify-self-stretch relative rounded-[16px] row-2 self-start shrink-0" data-name="Guide Card">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center p-[12px] relative size-full">
          <Frame13 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#dfe2df] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Headline() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] relative shrink-0 w-full" data-name="Headline">
      <GuideCard />
      <GuideCard1 />
      <GuideCard2 />
      <GuideCard3 />
      <GuideCard4 />
      <GuideCard5 />
      <GuideCard6 />
      <GuideCard7 />
    </div>
  );
}

function Container1() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center max-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center max-w-[inherit] px-[24px] py-[124px] relative size-full">
          <Headline />
        </div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-[#eff1ef] content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Section">
      <Container1 />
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

function Frame28() {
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
      <Frame28 />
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

function Frame23() {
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

function Frame22() {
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

function Frame21() {
  return (
    <div className="bg-[#e7e9e7] overflow-clip relative rounded-[8px] shrink-0 size-[40px]">
      <RiYoutubeLine />
    </div>
  );
}

function Frame25() {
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

function Frame24() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <Frame23 />
      <Frame22 />
      <Frame21 />
      <Frame25 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0">
      <Frame24 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="col-3 content-stretch flex flex-col gap-[16px] items-start justify-self-stretch relative row-1 self-stretch shrink-0">
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[24px] min-w-full not-italic relative shrink-0 text-[#898e87] text-[16px] w-[min-content]">გამოგვყევი</p>
      <Frame26 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[24px] items-start justify-center justify-self-start relative row-1 self-start shrink-0">
      <div className="overflow-clip relative shrink-0 size-[48px]" data-name="Logo">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48.0001 48.0001">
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

function Frame19() {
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

function Frame20() {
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

function Frame16() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[24px] items-start justify-self-stretch relative row-1 self-start shrink-0">
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[24px] min-w-full not-italic relative shrink-0 text-[#898e87] text-[16px] w-[min-content]">კონტაქტი</p>
      <Frame19 />
      <Frame20 />
    </div>
  );
}

function Content1() {
  return (
    <div className="gap-x-[48px] gap-y-[32px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] relative shrink-0 w-full" data-name="Content">
      <Frame14 />
      <Frame15 />
      <Frame16 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="col-1 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-start shrink-0">
      <p className="font-['Inter:Medium','Noto_Sans_Georgian:Medium',sans-serif] font-medium leading-[16px] not-italic relative shrink-0 text-[#7f847d] text-[12px] whitespace-nowrap">© 2026 სსიპ ყველა უფლება დაცულიარ</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="col-3 content-stretch flex flex-col items-start justify-self-stretch relative row-1 self-stretch shrink-0">
      <p className="decoration-solid font-['Helvetica_Neue_LT_GEO:55_Roman',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#1d211c] text-[13px] underline whitespace-nowrap">Cookie პოლიტიკა</p>
    </div>
  );
}

function Frame27() {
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
      <Frame17 />
      <Frame18 />
      <Frame27 />
    </div>
  );
}

function Container2() {
  return (
    <div className="max-w-[1440px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col items-center justify-center max-w-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-center justify-center max-w-[inherit] px-[24px] py-[64px] relative size-full">
          <Content1 />
          <div className="bg-[#e7e9e7] h-px shrink-0 w-full" data-name="Divider" />
          <LowerText />
        </div>
      </div>
    </div>
  );
}

export default function GuidesList() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center pt-[80px] relative size-full" data-name="Guides List">
      <Section />
      <Section1 />
      <div className="absolute bg-white left-0 right-0 top-0" data-name="Header">
        <div className="content-stretch flex items-center justify-center overflow-clip px-[24px] py-[16px] relative rounded-[inherit] size-full">
          <Frame1 />
        </div>
        <div aria-hidden="true" className="absolute border-[#f5f5f5] border-b border-solid inset-0 pointer-events-none" />
      </div>
      <div className="bg-white content-stretch flex flex-col items-center justify-center relative shrink-0 w-full" data-name="Footer">
        <div aria-hidden="true" className="absolute border-[#f5f5f5] border-solid border-t inset-0 pointer-events-none" />
        <Container2 />
      </div>
    </div>
  );
}