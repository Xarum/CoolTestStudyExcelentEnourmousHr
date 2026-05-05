import { useEffect, useState } from "react"
import { About } from "../About/About"
import { Documents } from "./Documents/Documents"
import "./PersonalAccount.css"
import { Profile } from "./Profile/Profile"
import type { User } from "../tal/types"
import { MyApplications } from "./MyApplications/MyApplications"

export function PersonalAccount() {
    const [user, setUser] = useState<User | null>(null)
    const userId = 1
    useEffect(() => {
        fetch("/dal/users.json")
            .then(res => res.json())
            .then(json => {
                const users: User[] = json.users
                const currentUser: User | undefined = users.find(u => u.id === userId)
                if (!currentUser) return
                setUser(currentUser)
                console.log(currentUser)
            })
    }, [])
    if (!user) {
        return <div>Loading...</div>
    }
    return (
        <>
            <About title='Личный кабинет' desc="Управляйте своими данными, документами и заявками" />
            <div className="mainPADiv">
                <div className="mainPADivFirstLayer">
                    <Profile user={user} />
                    <Documents user={user} />
                </div>
                <div className="mainPADivSecondLayer">
                    <MyApplications user={user} />
                </div>
            </div>
        </>
    )
}