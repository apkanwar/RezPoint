import React from "react";
import styles from "@/styles/wipeButton.module.css";
import Link from "next/link";

const WipeButton = ({ text, color, link }) => {
    return (
        <Link href={link} className={`text-center relative py-5 px-10 font-dText text-white bg-${color} font-semibold text-xl border-${color} border-4 hover:text-${color} ${styles.wipeButton}`} >
            <span>{text}</span>
        </Link>
    );
};

export default WipeButton;
