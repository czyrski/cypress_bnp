import NavItem from "./NavItem"

const navItems = [
    {
    label: 'Dlaczego Cypress?',
    path: '/',
    dataTest: 'nav-why-cypress'
    },
    {
    label: 'Wprowadzenie',
    path: '/overview',
    dataTest: 'nav-overview'
    },
    {
    label: 'Podstawy',
    path: '/fundamentals',
    dataTest: 'nav-fundamentals'
    },
    {
        label: 'Formularze',
        path: '/forms',
        dataTest: 'nav-forms'
    },
    {
        label: 'Przykłady',
        path: '/examples',
        dataTest: 'nav-examples'
    },
    {
        label: 'Dobre praktyki',
        path: '/best-practices',
        dataTest: 'nav-best-practices'
    },
]

export default function NavBar(){
    return (
        <ul className="nav-bar">
            {
                navItems.map((item)=> (
                    <NavItem 
                    key={item.label} 
                    label={item.label} 
                    path={item.path} 
                    dataTest={item.dataTest}
                    />
                ))
            }
        </ul>
    )
}