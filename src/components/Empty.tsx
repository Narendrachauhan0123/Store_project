import { ReactElement } from "react";

interface IProps {
  isEmpty: boolean;
  isLoading?: boolean;
  children: ReactElement;
  EmptyComponent?: ReactElement | string;
}

export default function Empty({
  isEmpty,
  children,
  EmptyComponent,
  isLoading,
}: IProps) {
  if (isEmpty && !isLoading)
    return (
      <div className="flex justify-center items-center text-center justify-items-center ">
        {EmptyComponent}
      </div>
    );
  return children;
}
