import { APP_NAME } from "@/libs/constants";

const Footer = () => {
    return (
        <footer className="w-full border-t">
            <div className="wrapper py-4">
                <p className="text-center text-sm">
                    &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;