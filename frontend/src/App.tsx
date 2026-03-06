import './App.css'
import teamData from './CollegeBasketballTeams.json'

function Heading() {
  return <h1>NCAA College Basketball Teams</h1>
}

function TeamCard({school, mascot, city, state}: {
school: string, mascot: string, city: string, state: string}) {
  return (
    <div className="card">
      <h2>{school}</h2>
      <h3>Mascot: {mascot}</h3>
      <h3>
        Location: {city}, {state}
      </h3>
    </div>
  )
}

function TeamList() {
  return (
    <>
      {teamData.teams.map((singleTeam) => (
        <TeamCard
          key={singleTeam.tid}
          school={singleTeam.school}
          mascot={singleTeam.name}
          city={singleTeam.city}
          state={singleTeam.state}
        />
      ))}
    </>
  )
}

function App() {
  return (
    <>
      <Heading />
      <TeamList />
    </>
  )
}

export default App