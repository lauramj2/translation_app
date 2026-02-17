import react from "react"
import headerImg from "../assets/header.png"

const styles = {
    backgroundImage: `url(${headerImg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '300px',
    width: '100%'
}

export default function Header() {
    return (
        <header style={styles}></header>
    )
}