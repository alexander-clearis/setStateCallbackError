import { render } from 'preact'
import './theme/index.css'
import { App } from './App.tsx'
import Navigation from "./AsyncHashProvider.ts";


Navigation.Mount();

render(<App />, document.getElementById('app')!)
