import type { User } from '../../tal/types'
import './Documents.css'
type DocumentsProps = {
    user: User
}
export function Documents(props: DocumentsProps) {
    return (
        <div className="myDocuments__Div">
            <div className="myDocuments__Title">
                <img src="/images/image 48.svg" />
                <div>Мои документы</div>
            </div>
            <div className="setDocuments">
                <div className="setDocuments__TypeDiv">
                    <div className="setDocuments__Text">Тип документа</div>
                    <select>
                        <option>Выберите документ</option>
                    </select>
                </div>
                <div className="setDocuments__FileDiv">
                    <div className="setDocuments__Text">Файл</div>
                    <input type="file"></input>
                </div>
                <button>Добавить документ</button>
            </div>
            <div className="setDocuments__SettedText">Прикреплённые документы</div>
            <div className="setDocuments__SettedDocumentWrapperDiv">
                {props.user.documents.map((document) => {
                    return (
                        <div className="setDocuments__SettedDocumentDiv" key={document.title}>
                            <div className="setDocuments__SettedDocumentAbout">
                                <img src="/images/image 54.svg" />
                                <div>
                                    <div className="setDocuments__SettedDocumentAboutName">{document.title}</div>
                                    <div className="setDocuments__SettedDocumentAboutDocument">{document.file}</div>
                                </div>
                            </div>
                            <div className="setDocuments__DateDownloads">
                                <div className="setDocuments__Date">{document.date}</div>
                                <img src="/images/image 55.svg" />
                                <img src="/images/image 56.svg" />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}