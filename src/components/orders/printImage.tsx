// components/PrintImage.js
import React from 'react';

const PrintImage = ({imageUrl} :any) => {
    const handlePrint = () => {
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
    
        const content = `<img src="${imageUrl}" alt="Printable Image" />`;
        iframe.contentDocument!.write(content);
        iframe.contentDocument!.close();
    
        setTimeout(() => {
            iframe.contentWindow!.print();
            // Clean up
            setTimeout(() => {
                document.body.removeChild(iframe);
            }, 100);
        }, 100);
      };
    

  return (
    <div className="print-image-container">
      {/* <img src={imageUrl} className="print-image" alt="Printable Image" /> */}
      <button
          className="rounded-full bg-[#F23E14] px-6 py-2 text-white font-semibold"
          onClick={handlePrint}
        >
          Download reciept
        </button>


      <style jsx>{`
        .print-image-container {
          position: relative;
        }
        .print-image {
          display: none;
        }
        @media print {
          .print-image {
            display: block;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: auto;
          }
          button {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default PrintImage;
