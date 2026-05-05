import { Route, Routes } from "react-router";
import { Header } from "../Header/Header";
import { PersonalAccount } from "../PersonalAccount/PersonalAccount";
import { Auth } from "../Auth/Auth";
import { Reg } from "../Reg/Reg";
import { Application } from "../VacancyPage/Application";
import { SelectedCardPage } from "../VacancyPage/SelectedCardPage/SelectedCardPage";
import { SelectedPracticeCardPage } from "../VacancyPage/SelectedPracticeCardPage/SelectedPracitceCardPage";

export function AppRouters() {
    return (
        <div>
            <Header />
            <Routes>
                <Route index element={<Auth />} />
                <Route index path="Auth" element={<Auth />} />
                <Route path="Reg" element={<Reg />} />
                <Route path="Applications">
                    <Route index element={<Application />} />
                    <Route path="vacancy/:id" element={<SelectedCardPage />} />
                    <Route path="practice/:id" element={<SelectedPracticeCardPage />} />
                </Route>
                <Route path="PersonalAccount" element={<PersonalAccount />} />
            </Routes>
        </div>
    )
}