import Image from "next/image";
import Link from "next/link";
import { APP_NAME } from "@/libs/constants";
import Menu from "./menu";

const Header = () => {
    return (
       <header className="w-full border-b">
            <div className="wrapper flex-between">
                <div className="flex-start">
                    <Link href='/' className="flex-start">
                        <Image 
                            src='/images/logo.png'
                            alt={`${APP_NAME} Logo`}
                            width={80}
                            height={80}
                            priority={true}
                        />
                        <span className="hidden lg:block font-bold text ml-3">
                            {APP_NAME}
                        </span>
                    </Link>
                </div>
                <div className="space-x-2">
                    <Menu />
                </div>
            </div>
       </header>
    );
};
 
export default Header;