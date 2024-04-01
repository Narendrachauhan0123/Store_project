import React from 'react'
import DownIcon from 'components/icons/downIcon';
import CustomCard from 'components/CustomCard';

 type TFaqs ={
  name:string,
  text:string,
  isOpen:boolean,
  toggle:()=>void
 }

const FaqsList = ({name, text, isOpen, toggle}:TFaqs) => {

  return (
    <>
            <button onClick={toggle} className='border w-full mr-12 mb-5 flex justify-between items-center p-3 rounded-xl box-shadow font-medium'>
              {name}
              <DownIcon width='14' height='9' />
            </button>

            {isOpen && (
              <div className='border rounded-lg description-shadow mb-6 pb-20 pt-10 px-7'>
                <CustomCard type='content' borderStyles={{className:'border rounded-lg shadow-lg'}} content={text}  />
              </div>
            )}
    </>
            
      
  )
}

export default FaqsList