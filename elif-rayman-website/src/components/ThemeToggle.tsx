'use client';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() { const [dark,setDark]=useState(false); useEffect(()=>{const saved=localStorage.getItem('theme'); const isDark=saved==='dark'||(!saved&&matchMedia('(prefers-color-scheme: dark)').matches); setDark(isDark); document.body.dataset.theme=isDark?'dark':'light';},[]); function toggle(){const next=!dark;setDark(next);document.body.dataset.theme=next?'dark':'light';localStorage.setItem('theme',next?'dark':'light');} return <button className="icon-btn" onClick={toggle} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>; }
