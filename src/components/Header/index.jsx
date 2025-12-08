import { useEffect, useState } from "react";
import { styled } from 'styled-components'
//import './Header.css'

const HeaderContainer = styled.header`

  height: 50px;
  display: flex;
  padding: 0 2rem;
  align-items: center;
  justify-content: space-between;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;

img {
  width: 24px;
  height: 24px;
  display: block;
}

h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

span {
  font-size: 14px;
  color: #374151;
}
`

export default function Header() {
    const [now, setNow] = useState(new Date())

    useEffect(() => {
      const interval = setInterval(() => setNow(new Date()), 1000)
    }, [])
    
  return (
    <HeaderContainer>
      <div className="brand">
        <img src="/logo.png" alt="Логотип Result University" />
        <h3>Result University</h3>
      </div>

      <span>Время сейчас: {now.toLocaleTimeString()}</span>
    </HeaderContainer>
  );
}
