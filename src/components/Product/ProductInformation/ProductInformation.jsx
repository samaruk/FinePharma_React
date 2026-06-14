
import Benefits from "../../InfoBlock/Benefits";
import Introduction from "../../InfoBlock/Introduction";
import SafetyAdvice from "../../InfoBlock/SaftyAdvice";
import SideEffects from "../../InfoBlock/SideEffect";
import HowTo from "../../InfoBlock/HowTo";
import HowItWorks from "../../InfoBlock/HowItWorks";
import WhatIf from "../../InfoBlock/WhatIf";
import QuickTips from "../../InfoBlock/QuickTips";
import FAQs from "../../InfoBlock/FAQs";
import Disclaimer from "../../InfoBlock/Disclaimer";



const ProductInformation = ({
  quickTips,
  benefits,
  introduction,
  howToUse,
  howItWorks,
  saftyAdvice,
  whatIf,
  faqs,
  sideEffects,
  disclaimer,
}) => {

  return (
    <>
      <Introduction info={introduction} card  className="mb-24 mt-24" />

      <Benefits info={benefits} card className="mb-24" />

      <SideEffects info={sideEffects} card className='mb-24'/>

      <HowTo info={howToUse} card className='mb-24'/>

      <HowItWorks info={howItWorks} card className='mb-24'/>

      <SafetyAdvice info={saftyAdvice} card className='mb-24'/>

      <WhatIf info={whatIf} card className='mb-24'/>

      <QuickTips info={quickTips} card className='mb-24' />

      <FAQs info={faqs} card className='mb-24'/>

      <Disclaimer info={disclaimer} card className='mb-24'/>
    </>
  );
};

export default ProductInformation;
