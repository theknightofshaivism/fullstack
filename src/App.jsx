import React from 'react'
import Greeting from './components/Greeting';
import Profile from './components/Profile';
import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import './App.css';

function App() {
  const name = 'Nirmal';

  return (
    <>
      <Header header="My App" />
      <h1>Hello, {name}!</h1>
      <Greeting />
      <Profile name="nirmal" age={25} />
      <Profile name="nirnal" age={20} />
      <ProfileCard name="Nirmal" age={25} location="India" image="nirmal.jpg" />
      <ProfileCard name="John" age={30} location="USA" image="john.png" />
      <ProfileCard name="Alice" age={28} location="UK" image="alice.jpg" />
    </>
  )
}

export default App