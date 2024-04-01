import { useEffect, useRef, useState } from "react";
import DownIcon from "./icons/downIcon";

interface IDropdown {
  title: any;
  data: any[];
  onClickItem: (slug: any) => void;
  Item?: any;
  className?: string;
  LeftIcon?: any;
}

export default function DropDown({
  title,
  data,
  onClickItem,
  className = "relative  h-[2.5rem]",
  Item,
  LeftIcon,
}: IDropdown) {
  const [visible, setVisible] = useState(false);
  const zIndex = visible ? 50 : 0;

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

   useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className={className} style={{ zIndex }}>
      <button
        onClick={() => setVisible(!visible)}
        ref={buttonRef}
        className={`font-weight-700 border-select-box w-full flex h-full items-center justify-between rounded border border-gray-300  bg-white px-2 py-2 text-left font-normal text-black`}
      >
        <>
          {LeftIcon && (
            <div className="mr-2 flex items-center">
              <LeftIcon />
            </div>
          )}
          <span className="xl:text-md lg:text-sm ">{title}</span>
          <div className="ml-7 text-indigo-700 md:ml-10 lg:ml-2">
            <DownIcon width="9" height="5" />
          </div>
        </>
      </button>
      {visible && (
        <div
          ref={dropdownRef}
          className="hideScrollbar no-scrollbar absolute   mt-1 max-h-64 w-full overflow-y-scroll rounded-md border bg-white p-2 shadow-2xl"
        >
          {data.map((category, index) =>
            Item ? (
              <Item key={index} />
            ) : (
              <div
                key={category.id}
                className="cursor-pointer py-2 text-sm z-50 text-gray-700 dark:text-gray-200"
              >
                <p
                  onClick={() => {
                    onClickItem(category);
                    setVisible(false);
                  }}
                  className="block px-4 py-2 hover:bg-gray-100 "
                >
                  {category.name}
                </p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
