import Link from "next/link";

export default function RoundedButton(props) {

    return (
        <Link href={props.page} className="bg-eazy-main text-white rounded-full py-2.5 px-8 hover:bg-opacity-80 transition-opacity duration-300 text-lg font-medium font-headings w-fit">
            {props.value}
        </Link>
    )
}