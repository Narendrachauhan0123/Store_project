import React, { ReactElement, useState } from 'react';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface IProps {
    show: boolean,
    onClose: () => void,
    message: any,
    icon?: ReactElement
}

const AlertToaster = ({ show}: IProps) => {
    const [isVisible, setIsVisible] = useState(show);
    return (
         isVisible && (
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                // transition={Bounce}
            />
        )
  )
}

export default AlertToaster