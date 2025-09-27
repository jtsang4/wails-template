import wailsLogo from './assets/wails.png'
import './App.css'

import { Button } from "@/components/ui/button"

function App() {
    return (
        <div className="min-h-screen bg-background grid grid-cols-1 place-items-center justify-items-center mx-auto py-8">
            <div className="text-2xl font-bold font-mono">
                <h1 className="content-center">Vite + React + TS + Tailwind + shadcn/ui</h1>
            </div>
            <div className="w-fit max-w-md flex flex-col items-center gap-4">
                <a href="https://wails.io" target="_blank">
                    <img src={wailsLogo} className="logo wails" alt="Wails logo" />
                </a>
                <Button>shadcn Button</Button>
            </div>
        </div>
    )
}

export default App
