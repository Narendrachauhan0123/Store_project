import React, { ReactElement, useCallback, useEffect, useState } from "react";
import AriaModal from "react-aria-modal";

interface IModal {
  show: boolean;
  data?: ReactElement;
}

function CustomModal({ show, data }: IModal) {
  const [modalActive, setModalActive] = useState(show);
  const activateModal = () => {
    setModalActive(true);
  };

  const deactivateModal = () => {
    setModalActive(false);
  };
  const getApplicationNode = useCallback((): Node | Element => {
    return document.getElementById("application") || document.body;
  }, []);

  useEffect(() => {
    setModalActive(show);
  }, [show]);

  return (
    <div className="w-9/12">
      {modalActive ? (
        <AriaModal
          titleText="demo one"
          onExit={deactivateModal}
          getApplicationNode={getApplicationNode}
          underlayStyle={{ paddingTop: "2em" }}
        >
          <div className="fixed inset-0 flex items-center justify-center justify-items-center ">
            <div
              id="demo-one-modal"
              className="rounded-lg  bg-white shadow-lg"
              style={{ maxWidth: "80%" }}
            >
              {data}
            </div>
          </div>
        </AriaModal>
      ) : null}
    </div>
  );
}
export default CustomModal;
