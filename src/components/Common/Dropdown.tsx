import {
    useEffect,
    useRef,
    useState
} from "react";

import type { ReactNode } from "react";

interface DropdownProps {

    trigger: ReactNode;

    children: ReactNode;

}

function Dropdown({

    trigger,

    children

}: DropdownProps) {

    const [open, setOpen] = useState(false);

    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {

    const handleClickOutside = (event: MouseEvent) => {
 console.log("밖 클릭",menuRef.current,event.target as Node);
        if (
            menuRef.current &&
            !menuRef.current.contains(event.target as Node)
        ) {
            console.log("닫기");
            setOpen(false);
        }

    };

  //  document.addEventListener("mousedown", handleClickOutside);

    return () => {
        document.removeEventListener("mousedown", handleClickOutside);
    };

}, []);

   return (

<div
    ref={menuRef}
    className="relative inline-block"
>

    <div onClick={() => setOpen(!open)}>
        {trigger}
    </div>

    {open && (

        <div
            className="
                absolute
                right-0
                top-12
                bg-white
                border
                rounded-lg
                shadow-lg
                z-50
            "
        >

            {children}

        </div>

    )}

</div>

);
}

export default Dropdown;