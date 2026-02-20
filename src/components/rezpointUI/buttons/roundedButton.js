import Link from "next/link";

const RoundedButton = ({ page, value }) => {

    return (
        <Link href={page} className={`bg-eazy-main-100 text-white rounded-full py-2.5 px-8 hover:bg-eazy-main-90 transition-opacity duration-300 text-lg font-medium font-headings w-fit`}>
            {value}
        </Link>
    )
}

export default RoundedButton;