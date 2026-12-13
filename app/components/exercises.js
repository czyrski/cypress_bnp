import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded'
import TuneRoundedIcon from '@mui/icons-material/TuneRounded'
import HourglassEmptyRoundedIcon from '@mui/icons-material/HourglassEmptyRounded'
import AdsClickRoundedIcon from '@mui/icons-material/AdsClickRounded'

export const exercises = [
  {
    key: 'click',
    href: '/click',
    navLabel: 'Pierwsze kliknięcie',
    title: 'Pierwsze kliknięcie',
    description: 'Kliknij przycisk i sprawdź, jaki komunikat się pojawi.',
    tag: 'PIERWSZY TEST',
    number: '01',
    Icon: AdsClickRoundedIcon,
    color: 'mint',
  },
  {
    key: 'forms',
    href: '/forms',
    navLabel: 'Formularze',
    title: 'Formularz kontaktowy',
    description: 'Wypełnij pola, sprawdź walidację i wyślij wiadomość.',
    tag: 'POLA I WALIDACJA',
    number: '02',
    Icon: ArticleOutlinedIcon,
    color: 'mint',
  },
  {
    key: 'tasks',
    href: '/tasks',
    navLabel: 'Lista zadań',
    title: 'Lista zadań',
    description: 'Dodawaj zadania, oznaczaj je jako wykonane i usuwaj.',
    tag: 'ZMIANY STANU',
    number: '03',
    Icon: ChecklistRoundedIcon,
    color: 'lavender',
  },
  {
    key: 'controls',
    href: '/controls',
    navLabel: 'Elementy wyboru',
    title: 'Elementy wyboru',
    description: 'Sprawdź przyciski, checkboxy, przełączniki i listy.',
    tag: 'INTERAKCJE',
    number: '04',
    Icon: TuneRoundedIcon,
    color: 'peach',
  },
  {
    key: 'waiting',
    href: '/waiting',
    navLabel: 'Oczekiwanie',
    title: 'Element z opóźnieniem',
    description: 'Poczekaj na element, który pojawi się po chwili.',
    tag: 'OCZEKIWANIE',
    number: '05',
    Icon: HourglassEmptyRoundedIcon,
    color: 'blue',
  },
]
