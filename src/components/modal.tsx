import React, { ReactElement, useCallback, useEffect, useState } from "react";
  import AriaModal from "react-aria-modal";

interface IModal {
  show: boolean;
  data?: ReactElement;
  className?: string;
}

function CustomModal({ show, data, className }: IModal) {
  const [modalActive, setModalActive] = useState(show);
  const activateModal = () => {
    setModalActive(true);
  };

  const deactivateModal = () => {
    setModalActive(false);
  };
  const getApplicationNode = useCallback(() => {
    return document.getElementById("__next") || document.body;
  }, []);

  useEffect(() => {
    setModalActive(show);
  }, [show]);

  return (
    <div className="w-9/12 ">
      {modalActive ? (
        <AriaModal
          titleText="demo one"
          onExit={deactivateModal}
          getApplicationNode={getApplicationNode}
          underlayStyle={{
            paddingTop: "2em",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(6px)",
          }}
        >
          <div className="fixed inset-0 flex items-center justify-center justify-items-center ">
            <div
              id="demo-one-modal"
              className={`rounded-lg  bg-white shadow-lg w-1/2 h-1/2 ${className}`}
            >
              <div
                tabIndex={0}
                style={{ width: 0, height: 0, overflow: "hidden" }}
              ></div>
              {data}
            </div>
          </div>
        </AriaModal>
      ) : null}
    </div>
  );
}
export default CustomModal;
