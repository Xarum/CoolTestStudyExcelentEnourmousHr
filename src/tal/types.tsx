export type position = {
  id: number
  title: string
  salary: number
  workHours: number
  info: info
  dep: string
  opened: boolean
  src: string
}

type info = {
  description: string
  duties: string
  workForm: string
  exp: number
  level: string
  requirments: string[]
  place: string
  date: string
}

export type practice = {
  id: number
  title: string
  dep: string
  eduForm: string
  opened: boolean
  place: string
  date: string
}

export type User = {
  id: number
  login: string
  password: string
  name: string
  surname: string
  patronymic: string
  birthdate: string
  email: string
  phone: string
  telegram: string
  documents: documents[]
  applications: [vacancies | practices]
}
type documents = {
  title: string
  file: string
  date: string
}
type vacancies = {
  type: string
  title: string
  file: string
  fileWeight: string
  description: string
  date: string
  status: string
}
type practices = {
  type: string
  title: string
  studyPlace: string
  date: string
  status: string
}