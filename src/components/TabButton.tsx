import type { PropsWithChildren } from "react"
import './TabButton.css'
interface Props extends PropsWithChildren {
    onClick: () => void
    isActive: boolean
}
export default function TabButton({ onClick, isActive, children }: Props) {


    return (
        <button onClick={onClick} className={isActive ? "active" : undefined}>
            {children}
        </button>
    )
}