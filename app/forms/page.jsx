'use client'
import { useState } from 'react'
import { Button, TextField } from '@mui/material'
import ItemsAccordion from '../components/Accordion'
import styles from './forms.module.css'

const items = [
    {
      summary: 'Krok 1) Znajdź formularz',
      details: `Najpierw musimy znaleźć formularz`,
      id: '1',
    },
    {
        summary: 'Krok 2) Wpisz dane do formularza',
        details: `cy.type('words')`,
        id: '2',
      },
      {
        summary: 'Krok 3) Zapisz się',
        details: `cy.click()`,
        id: '3',
      },
  ]

export default function FormsPage(){
    const [inputValue, setInputValue] = useState('')
    const [subMessage, setSubMessage] = useState('')
    return (
        <main className={styles.main}>
            <h1 className={styles.header}>Testowanie formularzy</h1>
            <ItemsAccordion items={items} />
            <TextField 
            data-test="subscribe-form"
            className={styles.input} 
            label="Adres e-mail"
            variant="filled" 
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            />
            <Button data-test="subscribe-button"  onClick={() => {
                if (inputValue && !inputValue.includes('.com')){
                    setSubMessage(`Nieprawidłowy adres e-mail: ${inputValue}!`)
                } else if (inputValue.length){
                    setSubMessage(`Zapisano adres e-mail: ${inputValue}!`)
                } else {
                    setSubMessage('Nie udało się zapisać!')
                }
                setTimeout(() => {
                    setSubMessage('')
                    setInputValue('');
                }, 3000)
            }}>
                Zapisz się
            </Button>
            {
                subMessage && <p>{subMessage}</p>
            }
        </main>
    )
}