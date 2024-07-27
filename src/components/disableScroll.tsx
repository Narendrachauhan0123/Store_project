import { useEffect } from 'react';
function useDisableScrollBody({
  isDrawerOpen,
  isNotification,
  showModal,
}: {
  isDrawerOpen?: boolean;
  isNotification?: boolean;
  showModal?: boolean;
}) {
  useEffect(() => {
    if (isDrawerOpen || isNotification || showModal) {
      document.body.style.overflow = `hidden`;
    } else {
      document.body.style.overflow = `auto`;
    }
    return () => {
      document.body.style.overflow = `auto`;
    };
  }, [isDrawerOpen, isNotification, showModal]);
}
export default useDisableScrollBody;